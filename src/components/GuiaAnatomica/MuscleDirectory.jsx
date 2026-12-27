export default function MuscleDirectory({ selectedMuscle, onSelect, muscleGroups }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-purple-200">Grupo muscular</span>
      <select
        value={selectedMuscle}
        onChange={(event) => onSelect(event.target.value)}
        className="min-h-11 w-full rounded-lg border border-purple-300/30 bg-[#241833] px-3 text-base text-white"
      >
        {Object.values(muscleGroups).map((muscle) => (
          <option key={muscle.slug} value={muscle.slug}>
            {muscle.name}
          </option>
        ))}
      </select>
    </label>
  );
}
