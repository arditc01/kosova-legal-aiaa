import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva("", {
  variants: { variant: { default: "primary", outline: "secondary", ghost: "textBtn" } },
  defaultVariants: { variant: "default" }
});
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean };
export function Button({ className, variant, asChild=false, ...props }: Props) {
  const Component = asChild ? Slot : "button";
  return <Component className={twMerge(clsx(buttonVariants({variant}), className))} {...props}/>;
}

