function round(n: number): number {
  return Math.round(n * 10) / 10;
}

/**
 * Generates an exact symmetrical gear path centered at (cx, cy).
 */
export function gearPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number,
  startAngleDeg = -90
): string {
  const step = (Math.PI * 2) / teeth;
  const start = (startAngleDeg * Math.PI) / 180;
  const pts: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = start + i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.54;
    const a4 = a0 + step * 0.72;
    const a5 = a0 + step * 0.92;

    const p = [
      [cx + innerR * Math.cos(a0), cy + innerR * Math.sin(a0)],
      [cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1)],
      [cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2)],
      [cx + innerR * Math.cos(a3), cy + innerR * Math.sin(a3)],
      [cx + innerR * Math.cos(a4), cy + innerR * Math.sin(a4)],
      [cx + innerR * Math.cos(a5), cy + innerR * Math.sin(a5)],
    ];

    for (let j = 0; j < p.length; j++) {
      const cmd = i === 0 && j === 0 ? 'M' : 'L';
      pts.push(`${cmd}${round(p[j][0])} ${round(p[j][1])}`);
    }
  }
  return `${pts.join(' ')} Z`;
}

/**
 * Generates a crisp 4-point sparkle star path.
 */
export function sparklePath(cx: number, cy: number, outerR: number, innerR?: number): string {
  const rIn = innerR ?? outerR * 0.32;
  const pts: [number, number][] = [
    [cx, cy - outerR],
    [cx + rIn, cy - rIn],
    [cx + outerR, cy],
    [cx + rIn, cy + rIn],
    [cx, cy + outerR],
    [cx - rIn, cy + rIn],
    [cx - outerR, cy],
    [cx - rIn, cy - rIn],
  ];
  return (
    pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${round(p[0])} ${round(p[1])}`)
      .join(' ') + ' Z'
  );
}

/**
 * Generates a regular polygon path centered at (cx, cy).
 */
export function polygonPath(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  startAngleDeg = -90
): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = ((startAngleDeg + (360 / sides) * i) * Math.PI) / 180;
    const x = round(cx + r * Math.cos(a));
    const y = round(cy + r * Math.sin(a));
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

/**
 * Generates isometric cube face paths (top, left, right) centered at (cx, cy) with radius r.
 */
export function isoCubeFaces(
  cx: number,
  cy: number,
  r: number
): { top: string; left: string; right: string } {
  const dx = round(r * 0.866);
  const dy = round(r * 0.5);
  const cyTop = round(cy - r);
  const cyMidTop = round(cy - dy);
  const cyMidBot = round(cy + dy);
  const cyBot = round(cy + r);
  const xL = round(cx - dx);
  const xR = round(cx + dx);

  return {
    top: `M${cx} ${cyTop} L${xR} ${cyMidTop} L${cx} ${cy} L${xL} ${cyMidTop} Z`,
    left: `M${xL} ${cyMidTop} L${cx} ${cy} L${cx} ${cyBot} L${xL} ${cyMidBot} Z`,
    right: `M${cx} ${cy} L${xR} ${cyMidTop} L${xR} ${cyMidBot} L${cx} ${cyBot} Z`,
  };
}

/**
 * Generates a signature chamfered card/window path with 45-degree beveled corners
 * (top-right and optional bottom-left) and crisp corner radii elsewhere.
 */
export function chamferRectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  trChamfer = 6,
  blChamfer = 0,
  r = 2.5
): string {
  const x2 = round(x + w);
  const y2 = round(y + h);
  const tr = Math.max(0, trChamfer);
  const bl = Math.max(0, blChamfer);

  const parts: string[] = [];
  parts.push(`M${round(x + r)} ${round(y)}`);
  parts.push(`L${round(x2 - tr)} ${round(y)}`);
  if (tr > 0) {
    parts.push(`L${x2} ${round(y + tr)}`);
  }
  parts.push(`L${x2} ${round(y2 - r)}`);
  if (r > 0) {
    parts.push(`Q${x2} ${y2} ${round(x2 - r)} ${y2}`);
  }
  parts.push(`L${round(x + bl)} ${y2}`);
  if (bl > 0) {
    parts.push(`L${round(x)} ${round(y2 - bl)}`);
  }
  parts.push(`L${round(x)} ${round(y + r)}`);
  if (r > 0) {
    parts.push(`Q${round(x)} ${round(y)} ${round(x + r)} ${round(y)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Generates a regular flat-sided octagonal badge centered at (cx, cy) with apothem r.
 */
export function octagonBadgePath(cx: number, cy: number, r = 9): string {
  const k = round(r * 0.4142);
  const xL = round(cx - r);
  const xR = round(cx + r);
  const yT = round(cy - r);
  const yB = round(cy + r);
  return [
    `M${round(cx - k)} ${yT}`,
    `L${round(cx + k)} ${yT}`,
    `L${xR} ${round(cy - k)}`,
    `L${xR} ${round(cy + k)}`,
    `L${round(cx + k)} ${yB}`,
    `L${round(cx - k)} ${yB}`,
    `L${xL} ${round(cy + k)}`,
    `L${xL} ${round(cy - k)}`,
    'Z',
  ].join(' ');
}
