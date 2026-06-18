import { Instagram, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SocialLinks() {
  const links = [
    { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
    { label: "Remind", href: siteConfig.social.remind, icon: MessageCircle },
    { label: "Discord", href: siteConfig.social.discord, icon: Send }
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-bold text-ink transition hover:border-lacquer hover:text-lacquer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}
