import React from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  width?: "default" | "narrow" | "full";
}

export function PageContainer({
  children,
  width = "default",
  className,
  ...props
}: PageContainerProps) {
  const widthStyles = {
    narrow: "max-w-4xl",
    default: "max-w-7xl",
    full: "max-w-full",
  };

  return (
    <div
      className={cn(
        "w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20",
        widthStyles[width],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
