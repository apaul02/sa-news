"use server"

import axios from "axios"
import { DrizzleNews, GNewsType } from "./types";
import { MUTATIONS } from "./db/queries";
import { LanguageServiceClient } from "@google-cloud/language";

type GNewsResponse = {
  totalArticles: number;
  articles: GNewsType[]
}

export async function getNews() {
  const res = await axios.get<GNewsResponse>(`https://gnews.io/api/v4/top-headlines?category=general&apikey=${process.env.NEXT_PUBLIC_GNEWS_API_KEY}&country=in&lang=en`);
  if (res.status !== 200) {
    throw new Error("Failed to fetch news");
  }

  const transformedArticles: DrizzleNews[] = res.data.articles.map(articles => {
    return {
      id: articles.id,
      title: articles.title,
      description: articles.description,
      content: articles.content,
      url: articles.url,
      image: articles.image,
      publishedAt: articles.publishedAt,
      sourceId: articles.source.id,
      sourceName: articles.source.name,
      sourceUrl: articles.source.url
    };
  })
  return transformedArticles;
}

export async function insertNewsIntoDB(newsData: DrizzleNews[]) {
  try {
    const result = await MUTATIONS.insertTransformedNews(newsData);
    return result;
  }catch (error) {
    console.error("Error inserting news into DB:", error);
    throw new Error("Failed to insert news into database");
  }
}

export async function analyseNews(newsData: DrizzleNews[]) {
  const languageClient = new LanguageServiceClient({
    projectId: process.env.GOOGLE_PROJECT_ID,
    credentials: {
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      client_email: process.env.GOOGLE_CLIENT_EMAIL
    }
  })
  // Collect all processed articles, including sentiment fields
  const processedArticles: (DrizzleNews & { sentimentScore: number; sentimentMagnitude: number })[] = [];
  for (const article of newsData) {
    const textToAnalyze = `${article.title}\n${article.description}`;

    const [result] = await languageClient.analyzeSentiment({
      document: {
        content: textToAnalyze,
        type: "PLAIN_TEXT",
      }
    })

    const sentimentScore = result.documentSentiment?.score ?? 0;
    const sentimentMagnitude = result.documentSentiment?.magnitude ?? 0;

    processedArticles.push({
      ...article,
      sentimentScore,
      sentimentMagnitude
    });
    console.log(`Processed article: ${article.title}, Sentiment Score: ${sentimentScore}, Magnitude: ${sentimentMagnitude}`);
  }
  return processedArticles;
}
