import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { OfficerCard } from "@/components/OfficerCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { faqs } from "@/data/faqs";
import { facultyAdvisor, officers } from "@/data/officers";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Mission, meeting details, leadership, faculty advisor, values, FAQ, and contact links for WHSCCC."
};

export default function AboutPage() {
  const values = ["Strategic thinking", "Community", "Cultural appreciation", "Beginner accessibility", "Friendly competition"];
  return (
    <>
      <PageHero eyebrow="About" title="A club for playing, connecting, and appreciating Xiangqi." body={siteConfig.description} />
      <section id="mission" className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Mission" title="Make Xiangqi approachable, social, and fun to play." body="Meetings create space for casual play, beginner help, strategy conversation, cultural connection, and friendly competition." />
          </div>
          <div className="rounded-md border border-[#E7D7C4] bg-white p-8 text-ink shadow-editorial">
            <h2 className="font-serif text-4xl">Meeting details</h2>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              <div><dt className="text-muted">Schedule</dt><dd className="font-bold">{siteConfig.meeting.schedule}</dd></div>
              <div><dt className="text-muted">Location</dt><dd className="font-bold">{siteConfig.meeting.room}</dd></div>
              <div><dt className="text-muted">Faculty advisor</dt><dd className="font-bold">{siteConfig.meeting.advisor}</dd></div>
              <div><dt className="text-muted">New players</dt><dd className="font-bold">{siteConfig.meeting.welcome}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section id="leadership" className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Board / Leadership" title="Officer team." body="Officer names and roles are listed here alongside club leadership information." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officers.map((officer) => <OfficerCard key={officer.name} {...officer} />)}
          </div>
          <div id="advisor" className="mt-8 rounded-md border border-[#E7D7C4] bg-white p-7 shadow-editorial">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-gold">Faculty Advisor</p>
            <h3 className="mt-4 font-serif text-3xl text-ink">{facultyAdvisor.name}</h3>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{facultyAdvisor.role}</p>
            <a href={`mailto:${facultyAdvisor.email}`} className="mt-2 block text-sm font-semibold text-muted transition hover:text-lacquer">
              {facultyAdvisor.email}
            </a>
          </div>
        </div>
      </section>
      <section id="contact" className="section-pad bg-[#FFFDF7]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Values" title="How the club shows up." />
            <div className="mt-8 flex flex-wrap gap-3">
              {values.map((value) => <span key={value} className="rounded-full border border-[#E7D7C4] bg-white px-4 py-2 font-bold text-ink">{value}</span>)}
            </div>
            <div className="mt-10"><SocialLinks /></div>
          </div>
          <Accordion items={faqs.map((faq) => ({ title: faq.question, body: faq.answer }))} />
        </div>
      </section>
    </>
  );
}
