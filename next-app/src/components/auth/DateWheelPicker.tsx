'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './DateWheelPicker.module.css';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const ITEM_H = 44;

function daysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

interface WheelColProps {
  items: (string | number)[];
  selected: number;
  onSelect: (idx: number) => void;
  label: string;
}

function WheelCol({ items, selected, onSelect, label }: WheelColProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const startOffset = useRef(0);
  const isDragging = useRef(false);
  const animRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);

  const clamp = (v: number) => Math.max(0, Math.min(v, items.length - 1));
  const idxToOffset = (idx: number) => -(idx * ITEM_H) + ITEM_H * 2;

  const [offset, setOffset] = useState(idxToOffset(selected));

  useEffect(() => {
    setOffset(idxToOffset(selected));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, items.length]);

  const snapTo = useCallback((raw: number) => {
    const idx = clamp(Math.round(-raw / ITEM_H + 2));
    setOffset(idxToOffset(idx));
    onSelect(idx);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length, onSelect]);

  function onPointerDown(e: React.PointerEvent) {
    isDragging.current = true;
    startY.current = e.clientY;
    startOffset.current = offset;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging.current) return;
    const delta = e.clientY - startY.current;
    setOffset(startOffset.current + delta);
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!isDragging.current) return;
    isDragging.current = false;
    const delta = e.clientY - startY.current;
    snapTo(startOffset.current + delta);
  }

  function onWheel(e: React.WheelEvent) {
    e.preventDefault();
    const raw = offset - e.deltaY * 0.5;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(() => snapTo(raw));
  }

  return (
    <div
      className={styles.col}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onWheel={onWheel}
    >
      <div className={styles.colLabel}>{label}</div>
      <div className={styles.maskTop} />
      <div className={styles.selBar} />
      <div className={styles.maskBot} />
      <div
        ref={trackRef}
        className={styles.track}
        style={{ transform: `translateY(${offset}px)` }}
      >
        {items.map((item, i) => (
          <div key={i} className={styles.item}
            style={{ opacity: i === clamp(Math.round(-offset / ITEM_H + 2)) ? 1 : 0.4 }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

interface DateWheelPickerProps {
  value?: string; // "YYYY-MM-DD"
  onChange: (date: string) => void;
  maxYear?: number;
  minYear?: number;
}

export function DateWheelPicker({ value, onChange, maxYear, minYear }: DateWheelPickerProps) {
  const now = new Date();
  const defaultYear = maxYear ?? now.getFullYear() - 22;
  const parsed = value ? new Date(value) : null;

  const [year, setYear] = useState(parsed ? parsed.getFullYear() : defaultYear);
  const [month, setMonth] = useState(parsed ? parsed.getMonth() + 1 : 6);
  const [day, setDay] = useState(parsed ? parsed.getDate() : 1);

  const minY = minYear ?? 1960;
  const maxY = maxYear ?? now.getFullYear() - 18;
  const years = Array.from({ length: maxY - minY + 1 }, (_, i) => maxY - i);
  const days = Array.from({ length: daysInMonth(month, year) }, (_, i) => i + 1);

  useEffect(() => {
    const clampedDay = Math.min(day, daysInMonth(month, year));
    const d = new Date(year, month - 1, clampedDay);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    onChange(iso);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, month, day]);

  const dayIdx = day - 1;
  const monthIdx = month - 1;
  const yearIdx = years.indexOf(year);

  return (
    <div className={styles.root}>
      <div className={styles.row}>
        <WheelCol items={days} selected={dayIdx} onSelect={(i) => setDay(days[i] as number)} label="Day" />
        <WheelCol items={MONTHS} selected={monthIdx} onSelect={(i) => setMonth(i + 1)} label="Month" />
        <WheelCol items={years} selected={Math.max(0, yearIdx)} onSelect={(i) => setYear(years[i] as number)} label="Year" />
      </div>
    </div>
  );
}
