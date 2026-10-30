interface Props {
  initials: string;
  photo?: string;
  /** Solid green circle, or an outlined one. */
  variant?: "solid" | "outline";
  /** Size and text size, for example "size-9" or "size-10 text-xs". */
  className?: string;
}

export default function Avatar({ initials, photo, variant = "solid", className = "size-9" }: Props) {
  const base = `grid shrink-0 place-items-center overflow-hidden rounded-full ${className}`;

  if (photo) {
    return (
      <span className={base}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" className="size-full object-cover" />
      </span>
    );
  }

  return (
    <span
      className={`${base} ${
        variant === "solid" ? "bg-primary font-semibold text-cream" : "border border-primary text-primary"
      }`}
    >
      {initials}
    </span>
  );
}