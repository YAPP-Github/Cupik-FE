// @vitest-environment node
import { getQueryClient } from "./query-client";

describe("getQueryClient (서버)", () => {
  it("부를 때마다 새 클라이언트를 만들어 요청끼리 캐시를 나누지 않는다", () => {
    expect(getQueryClient()).not.toBe(getQueryClient());
  });
});
