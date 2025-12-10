import { Job } from "@/lib/types/types";
import { getAllJobs, getJobsByIds } from "@/lib/external-apis/jobs-apis";
import JobCard from "@/components/server-components/job-card";
import { Paginate } from "@/components/server-components/pagination";

export async function JobList({
  currentPage,
  searchQuery,
  recommendedIds,
}: {
  currentPage: string;
  searchQuery: string;
  recommendedIds: string[] | null;
}) {
  let jobs: Job[] = [];
  let pagination = null;

  // If we have recommended IDs, fetch those specific jobs
  if (recommendedIds && recommendedIds.length > 0) {
    jobs = await getJobsByIds(recommendedIds);
  } else {
    // Otherwise, fetch paginated jobs
    const result = await getAllJobs(currentPage);
    jobs = Array.isArray(result.data) ? result.data : result.data.jobs || [];
    pagination = result.pagination;
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          {searchQuery
            ? `No jobs found matching "${searchQuery}"`
            : "No jobs found"}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Show search results header if filtering */}
      {searchQuery && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold">
            Search results for:{" "}
            <span className="text-primary">"{searchQuery}"</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Found {jobs.length} {jobs.length === 1 ? "job" : "jobs"}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Pagination - only show if not searching */}
      {!searchQuery && pagination && (
        <div className="mt-8">
          <Paginate
            currentPage={pagination.currentPage}
            lastPage={pagination.lastPage}
          />
        </div>
      )}
    </>
  );
}
