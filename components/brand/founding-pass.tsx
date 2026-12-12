'use client';

import { useRef, type PointerEvent } from 'react';

import { cn } from '@/lib/utils';
import { config } from '@/lib/config';

import { MovivoLogo, MovivoSymbol } from './movivo-logo';
import styles from './founding-pass.module.css';

function PulseRings() {
  return (
    <svg className={styles.rings} viewBox="0 0 600 600" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="0.7">
        {Array.from({ length: 15 }, (_, index) => (
          <ellipse
            key={index}
            cx="300"
            cy="300"
            rx={45 + index * 16}
            ry={70 + index * 17}
            transform={`rotate(${index * 3 - 35} 300 300)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function FoundingPass({
  received = false,
  className,
}: {
  received?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = ref.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    element.style.setProperty('--rx', `${(y - 0.5) * -6}deg`);
    element.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
    element.style.setProperty('--light-x', `${x * 100}%`);
    element.style.setProperty('--light-y', `${y * 100}%`);
  }

  function onPointerLeave() {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  }

  return (
    <div className={cn(styles.scene, className)} aria-hidden="true">
      <div
        ref={ref}
        className={cn(styles.pass, received && styles.received)}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <PulseRings />
        <div className={styles.top}>
          <MovivoLogo className={styles.logo} title={null} />
          <span className={styles.tag}>{config.campaignName}</span>
        </div>
        <div className={styles.title}>
          <span className={styles.kicker}>
            {received ? 'Pedido recebido' : 'Primeira geração'}
          </span>
          <strong>
            Founding
            <br />
            Member
          </strong>
        </div>
        <div className={styles.bottom}>
          <span>Class of {config.memberClass}</span>
          <MovivoSymbol className={styles.symbol} />
        </div>
        {received ? (
          <span className={styles.stamp}>
            Pedido
            <br />
            recebido
          </span>
        ) : null}
      </div>
    </div>
  );
}
