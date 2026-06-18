import { CircleDashed } from "lucide-react";

export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <div className="rounded-md border border-dashed border-[#E7D7C4] bg-white p-8 text-ink shadow-editorial">
      <CircleDashed className="mb-4 h-6 w-6 text-jade" aria-hidden="true" />
      <h3 className="font-serif text-2xl">{title}</h3>
      {body ? <p className="mt-3 text-muted">{body}</p> : null}
    </div>
  );
}
