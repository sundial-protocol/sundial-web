import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getNews, NewsArticle } from "@/hooks/get-news";
import { cn } from "@/lib/utils";
import NewsImage from "../news-image";
import {
  ArticleHeading,
  articleHeadings,
  formatNewsDate,
  prepareArticle,
} from "../news-utils";
import ArticleBody from "./article-body";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const news = await getNews();
  const article = news.find((item) => item.id === id);
  return {
    title: article?.title || "Sundial News",
    description: article?.title || "",
    openGraph: {
      title: article?.title,
      description: article?.title,
      url: `https://${process.env.NEXT_PUBLIC_SITE_URL}/news/${id}`,
      images: [
        {
          url: article?.image || "/SocialDefaultLogo.png",
          width: 1200,
          height: 630,
          alt: article?.title,
        },
      ],
      type: "article",
    },
  };
}

function AllNewsLink() {
  return (
    <Link
      href="/news"
      className="-ml-1 inline-flex min-h-11 items-center gap-2 rounded-sm px-1 font-medium text-foreground/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowLeft aria-hidden className="h-4 w-4" />
      All news
    </Link>
  );
}

function SectionLinks({ headings }: { headings: ArticleHeading[] }) {
  return (
    <ul className="space-y-1 lg:space-y-0">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className="flex min-h-11 items-center py-1.5 text-base leading-snug text-foreground/80 decoration-primary decoration-2 underline-offset-4 hover:text-foreground hover:underline lg:min-h-0"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

function StoryLink({
  story,
  direction,
}: {
  story: NewsArticle;
  direction: "newer" | "older";
}) {
  const newer = direction === "newer";
  const Arrow = newer ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={`/news/${story.id}`}
      rel={newer ? "next" : "prev"}
      className={cn(
        "group block rounded-sm border-t-2 border-foreground/15 py-5 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        !newer && "sm:col-start-2 sm:text-right",
      )}
    >
      <span
        className={cn(
          "flex items-center gap-2 text-base text-muted-foreground",
          !newer && "sm:justify-end",
        )}
      >
        {newer && <Arrow aria-hidden className="h-4 w-4" />}
        {newer ? "Newer story" : "Older story"}
        {!newer && <Arrow aria-hidden className="h-4 w-4" />}
      </span>
      <span className="mt-2 block text-balance font-galano text-lg font-bold leading-snug decoration-primary decoration-2 underline-offset-4 group-hover:underline">
        {story.title}
      </span>
    </Link>
  );
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const news = await getNews();
  const currentIndex = news.findIndex((item) => item.id === id);
  const article = news[currentIndex];

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 md:px-8">
        <AllNewsLink />
        <h1 className="mt-4 text-4xl font-bold">Article Not Found</h1>
      </div>
    );
  }

  // The list runs newest first.
  const newer = news[currentIndex - 1];
  const older = news[currentIndex + 1];

  const { body, caption } = prepareArticle(
    article.content,
    article.title,
    article.image,
  );
  const headings = articleHeadings(body);
  const showSections = headings.length >= 3;

  return (
    <article
      className={cn(
        "mx-auto px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16",
        showSections ? "max-w-3xl lg:max-w-[66rem]" : "max-w-3xl",
      )}
    >
      <header>
        <AllNewsLink />
        <h1 className="mt-4 max-w-[52rem] text-balance text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl sm:leading-[1.12] md:text-5xl md:leading-[1.1]">
          {article.title}
        </h1>
        <time
          dateTime={article.date}
          className="mt-4 block text-base text-foreground/75 md:text-lg"
        >
          {formatNewsDate(article.date)}
        </time>
      </header>

      <figure className="mt-8 md:mt-10">
        <NewsImage
          src={article.image}
          alt={caption ?? article.title}
          sizes="(min-width: 1056px) 992px, 100vw"
          priority
        />
        {caption && (
          <figcaption className="mt-3 text-base text-muted-foreground">
            {caption}
          </figcaption>
        )}
      </figure>

      <div
        className={cn(
          "mt-10 md:mt-12",
          showSections &&
            "lg:grid lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:gap-16",
        )}
      >
        {showSections && (
          <details className="group mb-10 border-y lg:hidden">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
              On this page
              <span
                aria-hidden
                className="text-xl transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <nav aria-label="On this page" className="pb-4">
              <SectionLinks headings={headings} />
            </nav>
          </details>
        )}

        <div className="min-w-0">
          <ArticleBody>{body}</ArticleBody>
        </div>

        {showSections && (
          <nav
            aria-labelledby="on-this-page"
            className="hidden lg:sticky lg:top-32 lg:block lg:self-start lg:border-l-2 lg:border-primary lg:pl-6"
          >
            <p id="on-this-page" className="mb-2 font-bold">
              On this page
            </p>
            <SectionLinks headings={headings} />
          </nav>
        )}
      </div>

      <nav
        aria-label="More news"
        className="mt-16 grid gap-x-10 gap-y-4 sm:grid-cols-2 md:mt-20"
      >
        {newer && <StoryLink story={newer} direction="newer" />}
        {older && <StoryLink story={older} direction="older" />}
      </nav>
    </article>
  );
}
