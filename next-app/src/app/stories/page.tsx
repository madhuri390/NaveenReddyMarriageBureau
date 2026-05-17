'use client';
import { useState, useEffect } from 'react';
import { getApprovedStories, submitStory, type Story } from '@/lib/firestore';
import { useStore } from '@/store/useStore';
import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './stories.module.css';

const STATIC_STORIES: Story[] = [
  { name1: 'Priya', name2: 'Rahul Reddy', year: 'December 2023', location: 'Hyderabad', message: "NRMB's personal attention made all the difference for our families. An experience beyond expectations." },
  { name1: 'Ananya', name2: 'Kiran Reddy', year: 'March 2024', location: 'Bangalore', message: 'The verification process gave us complete confidence. Within three months we found each other.' },
  { name1: 'Deepa', name2: 'Vivek Reddy', year: 'August 2023', location: 'London', message: 'As NRI members the Elite tier exceeded every expectation. Truly a white-glove service.' },
  { name1: 'Kavya', name2: 'Suresh Reddy', year: 'January 2024', location: 'Warangal', message: 'Both our families are from Warangal. NRMB found our common roots beautifully.' },
  { name1: 'Meena', name2: 'Arjun Reddy', year: 'October 2022', location: 'Vijayawada', message: 'Professional, private and perfect. NRMB changed our perspective on matrimony bureaus.' },
  { name1: 'Roja', name2: 'Naresh Reddy', year: 'June 2023', location: 'USA', message: 'Two Telangana families in the USA, united by NRMB. A beautifully bridged distance.' },
];

export default function StoriesPage() {
  const { showToast } = useStore();
  const [stories, setStories] = useState<Story[]>([]);
  const [form, setForm] = useState({ name1: '', name2: '', year: '', location: '', message: '', contact: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getApprovedStories().then(s => setStories(s)).catch(() => {});
  }, []);

  const allStories = [...stories, ...STATIC_STORIES];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name1 || !form.name2 || !form.message) { showToast('Please fill all required fields'); return; }
    setSubmitting(true);
    try {
      await submitStory({ ...form, approved: false });
      showToast('Your story has been submitted for review. Thank you!');
      setForm({ name1: '', name2: '', year: '', location: '', message: '', contact: '' });
    } catch {
      showToast('Could not submit story. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <h1 className="sh-title">Happy Stories</h1>
          <div className="sh-bc">Home | Happy Stories</div>
        </div>
      </div>

      <div className={styles.content}>
        <div className="sec-hd">
          <div className="sec-tag">Real Couples</div>
          <h2 className="sec-title">Thousands of Blessed Unions</h2>
          <div className="sec-sub">Our greatest achievement — the happiness of families we have united</div>
        </div>

        <div className={styles.grid}>
          {allStories.map((s, i) => (
            <div key={i} className={styles.storyCard}>
              <div className={styles.storyNames}>{s.name1} &amp; {s.name2}</div>
              <div className={styles.storyYear}>
                Married · {s.year}{s.location ? ` · ${s.location}` : ''}
              </div>
              <div className={styles.storyMsg}>&quot;{s.message}&quot;</div>
            </div>
          ))}
        </div>

        <div className={styles.submitWrap}>
          <div className="sec-hd" style={{ padding: '1rem 0 1.5rem' }}>
            <div className="sec-tag">Share Your Joy</div>
            <h2 className="sec-title">Got Married Through NRMB?</h2>
            <div className="sec-sub">We&apos;d be honoured to feature your love story. Submit below and inspire others.</div>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className="g2">
              <div className="ff">
                <label>Partner 1 Name *</label>
                <input type="text" value={form.name1} onChange={e => setForm(p => ({ ...p, name1: e.target.value }))} placeholder="e.g. Priya Reddy" />
              </div>
              <div className="ff">
                <label>Partner 2 Name *</label>
                <input type="text" value={form.name2} onChange={e => setForm(p => ({ ...p, name2: e.target.value }))} placeholder="e.g. Rahul Reddy" />
              </div>
              <div className="ff">
                <label>Year of Marriage *</label>
                <input type="number" value={form.year} onChange={e => setForm(p => ({ ...p, year: e.target.value }))} placeholder="2024" min="2000" max="2030" />
              </div>
              <div className="ff">
                <label>City / Location</label>
                <input type="text" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} placeholder="e.g. Hyderabad" />
              </div>
              <div className="ff" style={{ gridColumn: '1 / -1' }}>
                <label>Your Story *</label>
                <textarea rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Tell us how NRMB helped bring you together…" style={{ resize: 'vertical', fontFamily: 'var(--font-eb), serif', fontSize: '1rem', padding: '0.75rem', border: '1.5px solid rgba(184,137,42,0.25)', borderRadius: '10px', width: '100%', background: '#fffdf7', color: 'var(--text)', lineHeight: '1.6' }} />
              </div>
              <div className="ff" style={{ gridColumn: '1 / -1' }}>
                <label>Your Mobile / Email (for verification)</label>
                <input type="text" value={form.contact} onChange={e => setForm(p => ({ ...p, contact: e.target.value }))} placeholder="We'll verify before publishing" />
              </div>
            </div>
            <button className="btn-prim" type="submit" disabled={submitting} style={{ marginTop: '0.8rem' }}>
              {submitting ? 'Submitting…' : 'Share Our Story ✦'}
            </button>
            <p style={{ fontFamily: 'var(--font-eb), serif', fontSize: '0.82rem', color: 'var(--muted)', textAlign: 'center', marginTop: '0.8rem', fontStyle: 'italic' }}>
              Stories are reviewed and published by our team within 2–3 business days.
            </p>
          </form>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
