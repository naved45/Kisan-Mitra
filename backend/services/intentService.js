// Keyword-based intent detection. Swap detect() for an LLM call later; keep the return shape.
const norm = (s) => s.toLowerCase().normalize('NFC');

export const CROPS = {
  onion: ['onion', 'pyaz', 'pyaaz', 'प्याज', 'कांदा', 'ડુંગળી', 'ਪਿਆਜ਼', 'வெங்காயம்', 'ఉల్లి', 'ಈರುಳ್ಳಿ', 'পেঁয়াজ'],
  tomato: ['tomato', 'tamatar', 'टमाटर', 'टोमॅटो', 'ટામેટા', 'ਟਮਾਟਰ', 'தக்காளி', 'టమాటా', 'టమోటా', 'ಟೊಮೆಟೊ', 'টমেটো'],
  wheat: ['wheat', 'gehu', 'gehun', 'गेहूँ', 'गेहूं', 'गेहू', 'गहू', 'ઘઉં', 'ਕਣਕ', 'கோதுமை', 'గోధుమ', 'ಗೋಧಿ', 'গম'],
  rice: ['rice', 'paddy', 'chawal', 'dhan', 'चावल', 'धान', 'तांदूळ', 'ચોખા', 'ਚੌਲ', 'அரிசி', 'బియ్యం', 'ಅಕ್ಕಿ', 'চাল'],
  potato: ['potato', 'aloo', 'alu', 'आलू', 'बटाटा', 'બટાકા', 'ਆਲੂ', 'உருளைக்கிழங்கு', 'బంగాళాదుంప', 'ಆಲೂಗಡ್ಡೆ', 'আলু'],
  cotton: ['cotton', 'kapas', 'कपास', 'कापूस', 'કપાસ', 'ਕਪਾਹ', 'பருத்தி', 'పత్తి', 'ಹತ್ತಿ', 'তুলা']
};
export const CITIES = {
  Pune: ['pune', 'पुणे', 'પુણે', 'ਪੁਣੇ', 'புனே', 'పూణే', 'ಪುಣೆ', 'পুনে'],
  Nashik: ['nashik', 'nasik', 'नाशिक', 'नासिक'],
  Indore: ['indore', 'इंदौर', 'इंदूर'],
  Ludhiana: ['ludhiana', 'लुधियाना', 'ਲੁਧਿਆਣਾ'],
  Agra: ['agra', 'आगरा'],
  Ahmedabad: ['ahmedabad', 'अहमदाबाद', 'અમદાવાદ'],
  Nagpur: ['nagpur', 'नागपुर'],
  Kolkata: ['kolkata', 'calcutta', 'कोलकाता', 'কলকাতা']
};
// Recognised places with no sample data -> "no market" answer instead of guessing
const OTHER_PLACES = ['delhi', 'दिल्ली', 'mumbai', 'मुंबई', 'bangalore', 'bengaluru', 'बेंगलुरु', 'chennai', 'चेन्नई', 'hyderabad', 'हैदराबाद', 'jaipur', 'जयपुर', 'lucknow', 'लखनऊ', 'patna', 'पटना'];

const KEYWORDS = {
  mandi_price: ['price', 'rate', 'mandi', 'bhav', 'bhaav', 'भाव', 'मंडी', 'दाम', 'कीमत', 'किंमत', 'बाजार', 'market', 'ਭਾਅ', 'ભાવ', 'விலை', 'ధర', 'ಬೆಲೆ', 'দাম'],
  crop_disease: ['disease', 'pest', 'yellow', 'insect', 'fungus', 'spots', 'बीमारी', 'रोग', 'कीट', 'पीला', 'पीले', 'पिवळ', 'कीड'],
  weather: ['weather', 'rain', 'temperature', 'forecast', 'मौसम', 'बारिश', 'बरसात', 'पाऊस', 'हवामान', 'ਮੀਂਹ', 'વરસાદ', 'மழை', 'వర్షం', 'ಮಳೆ', 'বৃষ্টি'],
  govt_scheme: ['scheme', 'yojana', 'pm kisan', 'subsidy', 'kisan samman', 'योजना', 'सम्मान निधि', 'सब्सिडी', 'अनुदान', 'ਯੋਜਨਾ', 'યોજના', 'திட்டம்', 'పథకం', 'ಯೋಜನೆ', 'যোজনা']
};

const hasAny = (text, list) => list.some((k) => text.includes(norm(k)));
const findKey = (text, map) => Object.keys(map).find((k) => hasAny(text, map[k])) || null;

export function detect(question) {
  const text = norm(question);
  const crop = findKey(text, CROPS);
  const location = findKey(text, CITIES);
  const unknownPlace = !location && OTHER_PLACES.some((p) => text.includes(p));

  let intent = 'general';
  if (hasAny(text, KEYWORDS.govt_scheme)) intent = 'govt_scheme';
  else if (hasAny(text, KEYWORDS.crop_disease)) intent = 'crop_disease';
  else if (hasAny(text, KEYWORDS.weather)) intent = 'weather';
  else if (hasAny(text, KEYWORDS.mandi_price) || (crop && location)) intent = 'mandi_price';
  return { intent, crop, location, unknownPlace };
}
