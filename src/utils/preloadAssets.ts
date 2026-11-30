import { BRAND_MEDIA } from "@/assets/media";

export interface PreloadResult {
  readonly timedOut: boolean;
  readonly fontsReady: boolean;
  readonly imagesReady: boolean;
}

export const ESSENTIAL_ABOVE_THE_FOLD_IMAGES: readonly string[] = [
  BRAND_MEDIA.logo.src,
  BRAND_MEDIA.heroBackdrop.src,
];

function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(true);
      return;
    }

    const img = new Image();
    img.decoding = "async";

    const done = (ok: boolean) => {
      img.onload = null;
      img.onerror = null;
      resolve(ok);
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(() => done(true)).catch(() => done(true));
      } else {
        done(true);
      }
    };

    img.onerror = () => done(false);
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      done(true);
    }
  });
}

function waitForEssentialFonts(): Promise<boolean> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return Promise.resolve(true);
  }

  return Promise.allSettled([
    document.fonts.load('500 48px "Playfair Display"'),
    document.fonts.load('400 16px "Manrope"'),
    document.fonts.ready,
  ])
    .then(() => true)
    .catch(() => false);
}

/**
 * Preloads only essential above-the-fold assets (loaded web fonts and the brand logo).
 * Always resolves safely within `timeoutMs` so visitors are never blocked.
 */
export function preloadEssentialAssets(
  imageSources: readonly string[] = ESSENTIAL_ABOVE_THE_FOLD_IMAGES,
  timeoutMs = 1800
): Promise<PreloadResult> {
  let fontsReady = false;
  let imagesReady = false;

  const work = Promise.all([
    waitForEssentialFonts().then((ok) => {
      fontsReady = ok;
    }),
    Promise.all(imageSources.map(preloadImage)).then((results) => {
      imagesReady = results.every(Boolean);
    }),
  ]).then<PreloadResult>(() => ({
    timedOut: false,
    fontsReady,
    imagesReady,
  }));

  const timeout = new Promise<PreloadResult>((resolve) => {
    window.setTimeout(() => {
      resolve({
        timedOut: true,
        fontsReady,
        imagesReady,
      });
    }, timeoutMs);
  });

  return Promise.race([work, timeout]).catch<PreloadResult>(() => ({
    timedOut: true,
    fontsReady,
    imagesReady,
  }));
}
