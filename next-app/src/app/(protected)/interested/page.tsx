'use client';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useStore } from '@/store/useStore';
import { type UserProfile } from '@/lib/firestore';
import styles from './interested.module.css';

interface Interest {
  id: string;
  from: string;
  status: string;
  profile?: UserProfile;
}

function calcAge(dob?: string): number | null {
  if (!dob) return null;
  return Math.floor((Date.now() - new Date(dob).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
}

export default function InterestedPage() {
  const { firebaseUser, showToast } = useStore();
  const [interests, setInterests] = useState<Interest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!firebaseUser) return;
      const q = query(collection(db, 'interests'), where('to', '==', firebaseUser.uid));
      const snap = await getDocs(q);
      const items: Interest[] = await Promise.all(
        snap.docs.map(async (d) => {
          const data = d.data();
          const profileSnap = await getDoc(doc(db, 'users', data.from));
          return {
            id: d.id,
            from: data.from,
            status: data.status,
            profile: profileSnap.exists() ? { uid: data.from, ...profileSnap.data() } as UserProfile : undefined,
          };
        })
      );
      setInterests(items);
      setLoading(false);
    }
    load();
  }, [firebaseUser]);

  async function respond(id: string, status: 'mutual' | 'not_interested') {
    await updateDoc(doc(db, 'interests', id), { status });
    setInterests(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    showToast(status === 'mutual' ? "You've shown mutual interest! Bureau will connect you soon." : 'Noted.');
  }

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Interests Received</div>
          <div className="sh-bc">Home | Interests</div>
        </div>
      </div>

      <div className={styles.content}>
        {loading && <div className={styles.empty}><div className={styles.emptyIcon}>⏳</div><div className={styles.emptyT}>Loading…</div></div>}

        {!loading && interests.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>💌</div>
            <div className={styles.emptyT}>No interests yet</div>
            <div className={styles.emptyS}>When someone expresses interest in your profile, it will appear here.</div>
          </div>
        )}

        {!loading && interests.map(({ id, status, profile: p }) => {
          if (!p) return null;
          const age = calcAge(p.dob);
          return (
            <div key={id} className={styles.card}>
              <div className={styles.cardPhoto}>
                {p.photos?.[0]
                  ? <img src={p.photos[0]} alt={p.name} />
                  : <div className={styles.cardInitial}>{p.name?.[0] || '?'}</div>}
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardName}>{p.name}{age ? `, ${age}` : ''}</div>
                <div className={styles.cardMeta}>{p.city}{p.state ? `, ${p.state}` : ''}</div>
                <div className={styles.cardMeta}>{p.profession} · {p.education}</div>
                {status === 'mutual' && <div className={styles.statusBadge + ' ' + styles.statusMutual}>💑 Mutual Interest</div>}
                {status === 'not_interested' && <div className={styles.statusBadge + ' ' + styles.statusNo}>✕ Declined</div>}
              </div>
              {status === 'pending' && (
                <div className={styles.cardActions}>
                  <button type="button" className={styles.mutualBtn} onClick={() => respond(id, 'mutual')}>
                    💑 Mutual
                  </button>
                  <button type="button" className={styles.passBtn} onClick={() => respond(id, 'not_interested')}>
                    ✕ Pass
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
