const profiles = {
  thumbnail: [[200], "96px"],
  card: [[200, 400, 600], "(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"],
  detail: [[400, 600, 900, 1200], "(min-width: 1024px) 560px, 100vw"],
  banner: [[600, 900, 1200, 1920], "100vw"],
};

const media = /^https:\/\/fitnorius-backend-production\.up\.railway\.app\/api\/media\/fitnorius\/(products|categories|banner|promo-banner|promotion-popup|images)(\/gallery)?\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|avif)$/;

// Only immutable Fitnorius assets. Keep animated GIFs and local admin previews intact.
export function responsiveImage(src, profile, enabled = import.meta.env?.USE_IMAGE_CDN) {
  if (!enabled || !profiles[profile] || !media.test(src)) return null;
  const [widths, sizes] = profiles[profile];
  const base = "/_vercel/image?url=" + encodeURIComponent(src);
  const srcSet = widths.map(w => `${base}&w=${w}&q=80 ${w}w`).join(", ");
  return { sizes, srcSet };
}
