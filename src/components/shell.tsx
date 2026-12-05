import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useGlossMode } from "@/lib/gloss-mode";
import { cn } from "@/lib/cn";

const NAV = [
  { to: "/", en: "Map" },
  { to: "/practice", en: "Practice" },
  { to: "/sheet", en: "A4" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const { mode, setMode } = useGlossMode();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="no-print sticky top-0 z-30 border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:h-16 sm:flex-nowrap sm:px-6 sm:py-0">
          <Link to="/" className="flex shrink-0 items-baseline gap-2">
            <span className="font-display text-2xl text-accent">5434</span>
            <span className="text-sm font-semibold tracking-wide">Desk</span>
          </Link>
          <nav className="order-last flex w-full min-w-0 gap-1 overflow-x-auto sm:order-none sm:ml-auto sm:w-auto sm:overflow-visible">
            {NAV.map((item) => {
              const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold",
                    active ? "bg-accent text-accent-fg" : "text-ink hover:bg-card",
                  )}
                >
                  {item.en}
                </Link>
              );
            })}
          </nav>
          <div role="group" aria-label="Notes language" className="ml-auto flex rounded-lg border border-line bg-card p-0.5 sm:ml-0">
            {(
              [
                ["parallel", "EN + 中"],
                ["en", "EN"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
                className={cn(
                  "min-h-11 rounded-md px-3 text-sm font-semibold",
                  mode === id ? "bg-accent text-accent-fg" : "text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <p className="border-b border-line bg-stamp-soft text-stamp">
        <span className="mx-auto block max-w-6xl px-4 py-2 text-sm leading-relaxed sm:px-6">
          For personal revision only. Not the course materials, and not for redistribution or submission as your own work.
          {mode === "parallel" ? (
            <span lang="zh-Hant" className="mt-0.5 block text-[0.95rem]">只供個人溫習。不是課程原文，不可轉載，亦不可當作自己的功課提交。</span>
          ) : null}
        </span>
      </p>
      <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</div>
      <footer className="border-t border-line">
        <p lang="en" className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted sm:px-6">
          Personal revision notes, rewritten from the COMP5434 slides (Jieming Shi, PolyU) so the numbers can be recomputed. Not the original slides.
          {mode === "parallel" ? (
            <span lang="zh-Hant" className="mt-1 block text-[0.95rem] leading-[1.75]">
              依課堂投影片用自己的話重寫，方便重算。只供個人溫習，不是投影片原文。
            </span>
          ) : null}
        </p>
      </footer>
    </div>
  );
}