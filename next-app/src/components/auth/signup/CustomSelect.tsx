'use client';
import {
  useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState,
} from 'react';
import { createPortal } from 'react-dom';

interface Props {
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder?: string;
  /** Rose-header caption shown at the top of the open panel. */
  header?: string;
  /** Force-show / hide the search box. Defaults to auto (>10 options). */
  searchable?: boolean;
  /** Combobox mode — typed free text is allowed (like an index.html datalist). */
  allowCustom?: boolean;
}

interface PanelPos {
  left: number;
  top?: number;
  bottom?: number;
  width: number;
  maxHeight: number;
}

export function CustomSelect({
  value, onChange, options, placeholder = 'Select', header, searchable, allowCustom,
}: Props) {
  const triggerRef = useRef<HTMLButtonElement | HTMLInputElement | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(-1);
  const [pos, setPos] = useState<PanelPos | null>(null);
  const panelId = useId();

  const showSearch = !allowCustom && (searchable ?? options.length > 10);
  // In combobox mode the trigger input itself is the filter term.
  const term = (allowCustom ? value : q).trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!term) return options;
    return options.filter((o) => o.toLowerCase().includes(term));
  }, [term, options]);

  const place = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const spaceBelow = vh - r.bottom - 12;
    const spaceAbove = r.top - 12;
    const openUp = spaceBelow < 240 && spaceAbove > spaceBelow;
    const maxHeight = Math.min(
      Math.round(vh * 0.55),
      Math.max(160, (openUp ? spaceAbove : spaceBelow)),
    );
    setPos({
      left: Math.round(r.left),
      width: Math.round(r.width),
      maxHeight,
      ...(openUp ? { bottom: Math.round(vh - r.top + 6) } : { top: Math.round(r.bottom + 6) }),
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    const onScroll = () => setOpen(false);
    const onResize = () => setOpen(false);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open, place]);

  useEffect(() => {
    if (open && showSearch) searchRef.current?.focus();
  }, [open, showSearch]);

  function openPanel() {
    setQ('');
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(v: string) {
    onChange(v);
    setOpen(false);
  }

  function onKey(e: React.KeyboardEvent) {
    if (!open) {
      if (!allowCustom && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')) {
        e.preventDefault();
        openPanel();
      } else if (allowCustom && e.key === 'ArrowDown') {
        setOpen(true);
      }
      return;
    }
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(filtered.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[active]) choose(filtered[active]);
      else if (allowCustom) setOpen(false);
    }
  }

  const display = value || '';

  return (
    <>
      {allowCustom ? (
        <input
          ref={triggerRef as React.RefObject<HTMLInputElement>}
          type="text"
          className={`csel-trigger${open ? ' open' : ''}`}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          onChange={(e) => { onChange(e.target.value); setActive(0); if (!open) setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          role="combobox"
          aria-controls={panelId}
          aria-expanded={open}
          aria-autocomplete="list"
        />
      ) : (
        <button
          ref={triggerRef as React.RefObject<HTMLButtonElement>}
          type="button"
          className={`csel-trigger${open ? ' open' : ''}`}
          onClick={() => (open ? setOpen(false) : openPanel())}
          onKeyDown={onKey}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className={display ? 'csel-val' : 'csel-val csel-placeholder'}>
            {display || placeholder}
          </span>
        </button>
      )}

      {open && pos && typeof document !== 'undefined' && createPortal(
        <>
          <div className="csel-backdrop" onClick={() => setOpen(false)} />
          <div
            id={panelId}
            className="csel-panel"
            role="listbox"
            style={{
              left: pos.left,
              width: pos.width,
              maxHeight: pos.maxHeight,
              ...(pos.top !== undefined ? { top: pos.top } : {}),
              ...(pos.bottom !== undefined ? { bottom: pos.bottom } : {}),
            }}
            onKeyDown={onKey}
          >
            <div className="csel-panel-hdr">{header || placeholder}</div>
            {showSearch && (
              <div className="csel-search-wrap">
                <input
                  ref={searchRef}
                  className="csel-search-inp"
                  placeholder="Search…"
                  value={q}
                  onChange={(e) => { setQ(e.target.value); setActive(0); }}
                  onKeyDown={onKey}
                />
              </div>
            )}
            {filtered.length === 0 ? (
              <div className="csel-no-results">
                {allowCustom ? `Use "${value}"` : 'No matches found'}
              </div>
            ) : (
              filtered.map((o, i) => (
                <div
                  key={o}
                  role="option"
                  aria-selected={o === value}
                  className={`csel-item${o === value ? ' csel-selected' : ''}${i === active ? ' csel-active' : ''}`}
                  onMouseDown={(e) => { e.preventDefault(); choose(o); }}
                  onMouseEnter={() => setActive(i)}
                >
                  {o}
                </div>
              ))
            )}
          </div>
        </>,
        document.body,
      )}
    </>
  );
}
