"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const OPTIONS = [
  { value: "system", label: "System theme", icon: Monitor },
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
] as const;

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const active = mounted ? (theme ?? "light") : "light";

  return (
    <div
      className="cx-theme-pill"
      role="group"
      aria-label="Color theme"
      data-testid="theme-switcher"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const isSelected = active === value;
        return (
          <button
            key={value}
            type="button"
            className={
              isSelected ? "cx-theme-pill__btn is-active" : "cx-theme-pill__btn"
            }
            aria-label={label}
            aria-pressed={isSelected}
            onClick={() => setTheme(value)}
          >
            <Icon aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
