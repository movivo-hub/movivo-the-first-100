import { cn } from '@/lib/utils';

import styles from './button.module.css';

type ButtonStyle = {
  variant?: 'primary' | 'secondary';
  width?: 'auto' | 'full';
  className?: string;
};

export function buttonClassName({
  variant = 'primary',
  width = 'auto',
  className,
}: ButtonStyle = {}): string {
  return cn(
    styles.button,
    variant === 'primary' ? styles.primary : styles.secondary,
    width === 'full' && styles.fullWidth,
    className,
  );
}

export function ArrowIcon() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 10h11.5M11 5.5 15.5 10 11 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
