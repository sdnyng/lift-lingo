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
      <div className="flex items-start justify-between gap-3 sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <p className="break-words font-mono text-[15px] font-medium tracking-tight text-ink sm:text-base">
              {term.en}
            </p>
            {term.abbr ? (
              <span className="rounded-sm bg-steel/10 px-1.5 py-0.5 font-mono text-xs font-medium uppercase tracking-wider text-steel">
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
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white/80 px-3 text-sm font-medium text-ink-muted transition hover:border-steel/40 hover:text-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel active:bg-paper-2 sm:min-h-9 sm:min-w-0 sm:opacity-0 sm:group-hover:opacity-100"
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
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-24 pt-6 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
      <header className="relative animate-rise overflow-hidden pb-8 sm:pb-14">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-steel">
          <span className="animate-pulse-dot inline-block size-1.5 rounded-full bg-signal" />
          Field Companion
        </div>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-[2.35rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:mt-4 sm:text-5xl md:text-6xl">
          Lift Lexicon
        </h1>
        <p className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold text-steel sm:text-2xl">
          电梯行业专业英语
        </p>
        <div className="animate-sweep mt-4 h-px w-28 bg-signal sm:mt-5" />
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:mt-5 sm:text-lg">
          接待外国客户用的高频分类词汇表。覆盖轿厢、主机、变频器、安全装置、井道土建、维保与商务沟通。
        </p>
        <p className="mt-3 font-mono text-xs text-ink-muted/80">
          {terms.length} terms · {categories.length} categories · EN ↔ CN
        </p>
      </header>

      <div className="sticky top-0 z-20 -mx-4 border-y border-line bg-paper/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 sm:py-3 lg:-mx-8 lg:px-8">
        <label className="sr-only" htmlFor="glossary-search">
          搜索词汇
        </label>
        <div className="flex items-center gap-3">
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索：car / 轿厢 / VFD…"
            enterKeyHint="search"
            autoCapitalize="off"
            autoCorrect="off"
            className="min-h-11 w-full flex-1 rounded-lg border border-line bg-white px-3.5 text-base text-ink shadow-[0_1px_0_rgba(20,24,30,0.04)] outline-none transition placeholder:text-ink-muted/60 focus:border-steel/50 focus:ring-2 focus:ring-steel/15 sm:min-h-10 sm:px-4 sm:text-sm"
          />
          <p className="hidden shrink-0 font-mono text-xs text-ink-muted sm:block">
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-2.5 sm:hidden">
          <label className="sr-only" htmlFor="glossary-category">
            选择分类
          </label>
          <select
            id="glossary-category"
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="min-h-11 w-full appearance-none rounded-lg border border-line bg-white bg-[length:1rem] bg-[right_0.85rem_center] bg-no-repeat px-3.5 pr-10 text-base text-ink outline-none focus:border-steel/50 focus:ring-2 focus:ring-steel/15"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%215a6570' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="all">全部分类（{filtered.length}）</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.cn}
              </option>
            ))}
          </select>
        </div>

        <div className="relative mt-2.5 hidden sm:block">
          <div
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper/95 to-transparent"
          />
        </div>

        <p className="mt-2 font-mono text-xs text-ink-muted sm:hidden">
          {filtered.length} 条结果
        </p>
      </div>

      {activeCategory ? (
        <div className="animate-rise mt-6 rounded-xl border border-line bg-white/55 px-4 py-4 sm:mt-8 sm:px-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal">
            {activeCategory.en}
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-bold text-ink">
            {activeCategory.cn}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{activeCategory.blurb}</p>
        </div>
      ) : null}

      <main className="mt-6 space-y-8 sm:mt-8 sm:space-y-10">
        {grouped.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-white/40 px-6 py-14 text-center sm:py-16">
            <p className="font-[family-name:var(--font-syne)] text-lg font-semibold text-ink">
              没有匹配词条
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              试试英文关键词、中文或缩写（如 COP、MRL、UCMP）。
            </p>
            <button
              type="button"
              className="mt-5 inline-flex min-h-11 items-center px-2 text-sm font-medium text-steel underline-offset-4 hover:underline"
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
              className="scroll-mt-40 sm:scroll-mt-36"
            >
              {filter === "all" ? (
                <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
                  <div className="min-w-0">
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
              <ul className="rounded-xl border border-line bg-white/60 px-3.5 sm:px-5">
                {sectionTerms.map((term, i) => (
                  <TermRow key={term.id} term={term} index={i} />
                ))}
              </ul>
            </section>
          ))
        )}
      </main>

      <footer className="mt-14 border-t border-line pt-6 text-sm leading-relaxed text-ink-muted sm:mt-16">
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
      className={`inline-flex min-h-10 shrink-0 items-center rounded-md px-3.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel ${
        active
          ? "bg-steel text-white shadow-sm"
          : "bg-white/70 text-ink-muted hover:bg-white hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
