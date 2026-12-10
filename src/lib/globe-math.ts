export type LatLng = { lat: number; lon: number };

export function latLngToUnit({ lat, lon }: LatLng): [number, number, number] {
  const phi = (lat * Math.PI) / 180;
  const lam = (lon * Math.PI) / 180;
  return [Math.cos(phi) * Math.cos(lam), Math.sin(phi), Math.cos(phi) * Math.sin(lam)];
}

export function rotateY(
  v: [number, number, number],
  a: number,
): [number, number, number] {
  const [x, y, z] = v;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c + z * s, y, -x * s + z * c];
}

export function rotateX(
  v: [number, number, number],
  a: number,
): [number, number, number] {
  const [x, y, z] = v;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}

export function projectUnit(
  v: [number, number, number],
  size: number,
): { x: number; y: number; visible: boolean } | null {
  const [x, y, z] = v;
  if (z <= 0.05) return null;
  const scale = size * 0.42;
  return {
    x: size / 2 + x * scale,
    y: size / 2 - y * scale,
    visible: true,
  };
}

export function projectLatLng(
  point: LatLng,
  phi: number,
  theta: number,
  size: number,
) {
  let v = latLngToUnit(point);
  v = rotateY(v, phi);
  v = rotateX(v, theta);
  return projectUnit(v, size);
}

/** Great-circle samples between two surface points */
export function arcSamples(
  a: LatLng,
  b: LatLng,
  steps = 48,
): LatLng[] {
  const u0 = latLngToUnit(a);
  const u1 = latLngToUnit(b);
  const dot = Math.min(1, Math.max(-1, u0[0] * u1[0] + u0[1] * u1[1] + u0[2] * u1[2]));
  const omega = Math.acos(dot);
  if (omega < 0.001) return [a, b];
  const out: LatLng[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const sinO = Math.sin(omega);
    const w0 = Math.sin((1 - t) * omega) / sinO;
    const w1 = Math.sin(t * omega) / sinO;
    const x = w0 * u0[0] + w1 * u1[0];
    const y = w0 * u0[1] + w1 * u1[1];
    const z = w0 * u0[2] + w1 * u1[2];
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (Math.atan2(z, x) * 180) / Math.PI;
    out.push({ lat, lon });
  }
  return out;
}