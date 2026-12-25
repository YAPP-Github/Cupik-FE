// 서버에서 먼저 그려지면 Trigger 가 `render` 로 넘기는 글자(children)를 받지 못한다
"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { ChevronDownIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib";

const OPEN_ICON = <ChevronDownIcon />;

interface FilterChipProps extends Omit<ButtonPrimitive.Props, "className"> {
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
    <ButtonPrimitive
      data-slot="filter-chip"
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-0.5 rounded-sm pr-2 pl-3 text-label-5 whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
        selected
          ? "bg-grey-30 text-grey-100 hover:bg-grey-20"
          : "bg-grey-90 text-grey-50 hover:bg-grey-80",
      )}
      {...props}
    >
      {children}
      {icon}
    </ButtonPrimitive>
  );
}
