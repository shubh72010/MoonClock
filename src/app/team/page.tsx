import Link from "next/link";

const members = [
  { name: "Shubh", detail: "Website builder, copywriter and presenter — made the Moon Clock site, wrote the pitch and led the presentation." },
  { name: "Anuj", detail: "Project lead — drove the build, final assembly and finishing, and presented the production process." },
  { name: "Kavyansh", detail: "Group leader — took the design and finishing through to the final coat." },
  { name: "Siddharth Singh", detail: "Build co-lead — co-led the build, handled the project file and cover, and presented cost, price and profit." },
  { name: "Manav", detail: "Handled payments and helped in presenting." },
  { name: "Aryan yadav", detail: "Contributed ideas and submissions." },
  { name: "Krit", detail: "Contributed to the project file only." },
];

export default function Team() {
  return (
    <main className="min-h-full">
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Link href="/" className="inline-flex items-center gap-2 text-[13px] tracking-[0.04em] text-muted transition-colors hover:text-ink">
            ← Back
          </Link>
          <p className="mt-10 text-[12px] tracking-[0.22em] text-muted uppercase">The people</p>
          <h1 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
            The team.
          </h1>
          <p className="mt-8 max-w-2xl text-[16px] leading-[1.9] text-muted">
            The Moon Clock is a group project — each member took a part of the build.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {members.map((m) => (
              <li key={m.name} className="border-t border-line pt-6">
                <p className="font-serif text-[24px] tracking-[-0.02em] text-ink">{m.name}</p>
                <p className="mt-2 text-[15px] leading-[1.8] text-muted">{m.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
