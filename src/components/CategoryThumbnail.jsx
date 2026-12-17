import { useEffect, useRef, useState } from "react";
import ProductImage from "./ProductImage";

// Native lazy loading can fetch the entire horizontal strip on small screens.
export default function CategoryThumbnail({ scrollRef, priority, ...props }) {
  const placeholder = useRef(null);
  const [nearby, setNearby] = useState(false);
  const ready = priority || nearby || typeof IntersectionObserver === "undefined";

  useEffect(() => {
    if (ready) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNearby(true);
    }, { root: scrollRef.current, rootMargin: "0px 320px" });
    observer.observe(placeholder.current);
    return () => observer.disconnect();
  }, [ready, scrollRef]);

  if (!ready) return <span ref={placeholder} aria-hidden="true" className={"block " + props.className} />;
  return <ProductImage {...props} profile="thumbnail" eager fetchPriority={priority ? "auto" : "low"} />;
}
