// All dropdown option lists, location data and helpers for the signup flow.
// Mirrors the option sets in the original index.html signup.

export const COUNTRIES = ['Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Central African Republic','Chad','Chile','China','Colombia','Comoros','Congo (Republic)','Congo (Democratic Republic)','Costa Rica','Croatia','Cuba','Cyprus','Czech Republic','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Korea','North Macedonia','Norway','Oman','Pakistan','Palau','Palestine','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine','United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'];

const INDIA_STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
const US_STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];
const AU_STATES = ['New South Wales','Victoria','Queensland','South Australia','Western Australia','Tasmania','Australian Capital Territory','Northern Territory'];
const CA_PROVINCES = ['Alberta','British Columbia','Manitoba','New Brunswick','Newfoundland and Labrador','Northwest Territories','Nova Scotia','Nunavut','Ontario','Prince Edward Island','Quebec','Saskatchewan','Yukon'];
const UK_REGIONS = ['England','Scotland','Wales','Northern Ireland'];

export function getStateList(country: string): string[] {
  if (country === 'India') return INDIA_STATES;
  if (country === 'United States') return US_STATES;
  if (country === 'Australia') return AU_STATES;
  if (country === 'Canada') return CA_PROVINCES;
  if (country === 'United Kingdom') return UK_REGIONS;
  return [];
}

export const CITY_EX: Record<string, string> = {
  India: 'Hyderabad', 'United States': 'Dallas', 'United Kingdom': 'London',
  Canada: 'Toronto', Australia: 'Sydney', 'United Arab Emirates': 'Dubai',
  Singapore: 'Singapore', Germany: 'Munich', France: 'Paris',
  'New Zealand': 'Auckland', Malaysia: 'Kuala Lumpur', 'Saudi Arabia': 'Riyadh',
  Qatar: 'Doha', Kuwait: 'Kuwait City', Bahrain: 'Manama', Oman: 'Muscat',
  Japan: 'Tokyo', China: 'Shanghai', 'South Korea': 'Seoul',
  'South Africa': 'Johannesburg', Nigeria: 'Lagos', Kenya: 'Nairobi',
};

export const HEIGHTS = ['4\'0" (121cm)','4\'1" (124cm)','4\'2" (127cm)','4\'3" (130cm)','4\'4" (132cm)','4\'5" (135cm)','4\'6" (137cm)','4\'7" (140cm)','4\'8" (142cm)','4\'9" (145cm)','4\'10" (147cm)','4\'11" (150cm)','5\'0" (152cm)','5\'1" (155cm)','5\'2" (157cm)','5\'3" (160cm)','5\'4" (163cm)','5\'5" (165cm)','5\'6" (168cm)','5\'7" (170cm)','5\'8" (173cm)','5\'9" (175cm)','5\'10" (178cm)','5\'11" (180cm)','6\'0" (183cm)','6\'1" (185cm)','6\'2" (188cm)','6\'3" (191cm)','6\'4" (193cm)','6\'5" (196cm)','6\'6" (198cm)','6\'7" (201cm)','6\'8" (203cm)','6\'9" (206cm)','6\'10" (208cm)','6\'11" (211cm)','7\'0" (213cm)','7\'1" (216cm)','7\'2" (218cm)','7\'3" (221cm)','7\'4" (224cm)','7\'5" (226cm)','7\'6" (229cm)'];
export const PREF_HEIGHTS = ['4\'0"','4\'6"','4\'10"','5\'0"','5\'1"','5\'2"','5\'3"','5\'4"','5\'5"','5\'6"','5\'7"','5\'8"','5\'9"','5\'10"','5\'11"','6\'0"','6\'1"','6\'2"','6\'3"','6\'4"','6\'6"','6\'9"','7\'0"+'];
export const MOTHER_TONGUES = ['Telugu','Kannada','Tamil','Hindi','Marathi','Gujarati','Bengali','Malayalam','Odia','Punjabi','Other'];
export const COMPLEXIONS = ['Very Fair','Fair','Wheatish','Wheatish Brown','Dark'];
export const BODY_TYPES = ['Slim','Athletic','Average','Heavy'];
export const BLOOD_GROUPS = ['A+','A-','B+','B-','O+','O-','AB+','AB-'];
export const MARITAL_STATUSES = ['Never Married','Divorced','Divorced (2nd Time)','Divorced (3rd Time)','Widowed','Awaiting Divorce'];
export const GOTRAS = ['Motati','Gudati','Pakanati','Gone','Chittepu','Bhumanchi','Pedakanti','Velama','Gajula','Konukanula','Cherukunutla','Chegolla','Other'];
export const FATHER_GOTRAS = ['Motati','Gudati','Pakanati','Gone','Chittepu','Bhumanchi','Pedakanti','Konukanula','Cherukunutla','Chegolla','Other'];
export const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishtha','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
export const RASHIS = ['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrishchika (Scorpio)','Dhanu (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
export const SCHOOL_BOARDS = ['SSC','CBSE','ICSE','State Board','Other'];
export const QUALIFICATIONS = ['10th / SSC','Intermediate / 12th','Diploma','B.Tech / B.E.','B.Sc / B.Com / B.A.','MBBS','LLB','CA / CMA / CS','M.Tech / M.E.','M.Sc / M.Com / M.A.','M.B.A.','MD / MS','MS (USA/UK)','LLM','Ph.D.','Other'];
export const PG_LEVELS = ['M.Tech / M.E.','M.Sc / M.Com / M.A.','M.B.A.','MD / MS','MS (USA/UK)','LLM','Ph.D.'];
export const ENG_LEVELS = ['B.Tech / B.E.','MBBS','LLB','CA / CMA / CS','M.Tech / M.E.','M.Sc / M.Com / M.A.','M.B.A.','MD / MS','MS (USA/UK)','LLM','Ph.D.'];
export const EMPLOYED_IN = ['Government / PSU','Private Sector','Business / Self-Employed','Defence','Civil Services','IT / Software','Teaching / Professor','Agriculture','Not Working','Other'];
export const DIETS = ['Vegetarian','Non-Vegetarian','Eggetarian','Vegan'];
export const HABIT = ['Never','Occasionally','Regularly'];
export const FAMILY_TYPES = ['Nuclear Family','Joint Family'];
export const FAMILY_VALUES = ['Orthodox','Traditional','Moderate','Liberal'];
export const FAMILY_STATUSES = ['Middle Class','Upper Middle Class','Rich / Affluent','Wealthy'];
export const FATHER_STATUSES = ['Employed','Business','Retired','Farmer','Passed Away'];
export const MOTHER_STATUSES = ['Homemaker','Employed','Business','Retired','Passed Away'];
export const SIBLING_COUNTS = ['0','1','2','3','4+'];
export const RESIDENCE = ['Permanent Resident','NRI','Student Abroad','Work Visa'];
export const PREF_EDU = ['Graduate & Above','Post Graduate','Professional Degree','Doctorate'];
export const PREF_INCOME = ['Below 2 L','2 L+','3 L+','5 L+','7 L+','10 L+','15 L+','20 L+','30 L+','50 L+','75 L+','1 Cr+','2 Cr+','5 Cr+','10 Cr+'];
export const PREF_NRI = ['Open to NRI','Prefer India-based','No Preference'];
export const TOB_HOURS = ['01','02','03','04','05','06','07','08','09','10','11','12'];
export const TOB_MINS = ['00','05','10','15','20','25','30','35','40','45','50','55'];

export const MS_CARDS = [
  { value: 'Never Married', icon: '💍' },
  { value: 'Divorced', icon: '📄' },
  { value: 'Widowed', icon: '🕊️' },
  { value: 'Awaiting Divorce', icon: '⚖️' },
];

export const TIERS = [
  { id: 'VIP', icon: '👑', name: 'VIP', price: '₹15,000/yr', note: 'Post-engagement:\n₹1,50,000/person' },
  { id: 'Elite', icon: '🔱', name: 'Elite', price: '₹1,00,000/yr', note: 'Post-engagement:\n₹3,00,000/person' },
  { id: 'VVIP', icon: '💎', name: 'VVIP', price: '₹30,000/yr', note: 'Post-engagement:\n₹10,00,000/person' },
] as const;

export const TIER_NAMES: Record<string, string> = {
  VIP: '👑 VIP — ₹15,000/yr',
  VVIP: '💎 VVIP — ₹30,000/yr',
  Elite: '🔱 Elite — ₹1,00,000/yr',
};

export const TIER_REC: Record<string, { rec: string; msg: string }> = {
  'Middle Class': { rec: 'VIP', msg: 'For Middle Class families, the VIP tier is the ideal starting point — it provides full profile visibility, bureau matchmaking, and access to our verified member pool at ₹15,000/year.' },
  'Upper Middle Class': { rec: 'VVIP', msg: 'For Upper Middle Class families, the VVIP tier is highly recommended — it includes all VIP benefits plus priority search results, a dedicated relationship manager, and NRI profile access at ₹30,000/year.' },
  'Rich / Affluent': { rec: 'Elite', msg: 'For Affluent families, the Elite tier is the perfect fit — it offers exclusive access to the most prominent profiles, white-glove service, and a global NRI pool at ₹1,00,000/year.' },
  'Wealthy': { rec: 'Elite', msg: "For Wealthy families, the Elite tier provides an exclusive, discreet, and premium matchmaking experience with access to India's most distinguished Reddy families at ₹1,00,000/year." },
};

export function formatIncomeDisplay(val: string | number): string {
  const n = parseFloat(String(val));
  if (isNaN(n) || n <= 0) return String(val || '—');
  if (n >= 10000000) return '₹' + (n / 10000000).toFixed(2).replace(/\.?0+$/, '') + ' Crore/yr';
  if (n >= 100000) return '₹' + (n / 100000).toFixed(2).replace(/\.?0+$/, '') + ' Lakhs/yr';
  if (n >= 1000) return '₹' + (n / 1000).toFixed(1).replace(/\.?0+$/, '') + ' Thousand/yr';
  return '₹' + n + '/yr';
}
