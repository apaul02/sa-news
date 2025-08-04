"use client";

import { getNews } from "@/lib/actions";
import { Button } from "./ui/button";
import { useState } from "react";
import { News } from "@/lib/types";

export function GetNews() {
  const [news, setNews] = useState<News[]>([]);
  const handleGetNews = async () => {
    const response = await getNews();
    if (!response) {
      console.error("Failed to fetch news");
      return;
    }
    console.log("News articles:", response);
    setNews(response);
  }
  return (
    <div>
      <Button onClick={handleGetNews}>Get News</Button>
      {news.length > 0 && (
        <div className="mt-4">
          {news.map((article) => (
            <div key={article.id} className="mb-4 p-4 border rounded">
              <h2 className="text-xl font-bold">{article.title}</h2>
              <p>{article.description}</p>
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">Read more</a>
              {article.image && <img src={article.image} alt={article.title} className="mt-2 w-full h-auto" />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}