"use client";

import { useState } from "react";
import { xiangqiPieces } from "@/data/xiangqiPieces";
import { XiangqiBoard } from "./XiangqiBoard";

export function PieceExplorer() {
  const [selectedId, setSelectedId] = useState(xiangqiPieces[0].id);
  const selected = xiangqiPieces.find((piece) => piece.id === selectedId) ?? xiangqiPieces[0];

  return (
    <section className="relative overflow-hidden rounded-[1.75rem] border border-[#E7D7C4] bg-white p-4 shadow-editorial md:p-7">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lacquer/10 blur-3xl" aria-hidden="true" />
      <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-lacquer">Interactive piece explorer</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2" role="tablist" aria-label="Xiangqi pieces">
            {xiangqiPieces.map((piece) => (
              <button
                key={piece.id}
                type="button"
                role="tab"
                aria-selected={piece.id === selected.id}
                onClick={() => setSelectedId(piece.id)}
                className={`rounded-full border p-3 text-left transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                  piece.id === selected.id
                    ? "border-lacquer bg-lacquer text-white shadow-glow"
                    : "border-[#E7D7C4] bg-paper text-ink hover:border-gold hover:bg-white"
                }`}
              >
                <span className="font-sc text-3xl">{piece.character}</span>
                <span className="block text-sm font-bold">{piece.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 border border-[#E7D7C4] bg-paper p-5">
            <p className="font-sc text-7xl text-lacquer">{selected.character}</p>
            <h3 className="mt-2 font-serif text-4xl text-ink">{selected.name}</h3>
            <p className="mt-4 leading-7 text-muted">{selected.movement}</p>
            <p className="mt-4 border-l-4 border-gold bg-paper/7 p-4 text-sm leading-6 text-muted">
              <strong className="text-ink">Beginner note:</strong> {selected.strategy}
            </p>
          </div>
        </div>
        <div className="min-h-[360px] rounded-[1.25rem] border border-[#E7D7C4] bg-paper p-4 shadow-glow">
          <XiangqiBoard paths={selected.paths} />
        </div>
      </div>
    </section>
  );
}
