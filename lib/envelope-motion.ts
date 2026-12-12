export type Rotation = { x: number; y: number };

export function rotateEnvelope(start: Rotation, dx: number, dy: number, width: number): Rotation {
  const sensitivity = 180 / Math.max(width, 240);
  return { x: start.x - dy * sensitivity, y: start.y + dx * sensitivity };
}

export function smoothEnvelope(current: Rotation, target: Rotation, elapsed: number): Rotation {
  const amount = 1 - Math.exp(-Math.min(Math.max(elapsed, 0), 32) / 140);
  return {
    x: current.x + (target.x - current.x) * amount,
    y: current.y + (target.y - current.y) * amount,
  };
}

export function wrapRotation(angle: number) {
  return ((angle + 180) % 360 + 360) % 360 - 180;
}

export function isEnvelopeDrag(dx: number, dy: number) {
  return Math.hypot(dx, dy) > 6;
}

export const ENVELOPE_RETURN_MS = 2400;

export function returnEnvelope(start: Rotation, elapsed: number): Rotation {
  const t = Math.min(Math.max(elapsed / ENVELOPE_RETURN_MS, 0), 1);
  const remaining = 1 - t * t * t * (t * (t * 6 - 15) + 10);
  return { x: wrapRotation(start.x) * remaining, y: wrapRotation(start.y) * remaining };
}
