import * as React from "react";
import { cn } from "../../lib/utils";

export const Button = ({ className, variant = "default", ...props }) => {
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      className={cn(
        "px-4 py-2 rounded-xl font-medium transition",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
