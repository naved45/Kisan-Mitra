const fmt = (n) => '₹' + n.toLocaleString('en-IN');
const NAMES = {
  crop: { onion: ['प्याज', 'Onion'], tomato: ['टमाटर', 'Tomato'], wheat: ['गेहूँ', 'Wheat'], rice: ['चावल', 'Rice'], potato: ['आलू', 'Potato'], cotton: ['कपास', 'Cotton'] },
  city: { Pune: ['पुणे', 'Pune'], Nashik: ['नाशिक', 'Nashik'], Indore: ['इंदौर', 'Indore'], Ludhiana: ['लुधियाना', 'Ludhiana'], Agra: ['आगरा', 'Agra'], Ahmedabad: ['अहमदाबाद', 'Ahmedabad'], Nagpur: ['नागपुर', 'Nagpur'], Kolkata: ['कोलकाता', 'Kolkata'] }
};
const nm = (type, key, i) => (NAMES[type][key] || [key, key])[i];

// Fully written: Hindi (index 0) and English (index 1). Other languages fall back to Hindi (flagged to the UI).
const T = [
  {
    price: (c, m, r, perKg, assumed) =>
      `${m} मंडी में ${c} का नमूना भाव ${fmt(r.minPrice)} से ${fmt(r.maxPrice)} प्रति क्विंटल है। औसत भाव लगभग ${fmt(r.modalPrice)} प्रति क्विंटल है, यानी करीब ₹${perKg} प्रति किलो (100 किलो = 1 क्विंटल)।${assumed ? ' आपने मंडी नहीं बताई, इसलिए एक नमूना मंडी दिखाई गई है।' : ''} यह डेमो डेटा है, कृपया बेचने से पहले वास्तविक मंडी भाव की पुष्टि करें।`,
    unknownCrop: 'माफ़ कीजिए, मुझे फसल का नाम समझ नहीं आया। आप प्याज, टमाटर, गेहूँ, चावल, आलू या कपास का भाव पूछ सकते हैं।',
    noMarket: (c, list) => `माफ़ कीजिए, इस मंडी का ${c} का नमूना डेटा उपलब्ध नहीं है। उपलब्ध मंडियाँ: ${list}।`,
    disease: 'यह सामान्य जानकारी है, जाँचा हुआ निदान नहीं। पत्तियों का पीला पड़ना अक्सर नाइट्रोजन की कमी, ज़्यादा पानी, जड़ की बीमारी या कीटों से होता है। टमाटर में पत्ती मुड़ना, झुलसा रोग और उकठा आम हैं। सही उपचार के लिए पौधे की फोटो लेकर नज़दीकी कृषि विज्ञान केंद्र या कृषि अधिकारी को दिखाएँ।',
    weather: 'मेरे पास अभी लाइव मौसम डेटा नहीं है, इसलिए मैं बारिश का अनुमान नहीं बता सकता। कृपया भारतीय मौसम विभाग (IMD) या मेघदूत ऐप देखें।',
    scheme: 'सामान्य जानकारी: प्रधानमंत्री किसान सम्मान निधि में पात्र किसान परिवारों को साल में ₹6,000 तीन किस्तों में सीधे बैंक खाते में मिलते हैं। नियम बदल सकते हैं, इसलिए पंजीकरण और ताज़ा जानकारी के लिए pmkisan.gov.in या नज़दीकी CSC केंद्र देखें।',
    general: 'मैं अभी मंडी भाव अच्छी तरह बता सकता हूँ। आप पूछ सकते हैं: "आज पुणे मंडी में प्याज का भाव क्या है?"'
  },
  {
    price: (c, m, r, perKg, assumed) =>
      `Sample price for ${c} at ${m} market is ${fmt(r.minPrice)} to ${fmt(r.maxPrice)} per quintal. The average (modal) price is about ${fmt(r.modalPrice)} per quintal, roughly ₹${perKg} per kg (100 kg = 1 quintal).${assumed ? ' You did not name a market, so a sample market is shown.' : ''} This is demo data. Please confirm the real mandi price before selling.`,
    unknownCrop: 'Sorry, I could not understand the crop name. You can ask the price of onion, tomato, wheat, rice, potato or cotton.',
    noMarket: (c, list) => `Sorry, I have no sample data for ${c} in that market. Available markets: ${list}.`,
    disease: 'This is general information, not a verified diagnosis. Yellowing leaves are often caused by nitrogen deficiency, overwatering, root disease or pests. Tomato commonly suffers from leaf curl, blight and wilt. For a correct diagnosis, show a photo of the plant to your nearest Krishi Vigyan Kendra or agriculture officer.',
    weather: 'I do not have live weather data yet, so I cannot predict rain. Please check the India Meteorological Department (IMD) or the Meghdoot app.',
    scheme: 'General information: under PM-KISAN, eligible farmer families receive ₹6,000 a year in three instalments directly into their bank account. Rules can change, so check pmkisan.gov.in or your nearest CSC centre for registration and current details.',
    general: 'I can answer mandi price questions best right now. Try: "What is the onion price in Pune mandi today?"'
  }
];

export function buildAnswer({ intent, crop, lookup, language }) {
  const code = language.slice(0, 2);
  const i = code === 'en' ? 1 : 0;
  const languageFallback = !['hi', 'en'].includes(code);
  const t = T[i];
  let answer, data = null;

  if (intent === 'mandi_price') {
    if (lookup.status === 'unknown_crop') answer = t.unknownCrop;
    else if (lookup.status === 'no_market') answer = t.noMarket(nm('crop', crop, i), lookup.available.map((c) => nm('city', c, i)).join(', '));
    else {
      const r = lookup.record;
      const perKg = Math.round(r.modalPrice / 100);
      answer = t.price(nm('crop', r.crop, i), nm('city', r.city, i), r, perKg, lookup.assumedMarket);
      data = { ...r, perKgApprox: perKg, assumedMarket: !!lookup.assumedMarket };
    }
  } else if (intent === 'crop_disease') answer = t.disease;
  else if (intent === 'weather') answer = t.weather;
  else if (intent === 'govt_scheme') answer = t.scheme;
  else answer = t.general;

  return { answer, data, languageFallback };
}
