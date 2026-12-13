import { environmentManager, QueryClient } from "@tanstack/react-query";

// 서버 렌더 직후 클라이언트가 같은 데이터를 바로 다시 조회하지 않게 한다
const SERVER_RENDER_STALE_TIME_MS = 60 * 1000;

const createQueryClient = (): QueryClient =>
  new QueryClient({ defaultOptions: { queries: { staleTime: SERVER_RENDER_STALE_TIME_MS } } });

// 브라우저에서는 이 모듈이 처음 읽힐 때 하나만 만든다. 서버에서는 만들지 않는다
const BROWSER_QUERY_CLIENT = environmentManager.isServer() ? undefined : createQueryClient();

/**
 * 서버에서는 요청마다 새 QueryClient 를 만들어 사용자끼리 캐시가 섞이지 않게 한다.
 * 브라우저에서는 하나를 계속 쓴다. 첫 렌더가 Suspense 로 멈췄다가 다시 그려져도 캐시가 남아야 하기 때문이다.
 * TanStack Query 문서 「Advanced Server Rendering」의 getQueryClient 를 따른다.
 */
export function getQueryClient(): QueryClient {
  return BROWSER_QUERY_CLIENT ?? createQueryClient();
}
