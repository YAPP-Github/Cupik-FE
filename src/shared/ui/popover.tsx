"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib";

import { Button } from "./button";
import { CloseIcon } from "./icons";
import {
  POPUP_BODY_CLASS,
  POPUP_CLOSE_CLASS,
  POPUP_FOOTER_CLASS,
  POPUP_TITLE_CLASS,
} from "./popup-classes";

export function Popover({ ...props }: PopoverPrimitive.Root.Props): ReactNode {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props): ReactNode {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverClose({ ...props }: PopoverPrimitive.Close.Props): ReactNode {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

/** 닫으면 내용이 언마운트된다. 적용하기 전의 임시 값을 안쪽 컴포넌트의 state 로 두면 다시 열 때 초기화된다 */
export function PopoverContent({
  className,
  children,
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >): ReactNode {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        className="isolate z-50"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={16}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "relative flex max-h-(--available-height) w-85 max-w-(--available-width) flex-col rounded-2xl bg-popover text-label-5 text-popover-foreground shadow-popover duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
            className,
          )}
          {...props}
        >
          {children}
          <PopoverPrimitive.Close
            data-slot="popover-close"
            render={<Button variant="ghost" size="icon" className={POPUP_CLOSE_CLASS} />}
          >
            <CloseIcon />
            <span className="sr-only">닫기</span>
          </PopoverPrimitive.Close>
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props): ReactNode {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn(POPUP_TITLE_CLASS, className)}
      {...props}
    />
  );
}

export function PopoverBody({ className, ...props }: ComponentProps<"div">): ReactNode {
  return <div data-slot="popover-body" className={cn(POPUP_BODY_CLASS, className)} {...props} />;
}

export function PopoverFooter({ className, ...props }: ComponentProps<"div">): ReactNode {
  return (
    <div data-slot="popover-footer" className={cn(POPUP_FOOTER_CLASS, className)} {...props} />
  );
}
