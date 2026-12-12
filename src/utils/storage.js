const STORAGE_KEY = "decision-board:v1";

// localStorage - dən oxuyur. Data pozulubsa tətbiq çökmür, boş state ilə başlayır.

export function loadState(fallback) {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return fallback;

        const parsed = JSON.parse(raw);

        if (!parsed || !Array.isArray(parsed.decisions)) return fallback;

        return parsed;
    } catch {
        return fallback;
    }
};

export function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
        // yaddaş dolu və ya private mode: tətbiq işləməyə davam edir.
    }
};