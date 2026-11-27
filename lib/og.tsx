/** Loads a Google font subset as TTF for next/og. Returns null when offline. */
export async function loadGoogleFont(family: string, axis: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:${axis}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const res = await fetch(match[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** The logo mark drawn for satori (solid background → knockout stroke instead of a mask). */
export function OgMark({ size, bg, fg, accent }: { size: number; bg: string; fg: string; accent: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="3" y="9" width="22.5" height="17" rx="3.6" stroke={fg} strokeWidth="2.4" />
      <path d="M4.6 11.2 13.4 18.6 29 4.2" stroke={bg} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.6 11.2 13.4 18.6 29 4.2" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
