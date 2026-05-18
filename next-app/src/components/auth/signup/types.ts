// Full signup form model — 1:1 with the field set in the original index.html signup.

export interface FormData {
  // Pre-steps
  profileFor: string;        // "Myself" | "My Son" | ...
  rel: string;               // "Self" | "Father" | "Mother" | "Brother" | "Sister" | "Relative" | "Friend"
  gender: string;            // "Male" | "Female"
  name: string;
  email: string;

  // Step 1 — About
  maritalStatus: string;
  dob: string;               // YYYY-MM-DD
  tobH: string; tobM: string; tobAp: string;
  pob: string;
  height: string;
  motherTongue: string;
  complexion: string;
  bodyType: string;
  bloodGroup: string;
  differentlyAbled: string;

  // Step 2 — Location
  country: string;
  state: string;
  city: string;
  native: string;
  residence: string;

  // Step 3 — Community
  gotra: string;
  fatherGotra: string;
  nakshatra: string;
  rashi: string;

  // Step 4 — Education & Career
  board: string;
  school: string;
  inter: string;
  education: string;
  engCollege: string;
  pgCollege: string;
  employedIn: string;
  occupation: string;
  company: string;
  workCountry: string;
  workState: string;
  workCity: string;
  income: string;
  visa: string;
  diet: string;
  smoke: string;
  drink: string;
  about: string;

  // Step 5 — Family
  familyType: string;
  familyValues: string;
  familyStatus: string;
  fatherName: string;
  fatherStatus: string;
  fatherOcc: string;
  motherName: string;
  motherStatus: string;
  motherOcc: string;
  parentMob1: string;
  parentMob2: string;
  brothers: string;
  brothersMarried: string;
  sisters: string;
  sistersMarried: string;
  propertyValue: string;

  // Step 6 — Partner preferences
  ppAgeFrom: string;
  ppAgeTo: string;
  ppHeight: string;
  ppEdu: string;
  ppOcc: string;
  ppInc: string;
  ppLoc: string;
  ppNri: string;
  ppNote: string;

  // Step 7 — Account
  mobile: string;
  username: string;
  password: string;

  // Step 8 — Membership + T&C
  tier: string;
  tcAgree: boolean;
}

export const EMPTY: FormData = {
  profileFor: '', rel: '', gender: 'Male', name: '', email: '',
  maritalStatus: '', dob: '', tobH: '', tobM: '', tobAp: '', pob: '',
  height: '', motherTongue: '', complexion: '', bodyType: '', bloodGroup: '', differentlyAbled: 'No',
  country: '', state: '', city: '', native: '', residence: 'Permanent Resident',
  gotra: '', fatherGotra: '', nakshatra: '', rashi: '',
  board: '', school: '', inter: '', education: '', engCollege: '', pgCollege: '',
  employedIn: '', occupation: '', company: '', workCountry: '', workState: '', workCity: '',
  income: '', visa: '', diet: '', smoke: 'Never', drink: 'Never', about: '',
  familyType: 'Nuclear Family', familyValues: 'Orthodox', familyStatus: '',
  fatherName: '', fatherStatus: '', fatherOcc: '', motherName: '', motherStatus: '', motherOcc: '',
  parentMob1: '', parentMob2: '', brothers: '0', brothersMarried: '0', sisters: '0', sistersMarried: '0',
  propertyValue: '',
  ppAgeFrom: '', ppAgeTo: '', ppHeight: '', ppEdu: '', ppOcc: '', ppInc: '', ppLoc: '', ppNri: 'Open to NRI', ppNote: '',
  mobile: '', username: '', password: '',
  tier: '', tcAgree: false,
};

export type Patch = Partial<FormData>;
export interface StepProps {
  data: FormData;
  update: (p: Patch) => void;
  onNext: () => void;
  onBack: () => void;
}
