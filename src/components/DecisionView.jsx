import { useState } from "react";
import { createId } from "../utils/id";
import { getStats } from "../utils/stats";
import InlineForm from "./InlineForm";
import OptionItem from "./OptionItem";
import ResultBanner from "./ResultBanner";
import EditableTitle from "./EditableTitle";

const MIN_OPTIONS = 2;

function DecisionView({ decision, otherTitles, onDelete, onAddOption, onRemoveOption , onChoose, onRename}) {
    // pending: istifadəçinin seçdiyi, amma hələ "Choose" ilə təsdiqlənmədiyi option
    const [pending, setPending] = useState(null);

    const { options, winners } = getStats(decision);
    const lastChoice = decision.options.find((o) => o.id === decision.lastChoiceId);
    const hasEnoughOptions = decision.options.length >= MIN_OPTIONS;
    const canChoose = pending !== null && hasEnoughOptions;

    function handleSelect(optionId) {
        // Eyni option-a təkrar klik yeni token yaratmır, heç nə saymır.
        setPending((prev) => 
            prev?.optionId === optionId ? prev : { optionId, token: createId() }
        )
    };

    function handleChoose(){
        if (!canChoose) return;
        onChoose(decision.id, pending.optionId, pending.token);
        setPending(null); // düymə dərhal deaktiv olur, ikinci klik heç nə etmir.
    };

    function handleRemoveOption(optionId) {
        if (pending?.optionId === optionId) setPending(null);
        onRemoveOption(decision.id, optionId);
    };

    function handleDelete(){
        if (window.confirm(`Delete "${decision.title}"`)) {
            onDelete(decision.id)
        };
    };

    let hint = '';
    if (!hasEnoughOptions) hint = "Add at least 2 options to choose.";
    else if (!pending) hint = "Select an option, then press Choose.";


    return (
        <section className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6
        dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <EditableTitle 
                        title={decision.title}
                        existing={otherTitles}
                        onSave={(title) => onRename(decision.id, title)}
                    />
                    <p className="mt-1 text-sm text-slate-500">
                        {decision.options.length} {decision.options.length === 1 ? "option" : "options"} · {' '}
                        {lastChoice ? `last choice: ${lastChoice.label}` : "no choice yet"}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleDelete}
                    className="shrink-0 rounded-lg px-3 py-1.5 text-sm text-red-600 transition 
                    hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                >
                    🗑 Delete
                </button>
            </div>

            {options.length === 0 ? (
                <p className="mt-6 rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
                    No options yet. Add at least two options below
                </p>
            ) : (
                <div role="radiogroup" aria-label="Options" className="mt-6 space-y-2">
                    {options.map((option) => (
                        <OptionItem 
                            key={option.id}
                            option={option}
                            isSelected={pending?.optionId === option.id}
                            isWinner={winners.some((w) => w.id === option.id)}
                            onSelect={() => handleSelect(option.id)}
                            onRemove={() => handleRemoveOption(option.id)}
                        />
                    ))}
                </div>
            )}

            <div className="mt-4">
                <InlineForm 
                    label="New option"
                    placeholder="Add an option.."
                    buttonLabel="Add"
                    existing={decision.options.map((o) => o.label)}
                    onSubmit={(label) => onAddOption(decision.id, label)}
                />
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                    type="button"
                    onClick={handleChoose}
                    disabled={!canChoose}
                    className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white
                    transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white
                    dark:text-slate-900 dark:hover:bg-slate-200"
                >
                    Choose
                </button>
                {hint && <p className="text-xs text-slate-500">{hint}</p>}
            </div>
            
            <ResultBanner key={winners.map((w) => w.id).join("-")} winners={winners}/>
        </section>
    )
};

export default DecisionView