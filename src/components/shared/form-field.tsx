import { cn } from "@/lib/utils";

const inputStyles =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white backdrop-blur-sm placeholder:text-white/30 transition-colors focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  as?: "input" | "textarea" | "select";
  options?: string[];
  rows?: number;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
}

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required,
  as = "input",
  options,
  rows = 4,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-white/80"
      >
        {label}
        {required && <span className="text-violet-400"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          required={required}
          placeholder={placeholder}
          className={inputStyles}
          value={value}
          onChange={onChange}
        />
      ) : as === "select" ? (
        <select
          id={name}
          name={name}
          required={required}
          className={cn(inputStyles, "cursor-pointer")}
          value={value ?? ""}
          onChange={onChange}
        >
          <option value="" disabled>
            {placeholder ?? "Select an option"}
          </option>
          {options?.map((option) => (
            <option key={option} value={option} className="bg-zinc-900">
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className={inputStyles}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}
