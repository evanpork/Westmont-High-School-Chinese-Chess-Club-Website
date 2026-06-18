import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { EventCarousel } from "@/components/EventCarousel";
import { OfficerCard } from "@/components/OfficerCard";
import { PageHero } from "@/components/PageHero";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { officers } from "@/data/officers";

export const metadata: Metadata = {
  title: "Club Life",
  description: "Club gallery, meeting highlights, leadership, resources, and member communication for WHSCCC."
};

export default function ClubLifePage() {
  const empty = [
    ["Recent Recaps", "Highlights and notes from meetings."],
    ["Member Spotlight", "Student stories and club moments."],
    ["Featured Games", "Games and positions from club play."],
    ["Club Milestones", "Important moments from the school year."],
    ["School-Year Archive", "A record of club activity by school year."]
  ];

  return (
    <>
      <PageHero eyebrow="Club" title="Events, photos, leadership, and resources together." body="Meeting stories, game records, gallery images, milestones, officer information, and resources." />
      <section className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Events" title="Upcoming club activity." />
          <div className="mt-10"><EventCarousel /></div>
        </div>
      </section>
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Club Gallery" title="Meeting Highlights." />
          <div className="mt-10"><PhotoCarousel /></div>
        </div>
      </section>
      <section className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Leadership" title="Current officer team." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officers.map((officer) => <OfficerCard key={officer.name} {...officer} />)}
          </div>
        </div>
      </section>
      <section className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {empty.map(([title, body]) => <EmptyState key={title} title={title} body={body} />)}
          <Link href="/resources" className="rounded-md bg-lacquer p-8 text-white shadow-glow transition hover:bg-oxblood">
            <h2 className="font-serif text-3xl">Member resources</h2>
            <p className="mt-4 text-white/80">Practice materials, announcements, and club links have their own page.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-bold text-gold">Open resources <ArrowRight className="h-4 w-4" /></span>
          </Link>
          <div className="rounded-md border border-[#E7D7C4] bg-white p-8">
            <h2 className="font-serif text-3xl text-ink">Contact and socials</h2>
            <p className="mt-4 text-muted">Use these links for public club communication.</p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
