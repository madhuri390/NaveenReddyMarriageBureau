const STEPS = [
  {
    num: '01',
    title: 'Begin Your Story',
    text: 'Create your profile for free in just a few minutes — we guide you through every field.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" fill="rgba(123,31,46,0.12)" stroke="#7B1F2E" strokeWidth="1.5"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="#7B1F2E" strokeWidth="1.5" strokeLinecap="round"/><circle cx="19" cy="10" r="2.5" fill="rgba(184,137,42,0.2)" stroke="#B8892A" strokeWidth="1.4"/><line x1="19" y1="7.8" x2="19" y2="12.2" stroke="#B8892A" strokeWidth="1.5" strokeLinecap="round"/><line x1="16.8" y1="10" x2="21.2" y2="10" stroke="#B8892A" strokeWidth="1.5" strokeLinecap="round"/></svg>
    ),
  },
  {
    num: '02',
    title: 'Bureau Verifies You',
    text: 'Our team personally reviews and approves your profile before it becomes visible to others.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3L4 6.5v5c0 4.8 3.5 9.3 8 10.5 4.5-1.2 8-5.7 8-10.5v-5L12 3z" fill="rgba(123,31,46,0.1)" stroke="#7B1F2E" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#B8892A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    num: '03',
    title: 'Meet Our Members',
    text: 'Browse verified profiles privately. Show interest to those who match your expectations.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" fill="rgba(123,31,46,0.1)" stroke="#7B1F2E" strokeWidth="1.5"/><circle cx="11" cy="11" r="3.5" fill="rgba(184,137,42,0.15)"/><line x1="16.5" y1="16.5" x2="21" y2="21" stroke="#B8892A" strokeWidth="2.2" strokeLinecap="round"/></svg>
    ),
  },
  {
    num: '04',
    title: 'Begin Your Journey',
    text: 'When both families show interest, our bureau facilitates the introduction and conversation.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="rgba(184,137,42,0.15)" stroke="#B8892A" strokeWidth="1.5" strokeLinejoin="round"/><path d="M8.5 7.5a3.5 3.5 0 015 0" stroke="#7B1F2E" strokeWidth="1.3" strokeLinecap="round" opacity="0.6"/></svg>
    ),
  },
];

export function ProcessSection() {
  return (
    <section className="process-section">
      <div className="sec-hd">
        <div className="orn-divider"><span>✦ &nbsp; &nbsp; ✦</span></div>
        <div
          className="sec-tag"
          style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
          }}
        >
          Simple &amp; Transparent
        </div>
        <h2
          className="sec-title"
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(1.8rem,4vw,2.4rem)',
            fontWeight: 600,
            color: 'var(--primary)',
            margin: '0.5rem 0',
          }}
        >
          How We Work
        </h2>
        <div className="sec-sub">Four simple steps from registration to your perfect match</div>
      </div>
      <div className="process-grid">
        {STEPS.map((step) => (
          <div key={step.num} className="process-outer">
            <div className="process-card">
              <div className="process-num">{step.num}</div>
              <div className="process-icon">{step.icon}</div>
              <div className="process-title">{step.title}</div>
              <div className="process-text">{step.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
