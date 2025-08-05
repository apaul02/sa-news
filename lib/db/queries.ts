import "server-only"
import { DrizzleNews } from "../types"
import { db } from "."
import { news } from "./schema"

export const MUTATIONS = {
  insertTransformedNews: async function (newsData: DrizzleNews[]) {
    try {
      const result = await db.insert(news).values(newsData).returning();
      return result;
    }catch (error) {
      console.error("Error inserting news data:", error);
      throw new Error("Failed to insert news data");
    }
  }
}