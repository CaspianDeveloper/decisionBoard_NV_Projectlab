import { useEffect, useMemo, useReducer } from "react";
import { decisionsReducer, initialState } from "../state/decisionsReducer";
import { loadState, saveState } from "../utils/storage";

export function useDecisions() {
    // 3-cü parametr: ilk açılışda state localStorage-dən yüklənir
    const [state , dispatch] = useReducer(decisionsReducer, initialState, loadState);
    
    // State hər dəyişəndə avtomatik yadda saxlanılır.
    useEffect(() => {
        saveState(state)
    },[state]);

    // Komponentlər dispatch-i birbaşa görmür, aydın adlı funksiyalar çağırır.
    const actions = useMemo(
        () => ({
            createDecision: (title) => dispatch({ type: "decision/created", title }),
            deleteDecision: (id) => dispatch({ type: "decision/deleted" , id}),
            selectDecision: (id) => dispatch({ type: "decision/selected", id }),
            renameDecision: (id , title) =>
                dispatch({ type: "decision/renamed" , id, title }),
            addOption: (decisionId, label) => 
                dispatch({ type: "option/added" , decisionId, label }),
            removeOption: (decisionId, optionId) => 
                dispatch({ type: "option/removed", decisionId, optionId }),
            chooseOption: (decisionId, optionId, token) => 
                dispatch({ type: "option/chosen" , decisionId, optionId, token}),
        }),
        []
    )

    const activeDecision = 
        state.decisions.find((d) => d.id === state.activeId) ?? null 

        return { decisions: state.decisions, activeDecision, ...actions }
};