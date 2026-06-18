"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { WheelEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { ImageFrame } from "./ImageFrame";

export function PhotoCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true });
  const [active, setActive] = useState<number | null>(null);
  const handleWheel = useCallback((event: WheelEvent<HTMLDivElement>) => {
    if (!emblaApi || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (event.deltaX > 0) emblaApi.scrollNext();
    if (event.deltaX < 0) emblaApi.scrollPrev();
  }, [emblaApi]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="overflow-hidden" ref={emblaRef} onWheel={handleWheel}>
        <div className="flex gap-5">
          {galleryItems.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              className="min-w-0 flex-[0_0_84%] rounded-md border border-[#E7D7C4] bg-white p-3 text-left shadow-editorial transition duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:flex-[0_0_46%] lg:flex-[0_0_31%]"
            >
              <ImageFrame {...item} variant="dark" />
              <p className="mt-4 text-xs font-black uppercase tracking-[0.24em] text-gold">Club Moment {String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-3xl text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.caption}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        <button type="button" onClick={() => emblaApi?.scrollPrev()} className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-white text-ink hover:bg-paper" aria-label="Previous photos"><ArrowLeft /></button>
        <button type="button" onClick={() => emblaApi?.scrollNext()} className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-white text-ink hover:bg-paper" aria-label="Next photos"><ArrowRight /></button>
      </div>
      {active !== null ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-lacquer/20 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={galleryItems[active].title}>
          <div className="w-full max-w-5xl rounded-md border border-[#E7D7C4] bg-white p-4">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-serif text-2xl text-ink">{galleryItems[active].title}</h3>
              <button type="button" onClick={() => setActive(null)} className="grid h-10 w-10 place-items-center rounded-full border border-[#E7D7C4] text-ink" aria-label="Close gallery image">
                <X />
              </button>
            </div>
            <ImageFrame {...galleryItems[active]} className="max-h-[70vh]" />
          </div>
        </div>
      ) : null}
    </>
  );
}
