"use client";

import { analyseNews, getNews, insertNewsIntoDB } from "@/lib/actions";
import { Button } from "./ui/button";
import { useState } from "react";
import { DrizzleNews } from "@/lib/types";

export function GetNews() {
  const [news, setNews] = useState<DrizzleNews[]>([]);
  const [newsWithSentiment, setNewsWithSentiment] = useState<(DrizzleNews & { sentimentScore: number; sentimentMagnitude: number })[]>([]);
  const handleGetNews = async () => {
    const response = await getNews();
    if (!response) {
      console.error("Failed to fetch news");
      return;
    }
    console.log("News articles:", response);
    setNews(response);
  }
  const sendNewsToDB = async () => {
    try {
      const result = await insertNewsIntoDB(news);
      console.log("News inserted into DB:", result);
    }catch (error) {
      console.error("Error inserting news into DB:", error);
    }
  }

  const handleAnalyseNews = async () => {
    try {
      const processedNews = await analyseNews(news);
      console.log("Processed news with sentiment:", processedNews);
      if (processedNews) {
        setNewsWithSentiment(processedNews);
      }
    } catch (error) {
      console.error("Error analyzing news:", error);
    }
  }
  return (
    <div>
      <Button onClick={handleGetNews}>Get News</Button>
      <Button onClick={sendNewsToDB} disabled={news.length === 0}>Send News to DB</Button>
      <Button onClick={handleAnalyseNews} disabled={news.length === 0}>Analyse News</Button>
      {
        news.length > 0 && (
          <ul>
            {news.map((article) => (
              <li key={article.id}>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
              </li>
            ))}
          </ul>
        )
      }
      {
        newsWithSentiment.length > 0 && (
          <ul>
            {newsWithSentiment.map((article) => (
              <li key={article.id}>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <p>Sentiment Score: {article.sentimentScore}</p>
                <p>Sentiment Magnitude: {article.sentimentMagnitude}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
              </li>
            ))}
          </ul>
        )
      }
    </div>
  )
}