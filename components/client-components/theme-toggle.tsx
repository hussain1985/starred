"use client";

import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Check localStorage or system preference on mount
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)")
      .matches
      ? "dark"
      : "light";
    const initialTheme = savedTheme || systemTheme;

    setTheme(initialTheme);
    document.documentElement.classList.toggle(
      "light",
      initialTheme === "light"
    );
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div>
      <div className="flex items-center space-x-2">
        <Switch
          id="airplane-mode"
          onCheckedChange={toggleTheme}
          checked={theme === "dark"}
        />
        {theme === "dark" ? (
          <Sun className="text-yellow-400" />
        ) : (
          <Moon className="text-yellow-600" />
        )}
      </div>
    </div>
  );
}
