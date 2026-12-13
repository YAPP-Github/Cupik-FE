#!/usr/bin/env bash
# 스크린샷 폴더를 pr-screenshots 브랜치의 <prefix>/ 에 올리고, PR 본문에 쓸 이미지 주소를 출력한다.
# 스크린샷을 main 에 커밋하지 않으려고 코드와 히스토리를 공유하지 않는 별도 브랜치에 둔다.
#
# 사용: scripts/publish-screens.sh <screens-dir> <prefix>
#   예: scripts/publish-screens.sh /tmp/screens pr/feat-post-category-filter
set -euo pipefail

screens_dir=$(cd "$1" && pwd)
prefix=$2
branch=pr-screenshots
repo=$(gh repo view --json nameWithOwner -q .nameWithOwner)
worktree=$(mktemp -d)

if git ls-remote --exit-code --heads origin "$branch" >/dev/null 2>&1; then
  git fetch -q origin "$branch"
  git worktree add -q "$worktree" "origin/$branch"
  git -C "$worktree" switch -q -C "$branch"
else
  git worktree add -q --detach "$worktree"
  git -C "$worktree" switch -q --orphan "$branch"
fi

mkdir -p "$worktree/$prefix"
cp "$screens_dir"/*.png "$worktree/$prefix/"
git -C "$worktree" add "$prefix"
git -C "$worktree" commit -q --no-verify -m "screenshots: $prefix"
git -C "$worktree" push -q --no-verify origin "$branch" 2>/dev/null
git worktree remove --force "$worktree"

for file in "$screens_dir"/*.png; do
  name=$(basename "$file")
  echo "$name https://raw.githubusercontent.com/$repo/$branch/$prefix/$name"
done
