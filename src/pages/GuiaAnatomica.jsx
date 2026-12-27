import { useEffect, useMemo, useState } from 'react';
import { Plus, Sparkles, X } from 'lucide-react';

import {
  AnatomyModel,
  ExerciseCard,
  MuscleDirectory,
  MuscleOverview,
  ProductQuickViewModal,
  RoutineFilters,
} from '../components/GuiaAnatomica';
import FluxLines from '../components/backgrounds/FluxLines';
import ModalShell from '../components/ModalShell.jsx';
import { MUSCLE_GROUPS } from '../data/guiaAnatomica';
import { useAuth } from './AuthContext.jsx';
import { formatCurrency } from '../utils/promo.js';
import {
  createAnatomyExercise,
  deleteAnatomyExercise,
  deleteAnatomyExerciseVideo,
  fetchAnatomyGuide,
  fetchCategories,
  fetchProductsByCategory,
  setAnatomyExerciseProducts,
  updateAnatomyExercise,
  updateAnatomyMuscle,
  uploadAnatomyExerciseVideo,
} from '../api/anatomy.js';

const QUICK_ACCESS_MUSCLES = ['pectorales', 'dorsales', 'cuadriceps', 'hombros', 'gluteos'];

const EMPTY_EXERCISE = {
  name: '',
  difficulty: 'Intermedio',
  setsReps: '',
  equipmentLabel: '',
  equipmentIds: [],
  stepsText: '',
  commonErrorsText: '',
};

function normalizeGuide(groups) {
  const map = {};
  for (const g of groups || []) {
    map[g.slug] = {
      ...g,
      exercises: (g.exercises || []).map((ex) => ({
        ...ex,
        video: ex.video || null,
      })),
    };
  }
  return map;
}

function isDbId(id) {
  return Number.isInteger(id) && id > 0;
}

function mergeWithLocal(apiMap) {
  // Usa local como base (estructura/orden) y sobreescribe con datos de API cuando existan.
  const merged = {};
  for (const [slug, local] of Object.entries(MUSCLE_GROUPS)) {
    const api = apiMap[slug];
    merged[slug] = api
      ? {
          ...local,
          ...api,
          views: api.views?.length ? api.views : local.views,
          primaryFunctions: api.primaryFunctions?.length ? api.primaryFunctions : local.primaryFunctions,
          // Si la API respondió para este grupo, confiar en sus ejercicios (aunque sea []).
          // El fallback local (IDs tipo "pec-1") solo se usa cuando no hay datos de API.
          exercises: Array.isArray(api.exercises) ? api.exercises : local.exercises,
        }
      : local;
  }
  return merged;
}

function exerciseToForm(ex) {
  return {
    name: ex?.name || '',
    difficulty: ex?.difficulty || 'Intermedio',
    setsReps: ex?.setsReps || '',
    equipmentLabel: ex?.equipmentLabel || '',
    equipmentIds: Array.isArray(ex?.equipmentIds) ? ex.equipmentIds : [],
    stepsText: (ex?.steps || []).join('\n'),
    commonErrorsText: (ex?.commonErrors || []).join('\n'),
  };
}

function formToExercisePayload(form) {
  const toList = (text) => String(text || '').split('\n').map((s) => s.trim()).filter(Boolean);
  return {
    name: form.name.trim(),
    difficulty: form.difficulty,
    setsReps: form.setsReps.trim(),
    equipmentLabel: form.equipmentLabel.trim(),
    equipmentIds: form.equipmentIds,
    steps: toList(form.stepsText),
    commonErrors: toList(form.commonErrorsText),
  };
}

function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-bold uppercase tracking-wider text-purple-200">{label}</span>
      {children}
    </label>
  );
}

const inputCls = 'w-full px-3 py-2 rounded-xl bg-black/40 border border-purple-500/25 text-sm text-purple-50 placeholder:text-slate-500 focus:outline-none focus:border-purple-400';
const textAreaCls = `${inputCls} min-h-[96px] resize-y`;

/**
 * Guía anatómica interactiva de Fitnorios.
 * Contenido cargado desde API (BD) con fallback local. Admin puede editar y subir videos.
 */
export default function GuiaAnatomica() {
  const { isAdmin } = useAuth();
  const [guideMap, setGuideMap] = useState(() => mergeWithLocal({}));
  const [loadingGuide, setLoadingGuide] = useState(true);
  const [guideError, setGuideError] = useState(null);

  const [gender, setGender] = useState('male'); // 'male' | 'female'
  const [view, setView] = useState('front'); // 'front' | 'back'
  const [selectedMuscle, setSelectedMuscle] = useState('pectorales');
  const [hoveredMuscle, setHoveredMuscle] = useState(null);
  const [expandedExerciseId, setExpandedExerciseId] = useState(null);

  // Filtros rápidos
  const [difficultyFilter, setDifficultyFilter] = useState('Todos');

  // Producto real seleccionado para vista rápida
  const [activeProductModal, setActiveProductModal] = useState(null);

  // Admin estado
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [groupForm, setGroupForm] = useState(null);
  const [exerciseModal, setExerciseModal] = useState(null); // { mode:'create'|'edit', exercise? }
  const [exerciseForm, setExerciseForm] = useState(EMPTY_EXERCISE);
  const [saving, setSaving] = useState(false);
  const [videoBusyId, setVideoBusyId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Picker de productos recomendados (admin)
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerExercise, setPickerExercise] = useState(null);
  const [pickerCategories, setPickerCategories] = useState([]);
  const [pickerCategoryId, setPickerCategoryId] = useState('');
  const [pickerProducts, setPickerProducts] = useState([]);
  const [pickerSelectedIds, setPickerSelectedIds] = useState([]);
  const [pickerLoadingCats, setPickerLoadingCats] = useState(false);
  const [pickerLoadingProducts, setPickerLoadingProducts] = useState(false);
  const [pickerSaving, setPickerSaving] = useState(false);
  const [pickerError, setPickerError] = useState(null);

  const loadGuide = async ({ silent = false } = {}) => {
    if (!silent) setLoadingGuide(true);
    setGuideError(null);
    try {
      const data = await fetchAnatomyGuide();
      const apiMap = normalizeGuide(data?.groups);
      setGuideMap(mergeWithLocal(apiMap));
    } catch (err) {
      console.warn('No se pudo cargar guía anatómica desde API, usando contenido local.', err);
      setGuideError('No se pudo cargar la guía desde el servidor. Mostrando contenido local.');
      setGuideMap(mergeWithLocal({}));
    } finally {
      if (!silent) setLoadingGuide(false);
    }
  };

  useEffect(() => { loadGuide(); }, []);

  const currentMuscleData = guideMap[selectedMuscle] || guideMap.pectorales || MUSCLE_GROUPS.pectorales;

  // Cambiar músculo, sincronizar la vista y expandir su primer ejercicio.
  const handleSelectMuscle = (muscleId) => {
    const target = guideMap[muscleId] || MUSCLE_GROUPS[muscleId];
    if (!target) return;

    setSelectedMuscle(muscleId);

    // Los músculos exclusivos de la espalda fuerzan la vista posterior.
    if (target.views && !target.views.includes(view)) {
      setView(target.views[0]);
    }

    if (target.exercises?.length > 0) {
      setExpandedExerciseId(target.exercises[0].id);
    } else {
      setExpandedExerciseId(null);
    }
  };

  // Al cargar guía, asegurar ejercicio expandido válido.
  useEffect(() => {
    const exs = currentMuscleData?.exercises || [];
    if (exs.length === 0) { setExpandedExerciseId(null); return; }
    if (!exs.some((e) => e.id === expandedExerciseId)) setExpandedExerciseId(exs[0].id);
  }, [currentMuscleData, expandedExerciseId]);

  // Filtrar ejercicios del músculo activo según dificultad.
  const filteredExercises = useMemo(() => {
    return (currentMuscleData.exercises || []).filter((exercise) => {
      return difficultyFilter === 'Todos' || exercise.difficulty === difficultyFilter;
    });
  }, [currentMuscleData, difficultyFilter]);

  const clearFilters = () => {
    setDifficultyFilter('Todos');
  };

  // ---------- Admin acciones ----------
  const openGroupEdit = () => {
    setGroupForm({
      name: currentMuscleData.name || '',
      latinName: currentMuscleData.latinName || '',
      region: currentMuscleData.region || '',
      description: currentMuscleData.description || '',
      primaryFunctionsText: (currentMuscleData.primaryFunctions || []).join('\n'),
    });
    setGroupModalOpen(true);
    setFeedback(null);
  };

  const saveGroup = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const payload = {
        name: groupForm.name.trim(),
        latinName: groupForm.latinName.trim(),
        region: groupForm.region.trim(),
        description: groupForm.description.trim(),
        primaryFunctions: groupForm.primaryFunctionsText.split('\n').map((s) => s.trim()).filter(Boolean),
        views: currentMuscleData.views, // no se edita desde UI
      };
      await updateAnatomyMuscle(selectedMuscle, payload);
      await loadGuide({ silent: true });
      setGroupModalOpen(false);
    } catch (err) {
      setFeedback(err.message || 'No se pudo guardar el grupo muscular.');
    } finally {
      setSaving(false);
    }
  };

  const openCreateExercise = () => {
    setExerciseForm({ ...EMPTY_EXERCISE });
    setExerciseModal({ mode: 'create' });
    setFeedback(null);
  };

  const openEditExercise = (exercise) => {
    setExerciseForm(exerciseToForm(exercise));
    setExerciseModal({ mode: 'edit', exercise });
    setFeedback(null);
  };

  const saveExercise = async () => {
    if (!exerciseForm.name.trim()) { setFeedback('El nombre del ejercicio es obligatorio.'); return; }
    setSaving(true);
    setFeedback(null);
    try {
      const payload = formToExercisePayload(exerciseForm);
      if (exerciseModal.mode === 'create') {
        const created = await createAnatomyExercise(selectedMuscle, payload);
        await loadGuide({ silent: true });
        if (created?.id) setExpandedExerciseId(created.id);
      } else {
        if (!isDbId(exerciseModal.exercise?.id)) {
          setFeedback('Este ejercicio no tiene ID de BD. Recarga la guía desde el servidor.');
          return;
        }
        await updateAnatomyExercise(exerciseModal.exercise.id, payload);
        await loadGuide({ silent: true });
      }
      setExerciseModal(null);
    } catch (err) {
      setFeedback(err.message || 'No se pudo guardar el ejercicio.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExercise = async (exercise) => {
    if (!isDbId(exercise?.id)) {
      setFeedback('Este ejercicio no tiene ID de BD. Recarga la guía desde el servidor.');
      return;
    }
    if (!window.confirm(`¿Eliminar el ejercicio "${exercise.name}"? Esta acción también elimina su video.`)) return;
    setSaving(true);
    setFeedback(null);
    try {
      await deleteAnatomyExercise(exercise.id);
      await loadGuide({ silent: true });
    } catch (err) {
      setFeedback(err.message || 'No se pudo eliminar el ejercicio.');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadVideo = async (exercise, file) => {
    if (!file) return;
    if (!isDbId(exercise?.id)) {
      setFeedback('Este ejercicio no tiene ID de BD. Recarga la guía desde el servidor antes de subir video.');
      return;
    }
    setVideoBusyId(exercise.id);
    setFeedback(null);
    try {
      await uploadAnatomyExerciseVideo(exercise.id, file);
      await loadGuide({ silent: true });
      setExpandedExerciseId(exercise.id);
    } catch (err) {
      setFeedback(err.message || 'No se pudo subir el video.');
    } finally {
      setVideoBusyId(null);
    }
  };

  const handleDeleteVideo = async (exercise) => {
    if (!isDbId(exercise?.id)) {
      setFeedback('Este ejercicio no tiene ID de BD. Recarga la guía desde el servidor.');
      return;
    }
    if (!window.confirm(`¿Eliminar el video de "${exercise.name}"?`)) return;
    setVideoBusyId(exercise.id);
    setFeedback(null);
    try {
      await deleteAnatomyExerciseVideo(exercise.id);
      await loadGuide({ silent: true });
    } catch (err) {
      setFeedback(err.message || 'No se pudo eliminar el video.');
    } finally {
      setVideoBusyId(null);
    }
  };

  const loadPickerProducts = async (categoryId) => {
    if (!categoryId) { setPickerProducts([]); return; }
    setPickerLoadingProducts(true);
    setPickerError(null);
    try {
      const data = await fetchProductsByCategory(categoryId);
      setPickerProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setPickerError(err.message || 'No se pudieron cargar los productos.');
      setPickerProducts([]);
    } finally {
      setPickerLoadingProducts(false);
    }
  };

  const openProductPicker = async (exercise) => {
    if (!isDbId(exercise?.id)) {
      setFeedback('Este ejercicio no tiene ID de BD (es contenido local). Recarga la guía desde el servidor para poder asignar productos.');
      return;
    }
    setPickerExercise(exercise);
    setPickerSelectedIds((exercise.recommendedProducts || []).map((p) => p.id));
    setPickerProducts([]);
    setPickerError(null);
    setPickerOpen(true);

    let cats = pickerCategories;
    if (!cats.length) {
      setPickerLoadingCats(true);
      try {
        cats = await fetchCategories();
        setPickerCategories(Array.isArray(cats) ? cats : []);
      } catch (err) {
        setPickerError(err.message || 'No se pudieron cargar las categorías.');
        setPickerCategories([]);
        cats = [];
      } finally {
        setPickerLoadingCats(false);
      }
    }
    const firstId = cats[0]?.id ? String(cats[0].id) : '';
    setPickerCategoryId(firstId);
    if (firstId) await loadPickerProducts(firstId);
  };

  const handlePickerCategoryChange = async (categoryId) => {
    setPickerCategoryId(categoryId);
    await loadPickerProducts(categoryId);
  };

  const togglePickerProduct = (productId) => {
    setPickerSelectedIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const savePickerProducts = async () => {
    if (!pickerExercise) return;
    if (!isDbId(pickerExercise?.id)) {
      setPickerError('Este ejercicio no tiene ID de BD. Recarga la guía desde el servidor.');
      return;
    }
    setPickerSaving(true);
    setPickerError(null);
    try {
      await setAnatomyExerciseProducts(pickerExercise.id, pickerSelectedIds);
      await loadGuide({ silent: true });
      setPickerOpen(false);
      setPickerExercise(null);
    } catch (err) {
      setPickerError(err.message || 'No se pudieron guardar los productos recomendados.');
    } finally {
      setPickerSaving(false);
    }
  };

  return (
    <div className="relative isolate min-h-screen bg-[#0b0714] text-purple-50 font-sans selection:bg-fuchsia-500 selection:text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <FluxLines
          colors={['#ffffff', '#7c3aed', '#ffffff']}
          glow={2}
          rimWidth={0.2}
          lineWidth={1}
          flowDirection="down"
          mouseInteraction
          clickSwirl
          speed={0.5}
          scale={1.6}
          turbulence={1}
          fluidity={0.1}
          sharpness={2.5}
          shimmer={1.5}
          mouseStrength={1}
          mouseRadius={0.35}
          intro
          lightMode={false}
          dpr={1}
        />
        <div className="absolute inset-0 bg-[#0b0714]/65" />
      </div>
      {/* Encabezado de marca */}
      <header className="sticky top-0 z-40 bg-[#0b0714]/90 backdrop-blur-md border-b border-purple-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/img/Logo.png" alt="" className="h-11 w-20 shrink-0 object-cover" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-tight text-white">
                  FIT<span className="text-fuchsia-400">NORIOS</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-purple-950/60 text-purple-300 border border-purple-500/25">
                  Training Lab
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Guía Anatómica Interactiva &amp; Equipamiento Deportivo
              </p>
            </div>
          </div>


        </div>
      </header>

      {/* Hero compacto */}
      <section className="border-b border-purple-500/10 bg-gradient-to-b from-[#160d24]/80 via-[#100a1c]/45 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-purple-300 text-xs font-bold mb-2.5">
                <Sparkles className="w-3.5 h-3.5" />
                Mapa Muscular Interactivo 360° (14 Grupos Musculares)
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Explora cada músculo y domina su{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-fuchsia-300 to-violet-300">
                  ejecución técnica
                </span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
                Selecciona cualquier zona del modelo anatómico frontal o posterior para descubrir rutinas estructuradas,
                pasos detallados, errores a evitar y los implementos Fitnorios ideales para potenciar tus resultados.
              </p>
            </div>


          </div>
        </div>
      </section>

      {/* Contenido principal: modelo a la izquierda, rutinas a la derecha */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {guideError && (
          <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            {guideError}
          </div>
        )}
        {feedback && (
          <div className="mb-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100 flex items-start justify-between gap-3">
            <span>{feedback}</span>
            <button type="button" onClick={() => setFeedback(null)} className="text-rose-200 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            <AnatomyModel
              view={view}
              onToggleView={setView}
              gender={gender}
              onToggleGender={setGender}
              selectedMuscle={selectedMuscle}
              hoveredMuscle={hoveredMuscle}
              onSelectMuscle={handleSelectMuscle}
              onHoverMuscle={setHoveredMuscle}
              muscleGroups={guideMap}
            />

            <MuscleDirectory
              selectedMuscle={selectedMuscle}
              view={view}
              onSelect={handleSelectMuscle}
              onHover={setHoveredMuscle}
              muscleGroups={guideMap}
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <MuscleOverview
              muscle={currentMuscleData}
              isAdmin={isAdmin}
              onEdit={openGroupEdit}
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
              <div className="flex-1">
                <RoutineFilters
                  difficulty={difficultyFilter}
                  onDifficultyChange={setDifficultyFilter}
                  onClear={clearFilters}
                />
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={openCreateExercise}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-xs font-bold cursor-pointer hover:from-purple-500 hover:to-fuchsia-500 transition-all shrink-0"
                >
                  <Plus className="w-4 h-4" /> Nuevo ejercicio
                </button>
              )}
            </div>

            {loadingGuide ? (
              <div className="rounded-2xl bg-[#130c1f]/70 border border-purple-500/20 p-8 text-center text-sm text-purple-200">
                Cargando guía anatómica...
              </div>
            ) : (
              <div className="space-y-4">
                {filteredExercises.length > 0 ? (
                  filteredExercises.map((exercise) => (
                    <ExerciseCard
                      key={exercise.id}
                      exercise={exercise}
                      isExpanded={expandedExerciseId === exercise.id}
                      onToggleExpand={() =>
                        setExpandedExerciseId((previous) => (previous === exercise.id ? null : exercise.id))
                      }
                      onInspectProduct={setActiveProductModal}
                      isAdmin={isAdmin}
                      onEditExercise={openEditExercise}
                      onDeleteExercise={handleDeleteExercise}
                      onAssignProducts={openProductPicker}
                      onUploadVideo={(file) => handleUploadVideo(exercise, file)}
                      onDeleteVideo={() => handleDeleteVideo(exercise)}
                      videoBusy={videoBusyId === exercise.id}
                    />
                  ))
                ) : (
                  <div className="rounded-2xl bg-[#130c1f]/70 border border-purple-500/20 p-8 text-center space-y-3">
                    <p className="text-sm font-semibold text-purple-100">
                      No hay ejercicios para{' '}
                      <span className="text-fuchsia-300">{currentMuscleData.name}</span>{' '}
                      con los filtros seleccionados.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-xs font-bold cursor-pointer hover:from-purple-500 hover:to-fuchsia-500 transition-all"
                    >
                      Mostrar todos los ejercicios de {currentMuscleData.name}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Ficha rápida del producto */}
      <ProductQuickViewModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
      />

      {/* Modal editar grupo */}
      <ModalShell open={groupModalOpen} onClose={() => setGroupModalOpen(false)} eyebrow="Administración" title={`Editar grupo: ${currentMuscleData.name}`} size="lg" tone="dark">
        {groupForm && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nombre">
                <input className={inputCls} value={groupForm.name} onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })} />
              </Field>
              <Field label="Nombre latino">
                <input className={inputCls} value={groupForm.latinName} onChange={(e) => setGroupForm({ ...groupForm, latinName: e.target.value })} />
              </Field>
            </div>
            <Field label="Región">
              <input className={inputCls} value={groupForm.region} onChange={(e) => setGroupForm({ ...groupForm, region: e.target.value })} />
            </Field>
            <Field label="Descripción">
              <textarea className={textAreaCls} value={groupForm.description} onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })} />
            </Field>
            <Field label="Funciones principales (una por línea)">
              <textarea className={textAreaCls} value={groupForm.primaryFunctionsText} onChange={(e) => setGroupForm({ ...groupForm, primaryFunctionsText: e.target.value })} />
            </Field>
            {feedback && <p className="text-sm text-rose-300">{feedback}</p>}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button type="button" onClick={() => setGroupModalOpen(false)} className="px-4 py-2 rounded-xl bg-purple-900/40 border border-purple-500/25 text-purple-100 text-sm font-semibold cursor-pointer">Cancelar</button>
              <button type="button" disabled={saving} onClick={saveGroup} className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-sm font-bold disabled:opacity-60 cursor-pointer">{saving ? 'Guardando...' : 'Guardar cambios'}</button>
            </div>
          </div>
        )}
      </ModalShell>

      {/* Modal crear/editar ejercicio */}
      <ModalShell open={!!exerciseModal} onClose={() => setExerciseModal(null)} eyebrow="Administración" title={exerciseModal?.mode === 'create' ? `Nuevo ejercicio · ${currentMuscleData.name}` : `Editar ejercicio`} size="lg" tone="dark">
        {exerciseModal && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nombre">
                <input className={inputCls} value={exerciseForm.name} onChange={(e) => setExerciseForm({ ...exerciseForm, name: e.target.value })} />
              </Field>
              <Field label="Dificultad">
                <select className={inputCls} value={exerciseForm.difficulty} onChange={(e) => setExerciseForm({ ...exerciseForm, difficulty: e.target.value })}>
                  <option value="Principiante">Principiante</option>
                  <option value="Intermedio">Intermedio</option>
                  <option value="Avanzado">Avanzado</option>
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Series / repeticiones">
                <input className={inputCls} value={exerciseForm.setsReps} onChange={(e) => setExerciseForm({ ...exerciseForm, setsReps: e.target.value })} placeholder="Ej: 4 series x 10-12 reps" />
              </Field>
              <Field label="Etiqueta de equipamiento">
                <input className={inputCls} value={exerciseForm.equipmentLabel} onChange={(e) => setExerciseForm({ ...exerciseForm, equipmentLabel: e.target.value })} placeholder="Ej: Mancuernas / Banco" />
              </Field>
            </div>
            <Field label="Pasos de ejecución (uno por línea)">
              <textarea className={textAreaCls} value={exerciseForm.stepsText} onChange={(e) => setExerciseForm({ ...exerciseForm, stepsText: e.target.value })} />
            </Field>
            <Field label="Errores comunes (uno por línea)">
              <textarea className={textAreaCls} value={exerciseForm.commonErrorsText} onChange={(e) => setExerciseForm({ ...exerciseForm, commonErrorsText: e.target.value })} />
            </Field>
            {feedback && <p className="text-sm text-rose-300">{feedback}</p>}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button type="button" onClick={() => setExerciseModal(null)} className="px-4 py-2 rounded-xl bg-purple-900/40 border border-purple-500/25 text-purple-100 text-sm font-semibold cursor-pointer">Cancelar</button>
              <button type="button" disabled={saving} onClick={saveExercise} className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-sm font-bold disabled:opacity-60 cursor-pointer">{saving ? 'Guardando...' : 'Guardar ejercicio'}</button>
            </div>
          </div>
        )}
      </ModalShell>

      {/* Modal asignar productos recomendados (admin) */}
      <ModalShell
        open={pickerOpen}
        onClose={() => { if (!pickerSaving) { setPickerOpen(false); setPickerExercise(null); } }}
        eyebrow="Administración"
        title={pickerExercise ? `Productos recomendados · ${pickerExercise.name}` : 'Productos recomendados'}
        size="lg"
        tone="dark"
        className="sm:max-w-5xl"
      >
        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-sm text-slate-300">
            Selecciona los productos reales del catálogo que se recomendarán para este ejercicio. Por defecto no hay ninguno.
          </p>

          {pickerError && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">{pickerError}</div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Categorías */}
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-200">Categorías</p>
              <div className="rounded-xl border border-purple-500/20 bg-black/20 p-2 max-h-[420px] overflow-y-auto space-y-1">
                {pickerLoadingCats && <p className="text-xs text-purple-200 px-2 py-2">Cargando categorías...</p>}
                {!pickerLoadingCats && pickerCategories.length === 0 && (
                  <p className="text-xs text-slate-400 px-2 py-2">No hay categorías disponibles.</p>
                )}
                {pickerCategories.map((cat) => {
                  const active = String(cat.id) === String(pickerCategoryId);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handlePickerCategoryChange(String(cat.id))}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${active ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white' : 'text-purple-100 hover:bg-purple-900/40'}`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Productos de la categoría */}
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-200">Productos</p>
                <span className="text-[11px] text-slate-400">{pickerSelectedIds.length} seleccionados</span>
              </div>
              <div className="rounded-xl border border-purple-500/20 bg-black/20 p-2 max-h-[420px] overflow-y-auto">
                {pickerLoadingProducts && <p className="text-xs text-purple-200 px-2 py-2">Cargando productos...</p>}
                {!pickerLoadingProducts && !pickerCategoryId && (
                  <p className="text-xs text-slate-400 px-2 py-2">Selecciona una categoría.</p>
                )}
                {!pickerLoadingProducts && pickerCategoryId && pickerProducts.length === 0 && (
                  <p className="text-xs text-slate-400 px-2 py-2">Esta categoría no tiene productos.</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pickerProducts.map((p) => {
                    const checked = pickerSelectedIds.includes(p.id);
                    const agotado = Boolean(p.agotado);
                    return (
                      <label
                        key={p.id}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${checked ? 'bg-purple-500/15 border-purple-400/40' : 'bg-[#160d24]/60 border-purple-500/15 hover:border-purple-400/30'}`}
                      >
                        <input
                          type="checkbox"
                          className="mt-1"
                          checked={checked}
                          onChange={() => togglePickerProduct(p.id)}
                        />
                        {p.imageUrl ? (
                          <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded-lg object-cover border border-purple-500/20 bg-black/30 shrink-0" loading="lazy" />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-purple-950/40 border border-purple-500/20 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-purple-50 line-clamp-2">{p.name}</p>
                          <p className="text-xs text-purple-200 mt-0.5">{formatCurrency(p.price)}</p>
                          {agotado && <p className="text-[10px] font-bold uppercase tracking-wider text-rose-300 mt-0.5">Agotado</p>}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Seleccionados actuales */}
          {pickerSelectedIds.length > 0 && (
            <div className="rounded-xl border border-purple-500/15 bg-black/20 p-3">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">Seleccionados ({pickerSelectedIds.length})</p>
              <div className="flex flex-wrap gap-2">
                {pickerSelectedIds.map((id) => {
                  const p = (pickerProducts || []).find((x) => x.id === id) || (pickerExercise?.recommendedProducts || []).find((x) => x.id === id);
                  return (
                    <span key={id} className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-purple-900/40 border border-purple-500/20 text-xs text-purple-100">
                      <span className="max-w-[220px] truncate">{p?.name || `Producto #${id}`}</span>
                      <button type="button" onClick={() => togglePickerProduct(id)} className="text-purple-300 hover:text-white cursor-pointer" aria-label="Quitar">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setPickerOpen(false); setPickerExercise(null); }} className="px-4 py-2 rounded-xl bg-purple-900/40 border border-purple-500/25 text-purple-100 text-sm font-semibold cursor-pointer">Cancelar</button>
            <button type="button" disabled={pickerSaving} onClick={savePickerProducts} className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-sm font-bold disabled:opacity-60 cursor-pointer">
              {pickerSaving ? 'Guardando...' : 'Guardar recomendados'}
            </button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
