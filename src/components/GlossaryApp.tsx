"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  categories,
  terms,
  type CategoryId,
  type Term,
} from "@/data/glossary";

type Filter = "all" | CategoryId;

function matchesQuery(term: Term, q: string): boolean {
  if (!q) return true;
  const hay = [term.en, term.cn, term.abbr ?? "", term.note ?? ""]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function TermRow({ term, index }: { term: Term; index: number }) {
  const [copied, setCopied] = useState(false);

  async function copyLine() {
    const text = term.abbr
      ? `${term.en} (${term.abbr}) — ${term.cn}`
      : `${term.en} — ${term.cn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard may be blocked */
    }
  }

  return (
    <li
      className="group animate-rise border-b border-line py-4 last:border-b-0 sm:py-5"
      style={{ animationDelay: `${Math.min(index, 12) * 28}ms` }}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-mono text-[15px] font-medium tracking-tight text-ink sm:text-base">
              {term.en}
            </p>
            {term.abbr ? (
              <span className="rounded-sm bg-steel/10 px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-steel">
                {term.abbr}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-[15px] font-medium text-steel-deep sm:text-base">
            {term.cn}
          </p>
          {term.note ? (
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {term.note}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={copyLine}
          className="shrink-0 self-start rounded-md border border-line bg-white/70 px-2.5 py-1.5 text-xs font-medium text-ink-muted transition hover:border-steel/40 hover:text-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel sm:opacity-0 sm:group-hover:opacity-100"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </div>
    </li>
  );
}

export default function GlossaryApp() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    return terms.filter((term) => {
      if (filter !== "all" && term.category !== filter) return false;
      return matchesQuery(term, deferredQuery);
    });
  }, [filter, deferredQuery]);

  const grouped = useMemo(() => {
    const map = new Map<CategoryId, Term[]>();
    for (const term of filtered) {
      const list = map.get(term.category) ?? [];
      list.push(term);
      map.set(term.category, list);
    }
    return categories
      .filter((c) => map.has(c.id))
      .map((c) => ({ category: c, terms: map.get(c.id)! }));
  }, [filtered]);

  const activeCategory =
    filter === "all" ? null : categories.find((c) => c.id === filter) ?? null;

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <header className="relative animate-rise overflow-hidden pb-10 sm:pb-14">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-steel">
          <span className="animate-pulse-dot inline-block size-1.5 rounded-full bg-signal" />
          Field Companion
        </div>
        <h1 className="mt-4 font-[family-name:var(--font-syne)] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Lift Lexicon
        </h1>
        <p className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold text-steel sm:text-2xl">
          电梯行业专业英语
        </p>
        <div className="animate-sweep mt-5 h-px w-28 bg-signal" />
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          接待外国客户用的高频分类词汇表。覆盖轿厢、主机、变频器、安全装置、井道土建、维保与商务沟通。
        </p>
        <p className="mt-3 font-mono text-xs text-ink-muted/80">
          {terms.length} terms · {categories.length} categories · EN ↔ CN
        </p>
      </header>

      <div className="sticky top-0 z-20 -mx-4 border-y border-line bg-paper/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <label className="sr-only" htmlFor="glossary-search">
          搜索词汇
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索：car / 轿厢 / VFD / 困人…"
              className="w-full rounded-lg border border-line bg-white/80 px-4 py-2.5 text-sm text-ink shadow-[0_1px_0_rgba(20,24,30,0.04)] outline-none transition placeholder:text-ink-muted/60 focus:border-steel/50 focus:ring-2 focus:ring-steel/15"
            />
          </div>
          <p className="shrink-0 font-mono text-xs text-ink-muted sm:text-right">
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="词汇分类"
        >
          <FilterChip
            active={filter === "all"}
            onClick={() => setFilter("all")}
            label="全部"
          />
          {categories.map((c) => (
            <FilterChip
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(c.id)}
              label={c.cn}
            />
          ))}
        </div>
      </div>

      {activeCategory ? (
        <div className="animate-rise mt-8 rounded-xl border border-line bg-white/55 px-4 py-4 sm:px-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            {activeCategory.en}
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-bold text-ink">
            {activeCategory.cn}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{activeCategory.blurb}</p>
        </div>
      ) : null}

      <main className="mt-8 space-y-10">
        {grouped.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-white/40 px-6 py-16 text-center">
            <p className="font-[family-name:var(--font-syne)] text-lg font-semibold text-ink">
              没有匹配词条
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              试试英文关键词、中文或缩写（如 COP、MRL、UCMP）。
            </p>
            <button
              type="button"
              className="mt-5 text-sm font-medium text-steel underline-offset-4 hover:underline"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              清除筛选
            </button>
          </div>
        ) : (
          grouped.map(({ category, terms: sectionTerms }) => (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-36"
            >
              {filter === "all" ? (
                <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
                  <div>
                    <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-ink sm:text-2xl">
                      {category.cn}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs tracking-wide text-ink-muted">
                      {category.en}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-muted">
                    {sectionTerms.length}
                  </span>
                </div>
              ) : null}
              <ul className="rounded-xl border border-line bg-white/60 px-4 sm:px-5">
                {sectionTerms.map((term, i) => (
                  <TermRow key={term.id} term={term} index={i} />
                ))}
              </ul>
            </section>
          ))
        )}
      </main>

      <footer className="mt-16 border-t border-line pt-6 text-sm text-ink-muted">
        <p>
          接待提示：美式英文多用 <span className="font-mono">elevator</span>
          ，英联邦多用 <span className="font-mono">lift</span>
          。出口项目先确认适用安全标准（EN 81 / ASME A17.1 / GB 等）。
        </p>
      </footer>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel ${
        active
          ? "bg-steel text-white shadow-sm"
          : "bg-white/70 text-ink-muted hover:bg-white hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
