import Link from "next/link";
import { siteConfig } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-[#E7D7C4] bg-[#FFFDF7] px-4 py-14 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_.8fr_.8fr]">
        <div>
          <p className="font-serif text-3xl">{siteConfig.name}</p>
          <p className="mt-4 max-w-xl text-muted">{siteConfig.tagline}</p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <div>
          <p className="font-bold">Meetings</p>
          <p className="mt-3 text-muted">{siteConfig.meeting.shortSchedule} · {siteConfig.meeting.room}</p>
        </div>
        <div>
          <p className="font-bold">Explore</p>
          <div className="mt-3 grid gap-2 text-muted">
            <Link href="/resources">Resources</Link>
            <Link href="/events">Events</Link>
            <Link href="/about">About</Link>
            <Link href="/join">Join</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
