import Link from "next/link";
import SunbeamBackground, {
  sunbeamGradient,
} from "@/components/ui/sunbeam/sunbeam-bg";
import { getNews, NewsArticle } from "@/hooks/get-news";
import NewsCard from "./newscard";
import NewsImage from "./news-image";
import { formatNewsDate, newsExcerpt, newsYear } from "./news-utils";

function LeadStory({ story }: { story: NewsArticle }) {
  return (
    <article className="group relative">
      <NewsImage
        src={story.image}
        sizes="(min-width: 1024px) 66vw, 100vw"
        priority
      />
      <time
        dateTime={story.date}
        className="mt-6 block text-base text-muted-foreground"
      >
        {formatNewsDate(story.date)}
      </time>
      <h2 className="mt-2 text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl md:leading-tight">
        <Link
          href={`/news/${story.id}`}
          className="decoration-primary decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-sm focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-background group-hover:underline"
        >
          {story.title}
        </Link>
      </h2>
      <p className="mt-4 max-w-[42rem] text-base leading-relaxed text-foreground/80 md:text-lg md:leading-relaxed">
        {newsExcerpt(story.content)}
      </p>
    </article>
  );
}

export default async function NewsPage() {
  const [lead, ...rest] = await getNews();
  const recent = rest.slice(0, 2);
  const archive = rest.slice(2);
  const years = [...new Set(archive.map((item) => newsYear(item.date)))];

  return (
    <SunbeamBackground
      beams={[
        {
          styles: {
            top: "-96px",
            height: "1100px",
            background: sunbeamGradient("to bottom left"),
            clipPath: "polygon(100% 0%, 100% 42%, -30% 100%)",
          },
        },
      ]}
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
        <header className="mb-10 md:mb-14">
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            News
          </h1>
          <p className="mt-4 text-lg text-foreground/80 md:text-xl">
            Announcements, partnerships and events from Sundial Protocol.
          </p>
        </header>

        {lead && (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <LeadStory story={lead} />
            </div>
            <ul className="grid gap-10 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-start">
              {recent.map((item) => (
                <li key={item.id}>
                  <NewsCard
                    title={item.title}
                    date={item.date}
                    image={item.image}
                    link={`/news/${item.id}`}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {years.map((year) => (
          <section
            key={year}
            aria-labelledby={`year-${year}`}
            className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-[9rem_1fr] lg:gap-10"
          >
            <h2
              id={`year-${year}`}
              className="text-4xl font-bold tracking-tight lg:sticky lg:top-32 lg:self-start"
            >
              {year}
            </h2>
            <ul className="grid gap-x-12 md:grid-cols-2">
              {archive
                .filter((item) => newsYear(item.date) === year)
                .map((item) => (
                  <li key={item.id} className="border-t py-5 sm:py-6">
                    <NewsCard
                      layout="row"
                      title={item.title}
                      date={item.date}
                      image={item.image}
                      link={`/news/${item.id}`}
                    />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </SunbeamBackground>
  );
}
