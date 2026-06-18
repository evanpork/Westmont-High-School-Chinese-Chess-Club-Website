import Image from "next/image";

export function OfficerCard({
  name,
  role,
  email,
  image,
  imagePosition = "50% 38%"
}: {
  name: string;
  role: string;
  email: string;
  image: string;
  imagePosition?: string;
}) {
  return (
    <article className="group rounded-md border border-[#E7D7C4] bg-white p-3 shadow-editorial transition duration-300 hover:-translate-y-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper text-ink">
        <Image
          src={image}
          alt={`${name}, ${role}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <h3 className="mt-4 font-serif text-3xl text-ink">{name}</h3>
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{role}</p>
      <a href={`mailto:${email}`} className="mt-2 block break-words text-sm font-semibold text-muted transition hover:text-lacquer">
        {email}
      </a>
    </article>
  );
}
