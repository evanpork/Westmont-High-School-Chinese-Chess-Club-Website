import type { Metadata } from "next";
import { CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { EmptyState } from "@/components/EmptyState";
import { PageHero } from "@/components/PageHero";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "How to Join",
  description: "How to join WHSCCC meetings, where to go, and how to connect with club announcements."
};

export default function JoinPage() {
  const meetingCards = [
    { label: "When", value: siteConfig.meeting.shortSchedule, icon: CalendarDays },
    { label: "Where", value: siteConfig.meeting.room, icon: MapPin },
    { label: "Who", value: siteConfig.meeting.welcome, icon: Users }
  ];
  const steps = [
    "Show up to a Thursday A Day meeting in Room 20.",
    "No experience is needed. New players are welcome.",
    "Bring a friend if you want.",
    "Use Instagram, Remind, or Discord for announcements and questions."
  ];
  const joinFaqs = [
    { title: "Do I need to know Chinese?", body: "No. You do not need to know Chinese to join or play." },
    { title: "Do I need to know how to play?", body: "No. Beginners are welcome, and members can help you get started at meetings." },
    { title: "Do I need to bring anything?", body: "No, unless the club announces something specific for a meeting." }
  ];
  const leaders = [
    ["Evan Du", "567965@my.cuhsd.org"],
    ["Ethan Du", "560702@my.cuhsd.org"],
    ["Samuel Chen", "560655@my.cuhsd.org"],
    ["Kaiden Huynh", "560819@my.cuhsd.org"],
    ["Juno Belanger", "560601@my.cuhsd.org"],
    ["Arthur Wang", "561181@my.cuhsd.org"],
    ["Curtis Ma", "560889@my.cuhsd.org"]
  ];
  const advisor = ["Shuyan Hsu", "shsu@cuhsd.org"];

  return (
    <>
      <PageHero
        eyebrow="How to Join"
        title="Show up. Sit down. Play a game."
        body="The easiest way to join is to come to a regular meeting. No experience needed."
      />
      <section className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-3">
            {meetingCards.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-md border border-[#E7D7C4] bg-white p-7 text-ink shadow-editorial">
                <Icon className="h-7 w-7 text-gold" aria-hidden="true" />
                <p className="mt-7 text-xs font-black uppercase tracking-[0.26em] text-gold">{label}</p>
                <p className="mt-3 font-serif text-[clamp(2.3rem,5vw,4.5rem)] leading-[0.9]">{value}</p>
              </div>
            ))}
          </div>
          <div id="contact" className="mt-8 rounded-md border border-[#E7D7C4] bg-white p-7 shadow-editorial">
            <h2 className="font-serif text-4xl text-ink">Contact Information</h2>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-gold">Club Leaders</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {leaders.map(([name, email]) => (
                    <a key={email} href={`mailto:${email}`} className="rounded-sm border border-[#E7D7C4] bg-paper px-4 py-3 text-ink transition hover:border-gold hover:bg-white">
                      <span className="block font-bold">{name}</span>
                      <span className="text-sm text-muted">{email}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-gold">Faculty Advisor</h3>
                <a href={`mailto:${advisor[1]}`} className="mt-4 block rounded-sm border border-[#E7D7C4] bg-paper px-4 py-3 text-ink transition hover:border-gold hover:bg-white">
                  <span className="block font-bold">{advisor[0]}</span>
                  <span className="text-sm text-muted">{advisor[1]}</span>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.9fr]">
            <div className="rounded-md border border-[#E7D7C4] bg-white p-7">
              <h2 className="font-serif text-4xl text-ink">What to do</h2>
              <ol className="mt-6 grid gap-4">
                {steps.map((step) => (
                  <li key={step} className="flex gap-4 text-muted">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <SocialLinks />
              </div>
            </div>
            <div className="grid gap-5">
              <EmptyState title="Follow announcements" body="Meeting schedule and club updates are shared through Instagram, Remind, and Discord." />
              <Accordion items={joinFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
