'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword, sendEmailVerification, updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { setUser } from '@/lib/firestore';
import { useStore } from '@/store/useStore';
import { FormData, EMPTY, Patch } from './types';
import { TIER_REC } from './options';
import { SignupProgress, StepBar } from './StepNav';
import { PreStepProfileFor, PreStepRelationship, PreStepEmail } from './PreSteps';
import { Step1About } from './Step1About';
import { Step2Location } from './Step2Location';
import { Step3Community } from './Step3Community';
import { Step4Career } from './Step4Career';
import { Step5Family } from './Step5Family';
import { Step6Partner } from './Step6Partner';
import { Step7Account } from './Step7Account';
import { Step8Plan } from './Step8Plan';
import { Step9Review } from './Step9Review';
import { TierRecModal } from './TierRecModal';
import styles from './SignupForm.module.css';

type Phase = 'profileFor' | 'relationship' | 'email' | 'form';
const NEXT_LABEL: Record<number, string> = {
  1: 'Next: Location →', 2: 'Next: Community →', 3: 'Next: Career →',
  4: 'Next: Family →', 5: 'Next: Partner →', 6: 'Next: Account →', 7: 'Next: Membership →',
};

function ageFrom(dob: string) {
  return Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 3600 * 1000));
}

export function SignupForm() {
  const router = useRouter();
  const showToast = useStore((s) => s.showToast);
  const [data, setData] = useState<FormData>({ ...EMPTY });
  const [phase, setPhase] = useState<Phase>('profileFor');
  const [step, setStep] = useState(1);
  const [maxReached, setMaxReached] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [recStatus, setRecStatus] = useState<string | null>(null);
  const [tierNotif, setTierNotif] = useState<string | null>(null);
  const draftTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = useCallback((patch: Patch) => setData((d) => ({ ...d, ...patch })), []);
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // ── Draft autosave (debounced) once a valid email is known ──
  useEffect(() => {
    const email = data.email.trim().toLowerCase();
    if (!email || !/\S+@\S+\.\S+/.test(email) || phase === 'profileFor') return;
    if (draftTimer.current) clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => {
      setDoc(doc(db, 'drafts', email), { ...data, savedAt: new Date().toISOString() }).catch(() => {});
    }, 1500);
    return () => { if (draftTimer.current) clearTimeout(draftTimer.current); };
  }, [data, phase]);

  function knownGender() {
    return ['My Son', 'My Daughter', 'My Brother', 'My Sister'].includes(data.profileFor);
  }

  function pickProfileFor(who: string, gender: string) {
    update({ profileFor: who, gender: gender || data.gender });
    if (who === 'My Son' || who === 'My Daughter' || who === 'My Brother' || who === 'My Sister') {
      setPhase('relationship');
    } else {
      update({ rel: who === 'Myself' ? 'Self' : who === 'My Relative' ? 'Relative' : 'Friend' });
      setPhase('email');
    }
    scrollTop();
  }

  async function continueFromEmail() {
    if (!data.name.trim()) { showToast('Please enter your full name.'); return; }
    if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) { showToast('Please enter a valid email address.'); return; }
    // Offer to restore a previously saved draft for this email.
    try {
      const snap = await getDoc(doc(db, 'drafts', data.email.trim().toLowerCase()));
      if (snap.exists() && typeof window !== 'undefined'
        && window.confirm('We found saved progress for this email. Restore it?')) {
        const d = snap.data() as Partial<FormData>;
        setData((cur) => ({ ...cur, ...d, name: cur.name, email: cur.email }));
        showToast('Your saved details have been restored!');
      }
    } catch { /* drafts are best-effort */ }
    setPhase('form');
    setStep(1);
    scrollTop();
  }

  function gotoStep(n: number) {
    setStep(n);
    setMaxReached((m) => Math.max(m, n));
    scrollTop();
  }

  function next() {
    if (step === 1 && data.dob) {
      const minAge = data.gender === 'Female' ? 18 : 21;
      if (ageFrom(data.dob) < minAge) {
        showToast(`Minimum age for ${data.gender === 'Female' ? 'Female' : 'Male'} registration is ${minAge} years.`);
        return;
      }
    }
    if (step === 7) {
      if (!data.mobile.trim()) { showToast('Please enter your mobile number.'); return; }
      if (!data.username.trim()) { showToast('Please choose a username.'); return; }
      if (!data.password || data.password.length < 6) { showToast('Please set a password (min 6 characters).'); return; }
    }
    gotoStep(step + 1);
  }

  function toReview() {
    if (!data.tier) { showToast('Please select a membership tier first.'); return; }
    if (!data.tcAgree) { showToast('Please accept the Terms & Conditions.'); return; }
    gotoStep(9);
  }

  function onFamilyStatus(status: string) {
    const rec = TIER_REC[status];
    if (!rec) return;
    update({ tier: rec.rec });
    setTierNotif(`💡 ${rec.rec} tier recommended for ${status} families — pre-selected on the Membership step.`);
    setRecStatus(status);
  }

  async function handleSubmit() {
    if (!data.tier) { showToast('Please select a membership tier.'); return; }
    if (!data.tcAgree) { showToast('Please accept the Terms & Conditions.'); return; }
    if (!data.name.trim()) { showToast('Please enter your name.'); return; }
    if (!data.email) { showToast('Please enter your email.'); return; }
    if (!data.password || data.password.length < 6) { showToast('Please enter a password (min 6 characters).'); return; }
    if (data.dob) {
      const a = ageFrom(data.dob);
      if (a < 16 || a > 80) { showToast('Please enter a valid date of birth.'); return; }
    }
    setSubmitting(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await updateProfile(cred.user, { displayName: data.name });
      await sendEmailVerification(cred.user);
      await setUser(cred.user.uid, {
        uid: cred.user.uid, name: data.name, email: data.email,
        gender: data.gender, dob: data.dob, age: data.dob ? ageFrom(data.dob) : undefined,
        phone: data.mobile, city: data.city, state: data.state, country: data.country,
        religion: 'Hindu', caste: 'Reddy', gotra: data.gotra,
        height: data.height, complexion: data.complexion, maritalStatus: data.maritalStatus,
        education: data.education, profession: data.occupation, income: data.income,
        company: data.company, fatherName: data.fatherName, motherName: data.motherName,
        siblings: `${data.brothers}B / ${data.sisters}S`, property: data.propertyValue,
        rashi: data.rashi, nakshatra: data.nakshatra,
        diet: data.diet, smoke: data.smoke, drink: data.drink, bio: data.about,
        profileFor: data.profileFor,
        tier: (data.tier.toUpperCase() === 'ELITE' ? 'ELITE' : data.tier.toUpperCase()) as 'VIP' | 'ELITE' | 'VVIP',
        verified: false, approved: false, photos: [], likedProfiles: [],
        partnerPrefAge: data.ppAgeFrom && data.ppAgeTo ? `${data.ppAgeFrom}-${data.ppAgeTo}` : '',
        partnerPrefHeight: data.ppHeight, partnerPrefEducation: data.ppEdu,
        partnerPrefIncome: data.ppInc, partnerPrefCity: data.ppLoc,
      });
      router.push('/verify');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('email-already-in-use')) showToast('This email is already registered');
      else if (msg.includes('weak-password')) showToast('Password must be at least 6 characters');
      else showToast('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const showProgress = phase === 'form';

  return (
    <div className={styles.outer}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Create Your Profile</div>
          <div className="sh-bc">Home &nbsp;|&nbsp; Registration</div>
        </div>
      </div>

      <div className="signup-trust-strip">
        <div className="sts-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>100% Private &amp; Secure</div>
        <div className="sts-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>Verified Profiles Only</div>
        <div className="sts-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>25+ Years of Trust</div>
        <div className="sts-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>4.5K+ Unions Blessed</div>
      </div>

      {phase === 'profileFor' && <PreStepProfileFor data={data} onPick={pickProfileFor} />}
      {phase === 'relationship' && (
        <PreStepRelationship
          who={data.profileFor}
          onSelect={(rel) => { update({ rel }); setPhase('email'); scrollTop(); }}
          onBack={() => { setPhase('profileFor'); scrollTop(); }}
        />
      )}
      {phase === 'email' && (
        <PreStepEmail
          data={data}
          who={data.profileFor}
          knownGender={knownGender()}
          update={update}
          onContinue={continueFromEmail}
          onBack={() => { setPhase(knownGender() ? 'relationship' : 'profileFor'); scrollTop(); }}
        />
      )}

      {showProgress && (
        <>
          <SignupProgress step={step} />
          <div className="reg-wrap">
            <div className={styles.regHead}>
              <div className={styles.regHeadKick}>Matches Within Your Community</div>
              <div className={styles.regHeadSub}>Verified Profile &nbsp;|&nbsp; Safe and Secured &nbsp;|&nbsp; Complete Profile Description</div>
              <div className={styles.regHeadPill}>🕉 Exclusively for Reddy Community · Hindu Religion</div>
            </div>

            <StepBar step={step} maxReached={maxReached} onNav={gotoStep} />

            {tierNotif && (
              <div style={{ margin: '0 0 1.4rem', padding: '0.6rem 1rem', background: 'rgba(253,246,216,0.7)', border: '1px solid rgba(184,137,42,0.25)', borderRadius: 8, fontFamily: "'EB Garamond',serif", fontSize: '0.88rem', color: 'var(--muted)', textAlign: 'center' }}>
                {tierNotif}
              </div>
            )}

            <div className={styles.formStep} key={step}>
              {step === 1 && <Step1About data={data} update={update} />}
              {step === 2 && <Step2Location data={data} update={update} />}
              {step === 3 && <Step3Community data={data} update={update} />}
              {step === 4 && <Step4Career data={data} update={update} />}
              {step === 5 && <Step5Family data={data} update={update} onFamilyStatus={onFamilyStatus} />}
              {step === 6 && <Step6Partner data={data} update={update} />}
              {step === 7 && <Step7Account data={data} update={update} />}
              {step === 8 && <Step8Plan data={data} update={update} onReview={toReview} />}
              {step === 9 && (
                <Step9Review data={data} onSubmit={handleSubmit} onBack={() => gotoStep(8)} submitting={submitting} />
              )}

              {step >= 1 && step <= 7 && (
                <div className="step-nav">
                  {step === 1 ? <div /> : <button className="btn-step back" onClick={() => gotoStep(step - 1)}>← Back</button>}
                  <button className="btn-step next" onClick={next}>{NEXT_LABEL[step]}</button>
                </div>
              )}
              {step === 8 && (
                <div className="step-nav">
                  <button className="btn-step back" onClick={() => gotoStep(7)}>← Back</button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {recStatus && (
        <TierRecModal
          status={recStatus}
          onPick={(t) => { update({ tier: t }); setRecStatus(null); showToast(`✅ ${t} tier selected.`); }}
          onClose={() => setRecStatus(null)}
        />
      )}
    </div>
  );
}
