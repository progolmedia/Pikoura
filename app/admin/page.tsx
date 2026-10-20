import Link from "next/link";

const SECTIONS = [
  {
    label: "Home page",
    items: [
      { href: "/admin/trending", title: "Trending", text: "The line that scrolls under the header." },
      { href: "/admin/hero", title: "Hero", text: "The photos on the right of the opening." },
      { href: "/admin/picks", title: "Editor's picks", text: "Choose published posts for the first block." },
      { href: "/admin/health", title: "Health block", text: "The sage section on the home page." },
      { href: "/admin/magazine", title: "Gadgets, Beauty, Meals", text: "The three magazine sections." },
    ],
  },
  {
    label: "Stories",
    items: [
      { href: "/admin/posts", title: "Posts", text: "Write, edit, and delete a story." },
      { href: "/admin/topics", title: "Topics", text: "The cards inside a category, such as Weight Loss." },
      { href: "/admin/roundups", title: "Best-of lists", text: "The ranked comparison pages." },
      { href: "/admin/reviews", title: "Reviews", text: "A single product, with a score, pros, and a verdict." },
    ],
  },
  {
    label: "Site",
    items: [
      { href: "/admin/offer", title: "Popup", text: "The offer shown across the site." },
      { href: "/admin/subscribers", title: "Briefing list", text: "Addresses from the weekly briefing." },
    ],
  },
];

export default function AdminHome() {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-bold tracking-[0.16em] uppercase">Overview</p>
      <h1 className="pt-2 font-serif text-4xl">The desk</h1>
      <p className="max-w-xl pt-3 text-sm leading-6 text-body">
        Write a story in Posts. The home page only chooses from stories that already exist.
      </p>

      <div className="mt-10 grid gap-10">
        {SECTIONS.map((section) => (
          <section key={section.label}>
            <h2 className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">
              {section.label}
            </h2>
            <ul className="mt-3 divide-y divide-line border-t border-line">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                    <span className="text-sm">{item.title}</span>
                    <span className="text-sm text-subtle">{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}