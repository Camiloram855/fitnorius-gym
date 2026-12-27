import { Pencil } from 'lucide-react';

export default function MuscleOverview({ muscle, isAdmin = false, onEdit }) {
  return (
    <section aria-labelledby="grupo-anatomia" className="rounded-2xl border border-purple-300/20 bg-[#171022] p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 id="grupo-anatomia" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {muscle.name}
        </h2>
        {isAdmin && onEdit && (
          <button type="button" onClick={onEdit} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-purple-300/25 px-3 text-sm font-semibold hover:bg-purple-900/40">
            <Pencil aria-hidden="true" className="h-4 w-4" /> Editar grupo
          </button>
        )}
      </div>
      <p className="mt-1 flex flex-wrap gap-x-2 text-sm text-violet-300">
        {muscle.region} <span className="italic">{muscle.latinName}</span>
      </p>
      <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-purple-100">
        {muscle.description}
      </p>
      {!!muscle.primaryFunctions?.length && (
        <div className="mt-4 border-t border-purple-300/15 pt-3">
          <h3 className="text-sm font-semibold text-white">Funciones principales</h3>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-purple-200 marker:text-violet-300">
            {muscle.primaryFunctions.map((fn, index) => <li key={index}>{fn}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
