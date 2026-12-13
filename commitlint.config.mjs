// 커밋 메시지 형식: "<type>: <무엇을 한다>" (예: "feat: 글 목록을 카테고리로 거른다")
// squash 머지라 main 에는 PR 제목이 커밋 메시지로 남는다. PR 제목은 .github/workflows/pr-title.yml 이 같은 type 목록으로 검사한다
// commitlint 규칙 수준: 0 은 끔, 2 는 어기면 실패
const RULE_OFF = 0;
const RULE_ERROR = 2;

export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // 이 목록 밖의 type 은 쓰지 않는다. 테스트·빌드·포맷 변경은 chore, 성능 개선은 refactor·fix 로 쓴다
    "type-enum": [RULE_ERROR, "always", ["feat", "fix", "refactor", "chore", "docs", "ci"]],
    // 한국어 제목이라 대소문자 규칙을 끈다
    "subject-case": [RULE_OFF],
    // 본문은 한 줄에 한 생각을 쓰므로 길이를 제한하지 않는다
    "body-max-line-length": [RULE_OFF],
    "footer-max-line-length": [RULE_OFF],
  },
};
