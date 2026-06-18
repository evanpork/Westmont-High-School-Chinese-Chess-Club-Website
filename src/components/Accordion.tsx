"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-ink/10 rounded-md border border-ink/10 bg-white/45">
      {items.map((item, index) => (
        <div key={item.title}>
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            aria-expanded={open === index}
          >
            {item.title}
            <ChevronDown className={`h-5 w-5 transition ${open === index ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {open === index ? <p className="px-5 pb-5 leading-7 text-ink/70">{item.body}</p> : null}
        </div>
      ))}
    </div>
  );
}
