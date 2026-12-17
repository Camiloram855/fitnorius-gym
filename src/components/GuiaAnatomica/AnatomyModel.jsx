import { useRef, useState } from 'react';
import { MUSCLE_GROUPS } from '../../data/guiaAnatomica';
import AnatomyFigure from './AnatomyFigure';

/**
 * Modelo anatómico interactivo (hombre/mujer, frente/espalda).
 * Cada grupo muscular es un elemento SVG independiente con hover/selección.
 */
export default function AnatomyModel({
  view,
  onToggleView,
  gender = 'male',
  onToggleGender,
  selectedMuscle,
  hoveredMuscle,
  onSelectMuscle,
  onHoverMuscle,
  muscleGroups,
}) {
  const groups = muscleGroups || MUSCLE_GROUPS;
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const wrapperRef = useRef(null);

  const handlePointerMove = (event) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    setPointerPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  const getMuscleProps = (muscleId) => {
    const isSelected = selectedMuscle === muscleId;
    const isHovered = hoveredMuscle === muscleId;
    const meta = groups[muscleId] || MUSCLE_GROUPS[muscleId];

    return {
      onClick: (event) => {
        event.stopPropagation();
        if (meta) onSelectMuscle(muscleId);
      },
      onMouseEnter: () => onHoverMuscle(muscleId),
      onMouseLeave: () => onHoverMuscle(null),
      onTouchStart: (event) => {
        event.stopPropagation();
        if (meta) onSelectMuscle(muscleId);
      },
      role: 'button',
      tabIndex: meta ? 0 : -1,
      'aria-label': meta ? `Seleccionar grupo muscular: ${meta.name}` : muscleId,
      'aria-pressed': isSelected,
      onKeyDown: (event) => {
        if ((event.key === 'Enter' || event.key === ' ') && meta) {
          event.preventDefault();
          onSelectMuscle(muscleId);
        }
      },
      'data-hovered': isHovered,
    };
  };

  const activeTooltipMuscle = hoveredMuscle ? (groups[hoveredMuscle] || MUSCLE_GROUPS[hoveredMuscle]) : null;
  const selectedLabel = (groups[selectedMuscle] || MUSCLE_GROUPS[selectedMuscle])?.name;
  const genderLabel = gender === 'female' ? 'Mujer' : 'Hombre';
  const viewLabel = view === 'front' ? 'Vista Anterior' : 'Vista Posterior';

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handlePointerMove}
      className="relative flex flex-col items-center justify-between bg-[#130c1f]/90 border border-purple-500/20 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-hidden select-none"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_42%,rgba(168,85,247,0.16),transparent_68%)]" />
      <div className="absolute inset-x-0 top-0 h-24 pointer-events-none bg-gradient-to-b from-purple-500/5 to-transparent" />

      {/* Controles */}
      <div className="relative z-10 w-full flex flex-col gap-3 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-purple-100">
              Modelo Anatómico · {genderLabel} · {viewLabel}
            </span>
          </div>

          <div
            className="inline-flex rounded-xl bg-black/40 p-1 border border-purple-500/20 shadow-inner"
            role="tablist"
            aria-label="Cambiar vista anatómica"
          >
            <button
              type="button"
              onClick={() => onToggleView('front')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                view === 'front'
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Frente
            </button>
            <button
              type="button"
              onClick={() => onToggleView('back')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                view === 'back'
                  ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Espalda
            </button>
          </div>
        </div>

        {/* Selector hombre / mujer */}
        <div className="flex items-center justify-center">
          <div
            className="inline-flex items-center rounded-2xl bg-black/35 p-1 border border-purple-500/20 shadow-inner"
            role="radiogroup"
            aria-label="Seleccionar modelo anatómico"
          >
            <button
              type="button"
              role="radio"
              aria-checked={gender === 'male'}
              onClick={() => onToggleGender?.('male')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gender === 'male'
                  ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-900/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${gender === 'male' ? 'bg-fuchsia-200' : 'bg-slate-500'}`} />
              Hombre
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={gender === 'female'}
              onClick={() => onToggleGender?.('female')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                gender === 'female'
                  ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-purple-900/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${gender === 'female' ? 'bg-fuchsia-200' : 'bg-slate-500'}`} />
              Mujer
            </button>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {activeTooltipMuscle && (
        <div
          className="hidden sm:flex pointer-events-none absolute z-30 items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b0714]/95 border border-purple-400/60 text-white text-xs font-bold shadow-xl backdrop-blur-md"
          style={{
            left: Math.min(Math.max(pointerPos.x + 14, 12), 260),
            top: Math.max(pointerPos.y - 36, 90),
          }}
        >
          <span className="w-2 h-2 rounded-full bg-fuchsia-400" />
          <span>{activeTooltipMuscle.name}</span>
          <span className="text-[10px] font-normal text-purple-300">· Clic para ver ejercicios</span>
        </div>
      )}

      {/* Figura SVG */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto my-1 min-h-[420px] sm:min-h-[520px] flex items-center justify-center">
        <div className="w-full transition-opacity duration-300 ease-out" key={`${gender}-${view}`}>
          <AnatomyFigure
            gender={gender}
            view={view}
            getMuscleProps={getMuscleProps}
          />
        </div>
      </div>

      {/* Ayuda */}
      <div className="relative z-10 w-full pt-3 border-t border-purple-500/15 flex items-center justify-between gap-3 text-[11px] text-slate-400">
        <span>Toca o haz clic en un grupo muscular</span>
        <span className="text-purple-300 font-semibold truncate">{hoveredMuscle ? (groups[hoveredMuscle] || MUSCLE_GROUPS[hoveredMuscle])?.name : selectedLabel}</span>
      </div>
    </div>
  );
}
