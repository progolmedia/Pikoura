export const inputClass =
  "w-full border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60";

interface Props {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
}

export default function Field({ label, hint, htmlFor, children }: Props) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-xs font-semibold tracking-wide uppercase">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {hint && <p className="mt-1.5 text-xs text-subtle">{hint}</p>}
    </div>
  );
}