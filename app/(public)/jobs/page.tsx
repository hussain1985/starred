import { Suspense } from "react";
import { JobSearch } from "@/components/client-components/job-search";
import { JobList } from "@/components/server-components/job-list";
import Loading from "@/app/loading";

export default async function Jobs({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; ids?: string; q?: string }>;
}) {
  const params = await searchParams;
  const currentPage = params.page || "0";
  const searchQuery = params.q || "";
  const recommendedIds = params.ids ? params.ids.split(",") : null;

  return (
    <div>
      <div className="sticky top-0 z-10 bg-background border-b border-border pb-1 mb-4">
        <div className="flex flex-1 p-2 text-center justify-center">
          <JobSearch />
        </div>
      </div>
      {/* I am using Suspense here to wrap the JobList component to handle loading states while fetching job data. when key changes it will remount the component and show loading state */}
      <Suspense
        key={`${currentPage}-${searchQuery}-${recommendedIds?.join(",")}`}
        fallback={<Loading />}
      >
        <JobList
          currentPage={currentPage}
          searchQuery={searchQuery}
          recommendedIds={recommendedIds}
        />
      </Suspense>
    </div>
  );
}
