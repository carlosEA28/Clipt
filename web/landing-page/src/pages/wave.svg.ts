// Interpolate the two edges of a ribbon. Offset the middle lines to form folds.
export function GET() {
  const lines = Array.from({ length: 55 }, (_, i) => {
    const t = i / 54;
    const fold = Math.sin(t * Math.PI);
    const blend = (start: number, end: number, bend = 0) =>
      Math.round(start + (end - start) * t + bend * fold);

    const path = [
      `M-20 ${blend(120, 260, -65)}`,
      `C180 ${blend(-90, 560, -110)} ${blend(340, 420, -170)} ${blend(240, 390, 105)} 525 ${blend(135, 265)}`,
      `S840 ${blend(60, 390, -50)} 1020 ${blend(110, 300)}`,
      `S1310 ${blend(-105, 480, 160)} 1460 ${blend(75, 225, 45)}`,
    ].join(' ');
    return `<path d="${path}" opacity="${(.5 + .48 * fold).toFixed(2)}"/>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 450" preserveAspectRatio="none"
      fill="none" stroke="#81b8f4" stroke-width="2.25" stroke-linecap="round" stroke-dasharray=".01 9.5">
      ${lines.join('')}
    </svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
