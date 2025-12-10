"server-only";
import { getStarredJobs } from "@/utils/db-utils/prisma-db";

export async function getBookmarkJobs() {
  const starredJobs = await getStarredJobs();
  return starredJobs;
}
