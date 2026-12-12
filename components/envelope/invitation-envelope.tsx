"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import { INVITATION_OPENED_EVENT } from "@/lib/events";
import { useEnvelopeRotation } from "./use-envelope-rotation";
const GATED_SELECTOR = "[data-invite-root]";
export function InvitationEnvelope() {
  const hydrated = useHydrated();
  const { rotor, prepareOpening, bindings, showFront } = useEnvelopeRotation();
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const anim = useRef<{ kill: () => void } | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);
  useEffect(() => {
    document.body.classList.add("invitation-gated");
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      anim.current?.kill();
      if (timeout.current) clearTimeout(timeout.current);
      document.documentElement.classList.remove("opening-invitation");
      document.body.classList.remove("invitation-gated");
      document
        .querySelectorAll<HTMLElement>(GATED_SELECTOR)
        .forEach((el) => {
          el.inert = false;
        });
    };
  }, []);
  function setBackgroundInert(inert: boolean) {
    document
      .querySelectorAll<HTMLElement>(GATED_SELECTOR)
      .forEach((el) => {
        el.inert = inert;
      });
  }
  function finish() {
    setBackgroundInert(false);
    anim.current?.kill();
    if (timeout.current) clearTimeout(timeout.current);
    document.documentElement.classList.remove("opening-invitation");
    document.body.classList.remove("invitation-gated");
    setOpened(true);
    setOpening(false);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("early-title")?.focus({ preventScroll: true });
      window.dispatchEvent(new Event("resize"));
      import("gsap/ScrollTrigger")
        .then(({ ScrollTrigger }) => ScrollTrigger.refresh())
        .catch(() => {});
      window.dispatchEvent(new Event(INVITATION_OPENED_EVENT));
    });
  }
  async function open() {
    if (locked.current) return;
    locked.current = true;
    prepareOpening();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setOpening(true);
    setBackgroundInert(true);
    document.documentElement.classList.add("opening-invitation");
    timeout.current = setTimeout(finish, 4800);
    try {
      const { gsap } = await import("gsap");
      const root = stage.current;
      if (!root) {
        finish();
        return;
      }
      const paper = root.querySelector<HTMLElement>(".invitation-paper");
      const scene = root.querySelector(".envelope-scene");
      if (!paper || !scene) {
        finish();
        return;
      }
      const box = scene.getBoundingClientRect();
      const offsetX = Math.abs(box.left + box.width / 2 - innerWidth / 2);
      const offsetY = Math.abs(box.top + box.height / 2 + 40 - innerHeight / 2);
      const cover =
        Math.max(
          (innerWidth + 2 * offsetX) / Math.max(paper.offsetWidth, 1),
          (innerHeight + 2 * offsetY) / Math.max(paper.offsetHeight, 1),
        ) * 1.08;
      const timeline = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: finish,
      });
      anim.current = timeline;
      const reveal = gsap.timeline();
      timeline
        .to(rotor.current, { rotationX: 0, rotationY: 0, duration: 0.55 })
        .add(reveal, 0.5);
      reveal
        .to(".invite-intro,.invite-access,.invite-bottom", { opacity: 0, duration: 0.3 }, 0)
        .to(".envelope-seal", { opacity: 0, scale: 0.8, duration: 0.25 }, 0)
        .to(".envelope-print", { opacity: 0, duration: 0.35 }, 0.15)
        .to(".envelope", { rotate: 0, y: 40, duration: 0.55 }, 0.1)
        .to(".envelope-flap", { rotationX: -175, duration: 0.7 }, 0.2)
        .set(".envelope-flap", { zIndex: 1 }, 0.62)
        .to(
          ".envelope-back",
          { boxShadow: "0 -40px 100px #25e27e45", duration: 0.5 },
          0.4,
        )
        .to(paper, { yPercent: -60, duration: 0.8 }, 0.6)
        .set(paper, { zIndex: 12 }, 1.15)
        .to(paper, { yPercent: -90, duration: 0.45 }, 1.2)
        .to(
          ".envelope-front,.envelope-bottom,.envelope-back,.envelope-flap,.envelope-reverse,.envelope-edge",
          { opacity: 0, duration: 0.5 },
          1.4,
        )
        .to(
          paper,
          {
            scale: Math.max(cover, innerWidth / 300, innerHeight / 200),
            yPercent: 0,
            duration: 0.85,
          },
          1.5,
        )
        .to(".paper-words", { opacity: 0, duration: 0.25 }, 1.65)
        .to(".invite-top", { opacity: 0, duration: 0.3 }, 1.7);
    } catch {
      finish();
    }
  }
  if (opened) return null;
  return (
    <section
      className={`invitation-stage ${opened ? "opened" : ""}`}
      ref={stage}
      aria-label="Convite privado MOVIVO"
    >
      <div className="prelude" aria-hidden="true">
        <i className="dot" />
        <span>MOVIVO / 2026</span>
      </div>
      <div className="invite-top">
        <Image
          unoptimized
          src="/brand/movivo-logo-white.svg"
          alt="MOVIVO"
          width="140"
          height="37"
        />
      </div>
      <div className="ambient" aria-hidden="true" />
      <div className="invite-intro">
        <span className="eyebrow">VOCÊ RECEBEU UM CONVITE EXCLUSIVO</span>
        <p>Todo começo tem os seus primeiros.</p>
      </div>
      <div
        className="envelope-scene"
        role="group"
        tabIndex={opening ? -1 : 0}
        aria-label="Envelope 3D. Arraste para girar. Use as setas para girar pelo teclado e Home para voltar à frente."
        {...bindings}
      >
        <div className="envelope-float">
        <div className="envelope-rotor" ref={rotor}>
        <div className="envelope">
          <div className="envelope-reverse" aria-hidden="true">
            <Image unoptimized src="/brand/movivo-logo-white.svg" alt="" width="140" height="37" draggable={false} />
            <span>THE FIRST 100</span>
            <small>O COMEÇO TEM OS SEUS PRIMEIROS.</small>
          </div>
          <div className="envelope-edge envelope-edge-top" aria-hidden="true" />
          <div className="envelope-edge envelope-edge-bottom" aria-hidden="true" />
          <div className="envelope-edge envelope-edge-left" aria-hidden="true" />
          <div className="envelope-edge envelope-edge-right" aria-hidden="true" />
          <div className="envelope-face">
          <div className="envelope-back" />
          <div className="invitation-paper">
            <span className="eyebrow paper-words">MOVIVO · THE FIRST 100</span>
            <strong className="paper-words">
              Você está
              <br />
              entre os
              <br />
              <span className="coral">primeiros.</span>
            </strong>
          </div>
          <div className="envelope-front" />
          <div className="envelope-bottom" />
          <div className="envelope-flap" />
          <div className="envelope-print">
            <Image
              unoptimized
              src="/brand/movivo-logo-white.svg"
              alt=""
              width="110"
              height="29"
            />
            <p>CONVITE EXCLUSIVO</p>
            <div className="envelope-serial">
              <span>THE FIRST 100</span>
              <span>CLASS OF 2026</span>
            </div>
          </div>
          <button
            type="button"
            className="envelope-seal"
            onClick={open}
            disabled={!hydrated || opening}
            aria-label="Abrir convite"
            data-tooltip="Abrir convite"
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) showFront();
            }}
          >
            <Image
              unoptimized
              src="/brand/movivo-symbol.svg"
              width="32"
              height="32"
              alt=""
            />
          </button>
          </div>
        </div>
        </div>
        </div>
      </div>
      <p className="invite-access">ACESSO PRIVADO · LIMITADO A 100 FOUNDING MEMBERS</p>
      <div className="invite-bottom">
        <span>MOVIVO / 2026</span>
      </div>
    </section>
  );
}
