#!/usr/bin/env bash
# 공개될 텍스트 파일에 구독 토큰이 섞였는지 찾는다. eric-review 워크플로가 실행 요약과 리뷰를 내보내기 전에 쓴다.
# 찾으면 이유를 출력하고 0 으로, 없으면 1 로 끝난다.
#   - 원문, 공백·줄바꿈을 끼운 원문, sk-ant- 로 시작하는 문자열
#   - base64 로 감춘 토큰: 긴 base64 꼴 조각을 풀어 본다. 커밋 해시·주소는 풀어도 토큰이 안 나와 걸리지 않는다
# 사용: CLAUDE_CODE_OAUTH_TOKEN=... find-leaked-token.sh <파일>
set -uo pipefail

text=$(tr -d '[:space:]' < "$1")

contains_token() {
  grep -qF "$CLAUDE_CODE_OAUTH_TOKEN" <<<"$1" || grep -q 'sk-ant-' <<<"$1"
}

if contains_token "$text"; then
  echo "토큰 원문"
  exit 0
fi
for chunk in $(grep -oE '[A-Za-z0-9+/=_-]{40,}' <<<"$text"); do
  decoded=$(tr '_-' '/+' <<<"$chunk" | base64 -d 2>/dev/null | tr -d '[:space:]')
  if contains_token "$decoded"; then
    echo "base64 로 감춘 토큰"
    exit 0
  fi
done
exit 1
