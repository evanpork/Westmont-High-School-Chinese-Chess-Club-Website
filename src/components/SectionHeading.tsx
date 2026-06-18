type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-lacquer">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-[clamp(2.4rem,5.8vw,5.8rem)] leading-[0.9] text-ink">
        {title}
      </h2>
      {body ? <p className="mt-5 text-lg leading-8 text-muted">{body}</p> : null}
    </div>
  );
}
