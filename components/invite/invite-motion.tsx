'use client';

import { useEffect, useState } from 'react';

import { INVITATION_OPENED_EVENT } from '@/lib/events';

import styles from './invite.module.css';

const CHAPTERS = [
  ['early', 'Convite'],
  ['belief', 'Manifesto'],
  ['movivo', 'MOVIVO'],
  ['experience-product', 'Experiência'],
  ['method', 'Método'],
  ['founding', 'Founding'],
  ['join', 'Acesso'],
] as const;

function whenOpened(callback: () => void): () => void {
  if (!document.body.classList.contains('invitation-gated')) {
    callback();
    return () => {};
  }
  window.addEventListener(INVITATION_OPENED_EVENT, callback, { once: true });
  return () => window.removeEventListener(INVITATION_OPENED_EVENT, callback);
}

function revealWithoutMotion() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    element.style.opacity = '1';
    element.style.transform = 'none';
  });
}

async function startMotion(): Promise<() => void> {
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  let stopLenis = () => {};

  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 48,
        opacity: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 93%', once: true },
      });
    });
    gsap.to('[data-hundred]', {
      y: () => (matchMedia('(min-width: 1024px)').matches ? 48 : 12),
      ease: 'none',
      scrollTrigger: {
        trigger: '#first100',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    gsap.fromTo(
      '[data-hundred-line]',
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#first100', start: 'top 75%', end: 'bottom 70%', scrub: true },
      },
    );
    gsap.to('[data-track-dot]', {
      x: () => (document.querySelector('[data-track-dot]')?.parentElement?.clientWidth ?? 0) - 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '#belief',
        start: 'top center',
        end: 'bottom center',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    gsap.to('[data-final-title]', {
      scale: 1.03,
      ease: 'none',
      scrollTrigger: { trigger: '[data-final-title]', start: 'top bottom', end: 'bottom 60%', scrub: true },
    });
  });

  media.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ duration: 0.9, smoothWheel: true, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    stopLenis = () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
    return stopLenis;
  });

  ScrollTrigger.refresh();
  return () => {
    media.revert();
    stopLenis();
  };
}

export function InviteMotion() {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = CHAPTERS.findIndex(([id]) => id === entry.target.id);
          if (index >= 0) setCurrent(index);
        }
      },
      { rootMargin: '-10% 0px -55% 0px', threshold: 0 },
    );
    CHAPTERS.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    const steps = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute('data-active', entry.isIntersecting);
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll('[data-step]').forEach((element) => steps.observe(element));
    return () => {
      observer.disconnect();
      steps.disconnect();
    };
  }, []);

  useEffect(() => {
    let stopped = false;
    let cleanup = () => {};
    const unsubscribe = whenOpened(() => {
      startMotion()
        .then((stop) => {
          if (stopped) stop();
          else cleanup = stop;
        })
        .catch(revealWithoutMotion);
    });
    return () => {
      stopped = true;
      unsubscribe();
      cleanup();
    };
  }, []);

  useEffect(() => {
    function onScroll() {
      const root = document.documentElement;
      const progress = window.scrollY / Math.max(1, root.scrollHeight - root.clientHeight);
      root.style.setProperty('--scroll-progress', String(progress));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className={styles.mobileProgress} aria-hidden="true" />
      <nav
        className={styles.rail}
        data-invite-rail=""
        data-hidden={current < 0 || undefined}
        aria-label="Etapas do convite"
        inert={current < 0}
      >
        {CHAPTERS.map(([id, label], index) => (
          <a
            key={id}
            href={`#${id}`}
            data-active={index === current || undefined}
            aria-current={index === current ? 'step' : undefined}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{label}</span>
            <i />
          </a>
        ))}
      </nav>
    </>
  );
}
