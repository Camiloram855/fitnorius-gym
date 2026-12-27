import { useEffect, useRef, useState } from 'react';
import { Play, Trash2, Upload } from 'lucide-react';
import { fetchAnatomyVideo } from '../../api/anatomy';

export default function ExerciseVideoPlaceholder({
  exerciseName,
  src,
  isAdmin = false,
  onUploadVideo,
  onDeleteVideo,
  videoBusy = false,
}) {
  const [videoError, setVideoError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const videoRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!src) return;
    const controller = new AbortController();
    let objectUrl;
    fetchAnatomyVideo(src, controller.signal)
      .then((file) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(file);
        setVideoUrl(objectUrl);
      })
      .catch(() => {
        if (!controller.signal.aborted) setVideoError(true);
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src, attempt]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onUploadVideo?.(file);
  };

  const retryVideo = () => {
    setVideoError(false);
    setHasStarted(false);
    setVideoUrl(null);
    setAttempt((previous) => previous + 1);
  };

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      video.focus();
    } catch {
      if (video.error) setVideoError(true);
    }
  };

  return (
    <div className="space-y-2">
      <h4 className="text-base font-semibold text-white">Video demostrativo</h4>
      {src ? (
        <>
          <div className="relative overflow-hidden rounded-xl border border-purple-300/20 bg-[#1d132d]">
            {videoUrl && <video
              ref={videoRef}
              className="block aspect-video w-full"
              aria-label={`Video demostrativo de ${exerciseName}`}
              controls
              playsInline
              preload="auto"
              src={videoUrl}
              onPlaying={() => setHasStarted(true)}
              onError={() => setVideoError(true)}
            >
              Tu navegador no admite la reproducción de video.
            </video>}
            {!videoUrl && !videoError && (
              <p role="status" className="grid aspect-video place-items-center text-sm text-purple-100">
                Cargando video…
              </p>
            )}
            {videoUrl && !hasStarted && !videoError && (
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-12 grid place-items-center bg-gradient-to-b from-violet-950/35 to-transparent">
                <button
                  type="button"
                  onClick={playVideo}
                  aria-label={`Reproducir video de ${exerciseName}`}
                  className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-violet-200 px-4 py-2 text-sm font-semibold text-violet-950 hover:bg-violet-100"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" /> Reproducir
                </button>
              </div>
            )}
          </div>
          {videoError && (
            <div className="flex flex-wrap items-center gap-x-3 text-sm">
              <p role="status" className="text-purple-200">No se pudo cargar el video.</p>
              <button type="button" onClick={retryVideo} className="min-h-11 font-semibold text-violet-200 underline underline-offset-4">
                Reintentar
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-purple-200">Este ejercicio aún no tiene video disponible.</p>
      )}
      {isAdmin && (
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={videoBusy}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-purple-400/30 bg-purple-900/50 px-3 text-sm font-semibold text-purple-100 hover:bg-purple-800/60 disabled:opacity-60"
          >
            <Upload aria-hidden="true" className="h-4 w-4" />
            {src ? 'Reemplazar video' : 'Subir video'}
          </button>
          {src && onDeleteVideo && (
            <button
              type="button"
              onClick={onDeleteVideo}
              disabled={videoBusy}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-950/40 px-3 text-sm font-semibold text-rose-200 hover:bg-rose-900/50 disabled:opacity-60"
            >
              <Trash2 aria-hidden="true" className="h-4 w-4" /> Eliminar video
            </button>
          )}
          {videoBusy && <p role="status" className="self-center text-sm text-purple-200">Actualizando video…</p>}
        </div>
      )}
    </div>
  );
}
