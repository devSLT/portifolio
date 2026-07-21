import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({ id, children, className, containerClassName }: Props) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-12 sm:py-16 md:py-20", className)}
    >
      <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
