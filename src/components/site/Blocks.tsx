import type { Block } from "@/lib/content";

/** Renders one content block of a section page in its layout. */
export function BlockBody({ block }: { block: Block }) {
  if (block.layout === "cards") {
    return (
      <ul className={`grid gap-4 ${block.entries.length > 2 ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        {block.entries.map((e) => (
          <li key={e.title + (e.meta ?? "")} className="lift rounded-2xl border border-line bg-white p-6">
            <span aria-hidden className="mb-4 block h-1 w-8 rounded-full bg-teal" />
            <p className="text-lg font-semibold leading-snug">{e.title}</p>
            {e.meta && <p className="mt-1 text-sm text-teal">{e.meta}</p>}
            {e.text && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.text}</p>}
          </li>
        ))}
      </ul>
    );
  }

  // timeline and list share a structure; timeline gets the rail and dots
  const rail = block.layout === "timeline";
  return (
    <ol className={rail ? "relative space-y-8 border-l border-teal-soft pl-8" : "divide-y divide-line border-y border-line"}>
      {block.entries.map((e) => (
        <li key={e.title + (e.meta ?? "") + (e.year ?? "")} className={rail ? "relative" : "grid grid-cols-[4.5rem_1fr] gap-4 py-4"}>
          {rail && <span aria-hidden className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal ring-4 ring-white" />}
          {e.year && <p className={`text-sm font-semibold text-teal ${rail ? "" : "pt-0.5"}`}>{e.year}</p>}
          <div>
            <p className={`font-semibold leading-snug ${rail ? "mt-1 text-lg" : ""}`}>{e.title}</p>
            {e.meta && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{e.meta}</p>}
            {e.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
