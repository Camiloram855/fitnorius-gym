import { Layers, RotateCw } from 'lucide-react';
import { MUSCLE_GROUPS, MUSCLE_ORDER } from '../../data/guiaAnatomica';

/** Directorio de los 14 grupos musculares sincronizado con el modelo SVG. */
export default function MuscleDirectory({ selectedMuscle, view, onSelect, onHover, muscleGroups }) {
  const groups = muscleGroups || MUSCLE_GROUPS;
  return (
    <div className="bg-[#130c1f]/80 border border-purple-500/20 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-extrabold uppercase tracking-wider text-purple-100 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-purple-300" />
          14 Grupos Musculares Disponibles
        </span>
        <span className="text-[11px] text-slate-400">
          {view === 'front' ? 'Vista Frontal' : 'Vista Posterior'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MUSCLE_ORDER.map((muscleId) => {
          const muscle = groups[muscleId] || MUSCLE_GROUPS[muscleId];
          const isSelected = selectedMuscle === muscleId;
          const isInCurrentView = muscle.views.includes(view);

          return (
            <button
              key={muscleId}
              type="button"
              onClick={() => onSelect(muscleId)}
              onMouseEnter={() => onHover(muscleId)}
              onMouseLeave={() => onHover(null)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold shadow-md shadow-purple-900/40'
                  : isInCurrentView
                    ? 'bg-purple-900/30 text-purple-100 hover:bg-purple-800/40 border border-purple-500/25'
                    : 'bg-black/30 text-slate-400 hover:text-purple-100 border border-purple-500/10'
              }`}
            >
              <span>{muscle.name}</span>
              {!isInCurrentView && <RotateCw className="w-2.5 h-2.5 opacity-60" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
