#!/bin/sh
# Tokenomics updater for macOS and Linux.
#
# Brings an installed Tokenomics (plugin "tokenomics-bar") up to the newest version on GitHub.
# It only runs Claude Code's own plugin commands:
#   claude plugin list --json
#   claude plugin marketplace update <marketplace>
#   claude plugin update tokenomics-bar@<marketplace> --scope <scope> --json
# It installs nothing new, changes no other plugin and sends nothing anywhere itself.
#
# Run it in a terminal:
#   curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
# Or download update.sh, read it, and run: sh ~/Downloads/update.sh
#
# Every install is updated: user scope, and project or local installs in their own folders.
# It needs the claude command. Set CLAUDE_BIN to its full path if it is somewhere unusual.
#
# Everything is inside main(), so sh has read the whole script before anything runs, and
# claude never reads from the pipe that holds the script (</dev/null).

claude_candidates() {
  [ -n "$CLAUDE_BIN" ] && echo "$CLAUDE_BIN"
  command -v claude 2>/dev/null
  echo "$HOME/.local/bin/claude"
  echo "$HOME/.claude/local/claude"
}

# One line per plugin: id, version, scope, projectPath, separated by tabs.
# Reads `claude plugin list --json`; tolerant of compact or pretty output and of key order.
parse_list() {
  tr -d '\n\r' | awk '
    function field(s, k,   re, v) {
      re = "\"" k "\"[ \t]*:[ \t]*\"[^\"]*\""
      if (!match(s, re)) return ""
      v = substr(s, RSTART, RLENGTH); sub(/^"[^"]*"[ \t]*:[ \t]*"/, "", v); sub(/"$/, "", v)
      gsub(/\\\\/, "\\", v)  # a JSON "\\" is one backslash
      return v
    }
    {
      text = $0
      while (match(text, /"id"[ \t]*:[ \t]*"/)) {
        text = substr(text, RSTART)
        rest = substr(text, 2)
        if (match(rest, /"id"[ \t]*:[ \t]*"/)) { entry = substr(text, 1, RSTART); text = substr(rest, RSTART) } else { entry = text; text = "" }
        printf "%s\t%s\t%s\t%s\n", field(entry, "id"), field(entry, "version"), field(entry, "scope"), field(entry, "projectPath")
      }
    }'
}

json_field() { # json_field <json line> <key>: a string or bare value (true, 1.2) from one line of JSON
  v=$(printf '%s' "$1" | sed -n "s/.*\"$2\"[ ]*:[ ]*\"\\([^\"]*\\)\".*/\\1/p")
  [ -n "$v" ] || v=$(printf '%s' "$1" | sed -n "s/.*\"$2\"[ ]*:[ ]*\\([a-z0-9.]*\\).*/\\1/p")
  printf '%s' "$v"
}

main() {
  echo ""
  echo "Tokenomics updater"

  CLAUDE=""
  LIST=""
  LAST_ERROR=""
  CANDIDATES=$(claude_candidates | awk '!seen[$0]++')
  while IFS= read -r c; do
    [ -n "$c" ] && [ -x "$c" ] && [ ! -d "$c" ] || continue
    if out=$("$c" plugin list --json </dev/null 2>&1) && printf '%s' "$out" | grep -q '^[[:space:]]*\['; then
      CLAUDE=$c
      LIST=$(printf '%s\n' "$out" | sed -n '/^[[:space:]]*\[/,$p' | parse_list)
      break
    fi
    LAST_ERROR="$c: $(printf '%s' "$out" | head -n 3 | tr '\n' ' ')"
  done <<EOF
$CANDIDATES
EOF

  if [ -z "$CLAUDE" ]; then
    if [ -n "$LAST_ERROR" ]; then
      echo "Claude Code was found, but its plugin list could not be read:"
      echo "  $LAST_ERROR"
      echo "Update Claude Code (claude update) and try again, or set CLAUDE_BIN to a current claude."
      return 1
    fi
    echo "Claude Code (the claude command) was not found."
    echo "Update in the Claude desktop app instead (+ next to the prompt box, Plugins),"
    echo "or set CLAUDE_BIN to the full path of claude."
    return 1
  fi
  echo "Using Claude Code at: $CLAUDE"

  TAB=$(printf '\t')
  OLD=$(printf '%s\n' "$LIST" | awk -F "$TAB" '$1 == "tokenomics@tokenomics"')
  if [ -n "$OLD" ]; then
    printf '%s\n' "$OLD" | while IFS="$TAB" read -r id version scope path; do
      echo ""
      echo "Found a very old install: tokenomics@tokenomics $version ($scope). It cannot be updated in place."
      echo "Replace it (or remove it under + > Plugins in the desktop app and install again):"
      echo "  claude plugin uninstall tokenomics@tokenomics --scope $scope"
      echo "  claude plugin marketplace remove tokenomics"
      echo "  claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics"
      echo "Then run /tokenomics-setup again."
    done
  fi

  INSTALLS=$(printf '%s\n' "$LIST" | awk -F "$TAB" '$1 ~ /^tokenomics-bar@/')
  if [ -z "$INSTALLS" ]; then
    [ -n "$OLD" ] && return 0
    echo ""
    echo "Tokenomics (tokenomics-bar) is not installed, so there is nothing to update."
    echo "Install it: https://github.com/Rheinwolf/tokenomics#install"
    return 0
  fi

  RESULTS=$(mktemp 2>/dev/null || echo "/tmp/tokenomics-update.$$")
  : > "$RESULTS"
  REFRESHED=" "
  BROKEN=" "
  printf '%s\n' "$INSTALLS" | while IFS="$TAB" read -r id version scope path; do
    market=${id#*@}
    where=$scope
    [ "$scope" != "user" ] && [ -n "$path" ] && where="$scope, $path"
    echo ""
    echo "Installed: $id $version ($where)"

    case "$REFRESHED" in *" $market "*) ;; *)
      echo "Fetching the newest version list from marketplace '$market' ..."
      if ! m=$("$CLAUDE" plugin marketplace update "$market" </dev/null 2>&1); then
        printf '%s\n' "$m" | tail -n 5 | sed 's/^/  /'
        BROKEN="$BROKEN$market "
      fi
      REFRESHED="$REFRESHED$market "
    ;; esac
    case "$BROKEN" in *" $market "*)
      echo "  Not updated: the version list could not be fetched (offline, or GitHub not reachable)."
      echo problem >> "$RESULTS"; continue ;;
    esac

    dir=.
    if [ "$scope" != "user" ] && [ -n "$path" ]; then
      if [ ! -d "$path" ]; then
        echo "  Skipped: the project folder no longer exists."
        echo problem >> "$RESULTS"; continue
      fi
      dir=$path
    fi
    u=$(cd "$dir" && "$CLAUDE" plugin update "$id" --scope "$scope" --json </dev/null 2>&1)
    code=$?
    line=$(printf '%s\n' "$u" | grep '^[[:space:]]*{' | tail -n 1)
    outcome=$(json_field "$line" outcome)
    upd=$(json_field "$line" updateOutcome)
    from=$(json_field "$line" oldVersion)
    to=$(json_field "$line" newVersion)
    stale=$(json_field "$line" refreshFailed)
    msg=$(json_field "$line" message)
    if [ "$code" -ne 0 ] || [ "$outcome" != "ok" ]; then
      [ -n "$msg" ] || msg=$(printf '%s' "$u" | tail -n 3 | tr '\n' ' ')
      echo "  Not updated: $msg"; echo problem >> "$RESULTS"
    elif [ "$stale" = "true" ]; then
      echo "  Not updated: the version list could not be refreshed, so the newest version is unknown."; echo problem >> "$RESULTS"
    elif [ "$upd" = "updated" ] || { [ -n "$from" ] && [ -n "$to" ] && [ "$from" != "$to" ]; }; then
      echo "  Updated: $from -> $to"; echo changed >> "$RESULTS"
    elif [ "$upd" = "up_to_date" ]; then
      echo "  Already the newest version ($to)."
    else
      echo "  Not updated: $msg"; echo problem >> "$RESULTS"
    fi
  done

  changed=$(grep -c changed "$RESULTS")
  problems=$(grep -c problem "$RESULTS")
  rm -f "$RESULTS"
  echo ""
  if [ "$changed" -gt 0 ]; then
    echo "Restart the Claude app (or start a new session) to load the new version."
    echo 'The bar starts with its version: "Tokenomics x.y.z".'
  fi
  if [ "$problems" -gt 0 ]; then
    echo "$problems install(s) were not updated; the lines above say why."
    return 1
  fi
  [ "$changed" -eq 0 ] && echo "Nothing to do: Tokenomics is up to date."
  return 0
}

main "$@"
