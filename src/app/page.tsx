import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Camera, GraduationCap, Handshake, Trophy, Users } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ImageFrame } from "@/components/ImageFrame";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/data/site";

const activities = [
  { title: "Casual games", icon: Users },
  { title: "Beginner help", icon: GraduationCap },
  { title: "Strategy discussion", icon: BookOpen },
  { title: "Friendly tournaments", icon: Trophy },
  { title: "Culture and community", icon: Handshake }
];

export default function Home() {
  const meetingCards = [
    siteConfig.meeting.shortSchedule,
    siteConfig.meeting.room,
    siteConfig.meeting.welcome
  ];

  return (
    <div className="home-snap bg-paper">
      <div className="home-panel">
        <Hero />
      </div>

      <section id="club-overview" className="home-panel flex items-center bg-[#FFFDF7] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-lacquer">What We Do / Club Identity</p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] text-ink">
              Play, learn, compete, and connect.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              WHSCCC is the official Westmont Chinese Chess Club site for meetings, events, recaps, resources, and club links.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {activities.map(({ title, icon: Icon }) => (
                <div key={title} className="rounded-md border border-[#E7D7C4] bg-white p-3 shadow-sm">
                  <Icon className="h-5 w-5 text-lacquer" aria-hidden="true" />
                  <p className="mt-3 font-bold text-ink">{title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-md border border-[#E7D7C4] bg-white shadow-editorial">
              <iframe
                src="https://drive.google.com/file/d/1r-Gy1wi_qCfMFqh-bF8Nc5UkY4BG91Iq/preview"
                title="Why / What We Do in Chess Club"
                allow="autoplay"
                className="aspect-video w-full bg-paper"
              />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {meetingCards.map((item) => (
                <div key={item} className="rounded-md border border-[#E7D7C4] bg-white p-4 shadow-sm">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-lacquer">Meeting</p>
                  <p className="mt-3 font-serif text-2xl leading-none text-ink">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-panel flex items-center bg-paper px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.08fr_.92fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <ImageFrame
              label="Club Gallery"
              recommendedSize="1800 x 1200"
              aspectRatio="4/3"
              intendedType="Meeting highlights"
              piece="車"
              src="/images/gallery2.jpg"
            />
            <ImageFrame
              label="Tournament Photos"
              recommendedSize="1600 x 1200"
              aspectRatio="4/5"
              intendedType="Match photos"
              piece="炮"
              src="/images/gallery4.jpg"
              className="sm:mt-10"
            />
          </div>
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-lacquer">Photos + Events</p>
            <h2 className="font-serif text-[clamp(2.7rem,6vw,5.8rem)] leading-[0.9] text-ink">
              Meeting highlights and club events.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              Browse weekly meetings, recent recaps, tournament photos, and event information from the club hub.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="inline-flex items-center gap-2 rounded-full bg-lacquer px-5 py-3 font-bold text-white">
                Events <CalendarDays className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/club" className="inline-flex items-center gap-2 rounded-full border border-[#E7D7C4] bg-white px-5 py-3 font-bold text-ink">
                Club Gallery <Camera className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="home-panel flex flex-col bg-[#FFFDF7]">
        <div className="flex flex-1 items-center px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-md border border-[#E7D7C4] bg-white p-8 shadow-editorial lg:grid-cols-[1fr_.85fr]">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-lacquer">How to Join</p>
              <h2 className="font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.9] text-ink">
                Show up to a Thursday A Day meeting.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
                Come to Room 20. No experience required, and beginners are welcome.
              </p>
              <Link href="/join" className="mt-7 inline-flex items-center gap-2 rounded-full bg-lacquer px-6 py-3 font-bold text-white">
                How to Join <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {meetingCards.map((item) => (
                  <div key={item} className="rounded-md border border-[#E7D7C4] bg-paper p-4">
                    <p className="font-serif text-2xl leading-none text-ink">{item}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-muted">Follow announcements</p>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </div>
  );
}
