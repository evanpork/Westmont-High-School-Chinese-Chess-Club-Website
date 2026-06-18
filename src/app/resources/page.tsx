import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Club Resources",
  description: "Teaching slides, beginner guides, and useful links for members."
};

export default function ResourcesPage() {
  const slideCards = [
    {
      id: "why",
      title: "Why / What We Do in Chess Club",
      body: "An overview of the club, what members do, and why Xiangqi is worth learning together.",
      href: "https://docs.google.com/presentation/d/17auPLRayO03CPzUgrnKl2O0OZK7JS33JyoMps5khm6g/edit?usp=sharing"
    },
    {
      id: "beginner",
      title: "Beginner Xiangqi Guide",
      body: "A practical starting point for board setup, piece movement, and playing your first games.",
      href: "https://docs.google.com/presentation/d/1bnpW3pFwhHFrPLTlph3p9bTWQkQvPwA55wfJUqMvaWM/edit?usp=sharing"
    },
    {
      id: "strategy",
      title: "Strategy and Practice Slides",
      body: "Practice material for tactics, planning, and improving decision-making over the board.",
      href: "https://docs.google.com/presentation/d/1i-7MybFhKJytkGn4bvpjczAjoitkHCu0J2szpFtXXTE/edit?usp=sharing"
    }
  ];

  return (
    <>
      <PageHero eyebrow="Resources" title="Club Resources" body="Teaching slides, beginner guides, and useful links for members." />
      <section className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl">
          <div id="slides">
            <SectionHeading eyebrow="Teaching Slides" title="Club slide decks." body="Open the current lesson and practice decks used by the club." />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {slideCards.map((card) => (
                <article key={card.href} id={card.id} className="rounded-md border border-[#E7D7C4] bg-white p-7 shadow-editorial">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-gold">Google Slides</p>
                  <h2 className="mt-5 font-serif text-3xl leading-tight text-ink">{card.title}</h2>
                  <p className="mt-4 leading-7 text-muted">{card.body}</p>
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-lacquer px-5 py-3 font-bold text-white transition hover:bg-oxblood"
                  >
                    Open Slides <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
