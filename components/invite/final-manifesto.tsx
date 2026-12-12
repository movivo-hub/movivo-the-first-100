'use client';

import { useEffect, useRef, useState } from 'react';

import { config } from '@/lib/config';
import { MovivoLogo } from '@/components/brand/movivo-logo';

import styles from './invite.module.css';

export function FinalManifesto() {
  const clicks = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [egg, setEgg] = useState(false);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function pulse() {
    clicks.current += 1;
    if (clicks.current % 5 !== 0) return;
    setEgg(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setEgg(false), 1500);
  }

  return (
    <footer className={styles.final}>
      <div className={styles.inner}>
        <p className={styles.finalKicker}>O próximo movimento é seu.</p>
        <h2 className={styles.finalTitle} data-final-title="">
          Eu sou
          <br />
          MOVIVO<span className={styles.pulso}>.</span>
        </h2>
        <div className={styles.finalBottom}>
          <MovivoLogo className={styles.finalLogo} />
          <span>Move your potential.</span>
          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {config.instagramHandle}
          </a>
        </div>
        <div className={styles.finalMeta}>
          <button type="button" className={styles.finalDot} aria-label="Pulso MOVIVO" onClick={pulse}>
            <i />
          </button>
          <span className={styles.egg} data-show={egg || undefined} role="status">
            {egg ? 'Better than yesterday. +1' : ''}
          </span>
        </div>
      </div>
    </footer>
  );
}
