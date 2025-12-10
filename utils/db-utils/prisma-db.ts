import "server-only";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

async function saveJob(jobId: string) {
  try {
    const starredJob = await prisma.starredJob.create({
      data: {
        id: jobId,
      },
    });
    return { success: true, data: starredJob };
  } catch (error) {
    // If job is already starred, handle unique constraint error
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return { success: false, error: "Job already starred" };
    }
    console.error("Error saving job:", error);
    return { success: false, error: "Failed to save job" };
  }
}

async function unsaveJob(jobId: string) {
  try {
    await prisma.starredJob.delete({
      where: { id: jobId },
    });
    return { success: true };
  } catch (error) {
    console.error("Error removing job:", error);
    return { success: false, error: "Failed to remove job" };
  }
}

async function getStarredJobs() {
  try {
    const starredJobs = await prisma.starredJob.findMany({
      orderBy: { createdAt: "desc" },
    });
    return starredJobs;
  } catch (error) {
    console.error("Error fetching starred jobs:", error);
    return [];
  }
}

async function isJobStarred(jobId: string) {
  try {
    const job = await prisma.starredJob.findUnique({
      where: { id: jobId },
    });
    return job !== null;
  } catch (error) {
    console.error("Error checking starred job:", error);
    return false;
  }
}

export { saveJob, unsaveJob, getStarredJobs, isJobStarred };
