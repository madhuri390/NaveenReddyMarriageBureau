import {
  doc, getDoc, setDoc, updateDoc, addDoc,
  collection, query, where, orderBy, getDocs,
  onSnapshot, serverTimestamp, deleteDoc,
  type QueryConstraint, type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  gender?: string;
  dob?: string;
  age?: number;
  phone?: string;
  city?: string;
  state?: string;
  country?: string;
  religion?: string;
  caste?: string;
  gotra?: string;
  height?: string;
  weight?: string;
  complexion?: string;
  maritalStatus?: string;
  education?: string;
  profession?: string;
  income?: string;
  company?: string;
  fatherName?: string;
  motherName?: string;
  siblings?: string;
  property?: string;
  rashi?: string;
  nakshatra?: string;
  manglik?: string;
  diet?: string;
  smoke?: string;
  drink?: string;
  bio?: string;
  profileFor?: string;
  tier?: 'VIP' | 'ELITE' | 'VVIP';
  verified?: boolean;
  approved?: boolean;
  photos?: string[];
  likedProfiles?: string[];
  viewCount?: number;
  referralCode?: string;
  referredBy?: string;
  referralCount?: number;
  partnerPrefAge?: string;
  partnerPrefHeight?: string;
  partnerPrefEducation?: string;
  partnerPrefIncome?: string;
  partnerPrefCity?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Story {
  id?: string;
  name1: string;
  name2: string;
  year: string;
  location?: string;
  message: string;
  contact?: string;
  approved?: boolean;
  createdAt?: unknown;
}

export interface Appointment {
  id?: string;
  name: string;
  phone: string;
  branch: string;
  date: string;
  message?: string;
  createdAt?: unknown;
}

export async function getUser(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return { uid, ...snap.data() } as UserProfile;
}

export async function setUser(uid: string, data: Partial<UserProfile>): Promise<void> {
  await setDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

export async function updateUser(uid: string, data: Partial<UserProfile>): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() });
}

export function subscribeUsers(
  constraints: QueryConstraint[],
  callback: (users: UserProfile[]) => void,
): Unsubscribe {
  const q = query(collection(db, 'users'), ...constraints);
  return onSnapshot(q, (snap) => {
    const users = snap.docs.map((d) => ({ uid: d.id, ...d.data() } as UserProfile));
    callback(users);
  });
}

export async function getApprovedUsers(): Promise<UserProfile[]> {
  const q = query(collection(db, 'users'), where('approved', '==', true));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() } as UserProfile));
}

export async function sendInterest(fromUid: string, toUid: string): Promise<void> {
  await addDoc(collection(db, 'interests'), {
    from: fromUid,
    to: toUid,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
}

export async function toggleLike(uid: string, targetUid: string, liked: boolean): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return;
  const current: string[] = snap.data().likedProfiles || [];
  const updated = liked
    ? [...new Set([...current, targetUid])]
    : current.filter((id) => id !== targetUid);
  await updateDoc(userRef, { likedProfiles: updated });
}

export async function submitStory(story: Story): Promise<void> {
  await addDoc(collection(db, 'stories'), { ...story, approved: false, createdAt: serverTimestamp() });
}

export async function getApprovedStories(): Promise<Story[]> {
  const q = query(
    collection(db, 'stories'),
    where('approved', '==', true),
    orderBy('createdAt', 'desc'),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Story));
}

export async function bookAppointment(appt: Appointment): Promise<void> {
  await addDoc(collection(db, 'appointments'), { ...appt, createdAt: serverTimestamp() });
}
