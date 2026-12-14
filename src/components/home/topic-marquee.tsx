import { Atom } from "lucide-react";

const topics = [
  "Mekanika",
  "Getaran & Gelombang",
  "Optika",
  "Termodinamika",
  "Listrik & Magnet",
  "Fisika Modern",
  "Eksperimen",
  "Simulasi Virtual",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {topics.map((topic) => (
        <span
          key={topic}
          className="flex items-center gap-6 px-7 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-muted"
        >
          {topic}
          <Atom className="size-3 text-brand/60" strokeWidth={1.5} />
        </span>
      ))}
    </div>
  );
}

export function TopicMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/30 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        <Row />
        <Row />
      </div>
    </div>
  );
}
