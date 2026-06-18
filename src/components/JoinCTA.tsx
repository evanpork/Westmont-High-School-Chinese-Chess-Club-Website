import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

export function JoinCTA() {
  return (
    <section id="join" className="section-pad bg-[#FFFDF7]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-md border border-[#E7D7C4] bg-white p-8 shadow-editorial lg:grid-cols-[1fr_.9fr]">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-lacquer">How to Join</p>
          <h2 className="font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.9] text-ink">
            Show up to a meeting.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[siteConfig.meeting.shortSchedule, siteConfig.meeting.room, siteConfig.meeting.welcome].map((item) => (
              <div key={item} className="rounded-md border border-[#E7D7C4] bg-paper p-5">
                <p className="font-serif text-3xl leading-none text-ink">{item}</p>
              </div>
            ))}
          </div>
          <Link href="/join" className="mt-8 inline-flex items-center gap-2 rounded-full bg-lacquer px-7 py-4 font-bold text-white shadow-sm transition hover:bg-oxblood">
            How to Join <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}
