export const LANGUAGES = [
  { code: 'hi-IN', name: 'हिन्दी', ui: 'hi' }, { code: 'en-IN', name: 'English', ui: 'en' },
  { code: 'mr-IN', name: 'मराठी', ui: 'hi' }, { code: 'pa-IN', name: 'ਪੰਜਾਬੀ', ui: 'hi' },
  { code: 'gu-IN', name: 'ગુજરાતી', ui: 'hi' }, { code: 'ta-IN', name: 'தமிழ்', ui: 'hi' },
  { code: 'te-IN', name: 'తెలుగు', ui: 'hi' }, { code: 'kn-IN', name: 'ಕನ್ನಡ', ui: 'hi' },
  { code: 'bn-IN', name: 'বাংলা', ui: 'hi' }
];
// Fully translated UI: Hindi + English. Other languages use Hindi UI labels for now.
export const LABELS = {
  hi: {
    tagline: 'आपका खेती का साथी', hello: 'नमस्ते किसान मित्र! 🌾',
    intro: 'मैं आपकी खेती में मदद करने के लिए यहाँ हूँ। आप मुझसे मंडी भाव, मौसम और खेती के बारे में पूछ सकते हैं।',
    idle: 'बोलने के लिए दबाएँ', listening: 'मैं सुन रहा हूँ...', processing: 'आपके सवाल का जवाब ढूँढ रहा हूँ...', speaking: 'जवाब बता रहा हूँ...',
    question: 'आपका सवाल', placeholder: 'यहाँ लिखें या बोलकर पूछें', send: 'पूछें', retry: 'दोबारा बोलें',
    answer: 'जवाब', play: 'फिर सुनें', stop: 'रोकें', again: 'नया सवाल', source: 'स्रोत', demo: 'डेमो डेटा – असली मंडी भाव नहीं',
    date: 'डेटा की तारीख', min: 'न्यूनतम', max: 'अधिकतम', modal: 'औसत', perQ: 'प्रति क्विंटल', approx: 'लगभग प्रति किलो',
    suggested: 'ये सवाल आज़माएँ', history: 'पिछले सवाल', empty: 'माइक दबाकर अपना सवाल पूछें।',
    noMic: 'इस ब्राउज़र में बोलकर पूछना उपलब्ध नहीं है। कृपया Chrome या Edge खोलें, या नीचे लिखकर पूछें।',
    errors: {
      'not-allowed': 'माइक की अनुमति बंद है। ब्राउज़र की एड्रेस बार में ताले के निशान पर जाकर माइक की अनुमति दें।',
      'no-speech': 'कोई आवाज़ नहीं सुनाई दी। माइक दबाकर साफ़ और धीरे बोलें।',
      'audio-capture': 'माइक नहीं मिला। कृपया माइक जोड़ें और दोबारा कोशिश करें।',
      network: 'आवाज़ पहचानने के लिए इंटरनेट चाहिए। कनेक्शन जाँचें।',
      'language-not-supported': 'यह भाषा इस ब्राउज़र में आवाज़ पहचान के लिए उपलब्ध नहीं है। हिन्दी या English चुनें, या लिखकर पूछें।',
      NETWORK: 'सर्वर से संपर्क नहीं हो पाया। कृपया बैकएंड चालू करें और दोबारा कोशिश करें।',
      default: 'कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।'
    },
    noVoice: 'इस भाषा की आवाज़ इस डिवाइस में नहीं है, इसलिए जवाब सिर्फ़ लिखा दिख रहा है।',
    fallbackNote: 'इस भाषा में जवाब अभी उपलब्ध नहीं है, इसलिए हिन्दी में दिया गया है।',
    suggestions: ['आज पुणे मंडी में प्याज का भाव क्या है?', 'गेहूँ की फसल में पीला पड़ना क्यों होता है?', 'टमाटर की फसल में कौन सी बीमारी हो सकती है?', 'अगले कुछ दिनों में बारिश होगी क्या?', 'प्रधानमंत्री किसान योजना के बारे में बताइए।']
  },
  en: {
    tagline: 'Your farming companion', hello: 'Namaste, Kisan Mitra! 🌾',
    intro: 'I am here to help with your farming. Ask me about mandi prices, weather and crops.',
    idle: 'Tap to speak', listening: 'Listening...', processing: 'Finding your answer...', speaking: 'Reading the answer...',
    question: 'Your question', placeholder: 'Type here or speak', send: 'Ask', retry: 'Speak again',
    answer: 'Answer', play: 'Play again', stop: 'Stop', again: 'Ask another question', source: 'Source', demo: 'Sample data – not real market prices',
    date: 'Data date', min: 'Minimum', max: 'Maximum', modal: 'Average', perQ: 'per quintal', approx: 'approx. per kg',
    suggested: 'Try asking', history: 'Earlier questions', empty: 'Tap the mic and ask your question.',
    noMic: 'Voice input is not available in this browser. Please use Chrome or Edge, or type below.',
    errors: {
      'not-allowed': 'Microphone is blocked. Click the lock icon in the address bar and allow the microphone.',
      'no-speech': 'No speech heard. Tap the mic and speak clearly.',
      'audio-capture': 'No microphone found. Connect one and try again.',
      network: 'Voice recognition needs internet. Check your connection.',
      'language-not-supported': 'This language is not supported for voice input in this browser. Choose Hindi or English, or type.',
      NETWORK: 'Could not reach the server. Start the backend and try again.',
      default: 'Something went wrong. Please try again.'
    },
    noVoice: 'No voice for this language on this device, so the answer is shown as text only.',
    fallbackNote: 'Answers are not available in this language yet, so Hindi is used.',
    suggestions: ['What is the onion price in Pune mandi today?', 'Why do wheat leaves turn yellow?', 'What disease can affect tomato crops?', 'Will it rain in the next few days?', 'Tell me about PM Kisan Yojana.']
  }
};
