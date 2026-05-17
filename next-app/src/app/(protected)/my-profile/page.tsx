'use client';
import { useStore } from '@/store/useStore';
import styles from './my-profile.module.css';

function Section({ title, icon, rows }: { title: string; icon: string; rows: [string, string | undefined][] }) {
  const visible = rows.filter(([, v]) => v);
  if (!visible.length) return null;
  return (
    <div className="form-sec">
      <div className="form-sec-title"><span>{icon}</span> {title}</div>
      <div className={styles.grid}>
        {visible.map(([label, value]) => (
          <div key={label} className={styles.item}>
            <div className={styles.lbl}>{label}</div>
            <div className={styles.val}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MyProfilePage() {
  const { profile, firebaseUser } = useStore();

  if (!profile && !firebaseUser) return null;

  const name = profile?.name || firebaseUser?.displayName || '—';
  const email = profile?.email || firebaseUser?.email || '—';

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.avatarRing}>
          {profile?.photos?.[0]
            ? <img src={profile.photos[0]} alt={name} className={styles.avatarImg} />
            : <div className={styles.avatarInitial}>{name[0]}</div>}
        </div>
        <div className={styles.heroName}>{name}</div>
        <div className={styles.heroSub}>{email}</div>
        {profile?.verified && <div className={styles.verifiedBadge}>✓ Verified</div>}
        {profile?.tier && <div className={styles.tierBadge}>{profile.tier}</div>}
      </div>

      {!profile?.approved && (
        <div className={styles.pendingNote}>
          <span>🕐</span>
          <span>Your profile is pending admin approval. You&apos;ll be notified once it&apos;s live.</span>
        </div>
      )}

      <div className={styles.content}>
        <Section title="Personal Details" icon="📋" rows={[
          ['Full Name', profile?.name],
          ['Gender', profile?.gender],
          ['Date of Birth', profile?.dob],
          ['Marital Status', profile?.maritalStatus],
          ['Profile For', profile?.profileFor],
        ]} />

        <Section title="Community" icon="🕉" rows={[
          ['Religion', profile?.religion],
          ['Caste', profile?.caste],
          ['Gotra', profile?.gotra],
          ['Manglik', profile?.manglik],
          ['Nakshatra', profile?.nakshatra],
          ['Rashi', profile?.rashi],
        ]} />

        <Section title="Location" icon="🌍" rows={[
          ['City', profile?.city],
          ['State', profile?.state],
          ['Country', profile?.country],
        ]} />

        <Section title="Education & Career" icon="🎓" rows={[
          ['Education', profile?.education],
          ['Profession', profile?.profession],
          ['Income', profile?.income],
          ['Company', profile?.company],
        ]} />

        <Section title="Family Details" icon="👨‍👩‍👧" rows={[
          ["Father's Name", profile?.fatherName],
          ["Mother's Name", profile?.motherName],
          ['Siblings', profile?.siblings],
          ['Property', profile?.property],
        ]} />

        <Section title="Lifestyle" icon="🌿" rows={[
          ['Diet', profile?.diet],
          ['Smoking', profile?.smoke],
          ['Drinking', profile?.drink],
        ]} />

        {profile?.bio && (
          <div className="form-sec">
            <div className="form-sec-title"><span>💬</span> About Me</div>
            <div className={styles.bioWrap}>
              <p className={styles.bioText}>{profile.bio}</p>
            </div>
          </div>
        )}

        <Section title="Partner Preferences" icon="💑" rows={[
          ['Age Range', profile?.partnerPrefAge],
          ['Height', profile?.partnerPrefHeight],
          ['Education', profile?.partnerPrefEducation],
          ['City', profile?.partnerPrefCity],
        ]} />

        <div className={styles.contactNote}>
          <div className={styles.contactTitle}>Want to edit your profile?</div>
          <div className={styles.contactSub}>
            Please contact our bureau to update your information.{' '}
            <a href="tel:+919848012345">+91 98480 12345</a>
          </div>
        </div>
      </div>
    </div>
  );
}
