'use client';
import { useEffect, useState, useCallback } from 'react';
import { where } from 'firebase/firestore';
import { useStore } from '@/store/useStore';
import { subscribeUsers, sendInterest, toggleLike, type UserProfile } from '@/lib/firestore';
import styles from './browse.module.css';

function calcAge(dob?: string): number | null {
  if (!dob) return null;
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

function ProfileCard({
  profile, myUid, liked, interestSent, onLike, onInterest,
}: {
  profile: UserProfile;
  myUid: string;
  liked: boolean;
  interestSent: boolean;
  onLike: (uid: string, liked: boolean) => void;
  onInterest: (uid: string) => void;
}) {
  const age = calcAge(profile.dob);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={styles.card} onClick={() => setOpen(true)}>
        <div className={styles.cardPhoto}>
          {profile.photos?.[0]
            ? <img src={profile.photos[0]} alt={profile.name} />
            : <span className={styles.cardInitial}>{profile.name?.[0] || '?'}</span>}
          <div className={styles.cardGrad}>
            <div className={styles.cardName}>{profile.name}{age ? `, ${age}` : ''}</div>
            <div className={styles.cardCity}>{profile.city}{profile.country && profile.country !== 'India' ? ` · ${profile.country}` : ''}</div>
          </div>
          {profile.verified && <div className={styles.verifiedBadge}>✓</div>}
          <div className={styles.tierBadge}>{profile.tier || 'VIP'}</div>
          <button
            className={`${styles.heartBtn} ${liked ? styles.heartLiked : ''}`}
            onClick={e => { e.stopPropagation(); onLike(profile.uid, !liked); }}
            type="button"
            aria-label={liked ? 'Unlike' : 'Like'}
          >
            {liked ? '♥' : '♡'}
          </button>
        </div>
        <div className={styles.cardInfo}>
          <span>{profile.profession || '—'}</span>
          <span>{profile.city}, {profile.state}</span>
        </div>
      </div>

      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setOpen(false)} type="button">✕</button>
            <div className={styles.modalPhoto}>
              {profile.photos?.[0]
                ? <img src={profile.photos[0]} alt={profile.name} />
                : <span className={styles.modalInitial}>{profile.name?.[0] || '?'}</span>}
            </div>
            <div className={styles.modalName}>{profile.name}{age ? `, ${age}` : ''}</div>
            <div className={styles.modalSub}>{profile.city}, {profile.state}</div>
            <div className={styles.modalGrid}>
              {[
                ['Education', profile.education], ['Profession', profile.profession],
                ['Income', profile.income], ['Gotra', profile.gotra],
                ['Marital Status', profile.maritalStatus], ['Height', profile.height],
              ].filter(([,v]) => v).map(([l, v]) => (
                <div key={l} className={styles.modalRow}>
                  <div className={styles.modalLbl}>{l}</div>
                  <div className={styles.modalVal}>{v}</div>
                </div>
              ))}
            </div>
            {profile.bio && <div className={styles.modalBio}>&quot;{profile.bio}&quot;</div>}
            <div className={styles.privNote}>
              Contact details are strictly private and will only be disclosed after mutual interest and bureau approval.
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={`${styles.heartBtnLg} ${liked ? styles.heartLiked : ''}`}
                onClick={() => onLike(profile.uid, !liked)}
              >
                {liked ? '♥ Liked' : '♡ Like'}
              </button>
              <button
                type="button"
                className={styles.interestBtn}
                onClick={() => { onInterest(profile.uid); setOpen(false); }}
                disabled={interestSent}
              >
                {interestSent ? '✓ Interest Expressed' : 'Express Interest'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function BrowsePage() {
  const { firebaseUser, profile, showToast } = useStore();
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [likedUids, setLikedUids] = useState<Set<string>>(new Set());
  const [sentUids, setSentUids] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!firebaseUser) return;
    const unsub = subscribeUsers(
      [where('approved', '==', true)],
      (users) => {
        setProfiles(users.filter(u => u.uid !== firebaseUser.uid));
        setLoading(false);
      },
    );
    return unsub;
  }, [firebaseUser]);

  useEffect(() => {
    if (profile?.likedProfiles) {
      setLikedUids(new Set(profile.likedProfiles));
    }
  }, [profile?.likedProfiles]);

  const handleLike = useCallback(async (uid: string, liked: boolean) => {
    if (!firebaseUser) return;
    setLikedUids(prev => {
      const next = new Set(prev);
      liked ? next.add(uid) : next.delete(uid);
      return next;
    });
    await toggleLike(firebaseUser.uid, uid, liked);
  }, [firebaseUser]);

  const handleInterest = useCallback(async (uid: string) => {
    if (!firebaseUser) return;
    if (sentUids.has(uid)) return;
    setSentUids(prev => new Set([...prev, uid]));
    await sendInterest(firebaseUser.uid, uid);
    showToast('Interest sent successfully!');
  }, [firebaseUser, sentUids, showToast]);

  const filtered = profiles.filter(p => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      p.name?.toLowerCase().includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      p.profession?.toLowerCase().includes(q) ||
      p.gotra?.toLowerCase().includes(q)
    );
  });

  const myGender = profile?.gender;
  const oppositeGender = filtered.filter(p => !myGender || p.gender !== myGender);

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Browse Profiles</div>
          <div className="sh-bc">Home | Browse</div>
        </div>
      </div>

      <div className={styles.searchBar}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(184,137,42,0.7)" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="search"
          placeholder="Search by name, city, profession, gotra…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.content}>
        {loading && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>⏳</div>
            <div className={styles.emptyT}>Loading profiles…</div>
          </div>
        )}

        {!loading && oppositeGender.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <div className={styles.emptyT}>No profiles found</div>
            <div className={styles.emptyS}>Try adjusting your search or check back later.</div>
          </div>
        )}

        {!loading && oppositeGender.length > 0 && (
          <div className={styles.grid}>
            {oppositeGender.map(p => (
              <ProfileCard
                key={p.uid}
                profile={p}
                myUid={firebaseUser?.uid || ''}
                liked={likedUids.has(p.uid)}
                interestSent={sentUids.has(p.uid)}
                onLike={handleLike}
                onInterest={handleInterest}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
