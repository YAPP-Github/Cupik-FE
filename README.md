# Cupik-FE

Next.js(App Router) + FSD 구조의 프론트엔드다.

## 시작하기

1. Node 22.18 이상과 pnpm 을 쓴다. Node 버전은 `.nvmrc`, pnpm 버전은 `package.json` 의 `packageManager` 를 따른다.

   ```bash
   corepack enable
   ```

2. 코드 습관 lint 패키지(`@donghyun1998/oxlint-preset`)가 GitHub Packages 비공개 패키지라 토큰이 필요하다.
   GitHub 에서 `read:packages` 권한의 classic 토큰을 만들어 `~/.npmrc` 에 넣는다. 토큰은 레포에 커밋하지 않는다.

   ```bash
   echo "//npm.pkg.github.com/:_authToken=<토큰>" >> ~/.npmrc
   ```

3. 설치하고 개발 서버를 켠다.

   ```bash
   pnpm install
   pnpm dev
   ```

## 명령

| 명령             | 하는 일                                                   |
| ---------------- | --------------------------------------------------------- |
| `pnpm dev`       | 개발 서버                                                 |
| `pnpm build`     | 운영 빌드                                                 |
| `pnpm lint`      | oxlint·하네스·Steiger·라우트 파일·포맷 검사를 모두 돌린다 |
| `pnpm format`    | oxfmt 로 코드 모양을 맞춘다                               |
| `pnpm test`      | vitest 로 테스트를 돌린다                                 |
| `pnpm typecheck` | 라우트 타입을 만든 뒤 tsc 로 타입 검사                    |

커밋 메시지와 PR 제목은 `<type>: <무엇을 한다>` 형식이다(`feat`·`fix`·`refactor`·`chore`·`docs`·`ci` 여섯 개, `commitlint.config.mjs`). squash 머지라 PR 제목이 `main` 의 커밋 메시지가 된다.

커밋할 때 `pnpm typecheck`·`pnpm lint`, push 할 때 `pnpm typecheck`·`pnpm test`·`pnpm build` 가 husky 훅으로 돈다.

## 폴더 구조

- `app/`: Next.js 라우트만 둔다. `page.tsx` 는 URL 값을 꺼내 `src/pages/<화면>` 에 넘기기만 한다.
- `pages/`: 비워 둔다. Next.js 가 `src/pages` 를 Pages Router 로 읽지 않게 막는다.
- `src/`: FSD 레이어(`app`·`pages`·`features`·`entities`·`shared`). 위에서 아래로만 import 한다.

## 에러 수집

Vercel 배포에서 난 브라우저·서버 에러를 Sentry 로 보낸다. 로컬과 CI 에서는 보내지 않는다.

| Sentry environment | 배포                        |
| ------------------ | --------------------------- |
| `production`       | `production` 브랜치         |
| `develop`          | `main` 자동 배포(cupik-dev) |
| `preview`          | 그 밖의 브랜치              |

- 화면의 에러 경계는 `@/shared/error-monitoring` 의 `ErrorBoundary` 를 쓴다. 받은 에러를 Sentry 로 보내는 코드가 들어 있다.
- `error.tsx` 를 만들면 화면 컴포넌트에서 `@/shared/error-monitoring` 의 `useErrorReport(error)` 를 부른다. 부르지 않으면 그 화면이 받은 에러는 Sentry 로 가지 않는다.
- 쿠키, 인증 헤더, 이메일, IP, 요청 본문은 보내지 않는다. 보내는 항목은 `src/shared/error-monitoring/sentry-options.ts` 에서 정한다.
- 필요한 환경 변수는 `.env.example` 에 있다.

## 코드 리뷰 봇

PR 을 올리면 CI 가 끝난 뒤 리뷰 봇이 한 번 리뷰한다. medium 이상 지적만 인라인 코멘트로 달고, 사소한 지적과 "Approve 가능" 판단은 Actions 실행 요약에 남긴다.

- 다시 리뷰받으려면 PR 대화에 `@claude` 를 쓴다. 이미 리뷰했으면 그 뒤 커밋만 본다.
- draft PR 은 리뷰 요청 상태로 바꾼 뒤에 리뷰한다.
- 포크에서 온 PR 은 리뷰하지 않는다.
