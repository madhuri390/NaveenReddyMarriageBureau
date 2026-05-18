'use client';
import { useState } from 'react';
import { FormData, Patch } from './types';
import { TextF } from './fields';

export function Step7Account({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  const [showPw, setShowPw] = useState(false);
  return (
    <div className="form-sec">
      <div className="form-sec-title"><span>🔐</span> Your Account</div>
      <div className="g2">
        <TextF data={data} update={update} k="mobile" label="Mobile Number *" type="tel" ph="+91 98765 43210" />
        <TextF data={data} update={update} k="username" label="Username *" ph="Choose a unique username" />
        <div className="ff" style={{ position: 'relative' }}>
          <label>Password *</label>
          <input
            type={showPw ? 'text' : 'password'}
            value={data.password}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            onChange={(e) => update({ password: e.target.value })}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
            aria-pressed={showPw}
            style={{ position: 'absolute', right: '0.75rem', bottom: '0.6rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.95rem', opacity: 0.6 }}
          >
            {showPw ? '🙈' : '👁'}
          </button>
        </div>
      </div>
    </div>
  );
}
