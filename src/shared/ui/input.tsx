import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib";

/** 화면이 좁으면 글자를 16px 로 키운다. 그보다 작으면 iOS Safari 가 입력창을 누를 때 화면을 확대한다 */
export function Input({ className, ...props }: ComponentProps<"input">): ReactNode {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-sm bg-grey-90 px-3 text-base font-semibold text-foreground transition-shadow outline-none placeholder:font-medium placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-destructive md:text-label-6",
        className,
      )}
      {...props}
    />
  );
}
