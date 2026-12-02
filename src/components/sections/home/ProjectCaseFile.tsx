"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useScroll } from "@/components/motion/ScrollProvider";
import type { ExperienceProject } from "@/content/types";

const pad = (n: number) => String(n).padStart(2, "0");
/** Scroll distance (as % of the viewport) the pinned case-file spends on each project. */
const SCROLL_PER_PROJECT = 70;

/**
 * NM Media project case-file. On desktop with motion allowed the block pins and scroll swaps the
 * active project (rail on the left, full detail on the right). On mobile, with reduced motion, or
 * before JS runs, every project is a plain stacked card and the rail is hidden, so nothing is lost.
 * The pinned mode is switched on by `data-pinned` on the stage, set only while the media query matches.
 */
export function ProjectCaseFile({ projects, heading }: { projects: ExperienceProject[]; heading: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { scrollTo } = useScroll();
  const n = projects.length;

  useGSAP(
    () => {
      const el = stage.current;
      if (!el || n < 2) return; // a single project has nothing to swap, so it does not pin
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.pinned = "true";
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 14%",
          end: `+=${n * SCROLL_PER_PROJECT}%`,
          pin: true,
          // Measured before the timeline line and header ruler, so they see the pin spacer's height.
          refreshPriority: 1,
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n))),
        });
        trigger.current = st;
        return () => {
          st.kill();
          trigger.current = null;
          delete el.dataset.pinned;
          setActive(0);
        };
      });
      return () => mm.revert();
    },
    { scope: stage, dependencies: [n] },
  );

  // Pinned: the wheel scrolls the page, except over an overflowing active card, which scrolls itself
  // until it hits its top or bottom and then hands the wheel back to the page.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (el.dataset.pinned !== "true") return;
      const card = el.querySelector<HTMLElement>('article[data-active="true"]');
      if (!card || !card.contains(e.target as Node) || card.scrollHeight <= card.clientHeight + 1) return;
      const atTop = card.scrollTop <= 0;
      const atEnd = card.scrollTop + card.clientHeight >= card.scrollHeight - 1;
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atEnd)) return;
      e.preventDefault();
      e.stopPropagation(); // keep Lenis (listening on window) out of it
      card.scrollTop += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const go = (i: number) => {
    const st = trigger.current;
    if (st) scrollTo(st.start + ((st.end - st.start) * (i + 0.5)) / n);
  };

  return (
    <div
      ref={stage}
      className="group mt-6 grid gap-4 data-[pinned=true]:grid-cols-[210px_1fr] md:gap-8 data-[pinned=true]:min-h-[58svh] data-[pinned=true]:content-start"
    >
      {/* The real heading scrolls away once pinned, so repeat the section + company inside the pinned stage. */}
      <p className="mono-label hidden text-mute group-data-[pinned=true]:block md:col-span-2">
        04 / Experience <span className="text-lime">· {heading}</span>
      </p>
      <ol className="hidden flex-col gap-1 self-start border-l border-line group-data-[pinned=true]:flex">
        {projects.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === active ? "true" : undefined}
              data-cursor="hover"
              className={`-ml-px w-full border-l-2 py-2 pl-4 text-left text-sm leading-snug transition-colors ${
                i === active ? "border-lime text-ink" : "border-transparent text-mute hover:text-ink"
              }`}
            >
              <span className={`mono-label mb-0.5 block ${i === active ? "text-lime" : ""}`}>{pad(i + 1)}</span>
              {p.name}
            </button>
          </li>
        ))}
      </ol>

      <div className="grid gap-3 group-data-[pinned=true]:gap-0">
        {projects.map((p, i) => (
          <article
            key={p.id}
            data-active={i === active}
            className="rounded-xl border border-line bg-[#0b0b10] px-5 py-5 transition-[opacity,translate] duration-500 group-data-[pinned=true]:col-start-1 group-data-[pinned=true]:row-start-1 group-data-[pinned=true]:px-8 group-data-[pinned=true]:py-7 group-data-[pinned=true]:max-h-[82svh] group-data-[pinned=true]:overflow-y-auto group-data-[pinned=true]:data-[active=false]:pointer-events-none group-data-[pinned=true]:data-[active=false]:translate-y-4 group-data-[pinned=true]:data-[active=false]:opacity-0"
          >
            <p className="mono-label text-mute">
              Project {pad(i + 1)} / {pad(n)}
            </p>
            <h4 className="mt-2 font-display text-[clamp(22px,2.4vw,38px)] leading-none font-extrabold tracking-[-0.03em]">
              {p.name}
            </h4>
            {p.highlights?.map((h) => (
              <p key={h.value} className="mt-5 text-[13.5px] leading-normal text-lime">
                <strong className="block font-display text-[clamp(44px,5.5vw,88px)] leading-none font-black tracking-[-0.04em]">
                  {h.value}
                </strong>
                {h.label}
              </p>
            ))}
            {p.story && open[p.id] ? (
              <div id={`story-${p.id}`} className="mt-5 max-w-2xl text-[15px] leading-normal text-[#b9b8c6]">
                <p className="font-serif text-[1.15em] text-ink italic">{p.story.lead}</p>
                {p.story.paragraphs.map((t) => (
                  <p key={t} className="mt-3">
                    {t}
                  </p>
                ))}
                {p.story.facts ? (
                  <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {p.story.facts.map((f) => (
                      <div key={f.label} className="max-w-[16rem]">
                        <dt className="font-display text-xl font-extrabold text-lime">{f.value}</dt>
                        <dd className="text-[12.5px] text-mute">{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            ) : (
              <ul className="mt-5 grid max-w-2xl gap-2.5 text-[15px] leading-normal text-[#b9b8c6]">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            {p.story ? (
              <button
                type="button"
                data-cursor="hover"
                aria-expanded={!!open[p.id]}
                aria-controls={`story-${p.id}`}
                onClick={() => {
                  setOpen((o) => ({ ...o, [p.id]: !o[p.id] }));
                  requestAnimationFrame(() => ScrollTrigger.refresh());
                }}
                className="mono-label mt-4 text-lime underline-offset-4 hover:underline"
              >
                {open[p.id] ? "Back to summary" : "Read the case study"}
              </button>
            ) : null}
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech used">
              {p.stack.map((t) => (
                <li
                  key={t.name}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                    t.ai ? "border-lime/50 text-lime" : "border-[#2a2935] text-[#b9b8c6]"
                  }`}
                >
                  {t.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
