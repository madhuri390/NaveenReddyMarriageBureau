'use client';

const STEP_ITEMS = ['About', 'Location', 'Community', 'Career', 'Family', 'Partner', 'Account', 'Plan'];
const PROGRESS_NAMES = ['Personal', 'Family', 'Career', 'Preferences', 'Photos', 'Review'];

export function SignupProgress({ step }: { step: number }) {
  // step is 1..9 (9 = review). Bar fill scaled across the 8 numbered stages.
  const fill = Math.min(100, Math.round((step / 8) * 100));
  const activeName = Math.min(PROGRESS_NAMES.length - 1, Math.floor(((step - 1) / 8) * PROGRESS_NAMES.length));
  return (
    <div className="signup-progress-wrap">
      <div className="sp-step-label">Step {Math.min(step, 6)} of 6</div>
      <div className="sp-bar-track"><div className="sp-bar-fill" style={{ width: `${fill}%` }} /></div>
      <div className="sp-step-names">
        {PROGRESS_NAMES.map((n, i) => (
          <span key={n} className={`sp-sn${i === activeName ? ' active' : ''}`}>{n}</span>
        ))}
      </div>
    </div>
  );
}

export function StepBar({
  step, maxReached, onNav,
}: {
  step: number;
  maxReached: number;
  onNav: (n: number) => void;
}) {
  return (
    <div className="step-bar">
      {STEP_ITEMS.map((label, i) => {
        const n = i + 1;
        const done = n < step;
        const active = n === step;
        const clickable = n <= maxReached && n !== step;
        return (
          <div
            key={label}
            className={`step-item${active ? ' active' : ''}${done ? ' done' : ''}`}
            onClick={() => clickable && onNav(n)}
            style={{ cursor: clickable ? 'pointer' : 'default' }}
          >
            <div className="step-circle">{n}</div>
            <div className="step-lbl">{label}</div>
          </div>
        );
      })}
    </div>
  );
}
