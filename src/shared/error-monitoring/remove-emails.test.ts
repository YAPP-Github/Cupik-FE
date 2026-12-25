import { removeEmails } from "./remove-emails";

describe("removeEmails", () => {
  it.each([
    ["user@example.com 은 이미 가입했다", "[email] 은 이미 가입했다"],
    ["GET /users?email=user%40example.co.kr&page=1", "GET /users?email=[email]&page=1"],
    ["a.b+c@example.com, d@example.com", "[email], [email]"],
    ["@donghyun 을 찾을 수 없다", "@donghyun 을 찾을 수 없다"],
  ])("%s", (text, expected) => {
    expect(removeEmails(text)).toBe(expected);
  });
});
