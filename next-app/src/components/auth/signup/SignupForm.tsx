'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { setUser } from '@/lib/firestore';
import { useStore } from '@/store/useStore';
import { StepProgress } from './StepProgress';
import { PreStep } from './PreStep';
import { Step1Personal } from './Step1Personal';
import { Step2Location } from './Step2Location';
import { Step3Education } from './Step3Education';
import { Step4Family } from './Step4Family';
import { Step5Review } from './Step5Review';
import styles from './SignupForm.module.css';

export type FormData = {
  profileFor: string; gender: string; maritalStatus: string;
  firstName: string; lastName: string; dob: string;
  religion: string; caste: string; gotra: string; manglik: string;
  phone: string; email: string; password: string;
  city: string; state: string; country: string;
  education: string; profession: string; income: string; company: string;
  fatherName: string; motherName: string; siblings: string; property: string;
  diet: string; smoke: string; drink: string; bio: string;
  tier: string;
  partnerPrefAge: string; partnerPrefHeight: string;
  partnerPrefEducation: string; partnerPrefCity: string;
  tcAccepted: boolean;
};

const EMPTY: FormData = {
  profileFor: '', gender: '', maritalStatus: '',
  firstName: '', lastName: '', dob: '', religion: 'Hindu', caste: 'Reddy', gotra: '', manglik: 'No',
  phone: '', email: '', password: '',
  city: '', state: 'Telangana', country: 'India',
  education: '', profession: '', income: '', company: '',
  fatherName: '', motherName: '', siblings: '', property: '',
  diet: 'Vegetarian', smoke: 'No', drink: 'No', bio: '',
  tier: 'VIP',
  partnerPrefAge: '', partnerPrefHeight: '', partnerPrefEducation: '', partnerPrefCity: '',
  tcAccepted: false,
};

const STEP_LABELS = ['About', 'Personal', 'Location', 'Career', 'Family', 'Review'];

export function SignupForm() {
  const router = useRouter();
  const showToast = useStore((s) => s.showToast);
  const [data, setData] = useState<FormData>({ ...EMPTY });
  const [step, setStep] = useState(0); // 0 = pre-step, 1-5 = steps, 6 = submitting
  const [submitting, setSubmitting] = useState(false);

  const update = useCallback((patch: Partial<FormData>) => setData((d) => ({ ...d, ...patch })), []);

  function goNext() { setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function goBack() { setStep((s) => Math.max(0, s - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  async function handleSubmit() {
    if (!data.tcAccepted) { showToast('Please accept the Terms & Conditions'); return; }
    if (!data.email || !data.password) { showToast('Email and password are required'); return; }
    setSubmitting(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await updateProfile(cred.user, { displayName: `${data.firstName} ${data.lastName}` });
      await sendEmailVerification(cred.user);

      const name = `${data.firstName} ${data.lastName}`.trim();
      await setUser(cred.user.uid, {
        uid: cred.user.uid, name, email: data.email,
        gender: data.gender, dob: data.dob, phone: data.phone,
        city: data.city, state: data.state, country: data.country,
        religion: data.religion, caste: data.caste, gotra: data.gotra, manglik: data.manglik,
        education: data.education, profession: data.profession, income: data.income,
        company: data.company, fatherName: data.fatherName, motherName: data.motherName,
        siblings: data.siblings, property: data.property,
        diet: data.diet, smoke: data.smoke, drink: data.drink, bio: data.bio,
        tier: data.tier as 'VIP' | 'ELITE' | 'VVIP',
        maritalStatus: data.maritalStatus, profileFor: data.profileFor,
        verified: false, approved: false, photos: [], likedProfiles: [],
        partnerPrefAge: data.partnerPrefAge, partnerPrefEducation: data.partnerPrefEducation,
        partnerPrefHeight: data.partnerPrefHeight, partnerPrefCity: data.partnerPrefCity,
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

  return (
    <div className={styles.outer}>
      <div className="signup-hero"><div className="sh-text"><div className="sh-title">Register Now</div><div className="sh-bc">Home | Join</div></div></div>

      <div className={styles.wrap}>
        {step > 0 && <StepProgress current={step} labels={STEP_LABELS} total={6} />}

        {step === 0 && <PreStep data={data} update={update} onNext={goNext} />}
        {step === 1 && <Step1Personal data={data} update={update} onNext={goNext} onBack={goBack} />}
        {step === 2 && <Step2Location data={data} update={update} onNext={goNext} onBack={goBack} />}
        {step === 3 && <Step3Education data={data} update={update} onNext={goNext} onBack={goBack} />}
        {step === 4 && <Step4Family data={data} update={update} onNext={goNext} onBack={goBack} />}
        {step === 5 && (
          <Step5Review
            data={data}
            update={update}
            onSubmit={handleSubmit}
            onBack={goBack}
            submitting={submitting}
          />
        )}
      </div>
    </div>
  );
}
