import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import GithubSlugger from "github-slugger";
import "katex/dist/katex.min.css";
import ContentsNav, { type ContentsEntry } from "../contents-nav";
import Mermaid from "./mermaid";
import styles from "./whitepaper.module.css";

const WHITEPAPER_FILE = path.join(
  process.cwd(),
  "content/whitepaper/sundial-whitepaper-v1.md",
);

export const metadata: Metadata = {
  title: "Whitepaper | Sundial Protocol",
  description:
    "Sundial Protocol: Architecture, Ledger Rules, and Implementation. The specification of Sundial's optimistic rollup for UTXO-based networks.",
};

// Mirrors rehype-slug: every heading is slugged in document order (so duplicate
// counters line up), but only parts and chapters go in the sidebar.
function extractToc(markdown: string): ContentsEntry[] {
  const slugger = new GithubSlugger();
  const toc: ContentsEntry[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;
    const depth = match[1].length;
    const text = match[2];
    const id = slugger.slug(text);
    if (depth <= 2) toc.push({ id, text, isPart: depth === 1 });
  }
  // Drop the document title; the page renders it at the top.
  return toc.slice(1);
}

export default async function Whitepaper() {
  const markdown = await fs.readFile(WHITEPAPER_FILE, "utf8");
  const toc = extractToc(markdown);

  return (
    <div className="container px-4 pb-24 pt-10 md:px-8">
      <Link
        href="/resources"
        className="mb-6 inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground lg:hidden"
      >
        <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
        Back to Resources
      </Link>
      <div className="flex flex-col lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        <ContentsNav entries={toc} />

        <article className={`prose ${styles.article}`}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeRaw, rehypeSlug, rehypeKatex]}
            components={{
              // The page has one h1, the title. The four parts are level-one
              // headings in the source, so they render as styled h2s.
              h1: ({ node, ...props }) =>
                node?.position?.start.line === 1 ? (
                  <h1 {...props} />
                ) : (
                  <h2 {...props} data-part />
                ),
              pre: ({ children, node, ...props }) => {
                const code = node?.children[0];
                const className =
                  code?.type === "element" ? code.properties.className : null;
                if (
                  Array.isArray(className) &&
                  className.includes("language-mermaid")
                ) {
                  return <>{children}</>;
                }
                return <pre {...props}>{children}</pre>;
              },
              code: ({ className, children, node: _node, ...props }) => {
                if (className?.includes("language-mermaid")) {
                  return <Mermaid chart={String(children).trim()} />;
                }
                return (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
              table: ({ node: _node, ...props }) => (
                <div className={styles.scrollBox} tabIndex={0}>
                  <table {...props} />
                </div>
              ),
              a: ({ node: _node, href, ...props }) => {
                const external = href?.startsWith("http");
                return (
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    {...props}
                  />
                );
              },
            }}
          >
            {markdown}
          </ReactMarkdown>

          <hr />
          <p className="text-sm">
            <FileText
              className="mr-2 inline h-4 w-4 align-text-bottom"
              aria-hidden
            />
            Looking for the earlier Midgard-based specification?{" "}
            <a href="/sundial.pdf" target="_blank" rel="noopener noreferrer">
              Download the previous whitepaper (PDF)
            </a>
          </p>
        </article>
      </div>
    </div>
  );
}
