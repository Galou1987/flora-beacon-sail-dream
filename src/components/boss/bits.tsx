import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="12.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16 8.2v15.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16" cy="11.2" r="1.7" fill="currentColor" />
    </svg>
  );
}

export function Frame({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-bg-deep text-fg">
      <div className="mx-auto flex h-dvh w-full max-w-md flex-col bg-bg shadow-frame">
        {children}
        {footer}
      </div>
    </div>
  );
}

export function Boot() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-bg text-brass">
      <Mark className="size-10" />
      <p className="font-display text-3xl text-fg">The Boss</p>
    </div>
  );
}

export function Primary({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-brass px-5 text-base font-medium text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
    />
  );
}

export function Ghost({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-surface px-4 text-sm font-medium text-fg shadow-ring transition-colors hover:bg-surface-2 disabled:opacity-40",
        className,
      )}
    />
  );
}

export function Ring({ value }: { value: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(1, value)));
  return (
    <svg viewBox="0 0 68 68" className="size-16 text-brass" aria-hidden>
      <circle
        cx="34"
        cy="34"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="3"
      />
      <circle
        cx="34"
        cy="34"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={off}
        transform="rotate(-90 34 34)"
      />
    </svg>
  );
}
