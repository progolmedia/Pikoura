interface Props {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function FormSection({ title, description, children }: Props) {
  return (
    <section className="mt-10 border-t border-line pt-8">
      <h2 className="font-serif text-3xl">{title}</h2>
      {description && <p className="mt-1 max-w-xl text-sm text-body">{description}</p>}
      <div className="mt-6 space-y-5">{children}</div>
    </section>
  );
}