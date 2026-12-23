import Image from "next/image";
import ReactMarkdown, { Components, ExtraProps } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

type Node = NonNullable<ExtraProps["node"]>["children"][number];

const isBlank = (node: Node) =>
  node.type === "text" && node.value.trim() === "";
const isTag = (node: Node, tag: string) =>
  node.type === "element" && node.tagName === tag;
/** An "&" between two bold lines still counts as part of the same question. */
const isJoiner = (node: Node) =>
  node.type === "text" && /^[\s&]*$/.test(node.value);

const components: Components = {
  p({ node, children }) {
    const nodes = (node?.children ?? []).filter((child) => !isBlank(child));

    // Images become figures, which can't sit inside a paragraph.
    if (nodes.length && nodes.every((child) => isTag(child, "img"))) {
      return <>{children}</>;
    }
    // Spacer line breaks typed between sections; margins do that job here.
    if (nodes.length && nodes.every((child) => isTag(child, "br"))) {
      return null;
    }
    // A paragraph that is bold from end to end is used as a heading, such as
    // the questions in an AMA.
    if (
      nodes.some((child) => isTag(child, "strong")) &&
      nodes.every((child) => isTag(child, "strong") || isJoiner(child))
    ) {
      return (
        <p className="!mb-4 !mt-12 font-galano text-xl leading-snug md:text-[1.375rem] md:leading-snug">
          {children}
        </p>
      );
    }
    // Lists typed with "•" are one paragraph in Markdown; keep their lines.
    const typedList = nodes.some(
      (child) => child.type === "text" && /^\s*•/m.test(child.value),
    );
    return (
      <p className={typedList ? "whitespace-pre-line" : undefined}>
        {children}
      </p>
    );
  },
  img({ src, alt = "" }) {
    if (typeof src !== "string") return null;
    // Short alt text is a label; a full phrase says who or what is pictured.
    const caption = alt.split(" ").length >= 8 ? alt : null;
    return (
      <figure>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          sizes="(min-width: 768px) 704px, 100vw"
          className="mx-auto h-auto max-h-[44rem] w-auto max-w-full rounded-sm border border-foreground/10"
        />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    );
  },
  table({ children }) {
    return (
      <div
        role="region"
        aria-label="Table"
        tabIndex={0}
        className="my-8 overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <table className="!my-0 min-w-[30rem] [overflow-wrap:normal]">{children}</table>
      </div>
    );
  },
};

export default function ArticleBody({ children }: { children: string }) {
  return (
    <div
      className={[
        "prose prose-lg max-w-none [overflow-wrap:anywhere] dark:prose-invert",
        "prose-headings:scroll-mt-32 prose-headings:text-balance prose-headings:font-bold prose-headings:tracking-tight",
        "prose-h2:mb-4 prose-h2:mt-14 prose-h2:text-3xl prose-h3:mt-12 prose-h3:text-2xl prose-h4:mt-10 prose-h4:text-xl",
        "prose-a:font-medium prose-a:text-foreground prose-a:decoration-primary prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:text-foreground",
        "prose-figure:my-10 prose-figcaption:text-base prose-figcaption:text-muted-foreground",
        "prose-table:text-base prose-th:text-foreground prose-td:align-top",
        "marker:text-muted-foreground",
        "prose-blockquote:my-10 prose-blockquote:border-l-4 prose-blockquote:pl-6 prose-blockquote:font-normal prose-blockquote:not-italic [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none",
        "[&>:first-child]:mt-0 [&>:last-child]:mb-0",
      ].join(" ")}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
