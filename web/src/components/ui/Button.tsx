import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-60 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-wine text-cream hover:bg-wine-deep hover:shadow-elev hover:-translate-y-0.5",
        secondary:
          "bg-cream-warm text-wine ring-1 ring-wine/20 hover:bg-rose-soft hover:ring-rose hover:-translate-y-0.5",
        ghost: "text-ink hover:text-wine",
        gold: "bg-gold text-wine-deep hover:bg-gold-soft hover:-translate-y-0.5 hover:shadow-elev",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#1ea952] hover:shadow-elev hover:-translate-y-0.5",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-sm tracking-wide uppercase",
        lg: "px-8 py-4 text-base tracking-wide uppercase",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  )
);
Button.displayName = "Button";

export { buttonVariants };
