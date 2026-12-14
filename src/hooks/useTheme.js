import { useEffect, useState } from "react";

const THEME_KEY = "decision-board:theme";

// Əvvəl istifadəçinin seçimi, yoxdursa sistem (Windows/telefon) ayarı
function getInitialTheme() {
    try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === "light" || saved === "dark") return saved;
    } catch {
        // localStorage əlçatan deyil
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export function useTheme() {
    const [theme , setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch {
            // yadda saxlamaq alınmasa da tema işləyir. 
        }
    },[theme]);

    const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
    
    return { theme, toggleTheme };
};