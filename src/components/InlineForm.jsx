import { useId, useState } from "react";
import { MAX_LENGTH , validateText} from "../utils/validation";

function InlineForm({ label , placeholder, buttonLabel, existing = [] , 
    onSubmit
}) {
    const [value, setValue] = useState('');
    const [error, setError] = useState(null);
    const inputId = useId();
    const errorId = `${inputId}-error`

    function handleSubmit(e) {
        e.preventDefault()
        const message = validateText(value, existing);
        if (message) {
            setError(message)
            return
        }
        onSubmit(value.trim());
        setValue('');
        setError(null);
    };

    function handleChange(e) {
        setValue(e.target.value);
        if (error) setError(null);
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <label htmlFor={inputId} className="sr-only">{label}</label>
            <div className="flex gap-2">
                <input 
                  id={inputId}
                  value={value}
                  onChange={handleChange}
                  placeholder={placeholder}
                  maxLength={MAX_LENGTH}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 
                  text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-900"
                />
                <button 
                    type="submit"
                    className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white
                    transition hover:bg-blue-700"
                >
                    {buttonLabel}
                </button>
                {error && (
                    <p id={errorId} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {error}
                    </p>
                )}
            </div>
        </form>
    )
};

export default InlineForm