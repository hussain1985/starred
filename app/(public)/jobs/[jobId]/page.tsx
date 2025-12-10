import JobCard from "@/components/server-components/job-card";
import { getJobById } from "@/lib/external-apis/jobs-apis";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function JobDetails({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;

  // Fetch job details from the API
  const job = await getJobById(jobId);

  return (
    <div className="pt-4">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground pb-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Jobs
      </Link>
      <JobCard job={job}></JobCard>
    </div>
  );
}
