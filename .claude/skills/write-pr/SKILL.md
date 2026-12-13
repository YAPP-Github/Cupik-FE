---
name: write-pr
description: Cupik-FE 에 PR 을 올리거나 PR 본문을 고칠 때 쓴다. 브랜치 변경을 읽고 .github/pull_request_template.md 의 절에 맞춰, 리뷰어가 처음 읽고 바로 판단할 수 있는 쉬운 한국어 본문(ISO 24495 쉬운 언어 원칙)을 쓴 뒤 gh 로 PR 을 만든다. "PR 올려", "PR 만들어", "PR 본문 써", "피알" 같은 요청에서 쓴다.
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
3. 아래 「쓰는 규칙」과 「빼는 것」으로 한 번 다듬는다.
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

## 쓰는 규칙

- **첫 절 첫 문장에 결론을 쓴다.** 배경부터 쌓지 않는다.
- 한 문장에 생각 하나만 담는다. 쉼표로 세 덩어리 이상 이어지면 나눈다.
- 같은 대상은 끝까지 같은 이름으로 부른다. 코드 식별자는 `백틱`으로 원어 그대로 쓴다.
- 쉬운 말을 쓴다. 번역투("~를 통해", "~하는 것이 가능하다")를 쓰지 않는다.
- 목록은 항목이 대등할 때만, 표는 두 기준 이상으로 비교할 때만 쓴다.
- 「확인」 절은 직접 확인한 것과 확인하지 못한 것을 나눠 쓴다. 확인하지 않은 것을 확인했다고 쓰지 않는다.
- 결정이 필요한 곳(설계 선택, 되돌리기 어려운 변경, 일부러 남긴 한계)은 「리뷰어가 볼 곳」에 이유와 함께 쓴다.

## 빼는 것

- 작업 과정 이야기("처음엔 A 로 했다가 B 로 바꿨다"). 리뷰어에게 필요한 건 결과와 이유다. 버린 대안은 리뷰어가 물을 만한 것만 한 줄로 남긴다.
- 파일마다 무엇을 바꿨는지 나열하기. diff 가 보여 준다. 파일은 리뷰어가 볼 곳을 가리킬 때만 쓴다.
- CI 가 확인하는 것(lint·typecheck·test·build 통과). CI 결과가 PR 에 이미 보인다.
- 홍보성 형용사, 일반론, "이 PR 은 ~ 입니다" 같은 머리말.

## 보내기 전 점검

1. 첫 문장만 읽어도 이 PR 이 무엇을 하는지 아는가?
2. 리뷰어가 판단해야 할 것이 「리뷰어가 볼 곳」에 다 있는가?
3. 확인하지 않은 것을 확인했다고 쓰지 않았는가?
4. 지워도 리뷰어가 아쉽지 않은 문장이 남아 있지 않은가?

하나라도 아니면 고친다.
