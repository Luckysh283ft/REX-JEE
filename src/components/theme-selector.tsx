"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const themes = [
    { name: "Default", value: "default" },
    { name: "Ocean", value: "theme-ocean" },
    { name: "Sunset", value: "theme-sunset" },
    { name: "Aurora", value: "theme-aurora" },
];

export default function ThemeSelector() {
    const { theme, setTheme } = useTheme();

    const handleSetTheme = (newTheme: string) => {
        const html = document.documentElement;
        
        // Remove all theme classes
        themes.forEach(t => {
            if (t.value !== 'default') {
                html.classList.remove(t.value);
            }
        });

        // Add the new theme class if it's not the default
        if (newTheme !== 'default') {
            html.classList.add(newTheme);
        }

        // Use next-themes to handle the base light/dark mode
        // and store the selected theme variant.
        setTheme(newTheme);
    };

    return (
        <div className="flex flex-wrap justify-center gap-4">
            {themes.map((t) => (
                <Button
                    key={t.value}
                    variant="outline"
                    className={cn(
                        "capitalize w-28 h-16",
                        theme === t.value && "ring-2 ring-primary"
                    )}
                    onClick={() => handleSetTheme(t.value)}
                >
                    <div className="flex flex-col items-center gap-2">
                         {t.name}
                        {theme === t.value && <Check className="h-4 w-4" />}
                    </div>
                </Button>
            ))}
        </div>
    );
}
