"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type ContentsEntry = {
  id: string;
  text: string;
  /** A part heading, set apart from the entries that follow it. */
  isPart?: boolean;
};

// A section counts as current once its top passes just under the fixed navbar.
const READING_LINE = 160;

function useCurrentSection(entries: ContentsEntry[]) {
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      for (const { id } of entries) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top > READING_LINE) break;
        current = id;
      }
      setCurrentId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [entries]);

  return currentId;
}

function scrollToTop() {
  window.scrollTo({ top: 0 });
  // Drop the section hash, so a reload doesn't jump back down.
  history.replaceState(history.state, "", window.location.pathname);
}

function ContentsList({
  entries,
  currentId,
  onSelect,
}: {
  entries: ContentsEntry[];
  currentId?: string;
  onSelect?: () => void;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  // Keep the current entry in view inside the list's own scroll box. This sets
  // scrollTop directly because scrollIntoView would also move the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link) return;
    const box = list.getBoundingClientRect();
    const row = link.getBoundingClientRect();
    if (row.top < box.top + 24 || row.bottom > box.bottom - 24) {
      list.scrollTop += row.top - box.top - box.height / 2;
    }
  }, [currentId]);

  return (
    <ol
      ref={listRef}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
    >
      {entries.map((entry) => {
        const isCurrent = entry.id === currentId;
        return (
          <li key={entry.id} className={cn(entry.isPart && "pt-4 first:pt-0")}>
            <a
              href={`#${entry.id}`}
              onClick={onSelect}
              aria-current={isCurrent ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center border-l-2 py-1.5 pl-4 pr-2 leading-snug transition-colors lg:min-h-0",
                entry.isPart && "font-semibold",
                isCurrent
                  ? "border-primary bg-primary/10 font-semibold text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {entry.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Contents for a long document: a sticky sidebar on wide screens, and a bar
 * with a pop-up list on small ones. Put it in the same grid as the document. */
export default function ContentsNav({ entries }: { entries: ContentsEntry[] }) {
  const currentId = useCurrentSection(entries);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const current = entries.find((entry) => entry.id === currentId);

  return (
    <>
      <aside className="hidden lg:block">
        <nav
          aria-label="Contents"
          className="sticky top-32 flex max-h-[calc(100vh-10rem)] flex-col text-sm"
        >
          <Link
            href="/resources"
            className="mb-6 inline-flex items-center text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
            Back to Resources
          </Link>
          <p className="mb-3 font-galano text-base font-bold">Contents</p>
          <ContentsList entries={entries} currentId={currentId} />
          <button
            type="button"
            onClick={scrollToTop}
            className={cn(
              "mt-4 inline-flex items-center self-start text-muted-foreground transition-opacity hover:text-foreground",
              !current && "invisible opacity-0",
            )}
          >
            <ArrowUp className="mr-1 h-4 w-4" aria-hidden />
            Back to top
          </button>
        </nav>
      </aside>

      {/* Sticky, not fixed, so it stops at the end of the document instead of
          covering the footer. */}
      <div
        ref={barRef}
        className="sticky bottom-4 z-30 order-last mt-8 lg:hidden"
      >
        {open && (
          <nav
            id="contents-panel"
            aria-label="Contents"
            className="absolute inset-x-0 bottom-full mb-2 flex max-h-[60vh] flex-col rounded-xl border bg-background p-3 text-base shadow-xl"
          >
            <ContentsList
              entries={entries}
              currentId={currentId}
              onSelect={() => setOpen(false)}
            />
          </nav>
        )}
        <div className="flex items-stretch overflow-hidden rounded-full border border-foreground/20 bg-background shadow-lg">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="contents-panel"
            onClick={() => setOpen(!open)}
            className="flex min-h-12 min-w-0 flex-1 items-center gap-2 pl-5 pr-3 text-left"
          >
            <ChevronUp
              className={cn(
                "h-5 w-5 shrink-0 transition-transform motion-reduce:transition-none",
                open && "rotate-180",
              )}
              aria-hidden
            />
            <span className="shrink-0 font-semibold">Contents</span>
            {current && (
              <span className="truncate text-sm text-muted-foreground">
                {current.text}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex w-14 shrink-0 items-center justify-center border-l"
          >
            <ArrowUp className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}
