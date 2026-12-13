#!/usr/bin/env bash
# 공개될 텍스트 파일에 구독 토큰이 섞였는지 찾는다. eric-review 워크플로가 실행 요약과 리뷰를 내보내기 전에 쓴다.
# 찾으면 이유를 출력하고 0 으로, 없으면 1 로 끝난다.
# 공백·줄바꿈을 모두 지운 텍스트와, 그것을 거꾸로 뒤집은 텍스트에서 아래를 찾는다.
#   - 원문, 또는 sk-ant- 로 시작하는 문자열
#   - base64·16진수로 감춘 토큰: 긴 base64·16진수 꼴 조각을 풀어 본다. 커밋 해시·주소는 풀어도 토큰이 안 나와 걸리지 않는다
# Claude 는 토큰을 읽을 길이 막혀 있다. 이 검사는 그 위에 한 겹 더 두는 안전장치다.
# 사용: CLAUDE_CODE_OAUTH_TOKEN=... find-leaked-token.sh <파일>
set -uo pipefail

contains_token() {
  grep -qF "$CLAUDE_CODE_OAUTH_TOKEN" <<<"$1" || grep -q 'sk-ant-' <<<"$1"
}

find_in() {
  local text=$1
  if contains_token "$text"; then
    echo "토큰 원문"
    return 0
  fi
  local chunk decoded
  for chunk in $(grep -oE '[A-Za-z0-9+/=_-]{40,}' <<<"$text"); do
    decoded=$(tr '_-' '/+' <<<"$chunk" | base64 -d 2>/dev/null | tr -d '[:space:]')
    if contains_token "$decoded"; then
      echo "base64 로 감춘 토큰"
      return 0
    fi
  done
  for chunk in $(grep -oiE '[0-9a-f]{40,}' <<<"$text"); do
    decoded=$(xxd -r -p <<<"$chunk" 2>/dev/null | tr -d '[:space:]')
    if contains_token "$decoded"; then
      echo "16진수로 감춘 토큰"
      return 0
    fi
  done
  return 1
}

text=$(tr -d '[:space:]' < "$1")
find_in "$text" && exit 0
if reason=$(find_in "$(rev <<<"$text")"); then
  echo "거꾸로 쓴 $reason"
  exit 0
fi
exit 1
