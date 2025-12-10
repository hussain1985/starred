"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function JobSearch() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const response = await fetch("/api/jobs/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobTitle: query }),
      });
      if (!response.ok) {
        throw new Error("Search failed");
      }

      const { jobIds } = await response.json();

      // Navigate to jobs page with recommended IDs using transition
      const idsParam = Array.isArray(jobIds) ? jobIds.join(",") : "";
      startTransition(() => {
        router.push(`/jobs?ids=${idsParam}&q=${encodeURIComponent(query)}`);
      });
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 w-full max-w-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder="Search jobs by title (e.g., React Developer)"
          value={query}
          onChange={(e) => {
            const newValue = e.target.value;
            setQuery(newValue);
            // If input is cleared, navigate back to all jobs
            if (newValue === "") {
              startTransition(() => {
                router.push("/jobs");
              });
            }
          }}
          className="pl-10"
          disabled={isLoading || isPending}
        />
      </div>
      <Button type="submit" disabled={isLoading || isPending}>
        {isLoading || isPending ? "Searching..." : "Search"}
      </Button>
      {query && (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setQuery("");
            startTransition(() => {
              router.push("/jobs");
            });
          }}
        >
          Clear
        </Button>
      )}
    </form>
  );
}
