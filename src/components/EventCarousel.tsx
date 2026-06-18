"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { WheelEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { events } from "@/data/events";
import { ImageFrame } from "./ImageFrame";

export function EventCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start", dragFree: true });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const handleWheel = useCallback((event: WheelEvent<HTMLDivElement>) => {
    if (!emblaApi || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (event.deltaX > 0) emblaApi.scrollNext();
    if (event.deltaX < 0) emblaApi.scrollPrev();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef} onWheel={handleWheel}>
        <div className="flex touch-pan-y gap-5">
          {events.map((event, index) => (
            <article key={event.title} className="group relative min-w-0 flex-[0_0_84%] overflow-hidden rounded-md border border-[#E7D7C4] bg-white shadow-editorial transition duration-300 hover:-translate-y-1 sm:flex-[0_0_46%] lg:flex-[0_0_31%]">
              <div className="absolute inset-y-0 left-0 w-1 bg-lacquer" aria-hidden="true" />
              <div className="p-3">
                <ImageFrame {...event.image} aspectRatio="16/10" intendedType={`${event.category} image`} piece={event.status === "active" ? "棋" : "兵"} className="border-0" />
                <div className="relative p-3">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{event.category}</p>
                  <p className="mt-4 font-serif text-[clamp(3rem,6vw,4.5rem)] leading-none text-lacquer/10">{index === 0 ? "MEET" : "EVENT"}</p>
                  <h3 className="-mt-3 font-serif text-3xl leading-none text-ink">{event.title}</h3>
                  <div className="mt-5 grid gap-3 text-sm text-muted">
                    <span className="flex gap-2"><CalendarDays className="h-4 w-4 text-gold" aria-hidden="true" />{event.date} · {event.time}</span>
                    <span className="flex gap-2"><MapPin className="h-4 w-4 text-gold" aria-hidden="true" />{event.location}</span>
                    <span>{event.skillLevel}</span>
                  </div>
                  <p className="mt-5 leading-7 text-muted">{event.description}</p>
                  <ArrowRight className="mt-6 h-5 w-5 text-lacquer transition group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button type="button" onClick={scrollPrev} className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-white text-ink hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold" aria-label="Previous events">
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={scrollNext} className="grid h-11 w-11 place-items-center rounded-full border border-[#E7D7C4] bg-white text-ink hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold" aria-label="Next events">
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
        <div className="flex gap-2" aria-label="Carousel position">
          {events.map((event, index) => (
            <button
              key={event.title}
              type="button"
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to event ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${selected === index ? "w-8 bg-lacquer" : "w-2.5 bg-[#E7D7C4]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
