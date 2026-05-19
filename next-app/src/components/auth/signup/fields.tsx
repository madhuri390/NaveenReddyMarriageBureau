'use client';
import { CSSProperties, ReactNode } from 'react';
import { FormData, Patch } from './types';
import { CustomSelect } from './CustomSelect';

type StrKey = {
  [K in keyof FormData]: FormData[K] extends string ? K : never;
}[keyof FormData];

interface Common {
  data: FormData;
  update: (p: Patch) => void;
  k: StrKey;
  label: ReactNode;
  span?: boolean;
}

const fullSpan: CSSProperties = { gridColumn: '1 / -1' };

export function TextF({
  data, update, k, label, span, ph, type = 'text', list, listItems, onAfter,
}: Common & {
  ph?: string;
  type?: string;
  list?: string;
  listItems?: string[];
  onAfter?: (v: string) => void;
}) {
  return (
    <div className="ff" style={span ? fullSpan : undefined}>
      <label>{label}</label>
      <input
        type={type}
        value={data[k]}
        placeholder={ph}
        list={list}
        onChange={(e) => { update({ [k]: e.target.value } as Patch); onAfter?.(e.target.value); }}
      />
      {list && listItems && (
        <datalist id={list}>
          {listItems.map((o) => <option key={o} value={o} />)}
        </datalist>
      )}
    </div>
  );
}

export function SelectF({
  data, update, k, label, opts, span, placeholderOpt = 'Select', searchable, onAfter,
}: Common & {
  opts: readonly string[];
  placeholderOpt?: string | null;
  searchable?: boolean;
  onAfter?: (v: string) => void;
}) {
  return (
    <div className="ff" style={span ? fullSpan : undefined}>
      <label>{label}</label>
      <CustomSelect
        value={data[k]}
        options={opts}
        placeholder={placeholderOpt || 'Select'}
        searchable={searchable}
        onChange={(v) => { update({ [k]: v } as Patch); onAfter?.(v); }}
      />
    </div>
  );
}

export function TextAreaF({
  data, update, k, label, span, ph, rows = 4,
}: Common & { ph?: string; rows?: number }) {
  return (
    <div className="ff" style={span ? fullSpan : undefined}>
      <label>{label}</label>
      <textarea
        value={data[k]}
        placeholder={ph}
        rows={rows}
        onChange={(e) => update({ [k]: e.target.value } as Patch)}
      />
    </div>
  );
}
