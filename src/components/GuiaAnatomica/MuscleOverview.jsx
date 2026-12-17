import { Award, Pencil } from 'lucide-react';

/** Cabecera con la información anatómica del grupo muscular activo. */
export default function MuscleOverview({ muscle, isAdmin = false, onEdit }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#160d24] via-[#130c1f] to-[#0b0714] border border-purple-500/20 p-5 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-bold">
            {muscle.region}
          </span>
          <span className="text-xs italic text-slate-400">{muscle.latinName}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">
            {(muscle.exercises?.length || 0)} ejercicios guiados
          </span>
          {isAdmin && onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-900/40 hover:bg-purple-800/50 border border-purple-500/25 text-purple-100 text-xs font-semibold cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" /> Editar grupo
            </button>
          )}
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2.5">
        {muscle.name}
      </h2>

      <p className="text-sm sm:text-base text-purple-100/80 leading-relaxed mb-4">
        {muscle.description}
      </p>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-purple-500/15">
        <span className="text-xs font-bold text-slate-400 mr-1">Funciones principales:</span>
        {(muscle.primaryFunctions || []).map((fn, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/30 border border-purple-500/15 text-xs font-medium text-purple-100"
          >
            <Award className="w-3 h-3 text-purple-300" />
            {fn}
          </span>
        ))}
      </div>
    </div>
  );
}
