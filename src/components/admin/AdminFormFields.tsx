"use client";

import { type ReactNode } from "react";

export function Field({
  children,
  className = "",
  hint,
  label,
}: {
  children: ReactNode;
  className?: string;
  hint?: string;
  label: string;
}) {
  return (
    <label className={`block space-y-2 ${className}`.trim()}>
      <span className="text-sm font-semibold">{label}</span>
      {children}
      {hint ? (
        <span className="block text-xs leading-6 text-[var(--color-text-muted)]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function TextInput({
  min,
  onChange,
  placeholder,
  step,
  type = "text",
  value,
}: {
  min?: number;
  onChange: (value: string) => void;
  placeholder?: string;
  step?: number;
  type?: "email" | "number" | "password" | "text";
  value: string | number;
}) {
  return (
    <input
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      min={min}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      step={step}
      type={type}
      value={value}
    />
  );
}

export function TextArea({
  onChange,
  rows = 4,
  value,
}: {
  onChange: (value: string) => void;
  rows?: number;
  value: string;
}) {
  return (
    <textarea
      className="min-h-[8rem] w-full resize-y rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      rows={rows}
      value={value}
    />
  );
}

export function SelectInput({
  onChange,
  options,
  value,
}: {
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
  value: string;
}) {
  return (
    <select
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      value={value}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
