import Link from "next/link";
import { getNews, NewsCard } from "@/hooks/get-news";
import NewsCTA from "./news-cta";
import NewsImage from "./news-image";
import { formatNewsDate } from "./news-utils";

const highlightArticles = [
  "sundial-incorporated",
  "checkpoint-partnership",
  "BitAngels-Pitch",
  "draper-university",
  "ascent-partnership",
  "financial-dashboard",
  "Consensus-and-Liquidity",
  "alchemy-treasury-proposal",
];

/**
 * One stop on the timeline. On phones the line runs down the left; from `sm`
 * up it runs across the top of each row.
 */
function Highlight({ item }: { item: NewsCard }) {
  return (
    <li className="group/stop relative pb-8 pl-8 last:pb-0 sm:pb-0 sm:pl-0 sm:pt-8">
      <span
        aria-hidden
        className="absolute bottom-0 left-[6px] top-2 w-0.5 bg-foreground/15 sm:bottom-auto sm:left-0 sm:right-[-2rem] sm:top-[6px] sm:h-0.5 sm:w-auto sm:max-lg:group-even/stop:right-0 lg:group-[:nth-child(4n)]/stop:right-0"
      />
      <span
        aria-hidden
        className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-[#ffb70b] sm:top-0"
      />
      <Link
        href={`/news/${item.id}`}
        className="group flex items-start gap-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:block"
      >
        <NewsImage
          src={item.image}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 112px"
          className="order-last w-24 shrink-0 sm:mb-4 sm:w-auto"
        />
        <div className="min-w-0 flex-1">
          <time
            dateTime={item.date}
            className="block text-sm text-foreground/75 sm:text-base"
          >
            {formatNewsDate(item.date)}
          </time>
          <h3 className="mt-1 text-base font-bold leading-snug decoration-primary decoration-2 underline-offset-4 group-hover:underline sm:text-lg sm:leading-snug">
            {item.title}
          </h3>
        </div>
      </Link>
    </li>
  );
}

export default async function NewsHighlights() {
  const newsItems: NewsCard[] = await getNews();
  const highlights = newsItems
    .filter((item) => highlightArticles.includes(item.id))
    .reverse();

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-20 md:px-8 md:py-28"
    >
      <h2
        id="highlights-heading"
        className="text-4xl font-bold tracking-tight md:text-5xl"
      >
        Highlights
      </h2>
      <p className="mt-3 text-lg text-foreground/80 md:text-xl">
        Our brightest moments and fondest memories.
      </p>
      <ol className="mt-10 grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 md:mt-14 lg:grid-cols-4">
        {highlights.map((item) => (
          <Highlight key={item.id} item={item} />
        ))}
      </ol>
      <NewsCTA classes="mt-12 md:mt-16" />
    </section>
  );
}
