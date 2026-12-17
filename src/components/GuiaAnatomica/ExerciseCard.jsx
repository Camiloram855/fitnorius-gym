import { useEffect, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, ChevronDown, Dumbbell, Pencil, ShieldAlert, Trash2 } from 'lucide-react';
import ExerciseVideoPlaceholder from './ExerciseVideoPlaceholder';
import EquipmentSuggestions from './EquipmentSuggestions';
import { fetchAnatomyExerciseProducts } from '../../api/anatomy';

const DIFFICULTY_STYLES = {
  Principiante: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  Intermedio: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
  Avanzado: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
};

/** Tarjeta expandible con la ficha técnica completa de un ejercicio. */
export default function ExerciseCard({
  exercise,
  isExpanded,
  onToggleExpand,
  onInspectProduct,
  isAdmin = false,
  onEditExercise,
  onDeleteExercise,
  onAssignProducts,
  onUploadVideo,
  onDeleteVideo,
  videoBusy = false,
}) {
  const isDbExercise = Number.isInteger(exercise?.id) && exercise.id > 0;
  // Productos reales recomendados: preferir los que ya vienen embebidos en la guía.
  const [products, setProducts] = useState(
    Array.isArray(exercise.recommendedProducts) ? exercise.recommendedProducts : null
  );
  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    if (Array.isArray(exercise.recommendedProducts)) {
      setProducts(exercise.recommendedProducts);
    }
  }, [exercise.recommendedProducts]);

  useEffect(() => {
    if (!isExpanded) return;
    if (Array.isArray(exercise.recommendedProducts)) return; // ya vienen en la guía
    if (products !== null) return; // ya cargados
    if (!isDbExercise) { setProducts([]); return; } // ejercicio local (sin ID BD)
    let cancelled = false;
    setLoadingProducts(true);
    fetchAnatomyExerciseProducts(exercise.id)
      .then((data) => { if (!cancelled) setProducts(Array.isArray(data) ? data : []); })
      .catch(() => { if (!cancelled) setProducts([]); })
      .finally(() => { if (!cancelled) setLoadingProducts(false); });
    return () => { cancelled = true; };
  }, [isExpanded, exercise.id, exercise.recommendedProducts, products, isDbExercise]);

  return (
    <article
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isExpanded
          ? 'bg-[#130c1f]/95 border-purple-400/50 shadow-xl shadow-purple-900/20'
          : 'bg-[#130c1f]/60 border-purple-500/15 hover:border-purple-400/30'
      }`}
    >
      <div
        onClick={onToggleExpand}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onToggleExpand();
          }
        }}
        className="p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                DIFFICULTY_STYLES[exercise.difficulty] || DIFFICULTY_STYLES.Intermedio
              }`}
            >
              {exercise.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-100 bg-purple-900/40 px-2.5 py-0.5 rounded-full">
              <Activity className="w-3.5 h-3.5 text-purple-300" />
              {exercise.setsReps}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
            {exercise.name}
          </h3>

          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5 text-purple-300 shrink-0" />
            <span>Equipamiento: {exercise.equipmentLabel}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && isExpanded && isDbExercise && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onEditExercise?.(exercise); }}
                className="p-2 rounded-xl border bg-purple-900/40 text-purple-200 border-purple-500/25 hover:text-white hover:border-purple-400/50"
                aria-label="Editar ejercicio"
                title="Editar ejercicio"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onDeleteExercise?.(exercise); }}
                className="p-2 rounded-xl border bg-rose-950/30 text-rose-300 border-rose-500/25 hover:text-rose-100 hover:border-rose-400/50"
                aria-label="Eliminar ejercicio"
                title="Eliminar ejercicio"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            type="button"
            className={`p-2 rounded-xl border transition-colors ${
              isExpanded
                ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-purple-400/50'
                : 'bg-purple-900/40 text-purple-200 border-purple-500/25 hover:text-white'
            }`}
            aria-label={isExpanded ? 'Contraer ejercicio' : 'Expandir ejercicio'}
          >
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-purple-500/15 space-y-6">
          {isAdmin && !isDbExercise && (
            <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
              Este ejercicio se está mostrando desde contenido local (sin ID en BD). Recarga la guía desde el servidor para poder editarlo, subir video o asignar productos.
            </div>
          )}

          <ExerciseVideoPlaceholder
            exercise={exercise}
            isAdmin={isAdmin && isDbExercise}
            onUploadVideo={onUploadVideo}
            onDeleteVideo={onDeleteVideo}
            videoBusy={videoBusy}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Ejecución Técnica Paso a Paso
              </h4>
              <ol className="space-y-2.5">
                {(exercise.steps || []).map((step, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-purple-50/90">
                    <span className="w-6 h-6 rounded-lg bg-purple-900/40 border border-purple-500/25 text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-xl bg-rose-950/15 border border-rose-500/25 h-full">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5 mb-3">
                  <ShieldAlert className="w-4 h-4" />
                  Errores Comunes a Evitar
                </h4>
                <ul className="space-y-2.5">
                  {(exercise.commonErrors || []).map((error, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-100/80 leading-relaxed"
                    >
                      <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <EquipmentSuggestions
            exercise={exercise}
            products={products}
            loadingProducts={loadingProducts}
            isAdmin={isAdmin}
            canManage={isDbExercise}
            onAssignProducts={onAssignProducts}
            onInspect={onInspectProduct}
          />
        </div>
      )}
    </article>
  );
}