"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export type GlassButtonVariant = "cobalt" | "dark" | "outline" | "frosted" | "subtle";
export type GlassButtonSize = "xs" | "sm" | "md" | "lg";

interface SharedProps {
  children: React.ReactNode;
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  className?: string;
  ariaLabel?: string;
}

type ButtonModeProps = SharedProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

type LinkModeProps = SharedProps & {
  href: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export type GlassButtonProps = ButtonModeProps | LinkModeProps;

const VARIANT_CLASSES: Record<GlassButtonVariant, string> = {
  cobalt:
    "bg-[#0071E3] text-white border border-[#0071E3] hover:bg-[#0077ED] hover:border-[#0077ED]",
  dark:
    "bg-[#18181B] text-white border border-[#18181B] hover:bg-[#27272A] hover:border-[#27272A]",
  outline:
    "bg-transparent text-[#0071E3] border border-[#0071E3] hover:bg-[#0071E3] hover:text-white",
  frosted:
    "bg-[#FFFFFF] text-[#1D1D1F] border border-black/[0.11] hover:bg-[#F5F5F7] hover:border-black/[0.18]",
  subtle:
    "bg-[#F5F5F7] text-[#1D1D1F] border border-transparent hover:bg-[#EBEBF0]",
};

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  xs: "h-7 px-3 text-[12px] gap-1.5 rounded-full",
  sm: "h-9 px-4 text-[13px] gap-1.5 rounded-full",
  md: "h-9 px-4 text-[13px] gap-2 rounded-full",
  lg: "h-10 px-5 text-[14px] gap-2 rounded-full",
};

export function GlassButton(props: GlassButtonProps) {
  const variant = props.variant ?? "frosted";
  const size = props.size ?? "md";
  const baseClass = `inline-flex items-center justify-center font-medium tracking-tight select-none transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]/40 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${props.className ?? ""}`;

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <motion.a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className={baseClass}
        >
          {props.children}
        </motion.a>
      );
    }

    return (
      <Link href={props.href} passHref legacyBehavior>
        <motion.a
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className={baseClass}
        >
          {props.children}
        </motion.a>
      </Link>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      onClick={props.onClick}
      whileTap={{ scale: props.disabled ? 1 : 0.98 }}
      transition={{ duration: 0.15 }}
      className={`${baseClass} disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
    >
      {props.children}
    </motion.button>
  );
}
