import GithubSlugger from "github-slugger";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * "2025-07-07" -> "7 July 2025". Article dates are plain calendar days, so they
 * are formatted as text: going through `new Date()` reads them as UTC midnight
 * and shows the day before anywhere west of Greenwich.
 */
export function formatNewsDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  const month = match && MONTHS[Number(match[2]) - 1];
  return match && month ? `${Number(match[3])} ${month} ${match[1]}` : date;
}

export const newsYear = (date: string) => date.slice(0, 4);

/** Files named "!something" are photos that must be shown whole, not cropped. */
export const showsWhole = (image: string) => image.startsWith("/news/!");

const toPlainText = (markdown: string) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The opening sentences of an article's first real paragraph. */
export function newsExcerpt(content: string, maxLength = 240): string {
  const paragraph = content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block && !/^(#|!\[|\||<|[-*•] |_[^_]*_$)/.test(block));
  if (!paragraph) return "";

  const text = toPlainText(paragraph);
  if (text.length <= maxLength) return text;

  const head = text.slice(0, maxLength + 1);
  const sentenceEnd = head.search(/[.!?](?=\s[^.!?]*$)/);
  if (sentenceEnd > maxLength / 3) return head.slice(0, sentenceEnd + 1);
  return head.slice(0, head.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

const normalise = (text: string) =>
  toPlainText(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/**
 * Prepares a body for display without touching the content files: drops an
 * opening heading that repeats the title and a second copy of the lead image,
 * lifts an opening italic line out as the lead image's caption, and turns an
 * <em> wrapped around whole paragraphs (a quoted post) into a block quote.
 */
export function prepareArticle(
  content: string,
  title: string,
  image: string,
): { body: string; caption?: string } {
  let body = content.trim();

  const heading = /^#{1,6}\s+(.+?)\s*#*(?:\n|$)/.exec(body);
  if (heading && normalise(heading[1]) === normalise(title)) {
    body = body.slice(heading[0].length).trim();
  }

  const caption = /^_([^_\n]+)_\s*\n\s*\n/.exec(body);
  if (caption) body = body.slice(caption[0].length);

  body = body.replace(/^!\[[^\]]*\]\(([^)\s]+)\)[ \t]*$/gm, (line, src) =>
    // Blank lines around it keep the image out of the neighbouring paragraph.
    src === image ? "" : `\n${line}\n`,
  );

  body = body.replace(/^<em>\s*\n([\s\S]*?)\n<\/em>\s*$/gm, (_, quoted) =>
    quoted.replace(/^/gm, "> "),
  );

  return { body, caption: caption?.[1] };
}

export type ArticleHeading = { id: string; text: string };

/**
 * The article's top-level sections, with the ids rehype-slug will give them.
 * Every heading is slugged so that duplicate counters line up.
 */
export function articleHeadings(body: string): ArticleHeading[] {
  const slugger = new GithubSlugger();
  const headings = [...body.matchAll(/^(#{1,6})\s+(.+?)\s*#*$/gm)].map(
    ([, hashes, raw]) => {
      const text = toPlainText(raw);
      return { depth: hashes.length, text, id: slugger.slug(text) };
    },
  );
  const top = Math.min(...headings.map((h) => h.depth));
  return headings.filter((h) => h.depth === top);
}
