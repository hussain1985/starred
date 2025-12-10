import type { Job } from "@/lib/types/types";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { toggleBookmark } from "../../utils/server-utils/togglebookmark-service";
import { getStarredJobs } from "@/utils/db-utils/prisma-db";

export default async function JobCard(params: { job: Job }) {
  const starredJobs = await getStarredJobs();
  const starredJobIds = new Set(starredJobs.map((job) => job.id));
  const { job } = params;
  const isBookmarked = starredJobIds.has(job.id.toString());
  return (
    <div
      key={job.id}
      className="border border-border rounded-md p-4 bg-primary/5"
    >
      <h3 className="text-lg font-semibold text-primary">
        {job.job_title}{" "}
        <form
          action={async () => {
            "use server";
            await toggleBookmark(job.id.toString(), isBookmarked);
          }}
          className="inline-block ml-2"
        >
          <button
            type="submit"
            title={isBookmarked ? "Remove bookmark" : "Bookmark this job"}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this job"}
          >
            <Bookmark
              className={`w-4 h-4 hover:scale-110 transition-transform cursor-pointer ${
                isBookmarked
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground hover:text-yellow-400"
              }`}
            />
          </button>
        </form>
      </h3>
      <p className="text-sm text-muted-foreground">{job.company}</p>
      <p className="mt-2 text-foreground">
        {job.description.length > 400 ? (
          <>
            {job.description.slice(0, 400)}...{" "}
            <Link
              href={`/jobs/${job.id}`}
              className="text-primary hover:underline"
            >
              Read more
            </Link>
          </>
        ) : (
          job.description
        )}
      </p>
    </div>
  );
}
