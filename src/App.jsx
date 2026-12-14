import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { useDecisions } from "./hooks/useDecisions";
import SideBar from "./components/SideBar";
import DecisionView from "./components/DecisionView";
import EmptyState from "./components/EmptyState";

function App() {

  const {
    decisions,
    activeDecision,
    createDecision,
    deleteDecision,
    selectDecision,
    renameDecision,
    addOption,
    removeOption,
    chooseOption,
  } = useDecisions();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  function handleSelect(id) {
    selectDecision(id);
    setIsMenuOpen(false); // mobildə seçəndən sonra menyu bağlanır.
  };

  function handleCreate(title) {
    createDecision(title);
    setIsMenuOpen(false);
  };


  return (
    <>
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
           <header className="flex items-center justify-between gap-3 border-b border-slate-200 
           bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
              <h1 className="text-lg font-bold">Decision Board</h1>
              
              <div className="flex items-center gap-2">
                  <button 
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm transition hover:bg-
                    bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {theme === "dark" ? "☀️" : "🌙"}
                  </button>
                <button 
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-expanded={isMenuOpen}
                aria-controls="decision-sidebar"
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm md:hidden 
                dark:border-slate-700"
              >
                ☰ My Decisions
              </button>
              </div>
           </header>

           <div className="mx-auto flex max-w-6xl flex-col gap-4 p-4 md:flex-row md:items-start
           md:gap-6 md:p-6">
            <SideBar 
              id="decision-sidebar"
              isOpen={isMenuOpen}
              decisions={decisions}
              activeId={activeDecision?.id}
              onSelect={handleSelect}
              onCreate={handleCreate}
            />

            <main className="min-w-0 flex-1">
              {activeDecision ? (
                <DecisionView 
                  key={activeDecision.id}
                  decision={activeDecision}
                  otherTitles={decisions
                    .filter((d) => d.id !== activeDecision.id)
                    .map((d) => d.title)}
                  onDelete={deleteDecision}
                  onAddOption={addOption}
                  onRemoveOption={removeOption}
                  onChoose={chooseOption}
                  onRename={renameDecision}
                />
              ) : (
                <EmptyState />
              )}
            </main>
           </div>
        </div>
    </>
  )
}

export default App
