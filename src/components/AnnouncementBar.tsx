import { siteConfig } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="border-b border-[#E7D7C4] bg-paper px-4 py-2 text-center text-xs font-semibold text-muted">
      {siteConfig.announcement}
    </div>
  );
}
