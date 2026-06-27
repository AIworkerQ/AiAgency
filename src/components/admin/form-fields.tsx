"use client";

import { cn } from "@/lib/utils";

export const adminInputStyles =
  "w-full rounded-xl border border-border bg-foreground/[0.03] px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20";

interface AdminInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function AdminInput({ label, className, ...props }: AdminInputProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground/80">
        {label}
        {props.required && <span className="text-violet-400"> *</span>}
      </label>
      <input className={cn(adminInputStyles, className)} {...props} />
    </div>
  );
}

interface AdminTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function AdminTextarea({ label, className, ...props }: AdminTextareaProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground/80">
        {label}
        {props.required && <span className="text-violet-400"> *</span>}
      </label>
      <textarea
        className={cn(adminInputStyles, "min-h-[100px] resize-y", className)}
        {...props}
      />
    </div>
  );
}

interface AdminSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

export function AdminSelect({
  label,
  options,
  className,
  ...props
}: AdminSelectProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground/80">
        {label}
      </label>
      <select className={cn(adminInputStyles, "cursor-pointer", className)} {...props}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
