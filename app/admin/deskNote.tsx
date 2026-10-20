export default function DeskNote({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="max-w-xl">
      <p className="text-[11px] font-bold tracking-[0.16em] uppercase">{kicker}</p>
      <h1 className="pt-2 font-serif text-4xl">{title}</h1>
      <p className="pt-3 text-sm leading-6 text-body">{text}</p>
    </div>
  );
}