---
name: write-pr
description: Cupik-FE 에 PR 을 올리거나 PR 본문을 고칠 때 쓴다. 브랜치 변경을 읽고 .github/pull_request_template.md 의 절에 맞춰, 리뷰어가 휴대폰으로 1분 안에 읽고 판단할 수 있는 해요체 본문을 결론부터 쓴 뒤 gh 로 PR 을 만든다. "PR 올려", "PR 만들어", "PR 본문 써", "피알" 같은 요청에서 쓴다.
---

# write-pr

PR 본문의 독자는 리뷰어다. 리뷰어는 바쁘고 본문을 훑어 읽는다고 가정한다.
본문은 리뷰어가 "무엇이 바뀌었고, 왜 바뀌었고, 어디를 봐야 하는지"를 다시 읽지 않고 알게 쓴다.

## 순서

1. 변경을 읽는다.
   - `git log --oneline main..HEAD` 로 커밋을 본다.
   - `git diff main...HEAD --stat` 와 `git diff main...HEAD` 로 실제 변경을 본다.
   - 커밋 메시지가 아니라 diff 를 근거로 쓴다. 커밋 메시지는 작업 중 생각이 섞여 있다.
2. `.github/pull_request_template.md` 의 절 순서대로 본문을 쓴다. 해당 없는 절(리뷰어가 볼 곳, 화면)은 지운다.
   화면이 바뀌었으면 아래 「화면 바뀌기 전·후 캡처」로 「화면」 절을 채운다.
3. 아래 「문체」와 「절마다 쓰는 법」으로 다듬고, #20 예시와 나란히 놓고 읽어 본다.
4. 본문을 파일로 저장하고 `gh pr create --base main --title "<제목>" --body-file <파일>` 로 올린다.
   이미 PR 이 있으면 `gh pr edit <번호> --body-file <파일>` 로 고친다.

## 화면 바뀌기 전·후 캡처

`app/`·`src/` 의 화면 코드나 스타일이 바뀌었으면 이 절차를 따른다. 화면이 안 바뀌었으면 「화면」 절을 지운다.

1. **찍을 상태 조합을 정한다.** 바뀐 화면이 달라지는 조건만 고른다. 모든 조합을 찍지 않는다.
   - 경로와 쿼리: 바뀐 라우트, 필터·탭 같은 URL 상태(`?category=food`)
   - 데이터 상태: 비었을 때, 많을 때(데이터를 바꿀 수 있을 때만)
   - 뷰포트: 레이아웃이 바뀌면 `desktop`·`mobile` 둘 다
   - 색 모드: 색이 바뀌면 `light`·`dark` 둘 다
     상태마다 이름을 붙여 plan.json 으로 저장한다. 바뀌기 전과 후에 같은 plan 을 쓴다.

   ```json
   [
     {
       "name": "posts-all-desktop",
       "path": "/posts",
       "viewport": "desktop",
       "colorScheme": "light"
     },
     {
       "name": "posts-food-mobile",
       "path": "/posts?category=food",
       "viewport": "mobile",
       "colorScheme": "light"
     }
   ]
   ```

2. **바뀐 후를 찍는다.** 이 브랜치에서 `pnpm build && pnpm start -p 3200` 으로 띄우고 찍는다.

   ```bash
   node scripts/capture-screens.mjs http://localhost:3200 plan.json <임시폴더>/after
   ```

3. **바뀌기 전을 찍는다.** base 브랜치를 별도 worktree 로 꺼내 같은 방법으로 다른 포트(3201)에 띄우고 찍는다. 바뀌기 전에 없던 화면이면 「전」 칸을 비운다.

   ```bash
   git worktree add <임시폴더>/base origin/main
   cd <임시폴더>/base && pnpm install && pnpm build && pnpm start -p 3201
   node scripts/capture-screens.mjs http://localhost:3201 plan.json <임시폴더>/before
   ```

   `capture-screens.mjs` 는 이 브랜치의 것을 쓴다. base 에는 아직 없을 수 있다.

4. **올린다.** 전·후 폴더를 각각 `pr-screenshots` 브랜치에 올리고 출력된 이미지 주소를 쓴다. 스크린샷은 코드 브랜치에 커밋하지 않는다.

   ```bash
   scripts/publish-screens.sh <임시폴더>/before pr/<브랜치 이름>/before
   scripts/publish-screens.sh <임시폴더>/after pr/<브랜치 이름>/after
   ```

5. **「화면」 절에 표로 넣는다.** 행 하나가 상태 하나다. 상태 이름은 조건을 말로 쓴다.

   ```markdown
   | 상태           | 전                                                     | 후                                                    |
   | -------------- | ------------------------------------------------------ | ----------------------------------------------------- |
   | 전체, 데스크톱 | <img src="…/before/posts-all-desktop.png" width="360"> | <img src="…/after/posts-all-desktop.png" width="360"> |
   ```

6. 띄운 서버와 worktree 를 정리한다.

## 제목

- 커밋 규칙과 같은 모양이다: `<type>: <무엇을 한다>` (예: `feat: 글 목록을 카테고리로 거른다`).
- type 은 `feat`·`fix`·`refactor`·`chore`·`ci`·`docs`·`test` 중 하나다.
- 무엇을 하는지만 쓴다. 이유와 방법은 본문에 쓴다.

## 문체

PR 본문은 형식 규칙을 맞추는 문서가 아니라, 동료가 휴대폰으로 1분 안에 읽고 판단하는 글이다. 규칙 목록을 지키는 데 신경 쓰지 말고, 아래 「이렇게 읽히는 글」처럼 읽히는지를 기준으로 쓴다.

- 해요체로 쓴다. "~합니다", "~한다"를 섞지 않는다.
- 결론을 먼저 쓴다. 각 절의 첫 문장만 읽어도 그 절의 요점을 안다.
- 짧은 문단과 불릿으로 쓴다. 표는 쓰지 않는다(「화면」 절의 전·후 표만 예외).
- 추상적인 설명 대신 실제 코드 한 줄을 보여 준다. "안전성이 높아져요"보다 "`list[0].id`가 빈 배열이면 터져요"가 빨리 읽힌다.

### 이렇게 읽히는 글

좋은 한국어 기술 글은 아래처럼 읽힌다. 문장이 짧고, 주장 바로 뒤에 근거가 오고, 독자가 겪을 장면으로 설명한다.

> 목록 화면에서 필터를 바꾸면 첫 페이지로 돌아가야 해요. 그런데 페이지 번호를 컴포넌트 안에 두면, 필터가 바뀐 걸 알 방법이 없어서 이전 페이지 번호가 그대로 남아요. 그래서 필터와 페이지를 URL 한곳에 두기로 했어요. 필터를 바꾸는 코드가 페이지도 같이 비우니, 따로 맞춰 줄 코드가 필요 없어요.

> 처음에는 응답을 그대로 화면에 넘겼어요. 문제는 서버가 금액을 문자열로 준다는 점이었어요. 화면마다 `Number()`로 바꾸다 보니, 한 곳에서 빠뜨리면 `"1000" + 500`이 `"1000500"`이 됐어요. 지금은 응답을 받는 곳 한 군데에서만 숫자로 바꿔요. 화면은 항상 숫자를 받는다고 믿고 쓰면 돼요.

> 이 변경으로 안 되는 것도 있어요. 오프라인에서 연 화면은 여전히 빈 목록을 보여 줘요. 캐시를 디스크에 남기면 풀 수 있지만, 로그아웃할 때 지우는 문제까지 같이 풀어야 해서 이번 PR에서는 다루지 않았어요.

이 글들의 공통점은 이렇다.

- 첫 문장이 결론이거나, 독자가 겪는 문제 장면이다.
- "그래서", "문제는", "지금은"처럼 생각의 흐름을 잇는 말로 문단이 이어진다.
- 하지 않은 것과 한계를 숨기지 않고, 왜 안 했는지 한 문장으로 적는다.

## 절마다 쓰는 법

- **무엇을 바꾸나**: 한두 문장. 무엇을 켜고 끄는지, 무엇을 더하고 빼는지를 쓴다. 코드를 안 고쳤으면 그것도 적는다.
- **왜**: 구체 예시로 쓴다. 이 변경이 없으면 어떤 코드가 어떻게 깨지는지 한 줄 코드로 보여 준다. 이유가 다른 변경이 섞여 있으면 문단을 나눈다.
- **리뷰어가 볼 곳**: 리뷰어가 정해야 할 것을 먼저 질문으로 쓴다. 그다음 바뀐 항목을 영향 정도로 묶는다(예: 고칠 곳이 많은 것 / 쓰는 코드가 있으면 걸리는 것 / 걸려도 금방 고치는 것). 각 줄에는 "무엇이 막히고, 어떤 코드가 걸리는지"를 예시 코드로 쓴다. 영향이 작은 항목은 한 줄로 묶는다.
- **확인**: 「확인함」과 「확인 못 함」으로 나눈다. 직접 돌려 본 사실(타입 에러 개수, 로컬·CI 결과)만 「확인함」에 쓴다. 숫자가 좋아도 그 숫자가 뜻하는 한계가 있으면(예: 코드가 적어서 에러가 0개) 「확인 못 함」에 적는다.

### 예시: tsconfig 엄격 옵션 PR(#20) 본문

```markdown
## 무엇을 바꾸나

`allowJs`를 끄고, `strict`에 들어 있지 않은 검사 옵션 10개를 켜요. 바뀌는 파일은 `tsconfig.json` 하나이고, 코드는 고치지 않았어요.

## 왜

`strict`를 켜도 `list[0].id`처럼 빈 배열이면 터지는 코드는 타입 검사를 통과해요. 이런 코드를 런타임이 아니라 컴파일 단계에서 잡으려고 옵션을 추가했어요. 지금은 코드가 적어서 켜는 비용이 거의 없지만, 기능 코드가 쌓인 뒤에 켜려면 고칠 곳이 수백 개로 늘어나요.

`allowJs`를 끈 이유는 따로 있어요. `.js` 파일이 섞이면 그 파일은 타입 검사를 받지 않아요. 지금 레포에 `.js` 소스가 없으니, 앞으로도 TS만 쓰도록 막아 두려는 거예요.

## 리뷰어가 볼 곳

먼저 정해 주세요.

- `exactOptionalPropertyTypes`가 과하지 않을까요? 아래 예시처럼 `undefined`를 넘기는 습관과 부딪히는 옵션이라, 불편하면 이것만 빼도 돼요.
- 일부러 뺀 옵션도 괜찮을까요?
  - `noPropertyAccessFromIndexSignature`: `process.env.NEXT_PUBLIC_API_BASE_URL`을 `process.env["..."]`로 바꿔야 하는데, Next 공식 문서는 점 접근을 써요.
  - `noUnusedLocals`, `noUnusedParameters`: oxlint가 이미 잡아요.

**고칠 곳이 많을 옵션**

- `noUncheckedIndexedAccess`: 배열·객체를 인덱스로 꺼내면 `undefined`일 수 있다고 봐요. `const first = list[0]; first.id` → `first`가 `undefined`일 수 있다는 에러가 나요.
- `exactOptionalPropertyTypes`: `name?: string`에 `undefined`를 직접 넣지 못해요. `<Avatar name={user.name} />`에서 `user.name`이 `string | undefined`면 걸려요. 키를 빼거나 타입에 `| undefined`를 적어야 해요.
- `verbatimModuleSyntax`: 타입만 가져올 때 `import type`을 써야 해요. `import { Post } from "./types"`처럼 타입을 값 import로 가져오면 걸려요.

**쓰는 코드가 있으면 걸리는 옵션**

- `erasableSyntaxOnly`: JS로 바꿀 때 지우기만 해서는 안 되는 TS 문법을 막아요. `enum Status { ... }`, `namespace`, `constructor(private id: string)` 같은 코드가 걸려요. `enum`은 유니온 타입으로 대신하면 돼요.
- `noUncheckedSideEffectImports`: `import "./global.css"`처럼 값 없이 가져오는 import도 경로를 확인해요. 경로를 잘못 쓰면 에러가 나요.
- `noImplicitOverride`: 클래스를 상속해서 메서드를 덮어쓸 때 `override`를 꼭 붙여야 해요. 클래스를 거의 쓰지 않으니 걸릴 일은 드물어요.

**걸려도 금방 고치는 옵션**

- `noImplicitReturns`, `noFallthroughCasesInSwitch`, `allowUnreachableCode: false`, `allowUnusedLabels: false`: 어떤 분기에서 `return`을 빠뜨린 함수, `break` 없이 다음 `case`로 넘어가는 `switch`, `return` 뒤에 남은 코드, 쓰지 않는 라벨을 막아요. 대부분 한 줄만 고치면 돼요.

## 확인

**확인함**

- 지금 코드에서 `pnpm typecheck` 타입 에러 0개
- 로컬 `lint`, `test`, `build` 통과
- CI `check`, `pr-title`, `assign-author` 통과

**확인 못 함**

- 기능 코드를 쓸 때 실제로 얼마나 걸리는지. 지금은 기능 코드가 거의 없어서 "에러 0개"는 깨질 코드가 아직 없다는 뜻에 가까워요.
- Vercel 프리뷰 빌드. GitHub 연동 승인을 기다리는 중이라, CI `build`로만 확인했어요.
```

## 보내기 전 점검

1. 각 절의 첫 문장만 읽어도 요점을 아는가?
2. 「왜」에 실제로 깨지는 코드 예시가 있는가?
3. 리뷰어가 정해야 할 것이 「리뷰어가 볼 곳」 맨 앞에 질문으로 있는가?
4. 확인하지 않은 것을 확인했다고 쓰지 않았는가?
5. 해요체가 아닌 문장, 표, 작업 과정 이야기("처음엔 A로 했다가")가 남아 있지 않은가?

하나라도 아니면 고친다.
