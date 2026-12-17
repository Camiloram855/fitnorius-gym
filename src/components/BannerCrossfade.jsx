import { useEffect, useRef, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";
import { responsiveImage } from "../utils/responsiveImages";

export default function BannerCrossfade({ src, nextSrc, alt }) {
  const [displayed, setDisplayed] = useState(src);
  const [loaded, setLoaded] = useState(null);
  const animation = useRef(null);

  useEffect(() => () => animation.current?.cancel(), [src]);

  useEffect(() => {
    if (loaded !== src || !nextSrc || nextSrc === src) return;
    const connection = navigator.connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;

    const next = new Image();
    next.fetchPriority = "low";
    const candidates = responsiveImage(nextSrc, "banner");
    if (candidates) {
      next.sizes = candidates.sizes;
      next.srcset = candidates.srcSet;
    }
    next.src = nextSrc;
  }, [loaded, src, nextSrc]);

  const reveal = async (event) => {
    const image = event.currentTarget;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current?.cancel();
      animation.current = image.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 750, easing: "ease-in-out", fill: "forwards",
      });
      try {
        await animation.current.finished;
      } catch {
        return; // A newer selection cancelled this transition.
      }
    }
    setDisplayed(src);
    setLoaded(src);
  };

  return (
    <>
      <ResponsiveImage profile="banner" src={displayed} alt={src === displayed ? alt : ""}
        fetchPriority="high" onLoad={() => setLoaded(displayed)}
        className="absolute inset-0 h-full w-full object-contain" />
      {src !== displayed && <ResponsiveImage key={src} profile="banner" src={src} alt={alt}
        onLoad={reveal} className="absolute inset-0 h-full w-full bg-neutral-950 object-contain"
        style={{ opacity: 0 }} />}
    </>
  );
}
