/** Local background / fallback images that load without the Next image optimizer. */
export const CHAIN_IMAGES = [
  "/images/backgrounds/spider-vol-1.webp",
  "/images/backgrounds/spider-vol-2.webp",
  "/images/backgrounds/spider-vol-5.webp",
  "/images/backgrounds/spider-vol-7.webp",
  "/images/backgrounds/spider-vol-8.webp",
  "/images/backgrounds/spider-vol-9.webp",
  "/images/backgrounds/spider-vol-10.webp",
  "/images/backgrounds/glow-vol-5.webp",
  "/images/backgrounds/glow-vol-7.webp",
  "/images/backgrounds/glow-vol-11.webp",
] as const;

export function safePublicSrc(src: string) {
  if (!src) return encodeURI(CHAIN_IMAGES[0]);
  try {
    return encodeURI(decodeURI(src));
  } catch {
    return encodeURI(src);
  }
}

export function chainImageForIndex(index: number) {
  return CHAIN_IMAGES[index % CHAIN_IMAGES.length];
}
