import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/**
 * Site container (spec §2.3): max-w-7xl, px 20 / 32 (md) / 48 (lg). 1184px content at 1440.
 * @example <Container className="grid lg:grid-cols-12 lg:gap-8">…</Container>
 */
export function Container<T extends ElementType = "div">({ as, className, ...props }: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={cn("mx-auto w-full max-w-7xl px-5 md:px-8 lg:px-12", className)} {...props} />;
}
