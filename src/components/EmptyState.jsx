function EmptyState() {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border-2 
        border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
            <p className="text-4xl">🤔</p>
            <h2 className="mt-3 text-lg font-semibold">No decision yet</h2>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
                Create your first decision, e.g. "Where should I study?" , then add options and choose.
            </p>
        </div>
    )
};

export default EmptyState