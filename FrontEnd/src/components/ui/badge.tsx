import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

/**
 * Simple Badge component. You can pass additional classes with className.
 * Variant "outline" gives a white bg with border; "default" gives a soft bg.
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, children, variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center rounded-full px-3 py-0.5 text-sm font-semibold";
    const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
      default: "bg-gray-100 text-gray-800",
      outline: "bg-white border border-gray-200 text-gray-800",
    };

    return (
      <span ref={ref} className={cn(base, variants[variant], className)} {...props}>
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";
