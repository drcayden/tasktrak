import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "../../../lib/utils/cn";

const getFGColor = (value: number | null | undefined) => {
  if (!value) return "bg-primary";
  if (value < 85) return "bg-emerald-700";
  if (value < 100) return "bg-amber-600";
  return "bg-red-700 shake";
};

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-3 w-full overflow-hidden rounded-full bg-primary/20",
      className,
    )}
    {...props}>
    <ProgressPrimitive.Indicator
      className={`h-full w-full flex-1 transition-all bg-stripes ${getFGColor(
        value,
      )}`}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));

Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };

// 0 -> 10 days
// days 80% -- emerald-600
// days 100% -- amber-700
// days 1005+ -- red-700
