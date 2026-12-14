import { useState } from "react";
import { MAX_LENGTH , validateText } from "../utils/validation";

function EditableTitle({ title, existing , onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(title);
    const [error, setError] = useState(null);

    function startEditing() {
        setValue(title);
        setError(null);
        setIsEditing(true);
    };

    function cancel() {
        setIsEditing(false);
        setError(null);
    };

    function handleSubmit(e) {
        e.preventDefault();
        // Heç nə dəyişməyibsə, sadəcə bağla.
        if (value.trim() === title) {
            cancel();
            return;
        };

        const message = validateText(value, existing);
        if (message) {
            setError(message);
            return;
        };

        onSave(value.trim());
        setIsEditing(false);
    };  

    function handleKeyDown(e) {
        if (e.key === "Escape") cancel(); // Esc ilə ləğv
    };

    if (!isEditing) {
        return (
            <div className="flex items-start gap-2">
                <h2 className="wrap-break-word text-xl font-bold md:text-2xl">{title}</h2>
                <button 
                    type="button"
                    onClick={startEditing}
                    aria-label="Rename decision"
                    className="shrink-0 rounded px-1.5 py-1 text-sm text-slate-400 transition 
                    hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                    ✏️
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <input 
                autoFocus
                value={value}
                onChange={(e) => {
                    setValue(e.target.value)
                    if (error) setError(null);
                }}
                onKeyDown={handleKeyDown}
                maxLength={MAX_LENGTH}
                aria-label="Decision title"
                aria-invalid={Boolean(error)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg
                font-bold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 
                dark:bg-slate-800 dark:focus:ring-blue-900"
            />
            {error && (
                <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {error}
                </p>
            )}
            <div className="mt-2 flex gap-2">
                <button 
                    type="submit"
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Save
                </button>
                <button
                    type="button"
                    onClick={cancel}
                    className="ronded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 
                    dark:text-slate-300 dark:hover:bg-slate-800"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default EditableTitle