import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-[#E7D7C4] bg-paper px-4 py-16 text-ink sm:px-6 lg:px-8 lg:py-20">
      <Image src="/images/background.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-10" aria-hidden="true" />
      <div className="board-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute -right-20 top-10 h-80 w-80 rounded-full border border-[#E7D7C4] bg-white/70" aria-hidden="true" />
      <div className="absolute right-4 top-24 hidden h-56 w-56 place-items-center rounded-full border border-lacquer/20 bg-lacquer/8 font-sc text-8xl text-lacquer/70 lg:grid" aria-hidden="true">
        將
      </div>
      <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.32em] text-lacquer">{siteConfig.hero.eyebrow}</p>
          <h1 className="max-w-4xl font-serif text-[clamp(3.6rem,8vw,7.5rem)] leading-[0.86] tracking-normal text-ink">
            Every move
            <span className="block text-lacquer">tells a story.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-muted">{siteConfig.hero.body}</p>
          <p className="mt-5 font-serif text-3xl text-gold">{siteConfig.tagline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/join" className="inline-flex items-center justify-center gap-2 rounded-full bg-lacquer px-7 py-4 font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-oxblood focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              How to Join <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/events" className="inline-flex items-center justify-center rounded-full border border-[#E7D7C4] bg-white px-7 py-4 font-bold text-ink transition hover:border-lacquer hover:text-lacquer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              See Events
            </Link>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="aspect-square rounded-full border border-[#E7D7C4] bg-white shadow-editorial" />
          <div className="absolute inset-10 grid place-items-center rounded-full border border-lacquer/20 bg-paper font-sc text-[9rem] text-lacquer">
            帥
          </div>
        </div>
      </div>
    </section>
  );
}
