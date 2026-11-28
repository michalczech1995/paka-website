#!/usr/bin/env bash
# Czeka na zakończenie deployu Vercel dla ostatniego commita na gałęzi main
# i wypisuje wynik. Korzysta ze statusów, które Vercel zgłasza do GitHuba.
# Użycie: bash scripts/status-deployu.sh [sha]
set -euo pipefail

SHA="${1:-$(git rev-parse origin/main)}"
echo "Sprawdzam deploy commita ${SHA:0:7}…"

for _ in $(seq 1 48); do
  STATE=$(gh api "repos/{owner}/{repo}/commits/$SHA/status" \
    --jq '[.statuses[] | select(.context | test("(?i)vercel"))][0] | if . == null then "" else "\(.state)|\(.target_url)|\(.description)" end' 2>/dev/null || true)
  if [ -n "$STATE" ]; then
    S="${STATE%%|*}"
    REST="${STATE#*|}"
    URL="${REST%%|*}"
    DESC="${REST#*|}"
    case "$S" in
      success) echo "GOTOWE: deploy zakończony sukcesem. $DESC"; echo "Szczegóły: $URL"; exit 0 ;;
      failure|error) echo "BŁĄD: deploy się nie udał. $DESC"; echo "Logi: $URL"; exit 1 ;;
    esac
  fi
  sleep 5
done

echo "Deploy jeszcze trwa albo Vercel nie zgłosił statusu. Sprawdź za chwilę ponownie: bash scripts/status-deployu.sh $SHA"
exit 2
