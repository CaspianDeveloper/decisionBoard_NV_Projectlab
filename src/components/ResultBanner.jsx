function ResultBanner({ winners }) {
    if (winners.length === 0) {
        return (
            <p className="animate-fade-in mt-6 rounded-lg bg-slate-100 p-4 text-sm text-slate-600 dark:bg-slate-800
            dark:text-slate-300">
                Make a choice to see the result.
            </p>
        )
    }

    const isTie = winners.length > 1

    return (
        <div 
            role="status"
            className={`animate-fade-in mt-6 rounded-lg p-4 font-semibold ${
                    isTie
                    ? "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                    : "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                }`}
        >
            {isTie 
                ? `🤝 It's a tie: ${winners.map((w) => w.label).join(", ")}`
                : `✓ Result: ${winners[0].label} is your choice`
            }
        </div>
    )
};

export default ResultBanner