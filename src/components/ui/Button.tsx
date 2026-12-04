"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { en } from "@/content/en";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "arrow";
export type ButtonTone = "light" | "dark";
export type ButtonSize = "md" | "sm";

type BaseProps = {
  variant?: ButtonVariant;
  /** Surface the button sits on: "dark" for ginger / forest / charcoal (spec §3.6). */
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Leading icon element, e.g. `<Mail aria-hidden />`. Pass an element, not a component. */
  icon?: ReactNode;
  /** Trailing ArrowRight that nudges on hover. Default: true for "arrow", false otherwise. */
  trailingArrow?: boolean;
  /** Replace the trailing arrow with a spinner, set aria-busy and disable. */
  loading?: boolean;
  /** Label while loading (e.g. `en.contact.form.sending`). Defaults to the children. */
  loadingLabel?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

/** Props that motion redefines; omitted so native attrs and motion props never clash. */
type MotionConflicts =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "style";

export type ButtonAsLinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, MotionConflicts | keyof BaseProps> & {
    href: string;
    /** For same-page links: CSS selector focused after the smooth scroll (e.g. "#fullName"). */
    focusTarget?: string;
    /** Open in a new tab with rel="noopener noreferrer". */
    external?: boolean;
  };

export type ButtonAsButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflicts | keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const sizes: Record<ButtonSize, string> = {
  md: "h-13 px-7",
  sm: "h-11 px-5",
};

const filledBase =
  "relative isolate overflow-hidden rounded-full text-button " +
  // ::after overlay deepens the fill on hover without a new hex (spec §3.6).
  "after:absolute after:inset-0 after:-z-10 after:rounded-full after:bg-charcoal/12 after:opacity-0 " +
  "after:transition-opacity after:duration-200 hover:after:opacity-100";

const variantClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    light: cn(filledBase, "bg-ginger text-white"),
    dark: cn(filledBase, "bg-white text-ginger"),
  },
  secondary: {
    light: cn(filledBase, "bg-forest text-cream"),
    dark: cn(filledBase, "bg-cream text-forest"),
  },
  ghost: {
    light:
      "rounded-full text-button border-[1.5px] border-charcoal/30 text-charcoal transition-colors duration-200 hover:border-charcoal hover:bg-charcoal/4",
    dark: "rounded-full text-button border-[1.5px] border-white/70 text-white transition-colors duration-200 hover:border-white hover:bg-white/10",
  },
  arrow: {
    light: "min-h-11 text-button text-charcoal",
    dark: "min-h-11 text-button text-cream",
  },
};

/** Underline lives on the label span (decorations do not reliably reach flex items). */
const arrowLabel: Record<ButtonTone, string> = {
  light:
    "underline decoration-charcoal/25 decoration-1 underline-offset-6 transition-colors duration-200 group-hover:decoration-ginger group-hover:decoration-[1.5px]",
  dark: "underline decoration-cream/30 decoration-1 underline-offset-6 transition-colors duration-200 group-hover:decoration-cream group-hover:decoration-[1.5px]",
};

const arrowColor: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: { light: "", dark: "" },
  secondary: { light: "", dark: "" },
  ghost: { light: "", dark: "" },
  arrow: { light: "text-ginger", dark: "text-beige" },
};

const focusRing: Record<ButtonTone, string> = {
  light: "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-forest",
  dark: "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream",
};

/** Press motion for the whole button; the arrow child inherits the "hover" variant. */
const pressVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.03, transition: spring.press },
  tap: { scale: 0.97, transition: spring.press },
};
const arrowPressVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1, transition: spring.press },
  tap: { scale: 0.98, transition: spring.press },
};
const arrowNudge: Variants = {
  rest: { x: 0 },
  hover: { x: 4, transition: spring.press },
};

/**
 * Brand button (spec §3.6). Renders an `<a>` when `href` is given, a `<button>` otherwise.
 * Same-page links (`href="#about"`) are smooth-scrolled by SmoothScroll's global handler;
 * `focusTarget` is forwarded as `data-focus-target`.
 *
 * @example <Button href="#product">{en.hero.primaryCta}</Button>
 * @example <Button variant="ghost" href={partnerCta.href} focusTarget={partnerCta.focusTarget}>…</Button>
 * @example <Button type="submit" loading={sending} loadingLabel={en.contact.form.sending}>…</Button>
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    tone = "light",
    size = "md",
    icon,
    trailingArrow,
    loading = false,
    loadingLabel,
    fullWidth = false,
    className,
    children,
  } = props;

  const isArrow = variant === "arrow";
  const isExternal = "href" in props && props.href !== undefined && Boolean(props.external);
  const showArrow = trailingArrow ?? isArrow;
  const disabled = loading || (!("href" in props && props.href) && Boolean((props as ButtonAsButtonProps).disabled));

  const classes = cn(
    "group inline-flex shrink-0 select-none items-center justify-center gap-2.5 whitespace-nowrap font-sans",
    "[&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.75]",
    !isArrow && sizes[size],
    variantClasses[variant][tone],
    focusRing[tone],
    fullWidth && "w-full",
    disabled && "cursor-not-allowed opacity-45",
    className,
  );

  const content = (
    <>
      {icon}
      <span className={cn("relative", isArrow && arrowLabel[tone])}>
        {loading && loadingLabel ? loadingLabel : children}
      </span>
      {isExternal && <span className="sr-only">{en.common.opensInNewTab}</span>}
      {loading ? (
        <Loader2 aria-hidden className="animate-spin" />
      ) : showArrow ? (
        <motion.span variants={arrowNudge} className={cn("inline-flex", arrowColor[variant][tone])} aria-hidden>
          <ArrowRight />
        </motion.span>
      ) : null}
    </>
  );

  const motionProps = {
    initial: "rest" as const,
    animate: "rest" as const,
    whileHover: disabled ? undefined : ("hover" as const),
    whileTap: disabled ? undefined : ("tap" as const),
    variants: isArrow ? arrowPressVariants : pressVariants,
  };

  if ("href" in props && props.href !== undefined) {
    const {
      variant: _v,
      tone: _t,
      size: _s,
      icon: _i,
      trailingArrow: _a,
      loading: _l,
      loadingLabel: _ll,
      fullWidth: _f,
      className: _c,
      children: _ch,
      href,
      focusTarget,
      external,
      ...rest
    } = props;
    return (
      <motion.a
        {...rest}
        {...motionProps}
        href={href}
        data-focus-target={focusTarget}
        target={external ? "_blank" : rest.target}
        rel={external ? "noopener noreferrer" : rest.rel}
        aria-busy={loading || undefined}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  const {
    variant: _v,
    tone: _t,
    size: _s,
    icon: _i,
    trailingArrow: _a,
    loading: _l,
    loadingLabel: _ll,
    fullWidth: _f,
    className: _c,
    children: _ch,
    href: _h,
    type = "button",
    ...rest
  } = props as ButtonAsButtonProps;
  return (
    <motion.button
      {...rest}
      {...motionProps}
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
