import Link from "next/link";
import { cn } from "@/lib/utils";
import NewsImage from "./news-image";
import { formatNewsDate } from "./news-utils";

interface NewsCardProps {
  title: string;
  date: string;
  link: string;
  image: string;
  description?: string;
  content?: string;
  /** "card" stacks image over text; "row" is a compact line with a thumbnail. */
  layout?: "card" | "row";
  sizes?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({
  title,
  date,
  link,
  image,
  layout = "card",
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
}) => {
  const row = layout === "row";

  return (
    <Link
      href={link}
      className={cn(
        "group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        row ? "flex items-start gap-4 sm:gap-5" : "block",
      )}
    >
      <NewsImage
        src={image}
        sizes={row ? "160px" : sizes}
        className={row ? "w-28 shrink-0 sm:w-40" : "mb-4"}
      />
      <div className="min-w-0">
        <h3
          className={cn(
            "font-bold text-foreground decoration-primary decoration-2 underline-offset-4 group-hover:underline",
            row
              ? "text-base leading-snug sm:text-lg sm:leading-snug"
              : "text-lg leading-snug md:text-xl md:leading-snug",
          )}
        >
          {title}
        </h3>
        <time
          dateTime={date}
          className="mt-1.5 block text-sm text-muted-foreground"
        >
          {formatNewsDate(date)}
        </time>
      </div>
    </Link>
  );
};

export default NewsCard;
