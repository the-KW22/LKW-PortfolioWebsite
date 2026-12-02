"use client";

import "../sections/home/home.css";
import { useScroll } from "@/components/motion/ScrollProvider";
import { site } from "@/content/site";

/** Footer: copyright, past versions, back to top. */
export function Footer() {
  const { scrollTo } = useScroll();

  return (
    <footer className="border-t border-line px-[5vw] py-6">
      <div className="mono-label relative flex flex-wrap items-center justify-between gap-5 text-mute">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>
          Past versions:{" "}
          {site.pastVersions.map((v, i) => (
            <span key={v.href}>
              {i > 0 ? " · " : null}
              {/* Plain <a>: separate documents, not routes of this app. */}
              <a href={v.href} className="text-ink underline underline-offset-4 transition-colors hover:text-lime">
                {v.label}
              </a>
            </span>
          ))}
        </span>
        <span>Built with Next.js, GSAP and Three.js</span>
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="text-ink transition-colors hover:text-lime"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
