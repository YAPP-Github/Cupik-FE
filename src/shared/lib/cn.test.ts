import { cn } from "./cn";

describe("cn", () => {
  it("타이포 토큰과 글자 색을 함께 쓰면 둘 다 남긴다", () => {
    expect(cn("text-label-5 text-primary-foreground")).toBe("text-label-5 text-primary-foreground");
  });

  it("타이포 토큰끼리 겹치면 뒤에 쓴 것만 남긴다", () => {
    expect(cn("text-label-5", "text-heading-1")).toBe("text-heading-1");
  });
});
