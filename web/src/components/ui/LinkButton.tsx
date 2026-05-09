import { type AnchorHTMLAttributes, type ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./Button";
import type { VariantProps } from "class-variance-authority";

export interface LinkButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

/**
 * Anchor styled as a Button. Used for WhatsApp deep-links and external CTAs.
 * For internal Next.js routing, use <Link> with this className.
 */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </a>
  )
);
LinkButton.displayName = "LinkButton";
