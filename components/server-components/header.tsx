import { ThemeToggle } from "@/components/client-components/theme-toggle";

export default function Header() {
  return (
    <header>
      <div className="flex justify-between p-3  bg-background border-b border-border items-center">
        <div className="flex flex-1 flex-col">
          <h1 className="text font-bold text-primary">Starred Job Finder</h1>
          <p className="text-muted-foreground text-sm">
            Welcome to the Starred Job Finder application built with Next.js!
          </p>
        </div>
        <div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
