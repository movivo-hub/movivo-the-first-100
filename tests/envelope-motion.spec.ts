import { test, expect } from "@playwright/test";
import { ENVELOPE_RETURN_MS, returnEnvelope, isEnvelopeDrag, rotateEnvelope, smoothEnvelope, wrapRotation } from "../lib/envelope-motion";

test("drag rotation stays controllable while allowing complete turns", () => {
  expect(rotateEnvelope({ x: 0, y: 0 }, 300, 0, 600)).toEqual({ x: 0, y: 90 });
  expect(rotateEnvelope({ x: 0, y: 0 }, 0, 195, 390)).toEqual({ x: -90, y: 0 });
  expect(rotateEnvelope({ x: 20, y: 350 }, 600, -600, 600)).toEqual({ x: 200, y: 530 });
});

test("live movement eases toward the pointer without overshoot", () => {
  const target = { x: -90, y: 120 };
  let current = { x: 0, y: 0 };
  for (let frame = 0; frame < 60; frame++) {
    const next = smoothEnvelope(current, target, 16);
    expect(next.x).toBeLessThanOrEqual(current.x);
    expect(next.x).toBeGreaterThanOrEqual(target.x);
    expect(next.y).toBeGreaterThanOrEqual(current.y);
    expect(next.y).toBeLessThanOrEqual(target.y);
    current = next;
  }
  expect(current.x).toBeCloseTo(target.x, 0);
  expect(current.y).toBeCloseTo(target.y, 0);
});

test("small tap movement does not count as a drag", () => {
  expect(isEnvelopeDrag(3, 3)).toBe(false);
  expect(isEnvelopeDrag(0, 7)).toBe(true);
  expect(isEnvelopeDrag(-7, 0)).toBe(true);
});

test("normalization preserves the chosen orientation for positive and negative turns", () => {
  expect(wrapRotation(735)).toBe(15);
  expect(wrapRotation(-735)).toBe(-15);
  expect(wrapRotation(540)).toBe(-180);
});

test("return takes the short path and lands exactly at rest even after a delayed frame", () => {
  const start = { x: 735, y: -735 };
  expect(returnEnvelope(start, 0)).toEqual({ x: 15, y: -15 });
  expect(returnEnvelope(start, ENVELOPE_RETURN_MS / 2)).toEqual({ x: 7.5, y: -7.5 });
  const end = returnEnvelope(start, ENVELOPE_RETURN_MS);
  expect(Math.abs(end.x) + Math.abs(end.y)).toBe(0);
  expect(returnEnvelope(start, 10000)).toEqual(end);
});

test("return starts and finishes gently without bouncing or overshooting", () => {
  const start = { x: 160, y: -120 };
  let previous = start;
  for (let elapsed = 0; elapsed <= ENVELOPE_RETURN_MS; elapsed += 16) {
    const next = returnEnvelope(start, elapsed);
    expect(next.x).toBeGreaterThanOrEqual(0);
    expect(next.x).toBeLessThanOrEqual(previous.x);
    expect(next.y).toBeLessThanOrEqual(0);
    expect(next.y).toBeGreaterThanOrEqual(previous.y);
    previous = next;
  }
  expect(start.x - returnEnvelope(start, 16).x).toBeLessThan(0.01);
  expect(returnEnvelope(start, ENVELOPE_RETURN_MS - 16).x).toBeLessThan(0.01);
});
