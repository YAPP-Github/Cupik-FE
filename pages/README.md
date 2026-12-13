# pages (비워 둔다)

이 폴더는 비워 둔다. 지우지 않는다.

Next.js 는 루트에 `pages/` 가 없으면 `src/pages/` 를 Pages Router 라우트로 읽는다.
이 레포의 `src/pages/` 는 FSD 의 pages 레이어(화면 slice)라서 라우트로 읽히면 안 된다.
루트에 이 폴더가 있으면 Next.js 는 `src/pages/` 를 보지 않는다.

라우트는 루트 `app/` 에 둔다. `app/**/page.tsx` 는 `src/pages/<화면>` 의 컴포넌트를 다시 내보내기만 한다.
