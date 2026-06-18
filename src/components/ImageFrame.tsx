import Image from "next/image";

type ImageFrameProps = {
  label: string;
  recommendedSize: string;
  aspectRatio?: string;
  intendedType?: string;
  piece?: string;
  src?: string;
  variant?: "light" | "dark";
  className?: string;
};

export function ImageFrame({
  label,
  aspectRatio = "16/9",
  intendedType = "Club image",
  piece = "棋",
  src,
  className = ""
}: ImageFrameProps) {
  if (src) {
    return (
      <div
        className={`relative isolate overflow-hidden rounded-md border border-[#E7D7C4] bg-white text-ink ${className}`}
        style={{ aspectRatio }}
      >
        <Image src={src} alt={label} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`visual-frame group relative isolate overflow-hidden rounded-md border border-[#E7D7C4] bg-white text-ink ${className}`}
      style={{ aspectRatio }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(184,137,58,.18),transparent_18rem),radial-gradient(circle_at_78%_70%,rgba(185,38,38,.13),transparent_20rem),linear-gradient(135deg,#FFFFFF,#F8F1E7)]" aria-hidden="true" />
      <div className="absolute inset-0 visual-board text-lacquer" aria-hidden="true" />
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-gold/20 bg-lacquer/25 transition duration-500 group-hover:scale-110" />
      <div className="absolute left-1/2 top-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#E7D7C4] bg-white/75 shadow-glow" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[56%] font-sc text-7xl text-lacquer/30">
        {piece}
      </div>
      <div className="absolute inset-x-5 bottom-5 rounded-sm border border-[#E7D7C4] bg-white/90 p-4 text-ink shadow-editorial backdrop-blur-sm">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          {label}
        </p>
        <p className="mt-2 text-sm text-muted">{intendedType}</p>
      </div>
    </div>
  );
}
