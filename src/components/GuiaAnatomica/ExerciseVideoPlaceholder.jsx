import { useEffect, useRef, useState } from 'react';
import { Play, Trash2, Upload } from 'lucide-react';
import { resolveAnatomyVideoUrl } from '../../api/anatomy';

/**
 * Reproductor de video de ejercicio.
 * - Si hay video guardado (BD/Cloudflare via backend), lo reproduce con carga diferida.
 * - Si no hay video, muestra el contenedor listo para integrar contenido.
 * - En modo admin permite subir/reemplazar/eliminar.
 */
export default function ExerciseVideoPlaceholder({
  exercise,
  isAdmin = false,
  onUploadVideo,
  onDeleteVideo,
  videoBusy = false,
}) {
  const [isActivated, setIsActivated] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const fileRef = useRef(null);

  const video = exercise.video;
  const src = resolveAnatomyVideoUrl(video?.playbackUrl);

  useEffect(() => {
    setIsActivated(false);
    setIsLoaded(false);
  }, [exercise.id, video?.id]);

  useEffect(() => {
    if (!isActivated) return undefined;
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, [isActivated]);

  const handlePick = () => fileRef.current?.click();
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file && onUploadVideo) onUploadVideo(file);
  };

  const AdminActions = () => {
    if (!isAdmin) return null;
    return (
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
          className="hidden"
          onChange={handleFileChange}
        />
        <button
          type="button"
          onClick={handlePick}
          disabled={videoBusy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-900/50 hover:bg-purple-800/60 border border-purple-400/30 text-purple-100 text-[11px] font-semibold disabled:opacity-60 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          {videoBusy ? 'Subiendo...' : src ? 'Reemplazar video' : 'Subir video'}
        </button>
        {src && onDeleteVideo && (
          <button
            type="button"
            onClick={onDeleteVideo}
            disabled={videoBusy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/50 border border-rose-400/30 text-rose-200 text-[11px] font-semibold disabled:opacity-60 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Eliminar
          </button>
        )}
      </div>
    );
  };

  // Con video real
  if (src) {
    return (
      <div className="space-y-2">
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-purple-500/20 bg-black shadow-inner">
          {!isActivated ? (
            <button
              type="button"
              onClick={() => setIsActivated(true)}
              className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all hover:bg-purple-950/30 focus:outline-none focus:ring-2 focus:ring-purple-400/60"
              aria-label={`Reproducir video de ${exercise.name}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#160d24]/80 via-[#0b0714]/60 to-[#160d24]/80" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-purple-500/20 border border-purple-400/40 flex items-center justify-center mb-3 hover:scale-110 hover:bg-purple-500 hover:text-[#0b0714] text-purple-300 transition-all duration-300 shadow-lg shadow-purple-500/10">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#160d24]/90 text-purple-300 border border-purple-400/30 mb-1.5">
                  Video demostrativo
                </span>
                <p className="text-xs sm:text-sm font-medium text-purple-100 max-w-md line-clamp-2">
                  {exercise.name}
                </p>
              </div>
            </button>
          ) : !isLoaded ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#0b0714]">
              <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-xs text-purple-200 font-medium">Cargando video...</p>
            </div>
          ) : (
            <video
              className="w-full h-full"
              controls
              playsInline
              preload="metadata"
              src={src}
            >
              Tu navegador no soporta la reproducción de video.
            </video>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-slate-400 truncate">
            {video.originalFilename || 'Video guardado'}
            {video.format ? ` · ${String(video.format).toUpperCase()}` : ''}
          </span>
          <AdminActions />
        </div>
      </div>
    );
  }

  // Sin video (placeholder + admin upload)
  return (
    <div className="space-y-2">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-purple-500/20 bg-gradient-to-br from-[#160d24] via-[#0b0714] to-[#160d24] shadow-inner group">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(168,85,247,0.55) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 text-center">
          <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-400/30 flex items-center justify-center mb-3 text-purple-300">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#160d24]/90 text-purple-300 border border-purple-400/30 mb-1.5">
            {isAdmin ? 'Sin video cargado' : 'Video próximamente'}
          </span>
          <p className="text-xs sm:text-sm font-medium text-purple-100 max-w-md line-clamp-2">
            {exercise.name}
          </p>
          <span className="mt-1 text-[11px] text-slate-400">
            {isAdmin
              ? 'Sube un video (MP4/WEBM/MOV) para este ejercicio.'
              : 'El video demostrativo se mostrará aquí cuando esté disponible.'}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500">Sin video asociado</span>
        <AdminActions />
      </div>
    </div>
  );
}
