#!/bin/bash
# Recursively fetch all relative imports starting from seed files
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
mkdir -p chunks
queue=("$@")
seen=""
while [ ${#queue[@]} -gt 0 ]; do
  f="${queue[0]}"
  queue=("${queue[@]:1}")
  case " $seen " in *" $f "*) continue;; esac
  seen="$seen $f"
  [ -s "chunks/$f" ] || curl -sL -A "$UA" "https://frameronin.com/assets/$f" -o "chunks/$f"
  if [ ! -s "chunks/$f" ]; then echo "EMPTY: $f"; continue; fi
  for dep in $(grep -oE 'from"\./[A-Za-z0-9_.-]+\.js"|import\("\./[A-Za-z0-9_.-]+\.js"\)|import"\./[A-Za-z0-9_.-]+\.js"' "chunks/$f" | sed -E 's/.*\.\///; s/\.js"//' | sort -u); do
    case " $seen " in *" $dep.js "*) ;; *) queue+=("$dep.js");; esac
  done
done
echo "fetched: $(ls chunks | wc -l)"
