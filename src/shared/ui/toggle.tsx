"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib";

export const toggleVariants = cva(
  "group/toggle inline-flex shrink-0 items-center justify-center rounded-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        chip: "h-7.5 bg-grey-90 px-3 text-label-5 text-grey-50 not-aria-pressed:hover:bg-grey-80 aria-pressed:bg-grey-30 aria-pressed:text-grey-100 aria-pressed:hover:bg-grey-20",
        /** 모양을 쓰는 곳이 정한다 */
        plain: "",
      },
    },
    defaultVariants: { variant: "chip" },
  },
);

export function Toggle({
  className,
  variant,
  ...props
}: TogglePrimitive.Props<string> & VariantProps<typeof toggleVariants>): ReactNode {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant }), className)}
      {...props}
    />
  );
}
