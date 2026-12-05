import type { ReactNode } from "react";
import { MathText } from "@/components/formula-math";
import { useGlossMode } from "@/lib/gloss-mode";
import { cn } from "@/lib/cn";

export function zipText(en: string[] = [], zh: string[] = []) {
  const count = Math.max(en.length, zh.length);
  return Array.from({ length: count }, (_, index) => ({
    en: en[index] ?? "",
    zh: zh[index] ?? "",
  })).filter((item) => item.en || item.zh);
}

export function GlossPair({
  en,
  zh,
  enClass,
  zhClass,
}: {
  en: ReactNode;
  zh?: ReactNode;
  enClass?: string;
  zhClass?: string;
}) {
  const { mode } = useGlossMode();
  const showZh = mode === "parallel" && zh;
  return (
    <div>
      <div lang="en" className={cn("min-w-0 text-[1.0625rem] leading-[1.75]", enClass)}>
        {en}
      </div>
      {showZh ? (
        <div lang="zh-Hant" className={cn("mt-2 border-l-2 border-line pl-3 text-[0.95rem] leading-[1.8] text-muted", zhClass)}>
          {zh}
        </div>
      ) : null}
    </div>
  );
}

export function GlossBlocks({ en, zh }: { en?: string[]; zh?: string[] }) {
  const rows = zipText(en, zh);
  if (rows.length === 0) return null;
  return (
    <div className="mt-5 space-y-8">
      {rows.map((rowItem, index) => (
        <GlossPair
          key={`${index}-${rowItem.en.slice(0, 24)}`}
          en={<p className={rowItem.en.includes("$") ? "leading-[2.5]" : undefined}><MathText text={rowItem.en} /></p>}
          zh={rowItem.zh ? <p className={rowItem.zh.includes("$") ? "leading-[2.5]" : undefined}><MathText text={rowItem.zh} /></p> : undefined}
        />
      ))}
    </div>
  );
}

export function GlossList({ en, zh }: { en?: string[]; zh?: string[] }) {
  const { mode } = useGlossMode();
  const rows = zipText(en, zh);
  if (rows.length === 0) return null;
  return (
    <ul className="mt-5 list-disc space-y-4 pl-5 marker:text-accent">
      {rows.map((item, index) => (
        <li key={`${index}-${item.en.slice(0, 24)}`} className="leading-[1.75]">
          <span lang="en"><MathText text={item.en} /></span>
          {mode === "parallel" && item.zh ? (
            <span lang="zh-Hant" className="mt-1 block text-[0.95rem] leading-[1.8] text-muted">
              <MathText text={item.zh} />
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
