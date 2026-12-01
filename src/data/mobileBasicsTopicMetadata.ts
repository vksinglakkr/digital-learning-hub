/**
 * Mobile Basics & Smart Features Topic Metadata
 * Category ID / Slug: smart-work ("मोबाइल की स्मार्ट दुनिया")
 * SmartClass Part 2 Batch 4B: 66 infographics -> 35 published topics across 5 learning sections
 */

export type MobileBasicsSectionGroup =
  | 'phone-basics-settings'
  | 'whatsapp-connectivity'
  | 'google-tools-browser'
  | 'voice-ai-tools'
  | 'battery-phone-care'

export interface MobileBasicsTopicMetadata {
  badge: string
  topicTitle: string
  subtitle: string
  infographicNums: string
  summary: string
  keyLearnings: string[]
  practiceTitle: string
  practiceTask: string
  safetyNote?: string
  sectionGroup: MobileBasicsSectionGroup
  isPrintableWorksheet?: boolean
  aspectOverrides?: Record<string, 'square' | 'landscape'>
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

export const MOBILE_BASICS_TOPIC_METADATA: Record<string, MobileBasicsTopicMetadata> = {

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 1 — फोन की शुरुआत और जरूरी सेटिंग्स (7 topics, 14 images)
  // ───────────────────────────────────────────────────────────────────────────

  'mobile-smart-life-roadmap': {
    badge: 'सचित्र रोडमैप',
    topicTitle: 'स्मार्ट जीवन गाइड — शुरुआत और विषय सूची',
    subtitle: 'वरिष्ठ नागरिकों के लिए सरल डिजिटल गाइड का परिचय और पूरी विषय सूची',
    infographicNums: '#1, #2',
    summary: 'यह 2-भाग की शुरुआत आपको बताती है कि बिना डर और बिना तकनीकी उलझन के स्मार्टफोन को रोज़मर्रा का मददगार साथी कैसे बनाया जाए — और कौन-कौन से मुख्य विषय आगे सीखने हैं।',
    keyLearnings: [
      'स्मार्टफोन सीखना किसी परीक्षा जैसा नहीं है; रोज़ एक छोटा फीचर अभ्यास करने से आत्मविश्वास आता है।',
      'इस गाइड में 6 मुख्य स्तंभ हैं: WhatsApp व संवाद, रोज़मर्रा के भुगतान व सेवाएं, सफर (Maps), फोटो-वीडियो, सुरक्षा और जरूरी सेटिंग्स।',
      'किसी भी आइकन या बटन से घबराएं नहीं — "Back" बटन हमेशा आपको पिछले सुरक्षित स्क्रीन पर ले आता है।'
    ],
    practiceTitle: 'पहला कदम',
    practiceTask: 'विषय सूची को बड़ा करके देखें और तय करें कि इस सप्ताह आप सबसे पहले कौन से 2 कौशल सीखना चाहते हैं।',
    safetyNote: 'किसी भी नई सेटिंग को बदलते समय अनजान पॉप-अप पर "Allow" या "OK" बिना पढ़े न दबाएं।',
    sectionGroup: 'phone-basics-settings',
    nextTopicSlug: 'mobile-essential-apps-glossary',
    nextTopicTitle: 'ज़रूरी ऐप्स और आसान डिजिटल शब्दकोश'
  },

  'mobile-essential-apps-glossary': {
    badge: 'संदर्भ चार्ट',
    topicTitle: 'ज़रूरी ऐप्स और आसान डिजिटल शब्दकोश',
    subtitle: 'रोज़ काम आने वाले ऐप्स की सूची और तकनीकी शब्दों का सरल हिंदी अर्थ',
    infographicNums: '#3, #5',
    summary: 'फोन में पहले से मौजूद या काम के मुख्य ऐप्स (WhatsApp, Chrome, Maps, DigiLocker, UPI, YouTube) की पहचान और Link, OTP, Backup, Cache, PDF जैसे आम शब्दों का सरल अर्थ समझें।',
    keyLearnings: [
      'हर ऐप का काम तय है: संदेश के लिए WhatsApp, इंटरनेट खोलने के लिए Chrome, रास्ते के लिए Maps और सरकारी कागज़ों के लिए DigiLocker।',
      'OTP (One-Time Password) केवल एक बार उपयोग होने वाला गुप्त कोड है — इसे कभी किसी को फोन पर न बताएं।',
      'Link (नीला टेक्स्ट) दबाने पर नया पेज खुलता है, जबकि Cache ऐप की अस्थायी फाइलें होती हैं जिन्हें साफ करने से स्पीड बेहतर होती है।'
    ],
    practiceTitle: 'ऐप पहचान अभ्यास',
    practiceTask: 'अपने फोन की होम स्क्रीन पर Chrome, Play Store, Settings और Camera ऐप्स के आइकन पहचानकर देखें।',
    safetyNote: 'नए ऐप हमेशा केवल Google Play Store (या iPhone पर App Store) से ही इंस्टॉल करें — WhatsApp पर आए APK लिंक से कभी ऐप डाउनलोड न करें।',
    sectionGroup: 'phone-basics-settings',
    prevTopicSlug: 'mobile-smart-life-roadmap',
    prevTopicTitle: 'स्मार्ट जीवन गाइड — शुरुआत और विषय सूची',
    nextTopicSlug: 'mobile-self-assessment-needs',
    nextTopicTitle: 'मेरी डिजिटल ज़रूरत — स्व-जाँच वर्कशीट'
  },

  'mobile-self-assessment-needs': {
    badge: '📝 प्रिंटेबल वर्कशीट',
    topicTitle: 'मेरी डिजिटल ज़रूरत — स्व-जाँच वर्कशीट',
    subtitle: 'अपनी वर्तमान जानकारी पर टिक लगाएं और सीखने की प्राथमिकता तय करें (A4 प्रिंट योग्य)',
    infographicNums: '#12, #13',
    summary: 'ये दोनों अभ्यास शीट अपने आप को परखने के लिए हैं। इनमें आप टिक कर सकते हैं कि आपको कौन से काम आते हैं (जैसे फोटो भेजना, बिल भरना, Brightness सेट करना) और किन 20 कौशलों का अभ्यास अभी बाकी है।',
    keyLearnings: [
      'पहली शीट से अपनी निजी जरूरतें — परिवार से जुड़ना, दवा/राशन, बैंकिंग, सुरक्षा — पहचानें।',
      'दूसरी शीट में 20 रोज़मर्रा की क्षमताओं की जांच करके "आता है / सीखना है" लिखें।',
      'इन्हें कागज़ पर प्रिंट निकालकर पेन से टिक करना या परिवार के किसी सदस्य के साथ बैठकर भरना सबसे असरदार रहता है।'
    ],
    practiceTitle: 'प्रिंट व स्व-आकलन',
    practiceTask: 'नीचे दिए "प्रिंट करें" बटन से दोनों शीट प्रिंट करें (या बड़ा खोलकर कॉपी में लिखें) और आज से पहले 3 कठिन काम चुनें।',
    safetyNote: 'अपनी इस वर्कशीट में कोई भी पासवर्ड, PIN या बैंक खाता नंबर न लिखें।',
    sectionGroup: 'phone-basics-settings',
    isPrintableWorksheet: true,
    prevTopicSlug: 'mobile-essential-apps-glossary',
    prevTopicTitle: 'ज़रूरी ऐप्स और आसान डिजिटल शब्दकोश',
    nextTopicSlug: 'mobile-everyday-faq-basics',
    nextTopicTitle: 'फोन से जुड़े रोज़मर्रा के 10 आसान सवाल'
  },

  'mobile-everyday-faq-basics': {
    badge: 'सवाल-जवाब गाइड',
    topicTitle: 'फोन से जुड़े रोज़मर्रा के 10 आसान सवाल',
    subtitle: 'आवाज़ कम होने, फॉन्ट छोटा दिखने, फोन अटकने और स्टोरेज भरने जैसे आम सवालों के जवाब',
    infographicNums: '#6',
    summary: 'फोन चलाते समय अचानक आवाज़ बंद हो जाना, अक्षर छोटे लगना, ब्राइटनेस कम रहना या नोटिफिकेशन तंग करना — इन 10 आम उलझनों का तुरंत समाधान एक ही चार्ट में पढ़ें।',
    keyLearnings: [
      'अक्षर छोटे लगें तो Settings -> Display -> Font size से अक्षरों का आकार बड़ा कर सकते हैं।',
      'फोन धीमा चले या अटक जाए तो कई बार बस एक बार Restart (Power बटन दबाकर) करने से समस्या ठीक हो जाती है।',
      'अनचाहे रिंगटोन या नोटिफिकेशन रोकने के लिए वॉल्यूम बटन या Settings -> Notifications का उपयोग करें।'
    ],
    practiceTitle: 'त्वरित सुधार अभ्यास',
    practiceTask: 'अपने फोन की Display सेटिंग में जाकर Font size देखें और अपनी आंखों के लिए सबसे आरामदायक आकार चुनें।',
    safetyNote: 'फोन साफ करने वाले फर्जी "Booster / Cleaner" विज्ञापनों वाले ऐप Play Store से डाउनलोड न करें।',
    sectionGroup: 'phone-basics-settings',
    prevTopicSlug: 'mobile-self-assessment-needs',
    prevTopicTitle: 'मेरी डिजिटल ज़रूरत — स्व-जाँच वर्कशीट',
    nextTopicSlug: 'mobile-20-daily-basics',
    nextTopicTitle: 'स्मार्टफोन के 20 सबसे ज़रूरी बेसिक नियंत्रण'
  },

  'mobile-20-daily-basics': {
    badge: '2-भाग गाइड',
    topicTitle: 'स्मार्टफोन के 20 सबसे ज़रूरी बेसिक नियंत्रण',
    subtitle: 'भाग 1 (पहली 10 बातें) और भाग 2 (अगली 10 सेटिंग्स) — ऊपर स्वाइप, वॉल्यूम, फ्लैश व लॉक',
    infographicNums: '#16, #17',
    summary: 'नए या कम अभ्यास वाले उपयोगकर्ताओं के लिए 20 बुनियादी बटन और सेटिंग्स: Notification Shade, Wi-Fi/Mobile Data, Flashlight, Screen Rotation, Ring vs Vibrate, Screen Lock और Display Timeout।',
    keyLearnings: [
      'स्क्रीन के सबसे ऊपर से नीचे स्वाइप करने पर Quick Settings पैनल खुलता है — जहाँ Wi-Fi, टॉर्च, ब्राइटनेस और Airplane मोड तुरंत मिलते हैं।',
      'Auto-rotate बंद रखने से लेटकर पढ़ते समय स्क्रीन बार-बार घूमती नहीं है।',
      'अलग-अलग Android ब्रांड (Samsung, Redmi, Vivo, Motorola) में आइकन का नाम या क्रम थोड़ा अलग हो सकता है, पर काम एक जैसा होता है।'
    ],
    practiceTitle: 'दैनिक अभ्यास',
    practiceTask: 'स्क्रीन के ऊपर से नीचे स्वाइप करें और टॉर्च (Flashlight) जलाकर बुझाएं, फिर Auto-rotate की स्थिति जांचें।',
    safetyNote: 'हमेशा Screen Lock (PIN, Pattern या Fingerprint) चालू रखें ताकि फोन गुम होने पर कोई आपका डेटा न देख पाए।',
    sectionGroup: 'phone-basics-settings',
    prevTopicSlug: 'mobile-everyday-faq-basics',
    prevTopicTitle: 'फोन से जुड़े रोज़मर्रा के 10 आसान सवाल',
    nextTopicSlug: 'mobile-smart-display-gestures',
    nextTopicTitle: 'स्मार्ट डिस्प्ले और आसान जेस्चर सेटिंग्स'
  },

  'mobile-smart-display-gestures': {
    badge: '2-भाग सेटिंग गाइड',
    topicTitle: 'स्मार्ट डिस्प्ले और आसान जेस्चर सेटिंग्स',
    subtitle: 'आंखों की सुरक्षा (Eye Comfort), स्क्रीन टाइमआउट, Double Tap व Raise to Wake जैसे स्मार्ट विकल्प',
    infographicNums: '#18, #19',
    summary: 'फोन को अपनी सुविधा के हिसाब से ढालना सीखें: रात में आंखों पर जोर कम करने वाला Reading Mode/Eye Comfort, डबल-टैप से स्क्रीन जगाना, बिना पावर बटन दबाए लॉक करना और सही Screen Timeout चुनना।',
    keyLearnings: [
      'Screen Timeout को 1 या 2 मिनट रखने से पढ़ते समय स्क्रीन जल्दी-जल्दी बंद नहीं होती।',
      'रात में Eye Comfort / Night Light चालू करने से नीली रोशनी कम होती है और आंखों को आराम मिलता है।',
      'Raise-to-Wake और Double-Tap जैसी सुविधाएं हर फोन में अलग नाम से (जैसे Gestures या Advanced features में) हो सकती हैं और कुछ मॉडल में उपलब्ध न भी हों।'
    ],
    practiceTitle: 'आरामदायक सेटिंग चुनें',
    practiceTask: 'Settings -> Display में जाकर Screen Timeout और Eye Comfort (या Night Light) विकल्प खोजकर देखें।',
    safetyNote: 'Screen Timeout बहुत लंबा (जैसे 10–30 मिनट) न रखें; टेबल पर छूटने पर इससे बैटरी भी खर्च होती है और गोपनीयता भी कम होती है।',
    sectionGroup: 'phone-basics-settings',
    prevTopicSlug: 'mobile-20-daily-basics',
    prevTopicTitle: 'स्मार्टफोन के 20 सबसे ज़रूरी बेसिक नियंत्रण',
    nextTopicSlug: 'mobile-digital-wellbeing',
    nextTopicTitle: 'डिजिटल संतुलन: स्क्रीन समय देखें और विजेट लगाएं'
  },

  'mobile-digital-wellbeing': {
    badge: '3-भाग श्रृंखला',
    topicTitle: 'डिजिटल संतुलन: स्क्रीन समय देखें और विजेट लगाएं',
    subtitle: 'Digital Wellbeing डैशबोर्ड, होम स्क्रीन 2x2 विजेट सेटअप और ऐप टाइमर का सही उपयोग',
    infographicNums: '#26, #27, #28',
    summary: 'अक्सर हमें लगता है कि हमने बस 10 मिनट फोन देखा, पर घंटे बीत जाते हैं। इन 3 सचित्र पाठों में सीखें: (1) स्क्रीन टाइम की हकीकत, (2) होम स्क्रीन पर Screen Time 2x2 विजेट लगाना और (3) Dashboard से App Timer व Bedtime Mode सेट करना।',
    keyLearnings: [
      'Settings -> Digital Wellbeing & parental controls में पूरे दिन का कुल स्क्रीन समय और हर ऐप का विवरण दिखता है।',
      'होम स्क्रीन पर खाली जगह दबाकर रखने (Long Press) -> Widgets में जाकर Screen Time विजेट (2x2) लगा सकते हैं (कुछ फोन मॉडल में यह अलग दिख सकता है)।',
      'YouTube या Facebook जैसे ऐप्स पर दैनिक App Timer लगाकर अनावश्यक स्क्रॉलिंग को आसानी से रोका जा सकता है।'
    ],
    practiceTitle: 'डैशबोर्ड जांचें',
    practiceTask: 'अपने फोन की Settings में Digital Wellbeing खोलें और देखें कि आज सबसे ज्यादा समय किन 3 ऐप्स पर बीता है।',
    safetyNote: 'Digital Wellbeing केवल आपका समय दिखाने और सीमा तय करने का टूल है; जरूरत पड़ने पर आप App Timer को वापस हटा या बढ़ा भी सकते हैं।',
    sectionGroup: 'phone-basics-settings',
    prevTopicSlug: 'mobile-smart-display-gestures',
    prevTopicTitle: 'स्मार्ट डिस्प्ले और आसान जेस्चर सेटिंग्स',
    nextTopicSlug: 'mobile-whatsapp-daily-essentials',
    nextTopicTitle: 'WhatsApp के 10 रोज़मर्रा के उपयोगी फीचर्स'
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 2 — WhatsApp, संदेश, Hotspot और ब्लूटूथ (8 topics, 16 images)
  // ───────────────────────────────────────────────────────────────────────────

  'mobile-whatsapp-daily-essentials': {
    badge: '2-भाग WhatsApp गाइड',
    topicTitle: 'WhatsApp के 10 रोज़मर्रा के उपयोगी फीचर्स',
    subtitle: 'साधारण सवाल-जवाब और बोलकर लिखने, चैट पिन, लोकेशन व जरूरी 10 फीचर्स',
    infographicNums: '#7, #94',
    summary: 'WhatsApp सिर्फ गुड मॉर्निंग भेजने तक सीमित नहीं है। जानें: परिवार के जरूरी चैट को ऊपर Pin करना, Starred Messages में जरूरी पते संभालना, Live Location भेजना, फॉन्ट बड़ा करना और बार-बार उठने वाले सवालों के जवाब।',
    keyLearnings: [
      'किसी भी जरूरी चैट (जैसे परिवार ग्रुप या डॉक्टर) को दबाकर रखकर "Pin" करने से वह हमेशा सबसे ऊपर रहता है।',
      'जरूरी मैसेज (जैसे बैंक पता, टिकट, डॉक्टर का समय) पर दबाकर "Star (⭐)" लगाने से बाद में तुरंत ढूंढा जा सकता है।',
      'फोटो भेजते समय "HD" विकल्प चुनकर और डॉक्यूमेंट के रूप में (Document) भेजकर साफ तस्वीर भेजी जा सकती है।'
    ],
    practiceTitle: 'चैट व्यवस्थित करें',
    practiceTask: 'अपनी सबसे जरूरी चैट को Pin करें और किसी एक पुराने जरूरी संदेश पर Star (⭐) लगाकर देखें।',
    safetyNote: 'अनजान नंबर से आई फोटो, लॉटरी संदेश या ".apk" फाइल को कभी डाउनलोड या फॉरवर्ड न करें।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-digital-wellbeing',
    prevTopicTitle: 'डिजिटल संतुलन: स्क्रीन समय देखें और विजेट लगाएं',
    nextTopicSlug: 'mobile-whatsapp-status-sharing',
    nextTopicTitle: 'WhatsApp Status को रिशेयर करने योग्य बनाना'
  },

  'mobile-whatsapp-status-sharing': {
    badge: 'गाइड',
    topicTitle: 'WhatsApp Status को रिशेयर करने योग्य बनाना',
    subtitle: 'अन्य लोगों को अपना Status आगे शेयर करने की अनुमति कैसे दें (कहानी + स्टेप्स)',
    infographicNums: '#95, #96',
    summary: 'जब आप कोई खास पारिवारिक फोटो या महत्वपूर्ण सूचना Status पर लगाते हैं, तो कई बार परिचित उसे अपने Status पर फिर से शेयर करना चाहते हैं। जानें Status लगाते समय "Share my status updates" विकल्प कैसे चालू या बंद रखें।',
    keyLearnings: [
      'Status बनाते समय ऊपर दाईं ओर Status Privacy / Settings आइकन से "Allow resharing" (या Share my status updates) विकल्प दिख सकता है।',
      'यह विकल्प केवल उन्हीं स्टेटस और WhatsApp संस्करणों में उपलब्ध होता है जहाँ नया Status Share फीचर सक्रिय हो।',
      'अगर आप चाहते हैं कि आपकी फोटो केवल गिने-चुने लोग ही देखें, तो "My contacts except..." या "Only share with..." का चुनाव करें।'
    ],
    practiceTitle: 'Status Privacy जांचें',
    practiceTask: 'WhatsApp के Updates टैब में जाएं और तीन बिंदुओं -> Status privacy खोलकर देखें कि अभी आपका Status किसे दिखता है।',
    safetyNote: 'निजी दस्तावेज़, बोर्डिंग पास, घर की चाबी या बच्चों की निजी जानकारी Status पर लगाने और Reshare चालू रखने से बचें।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-whatsapp-daily-essentials',
    prevTopicTitle: 'WhatsApp के 10 रोज़मर्रा के उपयोगी फीचर्स',
    nextTopicSlug: 'mobile-whatsapp-voice-transcripts',
    nextTopicTitle: 'WhatsApp वॉइस मैसेज को पढ़कर समझना (Transcripts)'
  },

  'mobile-whatsapp-voice-transcripts': {
    badge: 'सचित्र टिप',
    topicTitle: 'WhatsApp वॉइस मैसेज को पढ़कर समझना (Transcripts)',
    subtitle: 'भीड़ या मीटिंग में बिना आवाज़ सुने वॉइस नोट को टेक्स्ट में बदलना',
    infographicNums: '#97',
    summary: 'जब आप किसी मीटिंग, मंदिर या शांत जगह पर हों और कोई लंबा ऑडियो मैसेज भेजे, तो Voice Message Transcripts की मदद से उसे लिखा हुआ पढ़ा जा सकता है।',
    keyLearnings: [
      'WhatsApp Settings -> Chats -> Voice message transcripts में जाकर इस सुविधा को चालू किया जा सकता है।',
      'चालू होने पर वॉइस मैसेज के नीचे छोटा लिखा हुआ पाठ (Transcript) दिखता है (लंबे दबाकर "Transcribe" भी कर सकते हैं)।',
      'ध्यान दें: यह सुविधा ऐप वर्जन, फोन मॉडल और चुनी गई भाषा (जैसे English या चुनिंदा समर्थित भाषाएं) पर निर्भर करती है; सभी फोन में अभी उपलब्ध न भी हो।'
    ],
    practiceTitle: 'सेटिंग्स जांचें',
    practiceTask: 'WhatsApp खोलें -> Settings -> Chats में देखें कि आपके फोन में "Voice message transcripts" विकल्प मौजूद है या नहीं।',
    safetyNote: 'यदि Play Store में आपका WhatsApp बहुत पुराना है, तो पहले उसे आधिकारिक Play Store से Update कर लें।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-whatsapp-status-sharing',
    prevTopicTitle: 'WhatsApp Status को रिशेयर करने योग्य बनाना',
    nextTopicSlug: 'mobile-whatsapp-storage-cleanup',
    nextTopicTitle: 'WhatsApp स्टोरेज सफाई: अनावश्यक फाइलें हटाना'
  },

  'mobile-whatsapp-storage-cleanup': {
    badge: 'मेमोरी सफाई गाइड',
    topicTitle: 'WhatsApp स्टोरेज सफाई: अनावश्यक फाइलें हटाना',
    subtitle: 'अच्छी चैट रखे बिना ही फॉरवर्ड वीडियो व पुरानी बड़ी फाइलें सुरक्षित कैसे साफ करें',
    infographicNums: '#99',
    summary: 'ग्रुप्स में आने वाले गुड मॉर्निंग वीडियो और बड़े फॉरवर्ड जल्दी ही फोन की मेमोरी भर देते हैं। Manage Storage टूल से बिना जरूरी फोटो खोए फालतू डेटा हटाने का आसान तरीका सीखें।',
    keyLearnings: [
      'WhatsApp Settings -> Storage and data -> Manage storage खोलने पर साफ दिखता है कि कौन सी फाइलें 5 MB से बड़ी हैं या कई बार फॉरवर्ड की गई हैं।',
      'यहां से बड़ी वीडियो और फॉरवर्डेड फाइलें देखकर एक साथ टिक करके Delete की जा सकती हैं।',
      'अनावश्यक डाउनलोड रोकने के लिए "Media auto-download" में मोबाइल डेटा पर वीडियो डाउनलोड बंद रखें।'
    ],
    practiceTitle: 'स्टोरेज जांचें',
    practiceTask: 'Settings -> Storage and data -> Manage storage खोलें और "Larger than 5 MB" सूची देखें (केवल उन्हीं फाइलों को हटाएं जिनकी अब जरूरत नहीं है)।',
    safetyNote: 'कुछ भी डिलीट करने से पहले जांच लें कि उसमें कोई जरूरी बिल, मेडिकल रिपोर्ट या पारिवारिक याद वाली फोटो शामिल न हो; जरूरत हो तो पहले Google Photos में बैकअप जांचें।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-whatsapp-voice-transcripts',
    prevTopicTitle: 'WhatsApp वॉइस मैसेज को पढ़कर समझना (Transcripts)',
    nextTopicSlug: 'mobile-sms-header-safety',
    nextTopicTitle: 'SMS की सही पहचान और अनचाहे संदेश हटाना'
  },

  'mobile-sms-header-safety': {
    badge: 'गाइड',
    topicTitle: 'SMS की सही पहचान और अनचाहे संदेश हटाना',
    subtitle: 'बैंक/सेवा SMS के अंतिम अक्षर (-S, -G, -T, -P) समझना और Swipe से इनबॉक्स साफ रखना',
    infographicNums: '#60',
    summary: 'Google Messages ऐप में रोज़ आने वाले बेकार प्रचार संदेशों से जरूरी OTP व बैंक अलर्ट ढूंढना मुश्किल हो जाता है। TRAI के हेडर कोड (-S/-T/-P/-G) पहचानना और स्वाइप सेटिंग से कचरा साफ रखना सीखें।',
    keyLearnings: [
      'सरकारी या अधिकृत संदेशों के हेडर के अंत में खास कोड दिख सकते हैं (जैसे लेनदेन/सेवा, सरकारी या प्रचार संदेश के लिए — जैसे -S, -G, -T, -P)।',
      'Messages ऐप में Archive/Delete के लिए Swipe actions सेट करके एक स्वाइप में फालतू विज्ञापन संदेश हटाए जा सकते हैं।',
      'केवल हेडर देखकर भरोसा न करें — यदि किसी SMS में खाता बंद होने, KYC या बिजली कटने की धमकी के साथ अनजान लिंक हो, तो उस पर कभी क्लिक न करें।'
    ],
    practiceTitle: 'SMS इनबॉक्स देखें',
    practiceTask: 'अपना SMS (Messages) ऐप खोलें और पिछले 5 संदेशों के ऊपर लिखे 6-अक्षर और अंतिम कोड ध्यान से देखें।',
    safetyNote: 'निजी 10-अंकों वाले मोबाइल नंबर से आने वाले "बैंक खाता बंद / इनाम" संदेशों में दिए लिंक और नंबर पूरी तरह फर्जी हो सकते हैं — तुरंत डिलीट व रिपोर्ट करें।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-whatsapp-storage-cleanup',
    prevTopicTitle: 'WhatsApp स्टोरेज सफाई: अनावश्यक फाइलें हटाना',
    nextTopicSlug: 'mobile-bluetooth-speaker-pairing',
    nextTopicTitle: 'ब्लूटूथ और बड़े स्पीकर से फोन जोड़ना'
  },

  'mobile-bluetooth-speaker-pairing': {
    badge: '2-भाग कनेक्शन गाइड',
    topicTitle: 'ब्लूटूथ और बड़े स्पीकर से फोन जोड़ना',
    subtitle: 'पहली बार ब्लूटूथ स्पीकर या ईयरबड पेयर करना और बड़े होम स्पीकर (Bluetooth / AUX तार) से जोड़ना',
    infographicNums: '#23, #24',
    summary: 'भजन, संगीत, योगा या वीडियो की आवाज़ स्पष्ट सुनने के लिए फोन को छोटे ब्लूटूथ स्पीकर या बड़े होम थिएटर/पार्टी स्पीकर से जोड़ने का पूरा चरण-दर-चरण तरीका सीखें।',
    keyLearnings: [
      'दोनों उपकरण पास रखें, स्पीकर का Bluetooth / Pairing मोड चालू करें, और फोन की Bluetooth सेटिंग में "Pair new device" दबाएं।',
      'कदमों की स्पष्टता (ब्लूटूथ पेयरिंग चित्र में कदम 6 के बाद टाइपिंग त्रुटि से "8" व फिर "7" छपा है): सही क्रम है — स्पीकर का नाम चुनें -> जरूरत पड़ने पर PIN (जैसे 0000 या 1234) या Pair दबाएं -> "Connected" दिखने पर आवाज़ चलाएं।',
      'बड़े स्पीकर (बड़े स्पीकर वाले चित्र में कदम 5 दो बार छपा है): ब्लूटूथ न जुड़ने पर 3.5mm AUX या RCA तार का विकल्प भी बहुत साफ व भरोसेमंद होता है; काम पूरा होने पर बैटरी बचाने के लिए फोन का Bluetooth बंद करना अच्छा रहता है।'
    ],
    practiceTitle: 'स्पीकर जोड़ने का अभ्यास',
    practiceTask: 'घर में उपलब्ध किसी भी ब्लूटूथ स्पीकर या वायरलेस हेडफोन को ऑन करके फोन की Bluetooth सूची में उसका नाम खोजें।',
    safetyNote: 'किसी अनजान व्यक्ति के नाम वाली Pairing Request को स्वीकार न करें। विशेष सूचना: पहले ब्लूटूथ गाइड चित्र के निचले हिस्से में संपादक का पुराना व्हाट्सएप नंबर प्रदर्शित है — उसे वेबसाइट से बाहर साझा करने से पहले शिक्षक अनुमति आवश्यक है।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-sms-header-safety',
    prevTopicTitle: 'SMS की सही पहचान और अनचाहे संदेश हटाना',
    nextTopicSlug: 'mobile-hotspot-setup-guide',
    nextTopicTitle: 'Mobile Hotspot: दूसरे डिवाइस पर इंटरनेट चलाना'
  },

  'mobile-hotspot-setup-guide': {
    badge: '4-भाग संपूर्ण सेटअप',
    topicTitle: 'Mobile Hotspot: दूसरे डिवाइस पर इंटरनेट चलाना',
    subtitle: 'जरूरत की स्थिति, विकल्प समझना, फोन में Hotspot चालू करना और लैपटॉप/दूसरे फोन को जोड़ना',
    infographicNums: '#49, #50, #51, #52',
    summary: 'जब घर का ब्रॉडबैंड बंद हो या यात्रा के दौरान लैपटॉप व टैबलेट में इंटरनेट चाहिए, तब अपने फोन को छोटा Wi-Fi राउटर कैसे बनाएं — इस 4-भाग के सचित्र कोर्स में हर क्लिक दिखाया गया है।',
    keyLearnings: [
      'भाग 1–2: मोबाइल डेटा से Hotspot बनाना सबसे तेज और आसान उपाय है (बशर्ते फोन में सक्रिय डेटा प्लान हो)।',
      'भाग 3: Settings -> Network & internet / Connections -> Hotspot & tethering -> Wi-Fi Hotspot में जाकर नेटवर्क नाम और मजबूत पासवर्ड सेट करें।',
      'भाग 4: लैपटॉप या दूसरे फोन के Wi-Fi में अपना Hotspot नाम चुनें और पासवर्ड डालकर इंटरनेट से जुड़ें (फोन ब्रांड के अनुसार सेटिंग नाम थोड़े अलग हो सकते हैं)।'
    ],
    practiceTitle: 'सुरक्षित Hotspot पासवर्ड जांच',
    practiceTask: 'अपने फोन की Hotspot सेटिंग खोलकर देखें कि पासवर्ड मजबूत (कम से कम 8 अक्षर+अंक) है या नहीं।',
    safetyNote: 'कभी भी "No Password / Open Hotspot" न रखें, वरना आसपास के अनजान लोग आपका सारा मोबाइल डेटा और इंटरनेट दुरुपयोग कर सकते हैं।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-bluetooth-speaker-pairing',
    prevTopicTitle: 'ब्लूटूथ और बड़े स्पीकर से फोन जोड़ना',
    nextTopicSlug: 'mobile-hotspot-safety-reference',
    nextTopicTitle: 'Hotspot सुरक्षा नियम और क्विक संदर्भ कार्ड'
  },

  'mobile-hotspot-safety-reference': {
    badge: '3-भाग सुरक्षा व सार',
    topicTitle: 'Hotspot सुरक्षा नियम और क्विक संदर्भ कार्ड',
    subtitle: 'सुरक्षा व डेटा खपत के नियम, मुख्य सार और वन-पेज संदर्भ शीट',
    infographicNums: '#53, #54, #55',
    summary: 'Hotspot चलाने के बाद अक्सर डेटा जल्दी खत्म हो जाता है या फोन गर्म होने लगता है। भाग 5, 6 और 7 में सीखें सुरक्षित उपयोग के नियम, One-Time Data Limit सेट करना और पूरी Hotspot प्रक्रिया का 1-पेज चार्ट।',
    keyLearnings: [
      'काम पूरा होते ही तुरंत Hotspot को OFF करें — वरना बैटरी और मोबाइल डेटा लगातार खर्च होते रहते हैं।',
      'Hotspot में कम से कम WPA2 / WPA3 सुरक्षा और अनजान डिवाइस को रोकने के लिए मजबूत पासवर्ड रखें; One-time data limit (जैसे 500 MB) लगाना भी समझदारी है।',
      'सार्वजनिक या फ्री Hotspot की जगह अपने भरोसेमंद फोन के Hotspot से बैंकिंग करना अधिक सुरक्षित माना जाता है।'
    ],
    practiceTitle: 'डेटा सीमा जांचें',
    practiceTask: 'अपनी Hotspot सेटिंग में देखें कि क्या One-time data limit या Auto turn-off (जब कोई डिवाइस न जुड़ा हो) विकल्प मौजूद है।',
    safetyNote: 'सार्वजनिक जगहों पर अपना Hotspot पासवर्ड केवल विश्वसनीय परिवारजन को ही दें। विशेष सूचना: अंतिम दो Hotspot संदर्भ चित्र के निचले हिस्से में संपादक का संपर्क नंबर छपा है (पब्लिश करने से पहले ध्यान रखें)।',
    sectionGroup: 'whatsapp-connectivity',
    prevTopicSlug: 'mobile-hotspot-setup-guide',
    prevTopicTitle: 'Mobile Hotspot: दूसरे डिवाइस पर इंटरनेट चलाना',
    nextTopicSlug: 'mobile-internet-google-faq',
    nextTopicTitle: 'इंटरनेट, Google और वेबसाइट के आम सवाल'
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 3 — Google टूल्स, ब्राउज़र, Lens और YouTube (10 topics, 19 images)
  // ───────────────────────────────────────────────────────────────────────────

  'mobile-internet-google-faq': {
    badge: 'FAQ संदर्भ चार्ट',
    topicTitle: 'इंटरनेट, Google और वेबसाइट के आम सवाल',
    subtitle: 'ब्राउज़र क्या है, सुरक्षित वेबसाइट (.gov.in / https) कैसे पहचानें और पॉप-अप से कैसे बचें',
    infographicNums: '#9',
    summary: 'Google सर्च करने, किसी वेबसाइट को दोबारा खोलने, बुकमार्क सेव करने और नकली इनाम पॉप-अप से बचने के 10 बुनियादी सवालों का सरल हिंदी समाधान।',
    keyLearnings: [
      'इंटरनेट चलाने वाला ऐप ब्राउज़र (जैसे Chrome, Edge या Firefox) है, और उसमें खुलने वाले पन्ने वेबसाइट कहलाते हैं।',
      'जरूरी वेबसाइटों (जैसे बैंक या बिजली बोर्ड) को तीन बिंदुओं -> Star (Bookmark) से सेव कर लेने पर अगली बार गलत वेबसाइट पर जाने का खतरा नहीं रहता।',
      'किसी वेबसाइट पर "आपका फोन हैक हो गया" या "इनाम जीता" जैसे अचानक पॉप-अप दिखें तो तुरंत वह टैब बंद (×) कर दें।'
    ],
    practiceTitle: 'बुकमार्क बनाएं',
    practiceTask: 'अपने ब्राउज़र में Digital Learning Hub या कोई एक सरकारी पोर्टल (.gov.in) खोलें और ऊपर Star आइकन दबाकर Bookmark सेव करके देखें।',
    safetyNote: 'बैंकिंग या फॉर्म भरते समय हमेशा ऊपर के Address Bar में पूरा वेबसाइट पता ध्यान से जांचें।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-hotspot-safety-reference',
    prevTopicTitle: 'Hotspot सुरक्षा नियम और क्विक संदर्भ कार्ड',
    nextTopicSlug: 'mobile-google-vs-chrome-basics',
    nextTopicTitle: 'Google बनाम Chrome: अंतर व ब्राउज़र बनाम सर्च इंजन'
  },

  'mobile-google-vs-chrome-basics': {
    badge: 'सचित्र तुलना',
    topicTitle: 'Google बनाम Chrome: अंतर व ब्राउज़र बनाम सर्च इंजन',
    subtitle: 'सवाल की शुरुआत, Search Engine vs Browser का फर्क और प्रमुख विकल्पों की तुलना',
    infographicNums: '#41, #42, #47',
    summary: 'बहुत से लोग "Google" और "Chrome" दोनों को एक ही समझ लेते हैं। जानिए सर्च इंजन (जैसे Google, Bing, DuckDuckGo — जानकारी ढूंढने वाला) और ब्राउज़र (जैसे Chrome, Edge, Firefox, Brave — वेबसाइट खोलने वाला वाहन) में क्या अंतर है।',
    keyLearnings: [
      'ब्राउज़र (Chrome, Edge, Firefox, Safari आदि) वह दरवाज़ा या गाड़ी है जो इंटरनेट खोलती है; सर्च इंजन (Google, Bing आदि) उस गाड़ी का गाइड है जो वेबसाइट ढूंढता है।',
      'Google ऐप में सर्च करने के बाद पेज अक्सर अंदरूनी प्रीव्यू में खुलता है, जहाँ बार-बार सर्च करने पर पहले पढ़ा पेज गायब हो सकता है।',
      'Chrome के अलावा Microsoft Edge, Firefox और Brave भी बेहतरीन सुरक्षित ब्राउज़र हैं — मुख्य नियम यह है कि वेबसाइट या फॉर्म के लिए सीधे ब्राउज़र का इस्तेमाल करें।'
    ],
    practiceTitle: 'दुकान/आइकन तुलना',
    practiceTask: 'अपने फोन पर रंग-बिरंगा गोल Chrome आइकन और चौकोर/गोल Google सर्च बार दोनों को देखें और Chrome में एक नई टैब (Tab) खोलकर देखें।',
    safetyNote: 'दोनों ही आधिकारिक ऐप सुरक्षित हैं; बस ध्यान रखें कि फॉर्म भरने या डाउनलोड करने के समय आपका पसंदीदा ब्राउज़र (जैसे Chrome या Edge) खुला हो।',
    sectionGroup: 'google-tools-browser',
    aspectOverrides: {
      'mobile-google-vs-chrome-question-card.png': 'square',
      'mobile-search-engines-vs-browsers-comparison.png': 'landscape'
    },
    prevTopicSlug: 'mobile-internet-google-faq',
    prevTopicTitle: 'इंटरनेट, Google और वेबसाइट के आम सवाल',
    nextTopicSlug: 'mobile-google-vs-chrome-practice',
    nextTopicTitle: 'असली अभ्यास: पोर्टल, मौसम व 4-स्टेप डेमो'
  },

  'mobile-google-vs-chrome-practice': {
    badge: '3-भाग लाइव अभ्यास',
    topicTitle: 'असली अभ्यास: पोर्टल, मौसम व 4-स्टेप डेमो',
    subtitle: 'कुरुक्षेत्र पोर्टल, मौसम की जानकारी और एक साथ कई टैब संभालने का 4-चरण प्रदर्शन',
    infographicNums: '#43, #44, #48',
    summary: 'Google ऐप और Chrome ब्राउज़र का फर्क असली उदाहरणों से समझें: सरकारी वेबसाइट खोजना, मौसम देखना, और ब्राउज़र में 2–3 टैब (Tabs) खुले रखकर एक पेज से दूसरे पेज पर आसानी से जाना।',
    keyLearnings: [
      'जब आप Chrome ब्राउज़र में कुरुक्षेत्र पोर्टल या सरकारी फॉर्म खोलते हैं, तो "+ New Tab" से दूसरी टैब में कुछ और भी खोज सकते हैं — पिछला पेज सुरक्षित बना रहता है।',
      'ब्राउज़र में पेज डाउनलोड करना, बैक जाकर तुलना करना और History से पुराना पेज वापस पाना बहुत आसान होता है।',
      'केवल झटपट मौसम, क्रिकेट स्कोर या किसी शब्द का अर्थ देखना हो, तो होम स्क्रीन का Google सर्च बार तुरंत जवाब दे देता है।'
    ],
    practiceTitle: 'दो-टैब अभ्यास',
    practiceTask: 'Chrome खोलें -> पहले टैब में अपने शहर का मौसम खोजें -> ऊपर बने चौकोर बॉक्स (Tabs बटन) पर दबाकर "+" से नया टैब खोलें और दोनों के बीच बदलकर देखें।',
    safetyNote: 'ब्राउज़र में काम खत्म होने पर बैंक या निजी पोर्टल से "Log Out" अवश्य करें।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-google-vs-chrome-basics',
    prevTopicTitle: 'Google बनाम Chrome: अंतर व ब्राउज़र बनाम सर्च इंजन',
    nextTopicSlug: 'mobile-always-chrome-golden-rule',
    nextTopicTitle: 'गोल्डन रूल: ब्राउज़र कब और क्यों बेहतर है'
  },

  'mobile-always-chrome-golden-rule': {
    badge: '2-भाग निष्कर्ष',
    topicTitle: 'गोल्डन रूल: ब्राउज़र कब और क्यों बेहतर है',
    subtitle: 'काम के हिसाब से सही ऐप चुनने का आसान नियम और 20-सेकंड निर्णय चार्ट',
    infographicNums: '#45, #46',
    summary: 'सारांश में समझें: रोज़ के फॉर्म, टिकट बुकिंग, PDF डाउनलोड और कई वेबसाइटों पर काम के लिए हमेशा Chrome (या अपना कोई भरोसेमंद ब्राउज़र जैसे Edge/Firefox) खोलें; जबकि झटपट तथ्य देखने के लिए Google सर्च ठीक है। (गोल्डन रूल पोस्टर में "FINAL CONCLUSION" की वर्तनी में हल्की छपाई त्रुटि है।)',
    keyLearnings: [
      'फॉर्म भरने, पेमेंट करने, सरकारी पोर्टल या एकाधिक टैब (Multi-Tab) के लिए हमेशा पूरा ब्राउज़र (जैसे Chrome, Edge या Firefox) चुनें।',
      'केवल एक-लाइन जवाब (जैसे आज की तारीख, शब्द का अर्थ या मौसम) देखने के लिए Google ऐप तेज़ पड़ता है।',
      'ब्राउज़र का सबसे बड़ा फायदा: पिछला खुला पेज बंद नहीं होता, फाइल डाउनलोड साफ दिखते हैं और पासवर्ड/बुकमार्क व्यवस्थित रहते हैं।'
    ],
    practiceTitle: 'आदत डालें',
    practiceTask: 'अगली बार जब भी कोई वेबसाइट लिंक WhatsApp पर आए या सरकारी काम करना हो, तो सीधे Chrome ब्राउज़र का आइकन खोलकर शुरुआत करें।',
    safetyNote: 'किसी भी ब्राउज़र में काम पूरा होने पर अनचाहे संदिग्ध टैब को (×) दबाकर बंद कर दें।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-google-vs-chrome-practice',
    prevTopicTitle: 'असली अभ्यास: पोर्टल, मौसम व 4-स्टेप डेमो',
    nextTopicSlug: 'mobile-google-lens-visual-search',
    nextTopicTitle: 'Google Lens: कैमरे से पहचान, अनुवाद और खोज'
  },

  'mobile-google-lens-visual-search': {
    badge: '3-भाग दृश्य गाइड',
    topicTitle: 'Google Lens: कैमरे से पहचान, अनुवाद और खोज',
    subtitle: 'फोटो से चीज़ें पहचानना, फोन में Lens कहाँ मिलता है और इस्तेमाल के 3 आसान कदम',
    infographicNums: '#20, #21, #22',
    summary: 'अगर किसी पौधे, दवाई, अनजान जगह या अंग्रेजी बोर्ड का नाम व मतलब जानना हो तो टाइप करने की जरूरत नहीं — Google Lens के कैमरे से फोटो खींचते ही जानकारी व हिंदी अनुवाद सामने आ जाता है।',
    keyLearnings: [
      'Google सर्च बार और Google Photos दोनों में कैमरे जैसा छोटा "Google Lens" आइकन मिलता है।',
      'इससे तीन बड़े काम तुरंत होते हैं: (1) अंग्रेजी या दूसरी भाषा का बोर्ड तुरंत हिंदी में पढ़ना (Translate), (2) छपा या हाथ का लिखा टेक्स्ट कॉपी करना, और (3) वस्तु या पौधे का नाम खोजना।',
      'दवा की शीशी या मेडिकल रिपोर्ट देखने पर Lens से जानकारी जरूर लें, पर दवाई हमेशा डॉक्टर की सलाह से ही लें।'
    ],
    practiceTitle: 'अनुवाद अभ्यास',
    practiceTask: 'किराने के किसी डिब्बे या अखबार के अंग्रेजी हिस्से पर Google सर्च बार का कैमरा (Lens) आइकन खोलें और नीचे "Translate" दबाकर हिंदी में पढ़ें।',
    safetyNote: 'अपने आधार कार्ड, पैन कार्ड, बैंक पासबुक या चेकबुक जैसी संवेदनशील निजी सामग्री की फोटो Google Lens सर्च में अपलोड न करें, क्योंकि खोज के लिए तस्वीर सर्वर पर भेजी जाती है।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-always-chrome-golden-rule',
    prevTopicTitle: 'गोल्डन रूल: ब्राउज़र कब और क्यों बेहतर है',
    nextTopicSlug: 'mobile-document-scanning-pdf',
    nextTopicTitle: 'कागज़ स्कैन करके साफ PDF बनाना और भेजना'
  },

  'mobile-document-scanning-pdf': {
    badge: 'दस्तावेज़ गाइड',
    topicTitle: 'कागज़ स्कैन करके साफ PDF बनाना और भेजना',
    subtitle: 'WhatsApp या Google Drive से बिना अलग स्कैनर ऐप के साफ-सुथरा PDF स्कैन तैयार करना',
    infographicNums: '#98',
    summary: 'सरकारी फॉर्म, पेंशन पेपर या बिल भेजने के लिए अब बाहर दुकान जाने या जोखिम भरे स्कैनर ऐप डालने की जरूरत नहीं। Google Drive और WhatsApp के सुरक्षित इन-बिल्ट विकल्प से सीधा और साफ PDF बनाएं।',
    keyLearnings: [
      'Google Drive ऐप में "+" बटन -> "Scan" (कैमरा आइकन) से कागज़ की फोटो अपने-आप सीधी, साफ व क्रॉप होकर PDF बन जाती है।',
      'अधिकतर नए Android फोन पर WhatsApp में पेपर-क्लिप -> Document -> Scan document विकल्प भी उपलब्ध हो सकता है।',
      'अच्छी रोशनी में बिना परछाई के फोटो खींचने से प्रिंट की तरह साफ PDF बनता है।'
    ],
    practiceTitle: 'PDF स्कैन अभ्यास',
    practiceTask: 'अपनी किसी कॉपी या बिजली के बिल को मेज़ पर रखें और Google Drive के "+" -> Scan फीचर से 1-पेज PDF बनाकर देखें।',
    safetyNote: 'दस्तावेज़ भेजने से पहले हमेशा PDF को एक बार खोलकर अक्षरों की स्पष्टता जांच लें और केवल सही व अधिकृत व्यक्ति को ही पहचान पत्र भेजें।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-google-lens-visual-search',
    prevTopicTitle: 'Google Lens: कैमरे से पहचान, अनुवाद और खोज',
    nextTopicSlug: 'mobile-scan-qr-same-phone',
    nextTopicTitle: 'एक ही फोन में आई फोटो से QR स्कैन कैसे करें'
  },

  'mobile-scan-qr-same-phone': {
    badge: 'कहानी + चरण',
    topicTitle: 'एक ही फोन में आई फोटो से QR स्कैन कैसे करें',
    subtitle: 'WhatsApp पर आए QR फोटो को उसी फोन से स्कैन करने का तरीका (दूसरे मोबाइल की जरूरत नहीं)',
    infographicNums: '#117, #118',
    summary: 'कई बार बिजली मिस्त्री, दूध वाले या संस्थान WhatsApp पर पेमेंट का QR कोड भेज देते हैं और हमारे पास स्कैन करने के लिए दूसरा फोन नहीं होता। जानिए Gallery से सीधे QR पढ़ने के आसान चरण।',
    keyLearnings: [
      'पहले WhatsApp में आए QR फोटो को खोलें या स्क्रीनशॉट लेकर फोन की Gallery में सेव करें।',
      'अब अपना UPI ऐप (जैसे GPay, PhonePe, Paytm) खोलें -> "Scan any QR" पर जाएं -> "Upload from Gallery / फोटो चुनें" आइकन दबाकर वही QR फोटो चुनें।',
      'वेबसाइट या वाई-फाई वाले सामान्य QR फोटो के लिए आप उस तस्वीर को Google Photos -> Lens में भी खोल सकते हैं।'
    ],
    practiceTitle: 'Gallery स्कैन देखें',
    practiceTask: 'अपने UPI ऐप में "Scan QR" खोलकर देखें कि स्क्रीन के नीचे या कोने में "Upload from Gallery" का फोटो वाला आइकन कहाँ दिखता है।',
    safetyNote: 'ध्यान रखें: सुरक्षा नियम के तहत गैलरी से QR फोटो चुनकर UPI पेमेंट करने की सीमा ₹2,000 प्रति लेनदेन (NPCI नियम) हो सकती है। UPI PIN डालने से पहले हमेशा स्क्रीन पर आया सही नाम जरूर जांचें!',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-document-scanning-pdf',
    prevTopicTitle: 'कागज़ स्कैन करके साफ PDF बनाना और भेजना',
    nextTopicSlug: 'mobile-handwriting-ocr-copy',
    nextTopicTitle: 'हाथ से लिखे नोट्स को टेक्स्ट में बदलना (OCR)'
  },

  'mobile-handwriting-ocr-copy': {
    badge: 'स्मार्ट ट्रिक',
    topicTitle: 'हाथ से लिखे नोट्स को टेक्स्ट में बदलना (OCR)',
    subtitle: 'डायरी, रसीद या रजिस्टर की हस्तलिखित जानकारी को बिना टाइप किए कॉपी-पेस्ट करना',
    infographicNums: '#125',
    summary: 'अगर किसी ने कॉपी में लंबा पता, फोन नंबर या भजन-रेसिपी हाथ से लिखी है, तो सब कुछ दोबारा टाइप करने में समय लगता है। Google Lens की मदद से साफ लिखावट को डिजिटल टेक्स्ट में बदलें।',
    keyLearnings: [
      'साफ रोशनी में पन्ने की सीधी फोटो लें और Google Lens (या Google Photos में फोटो खोलकर नीचे "Lens / Copy text") चुनें।',
      '"Text" टैब चुनकर नीले सिलेक्शन से जरूरी लाइन चुनें और "Copy text" दबाएं।',
      'अब WhatsApp या Notes में उंगली दबाकर "Paste" कर दें — यह छपे हुए अक्षरों और साफ लिखावट पर सबसे बढ़िया काम करता है।'
    ],
    practiceTitle: 'कॉपी-पेस्ट अभ्यास',
    practiceTask: 'किसी साफ किताब या अपनी डायरी की 3 लाइनों पर Google Lens चलाएं और उन्हें कॉपी करके अपने WhatsApp "You (Message yourself)" चैट में Paste करके देखें।',
    safetyNote: 'टेक्स्ट कॉपी होने के बाद हमेशा फोन नंबर, तारीख और रकम जैसे आंकड़ों को आंख से एक बार जरूर मिला लें — टेढ़ी लिखावट में OCR कभी-कभी 1 अक्षर गलत पढ़ सकता है।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-scan-qr-same-phone',
    prevTopicTitle: 'एक ही फोन में आई फोटो से QR स्कैन कैसे करें',
    nextTopicSlug: 'mobile-smart-screenshots',
    nextTopicTitle: 'स्क्रीनशॉट लेने के 4 सबसे आसान तरीके'
  },

  'mobile-smart-screenshots': {
    badge: 'गाइड',
    topicTitle: 'स्क्रीनशॉट लेने के 4 सबसे आसान तरीके',
    subtitle: 'स्क्रीन की जरूरी जानकारी — बुकिंग रसीद, पता या पेमेंट प्रूफ — 1 सेकंड में सेव करना',
    infographicNums: '#54w, #54cw',
    summary: 'भुगतान रसीद, ट्रेन टिकट नंबर या बैंक जानकारी तुरंत संभालने के लिए स्क्रीनशॉट सबसे काम का तरीका है। सीखें फोन पर स्क्रीनशॉट लेने के 4 तरीके जिनमें कठिन बटन दबाने की जरूरत न हो।',
    keyLearnings: [
      'तरीका 1 (हर Android में आम): Power बटन और आवाज़ कम करने वाला बटन (Volume Down) एक साथ आधा सेकंड दबाकर छोड़ें।',
      'तरीका 2 (जेस्चर — ब्रांड के अनुसार): कई फोन में 3 उंगलियां ऊपर से नीचे सरकाने (3-Finger Swipe) पर तुरंत स्क्रीनशॉट खिंच जाता है।',
      'तरीका 3–4: Quick Settings में "Screenshot" टाइल, Accessibility मेनू, या Assistant को "Take a screenshot" बोलकर भी फोटो ले सकते हैं (मेनू नाम फोन के अनुसार अलग हो सकते हैं)।'
    ],
    practiceTitle: 'आसान तरीका चुनें',
    practiceTask: 'अभी इसी पेज का एक स्क्रीनशॉट लेकर देखें कि आपके फोन में Power + Volume Down या 3-Finger Swipe में से कौन सा तरीका सबसे सरल लगता है।',
    safetyNote: 'स्क्रीनशॉट सीधे Gallery/Screenshots फोल्डर में सेव होते हैं — जब बैंक स्क्रीनशॉट किसी को भेजें तो पहले अनावश्यक निजी डिटेल क्रॉप कर लें।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-handwriting-ocr-copy',
    prevTopicTitle: 'हाथ से लिखे नोट्स को टेक्स्ट में बदलना (OCR)',
    nextTopicSlug: 'mobile-youtube-audio-track',
    nextTopicTitle: 'YouTube वीडियो की भाषा बदलना (Audio Track)'
  },

  'mobile-youtube-audio-track': {
    badge: 'YouTube ट्रिक',
    topicTitle: 'YouTube वीडियो की भाषा बदलना (Audio Track)',
    subtitle: 'अंग्रेजी या अन्य भाषा के समर्थित वीडियो की आवाज़ सेटिंग से हिंदी में सुनना',
    infographicNums: '#70 (#68)',
    summary: 'कई बार बहुत काम का स्वास्थ्य, तकनीक या शैक्षिक वीडियो अंग्रेजी में होता है। सीखें कि वीडियो के ऊपर बने Gear (Settings) आइकन से Audio Track कैसे बदलें ताकि वही वीडियो अपनी भाषा में सुन सकें।',
    keyLearnings: [
      'YouTube वीडियो चलते समय ऊपर दाईं ओर Gear (⚙️ Settings) आइकन दबाएं -> "Audio track" चुनें -> उपलब्ध भाषा (जैसे Hindi) चुनें।',
      'यह विकल्प केवल उन्हीं वीडियो पर दिखता है जिनमें निर्माता या YouTube द्वारा मल्टी-लैंग्वेज ऑडियो ट्रैक जोड़ा गया हो — हर वीडियो में नहीं।',
      'अगर किसी वीडियो में Audio track विकल्प न दिखे, तो आप Gear आइकन -> "Captions (CC)" चालू करके Auto-translate से हिंदी उपशीर्षक पढ़ सकते हैं।'
    ],
    practiceTitle: 'YouTube ऑडियो जांचें',
    practiceTask: 'YouTube में कोई लोकप्रिय अंतरराष्ट्रीय डॉक्यूमेंट्री या टेक चैनल का वीडियो खोलें और Gear (⚙️) आइकन दबाकर देखें कि Audio track / Captions विकल्प कैसा दिखता है।',
    safetyNote: 'YouTube सेटिंग बदलने के लिए किसी अलग ऐप या एक्सटेंशन की जरूरत नहीं होती — सब कुछ सीधे YouTube ऐप के अंदर ही है।',
    sectionGroup: 'google-tools-browser',
    prevTopicSlug: 'mobile-smart-screenshots',
    prevTopicTitle: 'स्क्रीनशॉट लेने के 4 सबसे आसान तरीके',
    nextTopicSlug: 'mobile-voice-assistant-match',
    nextTopicTitle: 'Hey Google Voice Match: बोलकर फोन चलाना'
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 4 — बोलकर काम और स्मार्ट AI सहायता (4 topics, 4 images)
  // ───────────────────────────────────────────────────────────────────────────

  'mobile-voice-assistant-match': {
    badge: 'सेटअप गाइड',
    topicTitle: 'Hey Google Voice Match: बोलकर फोन चलाना',
    subtitle: 'हाथ खाली न होने पर या टाइपिंग से बचने के लिए अपनी आवाज़ पहचान सेट करना',
    infographicNums: '#54e',
    summary: 'रसोई में काम करते समय, सफर में या छोटा कीबोर्ड टाइप करने से बचने के लिए "Hey Google" बोलकर कॉल लगाने, अलार्म सेट करने या मौसम पूछने के लिए Voice Match कैसे सेट करें।',
    keyLearnings: [
      'Google ऐप खोलें -> ऊपर दाईं ओर अपनी प्रोफाइल फोटो -> Settings -> Google Assistant -> Hey Google & Voice Match चुनें।',
      'Voice Match चालू करके अपनी आवाज़ 3–4 बार साफ बोलकर ट्रेन करें ताकि फोन आपकी आवाज़ पहचान सके।',
      'Google ऐप अपडेट और फोन मॉडल के अनुसार विकल्प थोड़े अलग नाम से (जैसे Gemini / Google Assistant settings) दिख सकते हैं।'
    ],
    practiceTitle: 'आवाज़ से अलार्म लगाएं',
    practiceTask: 'Google माइक आइकन दबाकर या Hey Google बोलकर कहें: "Set an alarm for tomorrow at 7 AM" या "आज मौसम कैसा है?"',
    safetyNote: 'Voice Match केवल सरल आदेशों (अलार्म, कॉल, मौसम, संदेश) के लिए रखें — बैंकिंग पेमेंट या लॉकस्क्रीन संवेदनशील कार्यों के लिए पिन/पासवर्ड सुरक्षा बनाए रखें।',
    sectionGroup: 'voice-ai-tools',
    prevTopicSlug: 'mobile-youtube-audio-track',
    prevTopicTitle: 'YouTube वीडियो की भाषा बदलना (Audio Track)',
    nextTopicSlug: 'mobile-ai-smart-search-faq',
    nextTopicTitle: 'AI और स्मार्ट सर्च से जुड़े 10 ज़रूरी सवाल'
  },

  'mobile-ai-smart-search-faq': {
    badge: 'AI सवाल-जवाब चार्ट',
    topicTitle: 'AI और स्मार्ट सर्च से जुड़े 10 ज़रूरी सवाल',
    subtitle: 'AI कैसे काम करता है, क्या सच है, और किन गलतियों व जोखिमों से बचना चाहिए',
    infographicNums: '#10',
    summary: 'आज हर जगह "AI" की चर्चा है। जानिए कि ChatGPT या Gemini जैसा AI असल में एक बहुत समझदार सहायक जैसा है — इससे क्या पूछें, जवाब पर कितना भरोसा करें और अपनी गोपनीयता कैसे सुरक्षित रखें।',
    keyLearnings: [
      'AI से आप सरल हिंदी में सवाल पूछ सकते हैं: किसी कठिन सरकारी पत्र का मतलब समझना, यात्रा प्लान बनाना या संदेश का ड्राफ्ट लिखवाना।',
      'AI कभी-कभी पूरे आत्मविश्वास के साथ पुरानी या गलत तारीख/नियम भी बता सकता है — इसलिए महत्वपूर्ण तथ्य हमेशा आधिकारिक वेबसाइट से मिलान करें।',
      'AI चैट में कभी भी अपना आधार, पैन, बैंक खाता, OTP, पासवर्ड या निजी पारिवारिक विवाद की जानकारी न लिखें।'
    ],
    practiceTitle: 'सरल प्रश्न पूछें',
    practiceTask: 'किसी सुरक्षित AI सहायक से सरल सवाल पूछें — जैसे: "मधुमेह रोगियों के लिए सुबह के 3 हल्के नाश्ते बताओ (सामान्य जानकारी)"।',
    safetyNote: 'दवा, कानूनी विवाद या बड़े निवेश का अंतिम निर्णय कभी केवल AI के जवाब पर न लें; हमेशा डॉक्टर, वकील या बैंक अधिकारी से पुष्टि करें।',
    sectionGroup: 'voice-ai-tools',
    prevTopicSlug: 'mobile-voice-assistant-match',
    prevTopicTitle: 'Hey Google Voice Match: बोलकर फोन चलाना',
    nextTopicSlug: 'mobile-ai-chatgpt-5-tasks',
    nextTopicTitle: 'ChatGPT व AI से रोज़मर्रा के 5 स्मार्ट काम'
  },

  'mobile-ai-chatgpt-5-tasks': {
    badge: 'अमल चार्ट',
    topicTitle: 'ChatGPT व AI से रोज़मर्रा के 5 स्मार्ट काम',
    subtitle: 'अर्जियां लिखना, अनुवाद, कठिन लेख का सार, स्वास्थ्य/यात्रा योजना और रचनात्मक विचार',
    infographicNums: '#164',
    summary: 'ChatGPT या किसी भी आधुनिक AI टूल से वरिष्ठ नागरिक रोज़ के कौन से 5 उपयोगी काम आसानी से करवा सकते हैं — सही उदाहरण प्रॉम्प्ट के साथ समझें।',
    keyLearnings: [
      '1) पत्र व संदेश ड्राफ्ट: बैंक, आरडब्ल्यूए (RWA) या रिश्तेदार के लिए सभ्य हिंदी/अंग्रेजी संदेश लिखवाना।',
      '2) कठिन भाषा का अनुवाद: अंग्रेजी मेडिकल रिपोर्ट के कठिन शब्दों या सरकारी नियम का आसान हिंदी सार समझना।',
      '3) यात्रा व कार्यक्रम योजना, 4) त्योहार शुभकामनाएं और 5) नई तकनीकी बात उदाहरण के साथ सीखना — हमेशा भेजने से पहले लिखा हुआ खुद पढ़ें।'
    ],
    practiceTitle: 'पत्र ड्राफ्ट अभ्यास',
    practiceTask: 'AI से कहें: "सोसायटी सचिव को पार्क की लाइट ठीक कराने के लिए 5 पंक्तियों का विनम्र हिंदी संदेश लिख दो।"',
    safetyNote: 'AI केवल आपका सहायक है; आधिकारिक दस्तावेजों, मेडिकल दवा या वित्तीय कदम से पहले प्रामाणिक स्रोत की जांच अनिवार्य है।',
    sectionGroup: 'voice-ai-tools',
    prevTopicSlug: 'mobile-ai-smart-search-faq',
    prevTopicTitle: 'AI और स्मार्ट सर्च से जुड़े 10 ज़रूरी सवाल',
    nextTopicSlug: 'mobile-ai-readiness-checklist',
    nextTopicTitle: 'AI ज़रूरत और तैयारी चेकलिस्ट (प्रिंट शीट)'
  },

  'mobile-ai-readiness-checklist': {
    badge: '📝 प्रिंटेबल वर्कशीट',
    topicTitle: 'AI ज़रूरत और तैयारी चेकलिस्ट (प्रिंट शीट)',
    subtitle: 'अपनी AI सीखने की ज़रूरत पर निशान लगाएं — अभ्यास व मार्गदर्शन के लिए A4 शीट',
    infographicNums: '#165',
    summary: 'यह अभ्यास वर्कशीट आपको अपने परिवार या कक्षा में यह तय करने में मदद करती है कि आप बोलकर काम, पत्र लेखन, अनुवाद या जानकारी खोजने में से कहाँ से शुरुआत करना चाहते हैं।',
    keyLearnings: [
      'बिना जल्दी किए पहले 1–2 छोटे दैनिक काम चुनें जहाँ आपको सहायता चाहिए (जैसे अंग्रेजी पत्र पढ़ना या यात्रा प्लान)।',
      'परिवार के बच्चों या कक्षा में यह शीट साझा करके साथ अभ्यास करना बहुत सरल होता है।',
      'याद रखें: सही और स्पष्ट सवाल पूछना ही AI से अच्छा जवाब पाने की सबसे बड़ी चाबी है।'
    ],
    practiceTitle: 'शीट प्रिंट व भरें',
    practiceTask: 'नीचे "प्रिंट करें" बटन से शीट का प्रिंट लें (या बड़ा करके देखें) और अपनी प्राथमिकता वाले 3 कामों पर सही का निशान लगाएं।',
    safetyNote: 'AI के प्रति उत्सुकता अच्छी है, लेकिन नकली AI ऐप या "पैसे डबल करने वाले AI बॉट" विज्ञापनों से हमेशा दूर रहें।',
    sectionGroup: 'voice-ai-tools',
    isPrintableWorksheet: true,
    prevTopicSlug: 'mobile-ai-chatgpt-5-tasks',
    prevTopicTitle: 'ChatGPT व AI से रोज़मर्रा के 5 स्मार्ट काम',
    nextTopicSlug: 'mobile-downloads-folder-hygiene',
    nextTopicTitle: 'फोन का Downloads फोल्डर साफ रखना'
  },

  // ───────────────────────────────────────────────────────────────────────────
  // SECTION 5 — बैटरी बचत, चार्जिंग नियम और फोन देखभाल (6 topics, 13 images)
  // ───────────────────────────────────────────────────────────────────────────

  'mobile-downloads-folder-hygiene': {
    badge: 'सफाई गाइड',
    topicTitle: 'फोन का Downloads फोल्डर साफ रखना',
    subtitle: 'बार-बार डाउनलोड हुए पुराने PDF, बिल व अनावश्यक फाइलों को Files ऐप से हटाना',
    infographicNums: '#61',
    summary: 'इंटरनेट या WhatsApp से डाउनलोड किया हर फॉर्म, टिकट और PDF फोन के Downloads फोल्डर में जमा होता रहता है। जानिए "Files by Google" (या My Files) ऐप से इसे साफ करके जगह खाली कैसे करें।',
    keyLearnings: [
      'Google Files (या फोन का Files / My Files ऐप) खोलकर "Downloads" श्रेणी पर टैप करें।',
      'पुराने एक-बार के फॉर्म, दोहराई गई रसीदें या पुराने मेनू चुनकर "Move to Trash / Delete" से जगह खाली करें।',
      'यदि गलती से कोई फाइल हट जाए, तो आमतौर पर वह Trash (Bin) फोल्डर में कुछ दिनों (जैसे 30 दिन) तक सुरक्षित रहती है, जहाँ से वापस लाई जा सकती है।'
    ],
    practiceTitle: 'Downloads जांचें',
    practiceTask: 'अपने फोन में "Files" ऐप खोलें -> Downloads में देखें कि पिछले महीनों की कौन सी बेकार डुप्लीकेट फाइलें सबसे ज्यादा जगह ले रही हैं।',
    safetyNote: 'यदि Downloads में कोई अनजान ".apk" ऐप फाइल दिखे जिसे आपने जानबूझकर नहीं मंगाया, तो उसे बिना खोले तुरंत डिलीट कर दें।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-ai-readiness-checklist',
    prevTopicTitle: 'AI ज़रूरत और तैयारी चेकलिस्ट (प्रिंट शीट)',
    nextTopicSlug: 'mobile-battery-charging-rules',
    nextTopicTitle: 'चार्जिंग का सही नियम: 20% से 80% और रात की सुरक्षा'
  },

  'mobile-battery-charging-rules': {
    badge: 'श्रृंखला',
    topicTitle: 'चार्जिंग का सही नियम: 20% से 80% और रात की सुरक्षा',
    subtitle: 'चार्जिंग की उलझन, 20%–80% का आदर्श नियम और रातभर चार्ज व Overcharge Protection',
    infographicNums: '#29, #30, #31',
    summary: 'क्या फोन को हमेशा 100% तक चार्ज करना जरूरी है या 0% होने देना ठीक है? जानिए 3 भागों में बैटरी सेहत की असल विज्ञान और फोन की स्मार्ट चार्जिंग सुरक्षा सेटिंग्स।',
    keyLearnings: [
      'रोज़मर्रा में बैटरी को लगभग 20% से 80% के बीच रखना आदर्श माना जाता है — लंबे सफर से पहले जरूरत होने पर 100% चार्ज करने में कोई बुराई नहीं।',
      'बैटरी को बार-बार पूरी तरह 0% (बंद) होने से बचाएं, क्योंकि गहरा डिस्चार्ज बैटरी की उम्र जल्दी घटाता है।',
      'आधुनिक फोन 100% होते ही अपने आप बिजली लेना नियंत्रित कर लेते हैं; कुछ मॉडलों में Settings -> Battery में "Adaptive Charging / Protect Battery" जैसा विकल्प भी मिलता है।'
    ],
    practiceTitle: 'बैटरी सेटिंग देखें',
    practiceTask: 'Settings -> Battery खोलकर देखें कि आपके फोन में बैटरी बचाने वाला कोई Charging Optimization या 80%/85% चार्ज सीमा का विकल्प उपलब्ध है या नहीं।',
    safetyNote: 'हमेशा फोन कंपनी के मूल या प्रमाणित (BIS/Original) चार्जर का ही उपयोग करें; सस्ते अनजान चार्जर और तकिए के नीचे रखकर चार्जिंग करने से गर्मी व खतरा बढ़ सकता है।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-downloads-folder-hygiene',
    prevTopicTitle: 'फोन का Downloads फोल्डर साफ रखना',
    nextTopicSlug: 'mobile-battery-saver-rules',
    nextTopicTitle: 'Battery Saver कब चलाएं और Auto-Mode सेट करना'
  },

  'mobile-battery-saver-rules': {
    badge: 'गाइड',
    topicTitle: 'Battery Saver कब चलाएं और Auto-Mode सेट करना',
    subtitle: 'सुबह से शाम तक बैटरी टिकाना और 20% पर अपने-आप Battery Saver चालू होने का नियम',
    infographicNums: '#32, #33',
    summary: 'सफर में चार्जर पास न हो और बैटरी 20%–25% बची हो, तो Battery Saver (या Power Saving Mode) आपका सहारा बनता है। सीखें इसे सही समय पर चलाने और ऑटो-शेड्यूल करने का तरीका।',
    keyLearnings: [
      'Settings -> Battery -> Battery Saver (ब्रांड के अनुसार Power Saving) में "Turn on based on percentage / Schedule" से 15% या 20% सेट करें।',
      'Battery Saver चालू रहने पर फोन चमक थोड़ी कम करता है और बैकग्राउंड डेटा व अनावश्यक सिंक रोककर बैटरी बचाता है।',
      'ध्यान दें: Battery Saver ऑन होने पर कुछ ऐप्स (जैसे WhatsApp/ईमेल) के नोटिफिकेशन तुरंत आने के बजाय थोड़ा देर से आ सकते हैं — जरूरी कॉल सामान्य रूप से आते रहते हैं।'
    ],
    practiceTitle: 'ऑटो-शेड्यूल देखें',
    practiceTask: 'Settings -> Battery -> Battery Saver में जाएं और Schedule (जैसे 20% पर ऑटो चालू होना) की स्थिति जांचें।',
    safetyNote: 'बैटरी बचाने वाले फर्जी थर्ड-पार्टी ऐप्स बिल्कुल न डालें; फोन का अपना इन-बिल्ट Battery Saver सबसे सुरक्षित और असरदार है।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-battery-charging-rules',
    prevTopicTitle: 'चार्जिंग का सही नियम: 20% से 80% और रात की सुरक्षा',
    nextTopicSlug: 'mobile-battery-drain-tracking',
    nextTopicTitle: 'बैटरी कौन सा ऐप खा रहा है? जाँच और रोकथाम'
  },

  'mobile-battery-drain-tracking': {
    badge: 'गाइड',
    topicTitle: 'बैटरी कौन सा ऐप खा रहा है? जाँच और रोकथाम',
    subtitle: 'अचानक बैटरी गिरने का रहस्य और Battery Usage स्क्रीन से खपत पकड़ना',
    infographicNums: '#34, #35',
    summary: 'बिना चलाए ही सुबह से दोपहर तक बैटरी आधी हो जाती है? जानें Settings में Battery Usage ग्राफ देखकर पता लगाना कि कौन सा ऐप बैकग्राउंड में सबसे ज्यादा बिजली खर्च कर रहा है।',
    keyLearnings: [
      'Settings -> Battery -> Battery usage खोलने पर हर ऐप का प्रतिशत साफ दिखता है कि उसने पिछले 24 घंटों में कितनी बैटरी ली।',
      'जो अनावश्यक ऐप बहुत अधिक बैकग्राउंड बैटरी ले रहा हो, उस पर टैप करके "Restricted" (या Background usage सीमित) चुना जा सकता है।',
      'WhatsApp, UPI, अलार्म या हेल्थ जैसे जरूरी ऐप्स को कभी "Restricted" न करें, वरना जरूरी संदेश या अलार्म समय पर नहीं आएंगे।'
    ],
    practiceTitle: 'खपत की जांच करें',
    practiceTask: 'Settings -> Battery -> Battery usage खोलें और देखें कि पिछले 24 घंटे में शीर्ष 3 बैटरी लेने वाले ऐप कौन से हैं।',
    safetyNote: 'यदि किसी अनजान या संदिग्ध ऐप का नाम सूची में बहुत ऊपर दिखे जिसे आपने इस्तेमाल ही नहीं किया, तो परिवार की मदद से उसे जांचें या Uninstall करें।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-battery-saver-rules',
    prevTopicTitle: 'Battery Saver कब चलाएं और Auto-Mode सेट करना',
    nextTopicSlug: 'mobile-adaptive-battery-setup',
    nextTopicTitle: 'Adaptive Battery: फोन की स्मार्ट बैटरी सुरक्षा'
  },

  'mobile-adaptive-battery-setup': {
    badge: 'सेटिंग गाइड',
    topicTitle: 'Adaptive Battery: फोन की स्मार्ट बैटरी सुरक्षा',
    subtitle: 'फोन खुद सीखे आपकी आदतें और Adaptive Battery विकल्प चालू करने के कदम',
    infographicNums: '#36, #37',
    summary: 'Adaptive Battery Android का एक स्मार्ट सिस्टम फीचर है जो आपकी दिनचर्या के हिसाब से कम इस्तेमाल होने वाले ऐप्स की बैकग्राउंड बिजली कम कर देता है, ताकि बैटरी बिना मेहनत ज्यादा चले।',
    keyLearnings: [
      'Settings -> Battery -> Adaptive preferences / Background usage limits (मॉडल के अनुसार नाम अलग हो सकता है) में Adaptive Battery विकल्प देखें।',
      'चालू करने के बाद इसे आपकी आदतें समझने में कुछ दिन लग सकते हैं — धीरे-धीरे यह उन ऐप्स की बैकग्राउंड खपत कम कर देता है जिन्हें आप कभी-कभार ही खोलते हैं।',
      'हर फोन निर्माता (जैसे Samsung, Motorola, Xiaomi) इस सेटिंग को अपने थोड़े अलग नाम से दिखा सकता है।'
    ],
    practiceTitle: 'Adaptive विकल्प खोजें',
    practiceTask: 'अपनी Battery सेटिंग के अंदर "Adaptive" शब्द सर्च करके देखें कि आपके फोन मॉडल में यह स्मार्ट विकल्प उपलब्ध और ऑन है या नहीं।',
    safetyNote: 'जरूरी कॉल और WhatsApp चैट सामान्य रहें, इसके लिए मुख्य ऐप्स को अनइंस्टॉल या बलपूर्वक बंद न करें — Adaptive Battery अपने आप संतुलन बनाती है।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-battery-drain-tracking',
    prevTopicTitle: 'बैटरी कौन सा ऐप खा रहा है? जाँच और रोकथाम',
    nextTopicSlug: 'mobile-battery-myths-golden-rules',
    nextTopicTitle: 'बैटरी के 5 भ्रम, सच और 6 गोल्डन नियम'
  },

  'mobile-battery-myths-golden-rules': {
    badge: 'समापन श्रृंखला',
    topicTitle: 'बैटरी के 5 भ्रम, सच और 6 गोल्डन नियम',
    subtitle: 'बैटरी क्विज़, 5 प्रसिद्ध भ्रम बनाम असली सच और पूरी श्रृंखला के 6 स्वर्णिम नियम',
    infographicNums: '#38, #39, #40',
    summary: 'क्या बार-बार ऐप्स को Close-All (स्वाइप करके हटाना) करने से बैटरी बचती है? क्या कम ब्राइटनेस व ऑटो-ब्राइटनेस सही है? जानिए 5 सबसे बड़े मिथक बनाम विज्ञान और 6 सुनहरे नियम।',
    keyLearnings: [
      'भ्रम बनाम सच: बार-बार हर ऐप स्वाइप करके बंद करने से उल्टा फोन को दोबारा ऐप चालू करने में अधिक बैटरी खर्च करनी पड़ती है — केवल फंसने पर ऐप बंद करें।',
      '6 गोल्डन नियम: 20%–80% चार्जिंग आदत, ऑटो-ब्राइटनेस व डार्क/सही टाइमआउट, जरूरत न होने पर Bluetooth/Hotspot बंद रखना, मूल चार्जर का उपयोग और तेज़ गर्मी से बचाव।',
      'यदि चार्जिंग करते समय फोन बहुत गर्म लगे, तो मोटा कवर उतारकर हवादार जगह पर चार्ज करें और चार्जिंग के समय भारी वीडियो कॉल या गेम न चलाएं।'
    ],
    practiceTitle: 'अंतिम जाँच व अभ्यास',
    practiceTask: 'तीसरा पोस्टर बड़ा करके पढ़ें और आज ही अपने फोन में दो सुधार लागू करें — स्क्रीन ब्राइटनेस ऑटो करें और बेकार खुला Bluetooth/Hotspot बंद करें।',
    safetyNote: 'यदि बैटरी फूली हुई दिखे, फोन अत्यधिक गर्म हो या चार्जिंग तार कटा-फटा हो, तो तुरंत उपयोग बंद करके अधिकृत सर्विस सेंटर से जांच कराएं।',
    sectionGroup: 'battery-phone-care',
    prevTopicSlug: 'mobile-adaptive-battery-setup',
    prevTopicTitle: 'Adaptive Battery: फोन की स्मार्ट बैटरी सुरक्षा'
  }

}
