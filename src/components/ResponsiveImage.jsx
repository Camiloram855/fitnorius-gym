import { useState } from "react";
import { responsiveImage } from "../utils/responsiveImages";

export default function ResponsiveImage({ src, profile, onError, ...props }) {
  const [failed, setFailed] = useState(null);
  const candidates = failed === src ? null : responsiveImage(src, profile);

  // Removing srcSet retries the original URL once before the caller's fallback.
  return (
    <img key={candidates ? "optimized" : "original"} {...props} {...candidates} src={src}
      onError={candidates ? () => setFailed(src) : onError}
    />
  );
}
