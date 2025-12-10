"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Home, PersonStandingIcon } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path; // Exact match for home
    }
    return pathname.startsWith(path); // Starts with for other routes
  };

  return (
    <aside className="w-64 border-r border-border bg-card">
      <div className="">
        <h2 className="text-xl font-bold text-primary mb-4 border-b border-border bg-background p-5">
          ⭐ Starred
        </h2>
        <nav className="flex flex-col space-y-2 ">
          <Link
            href="/"
            className={`block px-5 py-2  hover:bg-accent text-foreground ${
              isActive("/") ? "bg-primary/15 font-semibold" : ""
            }`}
          >
            <Home className="inline-block mr-2" /> Home
          </Link>
          <Link
            href="/jobs"
            className={`block px-5 py-2  hover:bg-accent text-foreground ${
              isActive("/jobs") ? "bg-primary/15 font-semibold" : ""
            }`}
          >
            <Search className="inline-block mr-2" /> Job Search
          </Link>
          <Link
            href="/profile"
            className={`block px-5 py-2  hover:bg-accent text-foreground ${
              isActive("/profile") ? "bg-primary/15 font-semibold" : ""
            }`}
          >
            <PersonStandingIcon className="inline-block mr-2" /> My Account
          </Link>
        </nav>
      </div>
    </aside>
  );
}
