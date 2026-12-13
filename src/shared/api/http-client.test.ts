// @vitest-environment node
import { z, ZodError } from "zod";

import { createHttpClient, HttpError } from "./http-client";

const BASE_URL = "https://api.cupik.test";

const postSchema = z.object({ id: z.string(), title: z.string() });

function mockFetchResponse(response: Response): ReturnType<typeof vi.fn> {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function createJsonResponse(responseBody: object, status = 200): Response {
  return new Response(JSON.stringify(responseBody), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createHttpClient", () => {
  it("undefined 인 쿼리 값은 빼고 주소를 만든다", async () => {
    const fetchMock = mockFetchResponse(createJsonResponse({ id: "1", title: "글" }));

    await createHttpClient(BASE_URL).get("/posts/1", postSchema, {
      query: { category: "food", cursor: undefined, size: 20 },
    });

    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
      "https://api.cupik.test/posts/1?category=food&size=20",
    );
  });

  it("baseUrl 의 접두 경로를 버리지 않고 그 뒤에 path 를 잇는다", async () => {
    const fetchMock = mockFetchResponse(createJsonResponse({ id: "1", title: "글" }));

    await createHttpClient("https://api.cupik.test/v1").get("/posts/1", postSchema);

    expect(String(fetchMock.mock.calls[0]?.[0])).toBe("https://api.cupik.test/v1/posts/1");
  });

  it("path 에 든 쿼리는 남기고 query 를 덧붙인다", async () => {
    const fetchMock = mockFetchResponse(createJsonResponse({ id: "1", title: "글" }));

    await createHttpClient(BASE_URL).get("/posts?draft=1", postSchema, {
      query: { category: "food" },
    });

    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
      "https://api.cupik.test/posts?draft=1&category=food",
    );
  });

  it("본문을 JSON 으로 보내고 Content-Type 을 붙인다", async () => {
    const fetchMock = mockFetchResponse(createJsonResponse({ id: "1", title: "글" }));

    await createHttpClient(BASE_URL).post("/posts", postSchema, { body: { title: "글" } });

    const requestInit = fetchMock.mock.calls[0]?.[1];
    expect(requestInit).toMatchObject({ method: "POST", body: JSON.stringify({ title: "글" }) });
    expect(requestInit.headers).toMatchObject({ "Content-Type": "application/json" });
  });

  it("2xx 가 아니면 상태 코드와 응답 본문을 담은 HttpError 를 던진다", async () => {
    mockFetchResponse(new Response("없는 글", { status: 404 }));

    const request = createHttpClient(BASE_URL).get("/posts/404", postSchema);

    await expect(request).rejects.toBeInstanceOf(HttpError);
    await expect(request).rejects.toMatchObject({ status: 404, responseText: "없는 글" });
  });

  it("응답이 스키마와 다르면 ZodError 를 던진다", async () => {
    mockFetchResponse(createJsonResponse({ id: 1 }));

    await expect(createHttpClient(BASE_URL).get("/posts/1", postSchema)).rejects.toBeInstanceOf(
      ZodError,
    );
  });

  it("204 응답은 본문을 읽지 않고 undefined 를 스키마에 넘긴다", async () => {
    mockFetchResponse(new Response(null, { status: 204 }));

    await expect(
      createHttpClient(BASE_URL).delete("/posts/1", z.undefined()),
    ).resolves.toBeUndefined();
  });
});
