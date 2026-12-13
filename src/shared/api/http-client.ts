import ky from "ky";

/**
 * 백엔드를 부르는 ky 인스턴스. 응답은 `.json(schema)` 로 zod 스키마 검증과 함께 읽는다.
 *   api.get(`posts/${postId}`).json(postSchema)
 * 2xx 가 아니면 HTTPError, 응답이 스키마와 다르면 SchemaValidationError 를 던지고, Suspense·ErrorBoundary 경계가 받는다.
 * Next.js 의 fetch 옵션(next: { revalidate, tags })은 ky 가 그대로 fetch 에 넘긴다.
 */
export const api = ky.create({ prefix: process.env.NEXT_PUBLIC_API_BASE_URL });
