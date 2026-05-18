'use client';
import { TIER_REC, TIERS } from './options';

export function TierRecModal({
  status, onPick, onClose,
}: {
  status: string;
  onPick: (tier: string) => void;
  onClose: () => void;
}) {
  const rec = TIER_REC[status];
  if (!rec) return null;
  return (
    <div className="tier-rec-ov" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="tier-rec-modal">
        <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
          <div style={{ fontSize: '2rem' }}>💡</div>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--crimson)', marginTop: '0.4rem' }}>
            Recommended Membership
          </div>
          <div style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.7, marginTop: '0.6rem' }}>
            {rec.msg}
          </div>
        </div>
        {TIERS.map((t) => (
          <div
            key={t.id}
            className={`trc-tier${t.id === rec.rec ? ' recommended' : ''}`}
            onClick={() => onPick(t.id)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.4rem' }}>{t.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--crimson)' }}>
                  {t.name}{t.id === rec.rec && <span style={{ color: 'var(--gold)' }}> · Recommended</span>}
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1rem', color: 'var(--gold)' }}>{t.price}</div>
              </div>
            </div>
          </div>
        ))}
        <button className="btn-sec" style={{ marginTop: '0.6rem' }} onClick={onClose}>Decide Later</button>
      </div>
    </div>
  );
}
