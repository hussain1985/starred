import { redirect } from "next/navigation";
export default function Home() {
  // I dont have any design or requirement for this page therefore redirect to /jobs
  redirect("/jobs");
}
