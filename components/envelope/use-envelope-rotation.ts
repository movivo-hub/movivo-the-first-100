"use client";
import { useEffect, useRef, type PointerEvent, type KeyboardEvent } from "react";
import { ENVELOPE_RETURN_MS, returnEnvelope, isEnvelopeDrag, rotateEnvelope, smoothEnvelope, wrapRotation, type Rotation } from "@/lib/envelope-motion";

export function useEnvelopeRotation() {
  const rotor = useRef<HTMLDivElement>(null);
  const rotation = useRef<Rotation>({ x: 0, y: 0 });
  const frame = useRef(0);
  const frozen = useRef(false);
  const suppressClick = useRef(false);
  const target = useRef<Rotation>({ x: 0, y: 0 });
  const gesture = useRef<{
    id: number; x: number; y: number; width: number; start: Rotation;
    capture: HTMLElement; dragged: boolean;
  } | null>(null);

  function stop() { cancelAnimationFrame(frame.current); }
  function paint() {
    if (rotor.current) rotor.current.style.transform =
      `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg)`;
  }
  function settle() {
    rotation.current = { x: wrapRotation(rotation.current.x), y: wrapRotation(rotation.current.y) };
    target.current = { ...rotation.current };
    paint();
  }
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function returnToRest() {
    if (frozen.current) return;
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rotation.current = { x: 0, y: 0 };
      paint();
      return;
    }
    settle();
    const start = { ...rotation.current };
    if (start.x === 0 && start.y === 0) return;
    const startedAt = performance.now();
    function animateReturn(now: number) {
      if (frozen.current) return;
      const elapsed = now - startedAt;
      rotation.current = returnEnvelope(start, elapsed);
      paint();
      if (elapsed < ENVELOPE_RETURN_MS) frame.current = requestAnimationFrame(animateReturn);
    }
    frame.current = requestAnimationFrame(animateReturn);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (frozen.current || !e.isPrimary || e.button !== 0 || gesture.current) return;
    stop();
    suppressClick.current = false;
    target.current = { ...rotation.current };
    const capture = e.target instanceof Element
      ? e.target.closest<HTMLElement>(".envelope-seal") ?? e.currentTarget
      : e.currentTarget;
    gesture.current = {
      id: e.pointerId, x: e.clientX, y: e.clientY,
      width: e.currentTarget.clientWidth, start: { ...rotation.current },
      capture, dragged: false,
    };
    capture.setPointerCapture(e.pointerId);
  }

  function followPointer() {
    let previousTime = performance.now();
    function follow(now: number) {
      if (!gesture.current || frozen.current) return;
      rotation.current = smoothEnvelope(rotation.current, target.current, now - previousTime);
      previousTime = now;
      paint();
      frame.current = requestAnimationFrame(follow);
    }
    frame.current = requestAnimationFrame(follow);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId || frozen.current) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.dragged && !isEnvelopeDrag(dx, dy)) return;
    if (!g.dragged) {
      g.dragged = true;
      suppressClick.current = true;
      e.currentTarget.dataset.dragging = "true";
      followPointer();
    }
    e.preventDefault();
    target.current = rotateEnvelope(g.start, dx, dy, g.width);
  }
  function endGesture(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    delete e.currentTarget.dataset.dragging;
    if (g.capture.hasPointerCapture(e.pointerId)) g.capture.releasePointerCapture(e.pointerId);
    returnToRest();
  }
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (frozen.current) return;
    const keys: Record<string, Rotation> = {
      ArrowLeft: { x: 0, y: -20 }, ArrowRight: { x: 0, y: 20 },
      ArrowUp: { x: 20, y: 0 }, ArrowDown: { x: -20, y: 0 },
    };
    if (e.key !== "Home" && !keys[e.key]) return;
    e.preventDefault();
    if (e.key === "Home") { returnToRest(); return; }
    stop();
    rotation.current = {
      x: rotation.current.x + keys[e.key].x,
      y: rotation.current.y + keys[e.key].y,
    };
    settle();
  }
  function prepareOpening() {
    frozen.current = true;
    stop();
    settle();
  }
  return {
    rotor, prepareOpening,
    showFront: () => { if (!frozen.current) { stop(); rotation.current = { x: 0, y: 0 }; target.current = { x: 0, y: 0 }; paint(); } },
    bindings: {
      onPointerDown, onPointerMove, onPointerUp: endGesture,
      onPointerCancel: endGesture, onLostPointerCapture: endGesture, onKeyDown,
      onKeyUp: (e: KeyboardEvent<HTMLDivElement>) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) returnToRest();
      },
      onPointerLeave: (e: PointerEvent<HTMLDivElement>) => {
        if (!gesture.current?.capture.hasPointerCapture(e.pointerId)) endGesture(e);
      },
      onDragStart: (e: React.DragEvent) => e.preventDefault(),
      onClickCapture: (e: React.MouseEvent) => {
        if (suppressClick.current && e.detail !== 0) { e.preventDefault(); e.stopPropagation(); }
      },
    },
  };
}
