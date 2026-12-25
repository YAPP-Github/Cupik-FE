"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/lib";

import { Button } from "./button";

export function Dialog({ ...props }: DialogPrimitive.Root.Props): ReactNode {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props): ReactNode {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogPortal({ ...props }: DialogPrimitive.Portal.Props): ReactNode {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

export function DialogClose({ ...props }: DialogPrimitive.Close.Props): ReactNode {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props): ReactNode {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-overlay duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className,
      )}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
}): ReactNode {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] flex-col -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-popover text-label-5 text-popover-foreground duration-100 outline-none sm:max-w-110 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={<Button variant="ghost" className="absolute top-2.5 right-2.5" size="icon" />}
          >
            <XIcon className="size-8 stroke-[1.25] text-grey-40" />
            <span className="sr-only">닫기</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">): ReactNode {
  return (
    <div
      data-slot="dialog-header"
      className={cn("shrink-0 px-6 pt-4 pb-5", className)}
      {...props}
    />
  );
}

/** 내용이 화면보다 길면 이 영역만 스크롤된다. 제목과 버튼은 고정된다 */
export function DialogBody({ className, ...props }: ComponentProps<"div">): ReactNode {
  return (
    <div
      data-slot="dialog-body"
      className={cn("min-h-0 overflow-y-auto px-6 pt-1 pb-4", className)}
      {...props}
    />
  );
}

/** 버튼을 왼쪽부터 놓는다. 마지막 버튼이 주요 동작이고 남은 폭을 채운다 */
export function DialogFooter({ className, ...props }: ComponentProps<"div">): ReactNode {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex shrink-0 gap-3 border-t px-6 py-3.75 *:min-w-25 *:last:flex-1",
        className,
      )}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props): ReactNode {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("pr-8 text-heading-1", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props): ReactNode {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "leading-[1.4] text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
