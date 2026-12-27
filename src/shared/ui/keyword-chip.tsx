import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib";

import { Button } from "./button";
import { CloseSmallIcon } from "./icons";

interface KeywordChipProps extends Omit<
  ComponentProps<typeof Button>,
  "className" | "variant" | "size"
> {
  /** 고른 키워드인지. 고른 키워드는 누르면 빠지므로 닫기 아이콘이 붙는다 */
  selected: boolean;
}

export function KeywordChip({ selected, children, ...props }: KeywordChipProps): ReactNode {
  return (
    <Button
      data-slot="keyword-chip"
      size="sm"
      className={cn(
        "h-8 gap-0.5 rounded-full",
        selected
          ? "bg-grey-30 pr-2 text-grey-100 hover:bg-grey-20"
          : "bg-grey-90 text-grey-50 hover:bg-grey-80",
      )}
      {...props}
    >
      {children}
      {selected && (
        <>
          <CloseSmallIcon className="text-grey-60" />
          <span className="sr-only">빼기</span>
        </>
      )}
    </Button>
  );
}
