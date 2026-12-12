import { createId } from "../utils/id";
export const initialState = {
    decisions: [],
    activeId: null,
};


// Bir decision-u yeniləmək üçün köməkçi: təkrar kod yazmamaq üçün
function updateDecision(state , id, updater) {
    return {
        ...state, 
        decisions: state.decisions.map((d) => (d.id === id ? updater(d) : d)),
    }
};

export function decisionsReducer(state , action) {
    switch (action.type) {
        case "decision/created": {
            const decision = {
                id: createId(),
                title: action.title.trim(),
                options: [],
                lastChoiceId: null,
                lastChoiceToken: null,
                createdAt: Date.now(),
            }
            return {
                decisions: [decision, ...state.decisions],
                activeId: decision.id,
            }
        }

        case "decision/deleted": {
            const decisions = state.decisions.filter((d) => d.id !== action.id);
            // Aktiv olanı silirsə, siyahıdakı birinciyə keçir
            const activeId = 
                state.activeId === action.id ? decisions[0]?.id ?? null : state.activeId
            return { decisions, activeId }
        }

        case "decision/selected": 
            return { ...state, activeId: action.id }
        

        case "decision/renamed":
            return updateDecision(state, action.id, (d) => ({
                ...d,
                title: action.title.trim(),
            }))
        

        case "option/added":
            return updateDecision(state, action.decisionId, (d) => ({
                ...d,
                options: [
                    ...d.options,
                    {id: createId() , label: action.label.trim() , count: 0},
                ],
            }))
        

        case "option/removed": 
            return updateDecision(state, action.decisionId, (d) => ({
                ...d,
                options: d.options.filter((o) => o.id !== action.optionId),
                lastChoiceId: d.lastChoiceId === action.optionId ? null : d.lastChoiceId,
            }))
        
        case "option/chosen": 
            return updateDecision(state , action.decisionId, (d) => {
                // Təkrar klik qoruması: hər seçim unikal token daşıyır.
                // Eyni token ikinci dəfə gəlsə, heç nə dəyişmir (idempotent).
                if (d.lastChoiceToken === action.token) return d

                return {
                    ...d,
                    lastChoiceId: action.optionId,
                    lastChoiceToken: action.token,
                    options: d.options.map((o) => 
                        o.id === action.optionId ? { ...o, count: o.count + 1 } : o
                    ),
                }
            })

            default: 
                return state
    }


}

