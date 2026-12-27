export default function RoutineFilters({ difficulty, onDifficultyChange, onClear }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <label className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-purple-200">
        Nivel
        <select
          value={difficulty}
          onChange={(event) => onDifficultyChange(event.target.value)}
          className="min-h-11 rounded-lg border border-purple-300/30 bg-[#241833] px-3 text-base text-white"
        >
          <option value="Todos">Todos los niveles</option>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
      </label>
      {difficulty !== 'Todos' && (
        <button type="button" onClick={onClear} className="min-h-11 text-sm font-semibold text-violet-200 underline underline-offset-4">
          Quitar filtro
        </button>
      )}
    </div>
  );
}
