'use client';
import styles from './StepProgress.module.css';

interface StepProgressProps {
  current: number;
  labels: string[];
  total: number;
}

export function StepProgress({ current, labels, total }: StepProgressProps) {
  return (
    <div className={styles.bar}>
      {labels.slice(1).map((label, i) => {
        const step = i + 1;
        const isActive = step === current;
        const isDone = step < current;
        return (
          <div
            key={step}
            className={`${styles.item} ${isActive ? styles.active : ''} ${isDone ? styles.done : ''}`}
          >
            <div className={styles.circle}>{isDone ? '✓' : step}</div>
            <div className={styles.lbl}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}
