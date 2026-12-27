import { useEffect, useId, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, ChevronDown, Dumbbell, Pencil, Play, ShieldAlert, Trash2 } from 'lucide-react';
import ExerciseVideoPlaceholder from './ExerciseVideoPlaceholder';
import EquipmentSuggestions from './EquipmentSuggestions';
import { fetchAnatomyExerciseProducts, resolveAnatomyVideoUrl } from '../../api/anatomy';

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
  const detailsId = useId();
  const videoSrc = resolveAnatomyVideoUrl(exercise.video?.playbackUrl);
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
          ? 'bg-[#171022] border-violet-300/45'
          : 'bg-[#171022] border-purple-300/20 hover:border-purple-300/40'
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          className="flex min-h-11 w-full items-start justify-between gap-3 px-4 pb-2 pt-4 text-left text-lg font-semibold text-white hover:text-violet-200 focus-visible:outline-offset-[-3px] sm:px-5"
        >
          <span className="min-w-0">
            {exercise.name}
            {videoSrc && !isExpanded && (
              <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-violet-200">
                <Play aria-hidden="true" className="h-4 w-4" /> Ver video
              </span>
            )}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 shrink-0 text-violet-300 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div className="space-y-2 px-4 pb-4 sm:px-5">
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

        <p className="flex items-start gap-2 text-sm text-purple-200">
          <Dumbbell aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
          <span>Equipo: {exercise.equipmentLabel}</span>
        </p>
      </div>

      <div id={detailsId} hidden={!isExpanded}>
        {isExpanded && (
          <div className="space-y-5 border-t border-purple-300/15 px-4 pb-5 pt-4 sm:px-5">
            {isAdmin && isDbExercise && (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => onEditExercise?.(exercise)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-purple-300/25 px-3 text-sm text-purple-100">
                  <Pencil aria-hidden="true" className="h-4 w-4" /> Editar
                </button>
                <button type="button" onClick={() => onDeleteExercise?.(exercise)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rose-300/25 px-3 text-sm text-rose-200">
                  <Trash2 aria-hidden="true" className="h-4 w-4" /> Eliminar
                </button>
              </div>
            )}
            {isAdmin && !isDbExercise && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
                Este ejercicio se está mostrando desde contenido local (sin ID en BD). Recarga la guía desde el servidor para poder editarlo, subir video o asignar productos.
              </div>
            )}

            <ExerciseVideoPlaceholder
              key={videoSrc}
              exerciseName={exercise.name}
              src={videoSrc}
              isAdmin={isAdmin && isDbExercise}
              onUploadVideo={onUploadVideo}
              onDeleteVideo={onDeleteVideo}
              videoBusy={videoBusy}
            />

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7 space-y-3">
                <h4 className="text-base font-semibold text-purple-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Cómo hacerlo
                </h4>
                <ol className="space-y-2.5">
                  {(exercise.steps || []).map((step, index) => (
                    <li key={index} className="flex items-start gap-3 text-base text-purple-50/90">
                      <span className="w-6 h-6 rounded-lg bg-purple-900/40 border border-purple-500/25 text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="xl:col-span-5 space-y-3">
                <div className="p-4 rounded-xl bg-rose-950/15 border border-rose-500/25 h-full">
                  <h4 className="text-base font-semibold text-rose-300 flex items-center gap-1.5 mb-3">
                    <ShieldAlert className="w-4 h-4" />
                    Errores frecuentes
                  </h4>
                  <ul className="space-y-2.5">
                    {(exercise.commonErrors || []).map((error, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-base text-purple-100/90 leading-relaxed"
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
      </div>
    </article>
  );
}
