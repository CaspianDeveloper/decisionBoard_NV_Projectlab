function OptionItem({ option, isSelected, isWinner, onSelect, onRemove }) {
    return (
        <div
            className={`animate-fade-in relative flex items-center overflow-hidden rounded-lg border transition ${
                    isSelected 
                    ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900"
                    : "border-slate-200 dark:border-slate-700" 
                }`} 
        >
            {/* Faiz zolağı: arxa fonda option-un faizi qədər dolur */}
            <div 
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                        isWinner ? "bg-blue-100 dark:bg-blue-950" : "bg-slate-100 dark:bg-slate-800"
                    }`}
                style={{ width: `${option.percent}%` }}
            />
            <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={onSelect}
                className="relative flex flex-1 items-center gap-3 px-3 py-3 text-left"
            >
                <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2
                    ${
                        isSelected ? "border-blue-600" : "border-slate-400"
                    }`}
                >
                        {isSelected && <span className="h-2 w-2 rounded-full bg-blue-600" />}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{option.label}</span>
                    <span className="text-sm tabular-nums text-slate-600 dark:text-slate-300">
                        {option.percent}%
                    </span>
                </button>

                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Remove ${option.label}`}
                    className="relative mr-2 rounded px-2 py-1 text-slate-400 transition hover:bg-red-50 
                    hover:text-red-600 dark:hover:bg-red-900"
                >
                    ✕
                </button>
            </div>
    );
};

export default OptionItem