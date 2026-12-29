import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Spinner from "./spinner";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "rounded-xl bg-brand-solid text-brand-fg hover:bg-brand-solid-hover hover:shadow-sm",
        destructive:
          "rounded-xl border border-destructive bg-destructive text-destructive-foreground hover:opacity-90 hover:shadow-sm",
        outline:
          "rounded-xl border border-input bg-background text-foreground hover:bg-surface-hover",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-surface-strong",
        github:
          "rounded-xl border border-border bg-surface text-foreground hover:bg-surface-muted hover:shadow-sm",
        white:
          "rounded-xl border border-border bg-card text-foreground hover:bg-surface-hover hover:shadow-sm",
        authgroup:
          "rounded-full bg-surface text-ink-secondary hover:bg-surface-hover hover:text-foreground",
        icon: "rounded-full bg-secondary text-secondary-foreground hover:bg-surface-hover",
        ghost: "rounded-lg text-foreground hover:bg-surface-hover",
        link: "text-brand underline-offset-4 hover:text-brand-hover hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {children}
            {isLoading && <Spinner />}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
