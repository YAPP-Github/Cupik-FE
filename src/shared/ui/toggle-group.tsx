"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib";

import { toggleVariants } from "./toggle";

export function ToggleGroup<Value extends string>({
  className,
  ...props
}: ToggleGroupPrimitive.Props<Value>): ReactNode {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

export function ToggleGroupItem<Value extends string>({
  className,
  variant,
  ...props
}: TogglePrimitive.Props<Value> & VariantProps<typeof toggleVariants>): ReactNode {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={cn(toggleVariants({ variant }), "focus-visible:z-10", className)}
      {...props}
    />
  );
}
