"use client";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import React from "react";

const MotionLink = motion.create(Link);

type BaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

type ButtonProps = BaseProps & Omit<HTMLMotionProps<"button">, "onClick"> & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "onClick">;

export const Button = React.forwardRef<any, ButtonProps>(({
  className,
  variant = "primary",
  size = "md",
  href,
  onClick,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-[var(--radius-button)] shadow-sm hover:shadow-md cursor-pointer";

  const variants = {
    primary: "bg-[var(--color-primary)] text-white hover:opacity-90",
    secondary: "bg-[var(--color-secondary)] text-white hover:opacity-90",
    outline: "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
    ghost: "text-[var(--color-foreground)] hover:bg-black/5 shadow-none hover:shadow-none",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-8 text-base",
    lg: "h-14 px-10 text-lg",
  };

  const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    if (href.startsWith("/")) {
      return (
        <MotionLink
          href={href}
          ref={ref}
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className={combinedClassName}
          onClick={onClick as any}
          {...(props as any)}
        >
          {props.children}
        </MotionLink>
      );
    }
    return (
      <motion.a
        ref={ref}
        href={href}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={combinedClassName}
        onClick={onClick as any}
        {...(props as any)}
      >
        {props.children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={combinedClassName}
      onClick={onClick as any}
      {...(props as any)}
    >
      {props.children}
    </motion.button>
  );
});
Button.displayName = "Button";
