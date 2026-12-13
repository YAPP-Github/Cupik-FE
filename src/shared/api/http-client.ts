import { filter, map, pipe, toArray } from "@fxts/core";
import type { ZodType } from "zod";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type QueryParamValue = string | number | boolean;

const NO_CONTENT_STATUS = 204;

interface HttpRequestOptions {
  /** URL 쿼리. undefined 인 값은 빼고 보낸다 */
  query?: Record<string, QueryParamValue | undefined>;
  /** JSON 으로 보낼 본문 */
  body?: object;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

type HttpRequest = <Response>(
  path: string,
  responseSchema: ZodType<Response>,
  options?: HttpRequestOptions,
) => Promise<Response>;

export interface HttpClient {
  get: HttpRequest;
  post: HttpRequest;
  put: HttpRequest;
  patch: HttpRequest;
  delete: HttpRequest;
}

/**
 * 서버가 2xx 가 아닌 상태로 응답했다. 호출부가 다루지 않고 Suspense·ErrorBoundary 경계가 받으므로 throw 한다.
 * 화면에서 상태별로 다르게 보여야 하면 경계의 fallback 에서 status 로 가른다.
 */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly url: string,
    readonly responseText: string,
  ) {
    super(`HTTP ${status}: ${url}`);
    this.name = "HttpError";
  }
}

/**
 * 백엔드를 부르는 fetch 클라이언트를 만든다. 주소는 만들 때, 경로와 응답 스키마는 부를 때 받는다.
 * baseUrl 에 접두 경로(`https://api.cupik.com/v1`)가 있어도 path 를 그 뒤에 잇는다.
 * 응답은 그 자리에서 zod 스키마로 읽어서, 호출부는 검증된 타입만 받는다. 스키마와 다르면 ZodError 를 던진다.
 */
export function createHttpClient(baseUrl: string): HttpClient {
  const requestWith =
    (method: HttpMethod): HttpRequest =>
    async (path, responseSchema, { query, body, headers, signal } = {}) => {
      const url = toRequestUrl(baseUrl, path, query);
      const response = await fetch(url, {
        method,
        headers: {
          Accept: "application/json",
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
          ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
      });
      if (!response.ok) throw new HttpError(response.status, url.href, await response.text());
      // 본문이 없는 응답(204)은 undefined 를 스키마에 넘긴다. 응답이 없는 API 는 z.undefined() 로 받는다
      return responseSchema.parse(
        response.status === NO_CONTENT_STATUS ? undefined : await response.json(),
      );
    };

  return {
    get: requestWith("GET"),
    post: requestWith("POST"),
    put: requestWith("PUT"),
    patch: requestWith("PATCH"),
    delete: requestWith("DELETE"),
  };
}

/**
 * baseUrl 뒤에 path 를 잇고 쿼리를 붙인다.
 * new URL("/posts", "https://host/v1") 은 앞 / 때문에 /v1 을 버리므로, baseUrl 은 / 로 끝나게 하고 path 의 앞 / 는 뗀다.
 * path 에 이미 든 쿼리는 남기고 query 를 덧붙인다.
 */
function toRequestUrl(baseUrl: string, path: string, query: HttpRequestOptions["query"]): URL {
  const url = new URL(path.replace(/^\//, ""), baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  url.search = new URLSearchParams([...url.searchParams, ...toSearchParams(query)]).toString();
  return url;
}

/** undefined 인 쿼리 값은 뺀다 */
function toSearchParams(query: HttpRequestOptions["query"]): URLSearchParams {
  return new URLSearchParams(
    pipe(
      Object.entries(query ?? {}),
      filter((queryEntry): queryEntry is [string, QueryParamValue] => queryEntry[1] !== undefined),
      map(([queryKey, queryParamValue]) => [queryKey, String(queryParamValue)]),
      toArray,
    ),
  );
}
