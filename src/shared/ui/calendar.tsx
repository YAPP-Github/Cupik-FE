"use client";

import { format } from "date-fns";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  type ChevronProps,
  DayButton,
  DayPicker,
  type DayPickerProps,
  getDefaultClassNames,
} from "react-day-picker";
import { ko } from "react-day-picker/locale";

import { cn } from "@/shared/lib";

import { buttonVariants } from "./button";
import { ChevronLeftTinyIcon, ChevronRightTinyIcon } from "./icons";

export function Calendar({
  className,
  classNames,
  locale = ko,
  formatters,
  components,
  ...props
}: DayPickerProps): ReactNode {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      data-slot="calendar"
      className={cn("bg-popover", className)}
      locale={locale}
      formatters={{
        formatCaption: (month) => format(month, "yyyy년 M월"),
        ...formatters,
      }}
      classNames={{
        root: cn("w-73 max-w-full", defaultClassNames.root),
        months: cn("relative flex flex-col gap-4", defaultClassNames.months),
        month: cn("flex w-full flex-col gap-3", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 mx-auto flex h-6 w-36 items-center justify-between",
          defaultClassNames.nav,
        ),
        button_previous: cn(NAV_BUTTON_CLASS, defaultClassNames.button_previous),
        button_next: cn(NAV_BUTTON_CLASS, defaultClassNames.button_next),
        month_caption: cn(
          "flex h-6 w-full items-center justify-center",
          defaultClassNames.month_caption,
        ),
        caption_label: cn("text-heading-3 select-none", defaultClassNames.caption_label),
        month_grid: cn("border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex justify-between px-2.5", defaultClassNames.weekdays),
        weekday: cn(
          "w-8 p-0 text-label-7 text-muted-foreground select-none",
          defaultClassNames.weekday,
        ),
        week: cn("mt-1.5 flex justify-between px-2.5", defaultClassNames.week),
        day: cn("size-8 p-0 select-none", defaultClassNames.day),
        disabled: cn("opacity-50", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{ Chevron: CalendarChevron, DayButton: CalendarDayButton, ...components }}
      {...props}
    />
  );
}

const NAV_BUTTON_CLASS = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-6 rounded-full aria-disabled:opacity-50",
);

function CalendarChevron({ orientation }: ChevronProps): ReactElement {
  return (
    <span className="rounded-full bg-opacity-25 text-grey-100">
      {orientation === "left" ? <ChevronLeftTinyIcon /> : <ChevronRightTinyIcon />}
    </span>
  );
}

function CalendarDayButton({
  className,
  modifiers,
  ...props
}: ComponentProps<typeof DayButton>): ReactElement {
  return (
    <DayButton
      modifiers={modifiers}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        // 고를 수 없는 날은 칸이 이미 흐리다. 버튼까지 흐려지면 두 번 겹친다
        "rounded-sm text-label-5 disabled:opacity-100",
        "data-[range-middle=true]:bg-primary-normal",
        "data-[range-start=true]:bg-grey-20 data-[range-start=true]:text-grey-100",
        "data-[range-end=true]:bg-grey-20 data-[range-end=true]:text-grey-100",
        "data-[selected-single=true]:bg-grey-20 data-[selected-single=true]:text-grey-100",
        className,
      )}
      {...props}
    />
  );
}
