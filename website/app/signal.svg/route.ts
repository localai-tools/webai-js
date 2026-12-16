// Render the two ribbons at build time. No canvas or per-frame work on the page.
export const dynamic = "force-static";

function ribbon(left: boolean) {
  return Array.from({ length: 88 }, (_, i) => {
    const t = i / 87;
    const curl = Math.sin(Math.PI * t);
    const rise = Math.cos(Math.PI * t);
    const path = left
      ? `M-40 ${352 + 120 * rise} C130 ${-45 + 295 * t} ${185 + 85 * curl} ${540 + 125 * rise} 385 ${472 + 36 * rise} S565 445 720 568`
      : `M1480 ${272 + 132 * rise} C${1285 - 66 * curl} ${70 + 96 * t} ${1265 - 73 * curl} ${525 + 104 * rise} 1064 ${470 + 43 * rise} S881 399 720 568`;
    const d = path.replace(/\d+\.\d+/g, value => Number(value).toFixed(1));
    return `<path d="${d}" opacity="${(0.16 + 0.6 * curl).toFixed(2)}" ${i % 4 === 0 ? 'stroke-dasharray="1 4" stroke-width="1.3"' : ""}/>`;
  }).join("");
}

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 670" preserveAspectRatio="none">
    <defs>
      <linearGradient id="ink" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ff4565"/><stop offset=".44" stop-color="#ff8664"/>
        <stop offset=".72" stop-color="#fe3859"/><stop offset="1" stop-color="#ae194e" stop-opacity=".08"/>
      </linearGradient>
      <linearGradient id="fade">
        <stop stop-color="white"/><stop offset=".15" stop-color="#ddd"/>
        <stop offset=".34" stop-color="#111"/><stop offset=".5"/>
        <stop offset=".66" stop-color="#111"/><stop offset=".85" stop-color="#ddd"/><stop offset="1" stop-color="white"/>
      </linearGradient>
      <mask id="sides"><path fill="url(#fade)" d="M0 0H1440V670H0Z"/></mask>
    </defs>
    <g mask="url(#sides)" fill="none" stroke="url(#ink)" stroke-width=".75">
      ${ribbon(true)}${ribbon(false)}
    </g>
  </svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
