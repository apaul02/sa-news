"use server"

import axios from "axios"
import { News } from "./types";

type GNewsResponse = {
  totalArticles: number;
  articles: News[]
}

export async function getNews() {
  const res = await axios.get<GNewsResponse>(`https://gnews.io/api/v4/top-headlines?category=general&apikey=${process.env.NEXT_PUBLIC_GNEWS_API_KEY}&country=in&lang=en`);
  if (res.status !== 200) {
    throw new Error("Failed to fetch news");
  }
  return res.data.articles;
}