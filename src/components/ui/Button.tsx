import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variantClasses = {
  primary:
    "bg-terracotta text-cream hover:bg-terracotta-dark active:bg-terracotta-dark font-medium tracking-wide",
  secondary:
    "bg-transparent border border-charcoal text-charcoal hover:bg-sand-dark active:bg-sand-dark font-medium tracking-wide",
  ghost:
    "bg-transparent text-charcoal-muted hover:text-charcoal hover:bg-sand-dark active:bg-sand-dark",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={[
          "inline-flex items-center justify-center gap-2 rounded transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed font-sans",
          sizeClasses[size],
          variantClasses[variant],
          className,
        ].join(" ")}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
