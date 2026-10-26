interface Props {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, description, actions }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
      <div>
        <h1 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-body">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}