import type { Metadata } from "next";
import { CalendarRange, Filter } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { EventCarousel } from "@/components/EventCarousel";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { eventCategories } from "@/data/events";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Events",
  description: "Weekly meeting information, event updates, meeting recaps, and friendly tournament details for WHSCCC."
};

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="Events and Meetings" body="Find regular meeting details, club activity updates, recaps, and friendly competition information." />
      <section id="upcoming" className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-md border border-[#E7D7C4] bg-white p-7 text-ink shadow-editorial md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Weekly meeting</p>
              <h2 className="mt-4 font-serif text-5xl">{siteConfig.meeting.schedule}</h2>
              <p className="mt-5 text-xl text-muted">{siteConfig.meeting.room} · {siteConfig.meeting.welcome}</p>
            </div>
            <div className="rounded-md border border-[#E7D7C4] bg-white p-7 text-ink">
              <Filter className="h-7 w-7 text-lacquer" />
              <h3 className="mt-5 font-serif text-3xl">Event filters</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {eventCategories.map((category) => (
                  <span key={category} className="rounded-full border border-[#E7D7C4] px-3 py-1 text-sm">{category}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12">
            <SectionHeading eyebrow="Upcoming" title="Events and meetings." />
            <div className="mt-8"><EventCarousel /></div>
          </div>
        </div>
      </section>
      <section id="calendar" className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rounded-md border border-[#E7D7C4] bg-white p-8 text-ink lg:col-span-3">
            <CalendarRange className="h-8 w-8 text-jade" />
            <h2 className="mt-5 font-serif text-4xl">Meeting Calendar</h2>
            <p className="mt-4 leading-8 text-muted">Check the calendar for meetings, events, and club updates.</p>
            <div className="mt-8 overflow-hidden rounded-md border border-[#E7D7C4] bg-white">
              <iframe
                src="https://calendar.google.com/calendar/embed?src=378bf47cc300a9e01efe621e5ad666c83abd7c4d82455a185b8a2734c04db569%40group.calendar.google.com&ctz=America%2FLos_Angeles"
                title="Westmont Chinese Chess Club meeting calendar"
                className="h-[520px] w-full max-w-full sm:h-[600px]"
                style={{ border: 0 }}
                frameBorder="0"
                scrolling="no"
              />
            </div>
          </div>
          <div id="recaps"><EmptyState title="Recent Recaps" body="Highlights and notes from club meetings." /></div>
          <EmptyState title="Past Events" body="Club activities, meetings, and event records." />
          <EmptyState title="Friendly Tournaments" body="Tournament formats, pairings, and results for club play." />
          <EmptyState title="Meeting Highlights" body="Notable games, lessons, and member moments from club activity." />
        </div>
      </section>
    </>
  );
}
