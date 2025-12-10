"server-only";

import { revalidatePath } from "next/cache";
import { saveJob, unsaveJob } from "@/utils/db-utils/prisma-db";

export async function toggleBookmark(
  jobId: string,
  isCurrentlyBookmarked: boolean
) {
  try {
    if (isCurrentlyBookmarked) {
      const result = await unsaveJob(jobId);
      if (!result.success) {
        return { success: false, error: result.error };
      }
    } else {
      const result = await saveJob(jobId);
      if (!result.success) {
        return { success: false, error: result.error };
      }
    }

    // Revalidate the jobs page to show updated bookmark status
    revalidatePath("/jobs");
    return { success: true };
  } catch (error) {
    console.error("Error toggling bookmark:", error);
    return { success: false, error: "Failed to update bookmark" };
  }
}
