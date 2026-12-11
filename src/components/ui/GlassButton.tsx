"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export type GlassButtonVariant = "cobalt" | "frosted" | "subtle";
export type GlassButtonSize = "sm" | "md" | "lg";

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
    "glass-cobalt text-white hover:border-blue-300/70 hover:shadow-[0_0_34px_rgba(37,99,235,0.48),inset_0_1px_0_rgba(255,255,255,0.4)]",
  frosted:
    "glass-surface text-[#F5F5F7] hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_28px_rgba(59,130,246,0.28),inset_0_1px_0_rgba(255,255,255,0.34)]",
  subtle:
    "bg-white/[0.04] backdrop-blur-xl border border-white/12 text-zinc-200 hover:bg-white/[0.09] hover:text-white hover:border-white/25",
};

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs gap-1.5 rounded-full",
  md: "px-5 py-2.5 text-sm gap-2 rounded-full",
  lg: "px-6 py-3.5 text-sm sm:text-base gap-2.5 rounded-full",
};

export function GlassButton(props: GlassButtonProps) {
  const variant = props.variant ?? "frosted";
  const size = props.size ?? "md";
  const baseClass = `group relative inline-flex items-center justify-center font-medium tracking-tight overflow-hidden select-none transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${props.className ?? ""}`;

  const sheen = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <motion.a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          whileHover={{ scale: 1.025, y: -1 }}
          whileTap={{ scale: 0.975 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className={baseClass}
        >
          {sheen}
          <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
        </motion.a>
      );
    }

    return (
      <Link href={props.href} passHref legacyBehavior>
        <motion.a
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          whileHover={{ scale: 1.025, y: -1 }}
          whileTap={{ scale: 0.975 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className={baseClass}
        >
          {sheen}
          <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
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
      whileHover={{ scale: props.disabled ? 1 : 1.025, y: props.disabled ? 0 : -1 }}
      whileTap={{ scale: props.disabled ? 1 : 0.975 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={`${baseClass} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {sheen}
      <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
    </motion.button>
  );
}
