import { Job } from "../types/types";

export async function getAllJobs(page: string) {
  const response = await fetch(
    `https://yon9jygrt9.execute-api.eu-west-1.amazonaws.com/prod/jobs?page=${page}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store", // Disable caching to always get fresh data
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const { data, pagination } = await response.json();
  return { data, pagination };
}

export async function getJobById(jobId: string) {
  // Fetch job details from the API
  const response = await fetch(
    `https://yon9jygrt9.execute-api.eu-west-1.amazonaws.com/prod/jobs/${jobId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store", // Disable caching to always get fresh data
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch job: ${response.status}`);
  }
  const data = await response.json();

  // Check if job is nested in data object
  const job: Job = data.data || data;
  return job;
}

export async function getJobsByIds(ids: string[]) {
  // Fetch jobs by their IDs - making parallel requests
  const jobPromises = ids.map(async (id) => {
    try {
      const response = await fetch(
        `https://yon9jygrt9.execute-api.eu-west-1.amazonaws.com/prod/jobs/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        console.error(`Failed to fetch job ${id}`);
        return null;
      }

      const jobData = await response.json();
      console.log(`Fetched job ${id}:`, jobData);
      return jobData;
    } catch (error) {
      console.error(`Error fetching job ${id}:`, error);
      return null;
    }
  });

  const jobs = await Promise.all(jobPromises);
  // Filter out any failed requests (null values)
  return jobs.filter((job) => job !== null);
}
