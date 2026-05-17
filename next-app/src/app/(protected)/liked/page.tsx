'use client';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import { sendInterest, toggleLike, type UserProfile } from '@/lib/firestore';
import styles from './liked.module.css';

function calcAge(dob?: string): number | null {
  if (!dob) return null;
  return Math.floor((Date.now() - new Date(dob).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
}

export default function LikedPage() {
  const { profile, firebaseUser, showToast } = useStore();
  const [likedProfiles, setLikedProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [sentUids, setSentUids] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function load() {
      const uids = profile?.likedProfiles || [];
      if (!uids.length) { setLoading(false); return; }
      const docs = await Promise.all(uids.map(uid => getDoc(doc(db, 'users', uid))));
      const users = docs
        .filter(d => d.exists())
        .map(d => ({ uid: d.id, ...d.data() } as UserProfile));
      setLikedProfiles(users);
      setLoading(false);
    }
    load();
  }, [profile?.likedProfiles]);

  async function handleUnlike(uid: string) {
    if (!firebaseUser) return;
    await toggleLike(firebaseUser.uid, uid, false);
    setLikedProfiles(prev => prev.filter(p => p.uid !== uid));
  }

  async function handleInterest(uid: string) {
    if (!firebaseUser) return;
    setSentUids(prev => new Set([...prev, uid]));
    await sendInterest(firebaseUser.uid, uid);
    showToast('Interest sent!');
  }

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Liked Profiles</div>
          <div className="sh-bc">Home | Liked</div>
        </div>
      </div>

      <div className={styles.content}>
        {loading && <div className={styles.empty}><div className={styles.emptyIcon}>⏳</div><div className={styles.emptyT}>Loading…</div></div>}

        {!loading && likedProfiles.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🤍</div>
            <div className={styles.emptyT}>No liked profiles yet</div>
            <div className={styles.emptyS}>Tap the ♡ heart icon on any profile in Browse to save it here.</div>
          </div>
        )}

        {!loading && likedProfiles.map(p => {
          const age = calcAge(p.dob);
          return (
            <div key={p.uid} className={styles.card}>
              <div className={styles.cardPhoto}>
                {p.photos?.[0]
                  ? <img src={p.photos[0]} alt={p.name} />
                  : <div className={styles.cardInitial}>{p.name?.[0] || '?'}</div>}
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardName}>{p.name}{age ? `, ${age}` : ''}</div>
                <div className={styles.cardMeta}>{p.city}{p.state ? `, ${p.state}` : ''}</div>
                <div className={styles.cardMeta}>{p.profession} · {p.education}</div>
              </div>
              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.unlikeBtn}
                  onClick={() => handleUnlike(p.uid)}
                  aria-label="Unlike"
                >
                  ♥
                </button>
                <button
                  type="button"
                  className={styles.interestBtn}
                  onClick={() => handleInterest(p.uid)}
                  disabled={sentUids.has(p.uid)}
                >
                  {sentUids.has(p.uid) ? '✓ Sent' : 'Express Interest'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
