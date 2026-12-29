import { readFileSync } from "node:fs";

import { cn } from "./cn";

describe("cn", () => {
  it("타이포 토큰끼리 겹치면 뒤에 쓴 것만 남긴다", () => {
    expect(cn("text-label-5", "text-heading-1")).toBe("text-heading-1");
  });

  it("globals.css 의 타이포 토큰은 모두 글자 색과 함께 써도 남는다", () => {
    const typographyClasses = [
      ...readFileSync("app/globals.css", "utf8").matchAll(/^\s*--(text-[a-z]+-\d+):/gm),
    ].map(([, className]) => className);

    expect(typographyClasses).not.toHaveLength(0);
    expect(
      typographyClasses.filter(
        (className) => !cn(className, "text-primary-foreground").includes(`${className} `),
      ),
    ).toEqual([]);
  });
});
