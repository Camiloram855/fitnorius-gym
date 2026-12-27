import AnatomyFigure from './AnatomyFigure';

const VIEWS = [['front', 'Frente'], ['back', 'Espalda']];
const MODELS = [['male', 'Hombre'], ['female', 'Mujer']];

function ModelOptions({ label, value, options, onChange }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 rounded-lg bg-[#100b18] p-0.5">
      {options.map(([option, name]) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="min-h-11 rounded-md px-1.5 text-sm font-semibold text-purple-200 hover:text-white aria-pressed:bg-[#46325f] aria-pressed:text-white"
        >
          {name}
        </button>
      ))}
    </div>
  );
}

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
  const selected = muscleGroups[selectedMuscle];
  const hovered = muscleGroups[hoveredMuscle];

  const getMuscleProps = (muscleId) => muscleGroups[muscleId] ? ({
    role: 'button',
    tabIndex: 0,
    'aria-label': muscleGroups[muscleId].name,
    'aria-pressed': selectedMuscle === muscleId,
    'data-hovered': hoveredMuscle === muscleId,
    onClick: () => onSelectMuscle(muscleId),
    onPointerEnter: (event) => { if (event.pointerType === 'mouse') onHoverMuscle(muscleId); },
    onPointerLeave: () => onHoverMuscle(null),
    onKeyDown: (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onSelectMuscle(muscleId);
      }
    },
  }) : { pointerEvents: 'none' };

  return (
    <div className="mt-3 border-t border-purple-300/15 pt-3">
      <div className="grid grid-cols-2 gap-2">
        <ModelOptions label="Vista del cuerpo" value={view} options={VIEWS} onChange={onToggleView} />
        <ModelOptions label="Modelo anatómico" value={gender} options={MODELS} onChange={onToggleGender} />
      </div>
      <p className="mt-3 text-sm text-purple-200">También puedes seleccionar una zona en la figura.</p>
      <div className="mx-auto max-w-[340px] bg-[radial-gradient(ellipse_at_center,#2b1940,transparent_72%)]">
        <AnatomyFigure gender={gender} view={view} getMuscleProps={getMuscleProps} />
      </div>
      <div className="mt-1 border-t border-purple-300/15 pt-3 text-sm text-purple-200">
        <p role="status">
          Selección: <strong className="text-white">{selected.name}</strong>
          {!selected.views?.includes(view) && ' · Fuera de esta vista'}
        </p>
        {hovered && hoveredMuscle !== selectedMuscle && (
          <p aria-hidden="true" className="mt-1 text-violet-300">{hovered.name}</p>
        )}
      </div>
    </div>
  );
}
