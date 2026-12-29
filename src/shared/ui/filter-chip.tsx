// 서버에서 먼저 그려지면 Trigger 가 `render` 로 넘기는 글자(children)를 받지 못한다
"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib";

import { Button } from "./button";
import { ChevronDownSmallIcon } from "./icons";

const OPEN_ICON = <ChevronDownSmallIcon />;

interface FilterChipProps extends Omit<
  ComponentProps<typeof Button>,
  "className" | "variant" | "size"
> {
  /** 이 필터에 고른 값이 있는지. 필터 창이 열렸는지가 아니다 */
  selected: boolean;
  /** 글자 오른쪽 아이콘. 전체 필터를 여는 칩만 다른 아이콘을 쓴다 */
  icon?: ReactNode;
}

/** 필터 창을 여는 칩. Popover·Dialog 의 Trigger 에 `render` 로 넘겨 쓴다 */
export function FilterChip({
  selected,
  icon = OPEN_ICON,
  children,
  ...props
}: FilterChipProps): ReactNode {
  return (
    <Button
      data-slot="filter-chip"
      size="sm"
      className={cn(
        "gap-0.5 rounded-sm pr-2",
        selected
          ? "bg-grey-30 text-grey-100 hover:bg-grey-20"
          : "bg-grey-90 text-grey-50 hover:bg-grey-80",
      )}
      {...props}
    >
      {children}
      {icon}
    </Button>
  );
}
