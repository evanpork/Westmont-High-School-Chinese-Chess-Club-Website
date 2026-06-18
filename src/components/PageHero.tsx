export function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <section className="border-b border-[#E7D7C4] bg-paper px-4 py-16 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-lacquer">{eyebrow}</p>
        <h1 className="max-w-5xl font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9]">{title}</h1>
        <p className="mt-7 max-w-3xl text-xl leading-8 text-muted">{body}</p>
      </div>
    </section>
  );
}
