import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { responsiveImage } from "./responsiveImages.js";

const { images } = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url)));
const source = "https://fitnorius-backend-production.up.railway.app/api/media/fitnorius/products/gallery/abc-345.png";

test("every image profile matches the deployed optimizer policy", () => {
  for (const profile of ["thumbnail", "card", "detail", "banner"]) {
    const { srcSet } = responsiveImage(source, profile, true);
    for (const candidate of srcSet.split(", ")) {
      const [path, width] = candidate.split(" ");
      const url = new URL(path, "https://www.fitnoriosgym.com");
      assert.equal(url.pathname, "/_vercel/image");
      assert.equal(url.searchParams.get("url"), source);
      const original = new URL(source);
      const pattern = images.remotePatterns[0];
      assert.equal(original.hostname, pattern.hostname);
      assert.match(original.pathname, new RegExp(pattern.pathname));
      assert.ok(images.sizes.includes(Number(url.searchParams.get("w"))));
      assert.ok(images.qualities.includes(Number(url.searchParams.get("q"))));
      assert.equal(width, url.searchParams.get("w") + "w");
    }
  }
});

test("preserves previews, animations, original zoom and non-Vercel builds", () => {
  for (const url of ["blob:local", "/fallback.svg", source + "?x", source.replace(".png", ".gif"),
    source.replace("railway.app", "railway.app.invalid")]) {
    assert.equal(responsiveImage(url, "card", true), null);
  }
  assert.equal(responsiveImage(source, undefined, true), null);
  assert.equal(responsiveImage(source, "card", false), null);
});
