import JobCard from "@/components/server-components/job-card";
import { getJobsByIds } from "@/lib/external-apis/jobs-apis";
import { getBookmarkJobs } from "@/utils/server-utils/get-bookmark-jobs-service";

export default async function Profile() {
  const bookmarkedJobs = await getBookmarkJobs();
  const jobIds = bookmarkedJobs.map((job) => job.id);
  const detailedJobs = await getJobsByIds(jobIds);

  return (
    <main className="pt-4 space-y-3">
      <h3>Here you can see your bookmarked jobs</h3>
      {detailedJobs.length > 0 ? (
        detailedJobs.map((job) => <JobCard key={job.id} job={job} />)
      ) : (
        <p className="text-muted-foreground">You have no bookmarked jobs.</p>
      )}
    </main>
  );
}
