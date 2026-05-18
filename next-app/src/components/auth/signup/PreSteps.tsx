'use client';
import { ReactNode } from 'react';
import { FormData, Patch } from './types';

const S = (p: ReactNode) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{p}</svg>
);

const ICONS: Record<string, ReactNode> = {
  Myself: S(<><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>),
  'My Son': S(<><path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="10" cy="7" r="4" /><line x1="18" y1="8" x2="23" y2="3" /><polyline points="21 3 23 3 23 5" /></>),
  'My Daughter': S(<><path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="10" cy="7" r="4" /><circle cx="19" cy="5" r="2" /><line x1="19" y1="7" x2="19" y2="11" /><line x1="17" y1="9" x2="21" y2="9" /></>),
  'My Brother': S(<><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>),
  'My Sister': S(<><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>),
  'My Relative': S(<><circle cx="9" cy="7" r="4" /><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" /><circle cx="18" cy="8" r="3" /><path d="M21 21v-1.5a3 3 0 00-2-2.83" /></>),
  'A Friend': S(<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />),
};

// Heart layout positions (480 × 460 canvas, 140 px cards) — verbatim from index.html.
const HEART: { who: string; gender: string; left: number; top: number; self?: boolean }[] = [
  { who: 'My Son', gender: 'Male', left: 50, top: 0 },
  { who: 'My Daughter', gender: 'Female', left: 290, top: 0 },
  { who: 'My Brother', gender: 'Male', left: 0, top: 158 },
  { who: 'Myself', gender: '', left: 170, top: 158, self: true },
  { who: 'My Sister', gender: 'Female', left: 340, top: 158 },
  { who: 'My Relative', gender: '', left: 85, top: 316 },
  { who: 'A Friend', gender: '', left: 255, top: 316 },
];

interface PFProps {
  data: FormData;
  onPick: (who: string, gender: string) => void;
}

export function PreStepProfileFor({ data, onPick }: PFProps) {
  return (
    <div className="pre-step-screen">
      <div className="pre-step-icon" style={{ fontSize: 0 }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5" style={{ display: 'block', margin: '0 auto' }}>
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
        </svg>
      </div>
      <div className="pre-step-title">Create a Profile For</div>
      <div className="pre-step-sub">Tell us who you are registering today</div>

      <div className="psf-heart-wrap">
        <div className="psf-heart">
          {HEART.map(({ who, gender, left, top, self }) => (
            <div
              key={who}
              className={`psf-card${self ? ' psf-card-self' : ''}${data.profileFor === who ? ' sel' : ''}`}
              style={{ left, top }}
              onClick={() => onPick(who, gender)}
            >
              <div className="psf-card-icon">{ICONS[who]}</div>
              <div className="psf-card-lbl">{who}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.82rem', color: 'var(--muted)', fontStyle: 'italic' }}>
        Exclusively for Reddy Community · Hindu Religion
      </div>
    </div>
  );
}

interface RelProps {
  who: string;
  onSelect: (rel: string) => void;
  onBack: () => void;
}

export function PreStepRelationship({ who, onSelect, onBack }: RelProps) {
  let title = 'Your Relationship';
  let sub = 'How are you related to the candidate?';
  let cards: { lbl: string; rel: string }[] = [];
  if (who === 'My Son' || who === 'My Daughter') {
    title = 'Are you the Father or Mother?';
    sub = `You are registering for your ${who === 'My Son' ? 'son' : 'daughter'}. Tell us your relationship.`;
    cards = [{ lbl: 'Father', rel: 'Father' }, { lbl: 'Mother', rel: 'Mother' }];
  } else if (who === 'My Brother' || who === 'My Sister') {
    title = `Are you ${who === 'My Brother' ? 'his' : 'her'} Brother or Sister?`;
    sub = `You are registering for your ${who === 'My Brother' ? 'brother' : 'sister'}. Tell us your relationship.`;
    cards = [{ lbl: 'Brother', rel: 'Brother' }, { lbl: 'Sister', rel: 'Sister' }];
  }
  return (
    <div className="pre-step-screen">
      <button className="pse-back-link" onClick={onBack} aria-label="Back">← Back</button>
      <div className="pre-step-icon" style={{ fontSize: 0 }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5" style={{ display: 'block', margin: '0 auto' }}>
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
        </svg>
      </div>
      <div className="pre-step-title">{title}</div>
      <div className="pre-step-sub">{sub}</div>
      <div className="psf-grid" style={{ maxWidth: 360, margin: '1.6rem auto 0', justifyContent: 'center' }}>
        {cards.map(({ lbl, rel }) => (
          <div key={rel} className="psf-card" onClick={() => onSelect(rel)}>
            <div className="psf-card-lbl">{lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface EmailProps {
  data: FormData;
  who: string;
  knownGender: boolean;
  update: (p: Patch) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function PreStepEmail({ data, who, knownGender, update, onContinue, onBack }: EmailProps) {
  return (
    <div className="pre-step-screen">
      <button className="pse-back-link" onClick={onBack} aria-label="Back">← Back</button>
      <div className="pre-step-icon" style={{ fontSize: 0 }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5" style={{ display: 'block', margin: '0 auto' }}>
          {who && ICONS[who] ? ICONS[who] : <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
        </svg>
      </div>
      <div className="pre-step-title">{who ? `Profile for ${who}` : "Let's Start"}</div>
      <div className="pre-step-sub">Enter your details to begin your profile</div>
      <div style={{ maxWidth: 380, margin: '0 auto', textAlign: 'left' }}>
        {!knownGender && (
          <div style={{ marginBottom: '1.4rem' }}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>Gender *</div>
            <div className="pse-gender-row">
              <button className={`pse-gender-btn${data.gender === 'Male' ? ' sel' : ''}`} onClick={() => update({ gender: 'Male' })}>♂ &nbsp;Male</button>
              <button className={`pse-gender-btn${data.gender === 'Female' ? ' sel' : ''}`} onClick={() => update({ gender: 'Female' })}>♀ &nbsp;Female</button>
            </div>
          </div>
        )}
        <div className="ff">
          <label>Full Name *</label>
          <input type="text" value={data.name} placeholder="As per Aadhaar card" autoComplete="name" onChange={(e) => update({ name: e.target.value })} />
        </div>
        <div className="ff">
          <label>Email Address *</label>
          <input type="email" value={data.email} placeholder="your@email.com" autoComplete="email" onChange={(e) => update({ email: e.target.value })} />
        </div>
        <button className="btn-prim" style={{ marginTop: '0.8rem' }} onClick={onContinue}>Continue →</button>
        <p style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.82rem', color: 'var(--muted)', marginTop: '1rem', textAlign: 'center', lineHeight: 1.7 }}>
          We save your progress automatically so you can continue later.
        </p>
      </div>
    </div>
  );
}
