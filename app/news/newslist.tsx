import { NewsArticle } from "@/hooks/get-news";
import NewsCard from "./newscard";

interface NewsListProps {
  news: NewsArticle[];
}

const NewsList: React.FC<NewsListProps> = ({ news }) => {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {news.map((item) => (
        <li key={item.id}>
          <NewsCard
            title={item.title}
            date={item.date}
            image={item.image}
            link={`/news/${item.id}`}
          />
        </li>
      ))}
    </ul>
  );
};

export default NewsList;
