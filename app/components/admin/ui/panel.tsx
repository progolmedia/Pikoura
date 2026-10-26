interface Props {
  title: string;
  children: React.ReactNode;
}

export default function Panel({ title, children }: Props) {
  return (
    <section className="border border-line bg-surface p-5">
      <h2 className="text-[11px] tracking-widest text-subtle uppercase">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}