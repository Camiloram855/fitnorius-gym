import { Filter } from 'lucide-react';

/** Filtros por nivel de dificultad de la rutina activa. */
export default function RoutineFilters({
  difficulty,
  onDifficultyChange,
  onClear,
}) {
  const hasFilters = difficulty !== 'Todos';

  return (
    <div className="rounded-2xl bg-[#130c1f]/70 border border-purple-500/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs font-bold text-purple-100">
        <Filter className="w-4 h-4 text-purple-300" />
        <span>Filtrar rutina:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Filtrar por nivel de dificultad"
          value={difficulty}
          onChange={(event) => onDifficultyChange(event.target.value)}
          className="px-3 py-1.5 rounded-xl bg-black/40 border border-purple-500/25 text-xs font-semibold text-purple-100 focus:outline-none focus:border-purple-400 cursor-pointer"
        >
          <option value="Todos">Nivel: Todos</option>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="px-2.5 py-1.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/50 text-xs font-semibold text-purple-300 cursor-pointer"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}
