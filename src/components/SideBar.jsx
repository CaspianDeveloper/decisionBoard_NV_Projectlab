import InlineForm from "./InlineForm";

function SideBar({ id, isOpen, decisions, activeId, onSelect, onCreate }) {
    // Mobildə gizlənir, amma heç decision yoxdursa həmişə görünür (yaratma forması lazımdır)
    const isVisible = isOpen || decisions.length === 0

    return (
        <aside id={id} className={`${isVisible ? 'block' : 'hidden'} animate-fade-in w-full shrink-0 md:block md:w-72`}>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm 
            dark:border-slate-800 dark:bg-slate-900">
                <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    New decision
                </h2>
                <InlineForm 
                    label="Decision title"
                    placeholder="Where should I study?"
                    buttonLabel="+ New"
                    existing={decisions.map((d) => d.title)}
                    onSubmit={onCreate}
                />

                <h2 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    My Decisions
                </h2>
                {decisions.length === 0 ? (
                    <p className="text-sm text-slate-500">No decisions yet.</p>
                ) : (
                    <ul className="space-y-1">
                        {decisions.map((d) => {
                            const isActive = d.id === activeId

                            return (
                                <li key={d.id}>
                                    <button 
                                      type="button"
                                      onClick={() => onSelect(d.id)}
                                      aria-current={isActive ? "true" : undefined}
                                      className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm
                                        transition ${
                                            isActive ?
                                                "bg-blue-600 font-medium text-white" 
                                                : "hover:bg-slate-100 dark:hover:bg-slate-800"
                                        }`}
                                    >
                                        {d.title}
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                )
            }
            </div>
        </aside>
    )
};

export default SideBar