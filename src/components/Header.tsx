"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7D7C4] bg-[#FFFDF7]/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-lacquer font-sc text-lg text-white shadow-sm">
            帥
          </span>
          <span>
            <span className="block font-serif text-2xl leading-none text-ink">{siteConfig.shortName}</span>
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">Chinese Chess Club</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className="relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold text-ink transition hover:bg-paper hover:text-lacquer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {item.label}
                {item.children ? <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full min-w-64 translate-y-2 rounded-md border border-[#E7D7C4] bg-white p-3 opacity-0 shadow-editorial transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded px-3 py-2 text-sm font-semibold text-muted transition hover:bg-paper hover:text-lacquer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <Link href="/join" className="ml-2 rounded-full bg-lacquer px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-oxblood focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            Join
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-white text-ink lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-[#E7D7C4] bg-[#FFFDF7] px-4 pb-5 shadow-editorial lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2 pt-3" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <div key={item.href} className="rounded-md border border-[#E7D7C4] bg-white">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex-1 px-4 py-3 font-bold text-ink hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <button
                      type="button"
                      className="grid h-12 w-12 place-items-center text-ink"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={mobileOpen === item.label}
                      onClick={() => setMobileOpen((value) => (value === item.label ? null : item.label))}
                    >
                      <ChevronDown className={`h-4 w-4 transition ${mobileOpen === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                {item.children && mobileOpen === item.label ? (
                  <div className="grid gap-1 border-t border-[#E7D7C4] p-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="rounded px-3 py-2 text-sm font-semibold text-muted hover:bg-paper hover:text-lacquer"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <Link href="/join" onClick={() => setOpen(false)} className="mt-2 rounded-md bg-lacquer px-4 py-3 text-center font-bold text-white">
              Join
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
