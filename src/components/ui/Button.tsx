import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button(props: ButtonProps | LinkButtonProps) {
  if ("href" in props && props.href) {
    const variant = props.variant ?? "secondary";

    return (
      <Link className={`button button-${variant}`} href={props.href}>
        {props.children}
      </Link>
    );
  }

  const { children, variant = "secondary", ...buttonProps } = props as ButtonProps;

  return (
    <button className={`button button-${variant}`} {...buttonProps}>
      {children}
    </button>
  );
}
