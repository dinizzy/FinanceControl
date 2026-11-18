import * as React from "react";

function Input({ className = "", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={`h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}

export { Input };
