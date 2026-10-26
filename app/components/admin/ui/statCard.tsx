interface Props {
  label: string;
  value: number | null;
  hint?: string;
}

export default function StatCard({ label, value, hint }: Props) {
  return (
    <div className="border border-line bg-surface p-5">
      <p className="text-[11px] tracking-widest text-subtle uppercase">{label}</p>
      <p className="mt-3 font-serif text-5xl leading-none">{value ?? "–"}</p>
      {hint && <p className="mt-3 text-xs text-subtle">{hint}</p>}
    </div>
  );
}