export interface SafetyOverviewPosterMetadata {
  badge: string
  title: string
  subtitle: string
  description: string
  infographicNum: string
  takeaways: Array<{ num: number; title: string; desc: string }>
  extraTips: string[]
}

export interface SafetyPairedTopicMetadata {
  lessonNumber: number
  totalLessons: number
  badge: string
  problemTitle: string
  problemDesc: string
  solutionSummary: string
  storyNum: string
  stepsNum: string
  practiceTitle: string
  practiceTask: string
  safetyNotice: string
  practicalStepsSummary: string[]
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

export interface SafetySingleTopicMetadata {
  badge: string
  topicTitle: string
  subtitle: string
  infographicNum: string
  problemDesc: string
  keyLearnings: string[]
  practiceTitle: string
  practiceTask: string
  safetyNotice: string
  sectionGroup: 'routine-security' | 'emergency-prep' | 'emergency-masterclass' | 'incident-defense'
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

// -------------------------------------------------------------
// OVERVIEW POSTERS (2 Posters: #11 and #166)
// -------------------------------------------------------------

export const SAFETY_OVERVIEW_POSTERS: Record<string, SafetyOverviewPosterMetadata> = {
  'safety-faq-cyber-defense': {
    badge: 'सचित्र संदर्भ पोस्टर (#11)',
    title: 'डिजिटल सुरक्षा के 10 जरूरी सवाल-जवाब',
    subtitle: 'धोखाधड़ी से बचने और मोबाइल सुरक्षित रखने के 10 बुनियादी नियम',
    description: 'ओटीपी की गोपनीयता, फर्जी कॉल्स की पहचान, अनजान लिंक पर क्लिक न करना और 1930 साइबर हेल्पलाइन से जुड़े 10 जरूरी नियम जो हर नागरिक को जानने चाहिए।',
    infographicNum: '#11',
    takeaways: [
      { num: 1, title: 'ओटीपी कभी साझा न करें', desc: 'बैंक, बिजली विभाग या कोई भी अधिकारी कभी भी फोन पर आपसे ओटीपी नहीं मांगता।' },
      { num: 2, title: 'अनजान लिंक से बचें', desc: 'एसएमएस या व्हाट्सएप पर आए किसी भी अनजान लिंक या लॉटरी वाले मैसेज को तुरंत हटाएं।' },
      { num: 3, title: 'स्क्रीन शेयरिंग कभी न करें', desc: 'किसी अनजान व्यक्ति के कहने पर AnyDesk, TeamViewer या QuickSupport ऐप फोन में न डालें।' },
      { num: 4, title: 'साइबर हेल्पलाइन 1930', desc: 'वित्तीय धोखाधड़ी होते ही बिना देरी किए तुरंत 1930 पर कॉल करें और बैंक को सूचित करें।' }
    ],
    extraTips: [
      'सावधानी ही सबसे बड़ा सुरक्षा कवच है। कोई भी वित्तीय फैसला जल्दीबाजी या डर में न लें।',
      'फोन में मजबूत स्क्रीन लॉक (पिन या फिंगरप्रिंट) हमेशा सक्रिय रखें।'
    ]
  },
  'safety-emergency-masterclass-roadmap': {
    badge: 'मास्टर रोडमैप पोस्टर (#166)',
    title: 'संकट के समय क्या करें? 9 स्थितियों का रोडमैप',
    subtitle: 'आपातकालीन परिस्थितियों की त्वरित एक्शन डायरेक्टरी',
    description: 'फोन खोना, गलत पैसे कटना, फर्जी मैसेज, खोए सरकारी दस्तावेज, मेडिकल इमरजेंसी, खाता लॉक होना या डिजिटल अरेस्ट का डर — हर संकट का सही रास्ता इस मास्टर रोडमैप में संक्षेप में दिखाया गया है।',
    infographicNum: '#166',
    takeaways: [
      { num: 1, title: '7 जरूरी आपात स्थितियां', desc: 'फोन गुम, कार्ड ब्लॉक, गलत यूपीआई या स्क्रीन हैक होने पर पहला सही कदम।' },
      { num: 2, title: 'फर्जी मैसेज व लिंक्स', desc: 'लॉटरी और बिजली बिल कटने के फर्जी मैसेज और हानिकारक फाइलों से बचाव।' },
      { num: 3, title: 'दस्तावेज व स्वास्थ्य सेवा', desc: 'DigiLocker से खोए सरकारी कागज और रात-बिरात डॉक्टर/एम्बुलेंस हेल्पलाइन की जानकारी।' },
      { num: 4, title: '1930 व CEIR पोर्टल', desc: 'साइबर ठगी की तुरंत रिपोर्टिंग और खोए मोबाइल का हैंडसेट पूरे देश में ब्लॉक करना।' }
    ],
    extraTips: [
      'संकट के समय घबराएं नहीं — सही नंबर और सही प्रक्रिया जानने से नुकसान रोका जा सकता है।',
      'इस रोडमैप के आधार पर नीचे दिए गए संबंधित पाठों का नियमित अध्ययन करें।'
    ]
  }
}

// -------------------------------------------------------------
// PAIRED TOPICS (6 Pairs: Vertical Adaptive Layout)
// -------------------------------------------------------------

export const SAFETY_PAIRED_TOPICS: Record<string, SafetyPairedTopicMetadata> = {
  'safety-device-security-pillars': {
    lessonNumber: 1,
    totalLessons: 6,
    badge: 'फोन सुरक्षा गाइड (#14 + #15)',
    problemTitle: 'स्क्रीन लॉक न होने पर निजी फोटो और बैंक मैसेज का खतरा',
    problemDesc: 'घर में या बाहर टेबल पर फोन छूट जाने पर कोई भी आपके निजी फोटो, व्हाट्सएप संदेश और बैंक अलर्ट देख सकता है। बिना सुरक्षा लॉक के फोन खोने पर खतरा कई गुना बढ़ जाता है।',
    solutionSummary: 'फोन में मजबूत 6 अंकों का पिन या फिंगरप्रिंट लगाएं और लॉकस्क्रीन पर परिवार का इमरजेंसी नंबर जोड़ें।',
    storyNum: '#14 (सुरक्षा के बुनियादी स्तंभ)',
    stepsNum: '#15 (सेटिंग्स में चालू करने के कदम)',
    practiceTitle: 'सुरक्षा लॉक चेक करें',
    practiceTask: 'अपने फोन की Settings > Security में जाकर देखें कि Screen Lock में PIN या Fingerprint सेट है या नहीं। यदि "Swipe" या "None" है तो तुरंत 6 अंकों का पिन बनाएं।',
    safetyNotice: 'स्क्रीन लॉक पिन के रूप में कभी भी 1234, 0000 या अपने जन्म का साल न रखें। ऐसा पिन रखें जिसे सिर्फ आप जानते हों।',
    practicalStepsSummary: [
      'Settings खोलें और Security या Lock Screen विकल्प पर जाएं।',
      'Screen Lock Type में जाकर मजबूत PIN (6 अंक) या Fingerprint चुनें।',
      'Lock Screen Settings में जाकर "Contact Info" में घर के किसी सदस्य का नंबर दर्ज करें।',
      'Auto Lock का समय 30 सेकंड या 1 मिनट पर सेट करें।'
    ],
    prevTopicSlug: 'digital-safety-faq-10-rules',
    prevTopicTitle: '10 जरूरी सवाल-जवाब',
    nextTopicSlug: 'monthly-digital-health-check',
    nextTopicTitle: 'फोन की डिजिटल सर्विसिंग'
  },
  'safety-monthly-digital-health-check': {
    lessonNumber: 2,
    totalLessons: 6,
    badge: 'डिजिटल सर्विसिंग (#62 + #63)',
    problemTitle: 'अनुपयोगी ऐप्स और बैकअप न होने से फोन धीमा होना व डेटा खोने का डर',
    problemDesc: 'महीनों तक फोन इस्तेमाल करते रहने से पुराने अनजान ऐप्स फोन की मेमोरी और बैटरी खाते हैं। बैकअप बंद होने पर फोन खराब होने से सारे फोटो व नंबर हमेशा के लिए खो सकते हैं।',
    solutionSummary: 'महीने में 5 मिनट का समय निकालें: गैर-जरूरी ऐप्स हटाएं, परमिशन जांचें और बैकअप की तारीख देखकर सुरक्षित रहें।',
    storyNum: '#62 (ऐप्स और परमिशन की जांच)',
    stepsNum: '#63 (क्लाउड व बैकअप ऑडिट)',
    practiceTitle: '5 मिनट की मासिक सर्विसिंग',
    practiceTask: 'आज ही Play Store > Manage apps & device में जाकर पिछले 3 महीनों से इस्तेमाल न किए गए ऐप हटाएं और Google Photos में बैकअप स्थिति देखें।',
    safetyNotice: 'किसी भी साधारण टॉर्च, कैलकुलेटर या गेम ऐप को लोकेशन, कॉन्टैक्ट्स या कैमरे की परमिशन कभी न दें।',
    practicalStepsSummary: [
      'Play Store खोलकर Manage apps में जाएं और अनुपयोगी ऐप्स हटाएं।',
      'Settings > Privacy > Permission Manager में जाकर देखें कौन-से ऐप लोकेशन और माइक इस्तेमाल कर रहे हैं।',
      'Google Photos और WhatsApp Settings में जाकर Backup की तारीख जांचें।'
    ],
    prevTopicSlug: 'smartphone-security-pillars',
    prevTopicTitle: 'फोन की मजबूत सुरक्षा',
    nextTopicSlug: 'lost-mode-find-my-device',
    nextTopicTitle: 'खोए फोन में Lost Mode चालू करें'
  },
  'safety-emergency-ready-phone': {
    lessonNumber: 3,
    totalLessons: 6,
    badge: 'इमरजेंसी तैयारी (#64 + #65)',
    problemTitle: 'फोन अचानक खोने या खराब होने से पहले जरूरी तैयारी',
    problemDesc: 'बाजार, ऑटो या यात्रा में फोन छूटते ही बैंक लेनदेन और परिचितों के नंबर अचानक कट जाते हैं। तैयारी पहले से हो तो परेशानी कम होती है।',
    solutionSummary: 'Find My Device चालू रखें, लॉकस्क्रीन पर घर का वैकल्पिक नंबर दिखाएं और स्क्रीन लॉक सक्रिय रखें।',
    storyNum: '#64 (आपातकालीन तैयारी का महत्व)',
    stepsNum: '#65 (3 जरूरी प्री-लॉस चेक)',
    practiceTitle: 'Find My Device टेस्ट करें',
    practiceTask: 'अपने फोन की Settings > Google > Find My Device में जाकर सुनिश्चित करें कि यह फीचर "ON" है।',
    safetyNotice: 'ध्यान दें: Find My Device केवल तभी काम करता है जब फोन चालू हो, इंटरनेट व लोकेशन ऑन हो और उसमें आपका गूगल अकाउंट साइन-इन हो।',
    practicalStepsSummary: [
      'Settings में जाकर Google विकल्प चुनें और Find My Device को ON करें।',
      'Lock Screen सेटिंग्स में जाकर आपातकालीन संपर्क नंबर दर्ज करें।',
      'फोन का Screen Lock मजबूत रखें ताकि कोई फोन मिलते ही गलत उपयोग न कर सके।'
    ],
    prevTopicSlug: 'lost-mode-find-my-device',
    prevTopicTitle: 'Lost Mode चालू करें',
    nextTopicSlug: 'imei-record-emergency-diary',
    nextTopicTitle: 'IMEI और हेल्पलाइन डायरी'
  },
  'safety-google-account-lockdown': {
    lessonNumber: 4,
    totalLessons: 6,
    badge: 'अकाउंट सुरक्षा (#67 + #68)',
    problemTitle: 'कमजोर पासवर्ड से ईमेल व गूगल अकाउंट में सेंधमारी का खतरा',
    problemDesc: 'गूगल अकाउंट आपके पूरे फोन की चाबी है — फोटो, कॉन्टैक्ट्स, ईमेल और बैंक अलर्ट सब इसी से जुड़े हैं। केवल साधारण पासवर्ड पर निर्भर रहना सुरक्षित नहीं है।',
    solutionSummary: '5 मिनट में 2-Step Verification (2FA) चालू करें ताकि पासवर्ड पता चलने पर भी बिना आपके फोन के कोई लॉगिन न कर सके।',
    storyNum: '#67 (डिजिटल पहचान पर हमले की समझ)',
    stepsNum: '#68 (अकाउंट लॉक के 5 कदम)',
    practiceTitle: '2-Step Verification चालू करें',
    practiceTask: 'अपने फोन में myaccount.google.com/security खोलें और 2-Step Verification के आगे देखें कि वह "ON" है या नहीं। यदि बंद है तो मोबाइल नंबर जोड़कर चालू करें।',
    safetyNotice: 'गूगल की तरफ से आने वाले 2FA प्रॉम्प्ट पर तभी "हाँ (Yes, it\'s me)" दबाएं जब आपने खुद कहीं लॉगिन किया हो। बिना वजह प्रॉम्प्ट आए तो तुरंत "No" दबाएं और पासवर्ड बदलें।',
    practicalStepsSummary: [
      'ब्राउज़र में myaccount.google.com खोलें और Security टैब पर जाएं।',
      '2-Step Verification विकल्प चुनें और Get Started पर टैप करें।',
      'अपना मोबाइल नंबर दर्ज करें और एसएमएस में आया कोड सत्यापित करें।',
      'Recovery Phone और Recovery Email में परिवार के किसी सदस्य का विश्वसनीय पता जोड़ें।'
    ],
    prevTopicSlug: 'imei-record-emergency-diary',
    prevTopicTitle: 'IMEI और हेल्पलाइन डायरी',
    nextTopicSlug: 'printable-digital-emergency-kit',
    nextTopicTitle: 'प्रिंटेड डिजिटल इमरजेंसी पर्ची'
  },
  'safety-fake-sms-malicious-apps': {
    lessonNumber: 5,
    totalLessons: 6,
    badge: 'फ्रॉड डिटेक्शन (#168 + #169)',
    problemTitle: 'बिजली बिल कटने या लॉटरी के फर्जी मैसेज से डर व लालच का खतरा',
    problemDesc: 'ठग ऐसे मैसेज भेजते हैं: "आज रात बिजली काट दी जाएगी, तुरंत इस नंबर पर फोन करें" या "आपको लॉटरी मिली है"। घबराहट या लालच में लोग अनजान लिंक पर क्लिक कर बैठते हैं।',
    solutionSummary: 'फर्जी मैसेज की पहचान: साधारण 10-अंकों के मोबाइल नंबर से मैसेज, जल्दीबाजी का दबाव और संदिग्ध लिंक। 5 सरल नियमों का पालन करें और मैसेज को तुरंत ब्लॉक करें।',
    storyNum: '#168 (फर्जी मैसेज के 5 नियम)',
    stepsNum: '#169 (लॉटरी व बिल स्कैम की बनावट)',
    practiceTitle: 'संदिग्ध एसएमएस ब्लॉक करना',
    practiceTask: 'अपने मैसेज ऐप में जाएं और अनजान नंबर के फर्जी मैसेज को खोलकर ऊपर दिए 3 डॉट्स (⋮) से "Block & Report Spam" करें।',
    safetyNotice: 'व्हाट्सएप या मैसेज में आए किसी भी लिंक से ".apk" फाइल या AnyDesk/TeamViewer ऐप कभी डाउनलोड न करें। ऐप्स केवल Google Play Store से ही इंस्टॉल करें।',
    practicalStepsSummary: [
      'मैसेज भेजने वाले का पता देखें — आधिकारिक बिजली विभाग हमेशा नाम के कोड से भेजता है, साधारण मोबाइल नंबर से नहीं।',
      'मैसेज में दिए किसी भी फोन नंबर पर कॉल न करें; अपने असली बिजली बिल पर लिखे कस्टमर केयर से बात करें।',
      'लिंक पर क्लिक न करें और न ही किसी के कहने पर स्क्रीन शेयरिंग ऐप फोन में डालें।',
      'मैसेज को तुरंत Spam मार्क करें और नंबर को ब्लॉक करें।'
    ],
    prevTopicSlug: '7-urgent-emergency-situations',
    prevTopicTitle: '7 गंभीर आपातकालीन स्थितियां',
    nextTopicSlug: 'lost-documents-digilocker-recovery',
    nextTopicTitle: 'खोए दस्तावेज DigiLocker से निकालें'
  },
  'safety-whatsapp-unauthorized-messages': {
    lessonNumber: 6,
    totalLessons: 6,
    badge: 'व्हाट्सएप सुरक्षा (#180 + #181)',
    problemTitle: 'आपके नंबर से दूसरों को अजीब मैसेज या पैसे मांगने के संदेश जाना',
    problemDesc: 'यदि किसी ने आपके व्हाट्सएप को किसी कंप्यूटर पर लिंक कर लिया हो, तो आपके नाम से परिचितों को अजीब मैसेज या पैसे मांगने के संदेश जा सकते हैं।',
    solutionSummary: 'व्हाट्सएप की Linked Devices सेटिंग्स खोलें और सभी अज्ञात कंप्यूटर सेशन से "Log Out" करें। इसके बाद टू-स्टेप वेरिफिकेशन पिन सेट करके सुरक्षित रहें।',
    storyNum: '#180 (संदिग्ध मैसेज के लक्षण)',
    stepsNum: '#181 (व्हाट्सएप रिकवरी के कदम)',
    practiceTitle: 'Linked Devices जांचें',
    practiceTask: 'WhatsApp खोलें, ऊपर दाईं तरफ 3 डॉट्स (⋮) दबाएं और "Linked Devices" पर टैप करें। यदि वहां कोई अनजान कंप्यूटर दिखे तो उस पर टैप करके तुरंत "Log Out" कर दें।',
    safetyNotice: 'व्हाट्सएप का 6 अंकों का रजिस्ट्रेशन कोड या ओटीपी किसी के साथ कभी साझा न करें। Settings > Account > Two-step verification में जाकर 6 अंकों का सुरक्षित पिन लगाएं।',
    practicalStepsSummary: [
      'WhatsApp खोलकर ⋮ मेनू से Linked Devices पर जाएं।',
      'दिखाई दे रहे सभी सक्रिय डिवाइसों की समीक्षा करें और अनजान डिवाइस से "Log Out" करें।',
      'Settings > Account > Two-Step Verification में जाकर 6 अंकों का सुरक्षित पिन सेट करें।',
      'यदि अकाउंट बंद हो जाए तो तुरंत support@whatsapp.com को ईमेल भेजकर सहायता लें।'
    ],
    prevTopicSlug: 'first-5-minutes-fraud-response',
    prevTopicTitle: 'फ्रॉड के पहले 5 मिनट',
    nextTopicSlug: 'digital-safety-faq-10-rules',
    nextTopicTitle: '10 जरूरी सवाल-जवाब'
  }
}

// -------------------------------------------------------------
// SINGLE-FOCUS TOPICS (12 Topics)
// -------------------------------------------------------------

export const SAFETY_SINGLE_TOPICS: Record<string, SafetySingleTopicMetadata> = {
  'safety-lost-mode-find-my-device': {
    badge: 'इमरजेंसी रिस्पॉन्स (#56)',
    topicTitle: 'फोन खोने पर तुरंत "Lost Mode" चालू करें',
    subtitle: 'घर बैठे कंप्यूटर या दूसरे फोन से स्क्रीन पर संदेश और नंबर दिखाने की आसान विधि',
    infographicNum: '#56',
    problemDesc: 'फोन ऑटो, टैक्सी या दुकान में छूट जाने पर किसी दूसरे व्यक्ति द्वारा दुरुपयोग से पहले उसे दूर बैठे सुरक्षित करना जरूरी होता है।',
    keyLearnings: [
      'दूसरे फोन या कंप्यूटर में android.com/find खोलकर अपनी उसी Gmail आईडी से लॉगिन करें।',
      '"Secure Device" विकल्प चुनकर स्क्रीन पर एक नया मजबूत पिन लॉक लगाएं।',
      'स्क्रीन पर दिखने वाला संदेश लिखें: "यह फोन एक वरिष्ठ नागरिक का है, कृपया इस नंबर पर कॉल करें" और अपना दूसरा नंबर दें।',
      'आवश्यकता पड़ने पर "Play Sound" दबाकर घर में खोए फोन को साइलेंट होने पर भी 5 मिनट तक रिंग करवाएं।'
    ],
    practiceTitle: 'Find My Device पोर्टल खोलकर देखें',
    practiceTask: 'कंप्यूटर या परिवार के दूसरे फोन के ब्राउज़र में android.com/find खोलें और देखें कि आपका वर्तमान फोन दिखाई दे रहा है या नहीं।',
    safetyNotice: 'ध्यान दें: Find My Device केवल तभी काम करता है जब फोन चालू हो, इंटरनेट व लोकेशन ऑन हो और उसमें आपका गूगल अकाउंट साइन-इन हो। अगर लोकेशन किसी अनजान जगह दिखे, तो अकेले जाने के बजाय हमेशा पुलिस की मदद लें।',
    sectionGroup: 'emergency-prep',
    prevTopicSlug: 'monthly-digital-health-check',
    prevTopicTitle: 'फोन की डिजिटल सर्विसिंग',
    nextTopicSlug: 'emergency-ready-phone-checklist',
    nextTopicTitle: 'आपातकाल से पहले 3 जरूरी सेटिंग्स'
  },
  'safety-imei-record-and-emergency-hotlines': {
    badge: 'सुरक्षा डायरी (#66)',
    topicTitle: 'IMEI नंबर और जरूरी हेल्पलाइन डायरी',
    subtitle: 'चोरी या गुमशुदगी के समय पुलिस और बैंक को तुरंत देने वाले जरूरी नंबर',
    infographicNum: '#66',
    problemDesc: 'फोन खो जाने के बाद जब पुलिस या टेलीकॉम ऑपरेटर IMEI नंबर मांगते हैं, तो वह फोन के डिब्बे पर होता है जो अक्सर मिलता नहीं। फोन के बिना बैंक कस्टमर केयर खोजना भी कठिन हो जाता है।',
    keyLearnings: [
      'फोन के डायलर में *#06# दबाते ही स्क्रीन पर 15 अंकों का IMEI नंबर आ जाता है।',
      'इन 15 अंकों को घर की डायरी में लिखकर रखें। यही नंबर फोन को देश भर में ब्लॉक करने के काम आता है।',
      'अपने बैंक का टोल-फ्री नंबर (कार्ड ब्लॉक करने के लिए) और सिम ऑपरेटर का नंबर भी डायरी में दर्ज करें।',
      'राष्ट्रीय आपातकालीन नंबर 112 और साइबर हेल्पलाइन 1930 को हमेशा याद रखें।'
    ],
    practiceTitle: 'आज ही IMEI नंबर नोट करें',
    practiceTask: 'अपने फोन में *#06# डायल करें। स्क्रीन पर आए IMEI 1 नंबर को अपनी निजी डायरी में सुरक्षित लिख लें।',
    safetyNotice: 'अपना IMEI नंबर किसी अनजान व्यक्ति या सोशल मीडिया पर कभी साझा न करें। इसका उपयोग केवल अधिकृत पुलिस शिकायत या CEIR पोर्टल पर ही करें।',
    sectionGroup: 'emergency-prep',
    prevTopicSlug: 'emergency-ready-phone-checklist',
    prevTopicTitle: 'आपातकाल से पहले 3 जरूरी सेटिंग्स',
    nextTopicSlug: 'google-account-5-minute-lockdown',
    nextTopicTitle: '5 मिनट में Google अकाउंट पर ताला'
  },
  'safety-printable-digital-emergency-kit': {
    badge: 'कागजी सुरक्षा पर्ची (#69)',
    topicTitle: 'घर में रखें प्रिंटेड डिजिटल इमरजेंसी पर्ची',
    subtitle: 'स्मार्टफोन बंद होने पर भी संकट से उबारने वाली एक जरूरी कागजी पर्ची',
    infographicNum: '#69',
    problemDesc: 'यदि फोन खो जाए या पानी में गिरकर बंद हो जाए, तो हमारे पास अपने बैंक खातों का विवरण, बैंक शाखा का नंबर या जरूरी फोन नंबर तक नहीं होते।',
    keyLearnings: [
      'एक सादे कागज पर अपने मुख्य बैंक खाते, शाखा का नाम और बैंक का 24 घंटे चलने वाला टोल-फ्री नंबर लिखें।',
      'अपने फोन का IMEI नंबर और दोनों सिम कार्ड कंपनियों के कस्टमर केयर नंबर दर्ज करें।',
      'गूगल अकाउंट के 10 "Backup Codes" (जो myaccount.google.com से प्रिंट होते हैं) इसमें रखें।',
      'इस पर्ची को अपने घर की अलमारी या जरूरी दस्तावेजों की फाइल में संभालकर रखें।'
    ],
    practiceTitle: 'इमरजेंसी पर्ची तैयार करें',
    practiceTask: 'एक कागज पर अपने 3 सबसे जरूरी नंबर (बैंक कार्ड ब्लॉक नंबर, सिम ब्लॉक नंबर और 1930) लिखकर अपनी अलमारी में सुरक्षित रखें।',
    safetyNotice: 'याद रखें: इस पर्ची पर कभी भी अपना बैंक एटीएम पिन, नेट बैंकिंग पासवर्ड या यूपीआई पिन न लिखें। केवल खाता नंबर और हेल्पलाइन नंबर ही लिखें।',
    sectionGroup: 'emergency-prep',
    prevTopicSlug: 'google-account-5-minute-lockdown',
    prevTopicTitle: '5 मिनट में Google अकाउंट पर ताला',
    nextTopicSlug: 'emergency-masterclass-roadmap',
    nextTopicTitle: 'संकट के 9 रोडमैप'
  },
  'safety-part1-7-urgent-crisis-situations': {
    badge: 'क्राइसिस गाइड (#167)',
    topicTitle: '7 गंभीर आपातकालीन स्थितियां और तुरंत कदम',
    subtitle: 'कार्ड ब्लॉक, गलत यूपीआई या स्क्रीन हैक होने पर सबसे पहले क्या करें',
    infographicNum: '#167',
    problemDesc: 'डिजिटल संकट अचानक आता है — एटीएम में कार्ड फंसना, गलत नंबर पर पैसे जाना, या स्क्रीन पर अनजान हलचल दिखना। उस समय पहला सही कदम न जानना नुकसान बढ़ा देता है।',
    keyLearnings: [
      'गलत यूपीआई ट्रांसफर: तुरंत बैंक ऐप से शिकायत दर्ज करें और 1930 हेल्पलाइन पर कॉल करें।',
      'स्क्रीन शेयरिंग फ्रॉड: तुरंत फोन का मोबाइल डेटा व वाई-फाई बंद करें (Flight Mode ऑन करें)।',
      'कार्ड फंसना/गायब: बैंक ऐप से तुरंत कार्ड को "Temporary Block" या "Switch OFF" करें।',
      'फोन चोरी: टेलीकॉम स्टोर जाकर सिम बंद कराएं और डुप्लिकेट सिम लेकर ceir.gov.in पर रिपोर्ट करें।'
    ],
    practiceTitle: 'बैंक ऐप में कार्ड ब्लॉक विकल्प देखें',
    practiceTask: 'अपने बैंक ऐप (जैसे YONO, iMobile, PNB One) में जाकर Manage Cards सेक्शन देखें कि कार्ड को ब्लॉक करने का बटन कहां है।',
    safetyNotice: 'गलत यूपीआई ट्रांसफर में पैसे वापस पाने के लिए किसी अनजान कॉलर द्वारा भेजा गया कोई भी क्यूआर कोड स्कैन न करें और न ही पिन डालें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'emergency-masterclass-roadmap',
    prevTopicTitle: 'संकट के 9 रोडमैप',
    nextTopicSlug: 'fake-sms-malicious-apps',
    nextTopicTitle: 'फर्जी SMS व ऐप्स पहचानें'
  },
  'safety-part3-lost-documents-digilocker-recovery': {
    badge: 'दस्तावेज रिकवरी (#170)',
    topicTitle: 'खोए सरकारी दस्तावेज: DigiLocker से निकालें',
    subtitle: 'आधार, पैन, ड्राइविंग लाइसेंस और आयुष्मान कार्ड की कानूनी रूप से मान्य डिजिटल कॉपी',
    infographicNum: '#170',
    problemDesc: 'सफर के दौरान पर्स या बैग खो जाने पर ओरिजिनल आधार, पैन कार्ड या ड्राइविंग लाइसेंस गायब हो जाते हैं। सरकारी दफ्तरों के चक्कर काटने के बजाय फोन से तुरंत वैध कॉपी पाई जा सकती है।',
    keyLearnings: [
      'भारत सरकार का DigiLocker ऐप आईटी एक्ट 2000 के तहत असली फिजिकल दस्तावेज के बराबर कानूनी मान्यता रखता है।',
      'आधार नंबर से लॉगिन करके आधार कार्ड, पैन कार्ड, ड्राइविंग लाइसेंस, वाहन आरसी और आयुष्मान कार्ड तुरंत डाउनलोड करें।',
      'ट्रैफिक पुलिस, एयरपोर्ट और रेलवे टिकट चेकर को डिजिलॉकर से दस्तावेज दिखाना 100% वैध है।',
      'दस्तावेज खोने पर पुलिस के ऑनलाइन पोर्टल पर Lost Report भी दर्ज करें।'
    ],
    practiceTitle: 'डिजिलॉकर में आधार देखें',
    practiceTask: 'अपने फोन में DigiLocker ऐप खोलें (या digilocker.gov.in पर जाएं) और देखें कि आपका आधार और पैन "Issued Documents" में जुड़ा है या नहीं।',
    safetyNotice: 'डिजिलॉकर का सिक्योरिटी पिन और ओटीपी किसी को न बताएं। सरकारी दस्तावेज केवल डिजिलॉकर या उमंग (UMANG) जैसे आधिकारिक पोर्टल से ही डाउनलोड करें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'fake-sms-malicious-apps',
    prevTopicTitle: 'फर्जी SMS व ऐप्स पहचानें',
    nextTopicSlug: 'digital-health-emergencies-teleconsult',
    nextTopicTitle: 'स्वास्थ्य इमरजेंसी: 112/108 एम्बुलेंस'
  },
  'safety-part4-digital-health-emergency-teleconsult': {
    badge: 'स्वास्थ्य इमरजेंसी (#171)',
    topicTitle: 'स्वास्थ्य इमरजेंसी: 112/108 एम्बुलेंस व डॉक्टर',
    subtitle: 'गंभीर स्थिति में 112/108 और सामान्य सलाह के लिए ई-संजीवनी डॉक्टर सेवा',
    infographicNum: '#171',
    problemDesc: 'रात में अचानक घर में किसी बुजुर्ग की तबीयत बिगड़ने पर या बीपी/शुगर बढ़ने पर तुरंत सही मेडिकल सहायता पाना आवश्यक होता है।',
    keyLearnings: [
      'गंभीर जानलेवा स्थिति (दिल का दौरा, सांस फूलना, बेहोशी) में बिना देर किए 112 या 108 डायल करें।',
      'सामान्य परामर्श और सीनियर डॉक्टर सलाह के लिए भारत सरकार का राष्ट्रीय टेली-परामर्श पोर्टल eSanjeevani (esanjeevani.mohfw.gov.in) मुफ्त उपलब्ध है।',
      'Apollo 247, Practo या Tata 1mg से घर बैठे स्पेशलिस्ट डॉक्टर से परामर्श और दवा मंगवाई जा सकती है।',
      'अपने फोन में नियमित ली जाने वाली दवाओं का पर्चा (Prescription) फोटो खींचकर रखें।'
    ],
    practiceTitle: '112 और ई-संजीवनी चेक करें',
    practiceTask: 'अपने फोन में eSanjeevani ऐप खोलकर देखें कि वहां सामान्य परामर्श के लिए पंजीकरण कैसे होता है। आपातकालीन नंबर 112 को स्पीड डायल में रखें।',
    safetyNotice: 'हार्ट अटैक, स्ट्रोक या सांस फूलने जैसी गंभीर आपात स्थिति में किसी ऑनलाइन परामर्श का इंतजार न करें; सीधे 112 या 108 पर कॉल करें या तुरंत नजदीकी अस्पताल जाएं।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'lost-documents-digilocker-recovery',
    prevTopicTitle: 'खोए दस्तावेज DigiLocker से निकालें',
    nextTopicSlug: 'cyber-helpline-1930-ceir',
    nextTopicTitle: '1930 हेल्पलाइन व CEIR पोर्टल'
  },
  'safety-part5-cyber-helpline-1930-ceir-blocking': {
    badge: 'राष्ट्रीय हेल्पलाइन्स (#172)',
    topicTitle: 'साइबर हेल्पलाइन 1930 और CEIR पोर्टल',
    subtitle: 'ऑनलाइन ठगी की तुरंत रिपोर्टिंग और खोए फोन का हैंडसेट पूरे देश में ब्लॉक करना',
    infographicNum: '#172',
    problemDesc: 'जब खाते से धोखाधड़ी से पैसे कट जाएं या फोन चोरी हो जाए, तो तुरंत सही सरकारी पोर्टल पर रिपोर्ट करना सबसे आवश्यक कदम होता है।',
    keyLearnings: [
      '1930 गृह मंत्रालय का नेशनल साइबर क्राइम रिपोर्टिंग हेल्पलाइन नंबर है, जो वित्तीय साइबर अपराध में तुरंत सहायता करता है।',
      'वित्तीय धोखाधड़ी होते ही बिना किसी देरी के 1930 पर कॉल करें ताकि ठग के खाते को चिन्हित कर रोकने में मदद मिल सके।',
      'चोरी हुए फोन के लिए भारत सरकार का CEIR पोर्टल (ceir.gov.in) उपयोग करें।',
      'CEIR पर शिकायत दर्ज करते ही फोन का IMEI सभी ऑपरेटरों (Jio, Airtel, Vi, BSNL) पर ब्लॉक हो जाता है।'
    ],
    practiceTitle: '1930 और CEIR पोर्टल नोट करें',
    practiceTask: 'अपने फोन में 1930 नंबर "Cyber Crime Helpline" नाम से सेव करें और ceir.gov.in वेबसाइट को बुकमार्क में जोड़ें।',
    safetyNotice: 'CEIR पर फोन ब्लॉक कराने के लिए पुलिस में गुमशुदगी की शिकायत (LDR) और टेलीकॉम कंपनी से डुप्लिकेट सिम लेना आवश्यक है। CEIR फोन को काम करने से रोकता है, लेकिन इससे फोन वापस मिलने की 100% गारंटी नहीं होती।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'digital-health-emergencies-teleconsult',
    prevTopicTitle: 'स्वास्थ्य इमरजेंसी: 112/108 एम्बुलेंस',
    nextTopicSlug: 'account-lockout-password-reset',
    nextTopicTitle: 'पासवर्ड भूल जाएं तो रीसेट करें'
  },
  'safety-part6-account-lockout-password-reset': {
    badge: 'अकाउंट रिकवरी (#173)',
    topicTitle: 'पासवर्ड भूल जाएं तो सुरक्षित रीसेट करें',
    subtitle: 'गूगल, ईमेल और व्हाट्सएप अकाउंट में दोबारा सुरक्षित प्रवेश पाने की चरणबद्ध विधि',
    infographicNum: '#173',
    problemDesc: 'पासवर्ड भूल जाने पर बार-बार गलत पासवर्ड डालने से अकाउंट लॉक हो जाता है। घबराने के बजाय सही तरीके से पासवर्ड रीसेट किया जा सकता है।',
    keyLearnings: [
      'लॉगिन स्क्रीन पर "Forgot Password" विकल्प चुनें; कभी भी घबराकर नया खाता न बनाएं।',
      'गूगल अकाउंट के लिए g.co/recover पर जाएं और अपना रजिस्टर्ड मोबाइल नंबर या रिकवरी ईमेल दर्ज करें।',
      'फोन पर आए 6 अंकों के सुरक्षा कोड को दर्ज करके नया, मजबूत पासवर्ड बनाएं।',
      'नया पासवर्ड बनाते ही उसे अपनी निजी ऑफलाइन डायरी में लिख लें।'
    ],
    practiceTitle: 'रिकवरी ईमेल व नंबर चेक करें',
    practiceTask: 'अपने फोन की Settings > Google > Manage your Google Account > Security में जाकर देखें कि Recovery Phone और Recovery Email में आपका चालू नंबर जुड़ा है या नहीं।',
    safetyNotice: 'पासवर्ड रीसेट करने के लिए कभी भी किसी अनजान व्यक्ति को अपने फोन पर आया कोड या ओटीपी न बताएं। रीसेट की प्रक्रिया केवल खुद ही करें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'cyber-helpline-1930-ceir',
    prevTopicTitle: '1930 हेल्पलाइन व CEIR पोर्टल',
    nextTopicSlug: 'payment-hurdles-collect-traps',
    nextTopicTitle: 'गलत पैसे कटें या UPI अटके तो क्या करें'
  },
  'safety-part7-payment-hurdles-collect-traps': {
    badge: 'पेमेंट सुरक्षा (#174)',
    topicTitle: 'खाते से गलत पैसे कटें या UPI अटके तो क्या करें',
    subtitle: 'एटीएम में पैसे कटना, पेंडिंग यूपीआई और धोखेबाज "पेमेंट रिक्वेस्ट" से बचाव',
    infographicNum: '#174',
    problemDesc: 'एटीएम से कैश नहीं निकला पर पैसे कट गए, या दुकानदार को भेजा पैसा "Pending" आ गया। सही नियम जानने से दोबारा पैसे कटने का नुकसान नहीं होता।',
    keyLearnings: [
      'एटीएम में पैसे कटने पर तुरंत मशीन की आईडी नोट करें और बैंक को कॉल करें; आरबीआई के नियमानुसार निर्धारित समय में पैसा बैंक खाते में वापस आ जाता है।',
      'यूपीआई में "Pending" का मतलब है पैसा आपके खाते से निकल चुका है पर बैंक सर्वर में अटका है — कभी भी उसी समय दोबारा पैसे न भेजें।',
      'गोल्डन नियम: पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन दर्ज नहीं करना पड़ता; पिन केवल पैसे भेजने के लिए होता है।',
      'अनजान कॉलर यदि "रिफंड" के नाम पर आपके ऐप में पेमेंट रिक्वेस्ट (Collect Request) भेजे, तो उसे तुरंत Decline करें।'
    ],
    practiceTitle: 'UPI Dispute दर्ज करना',
    practiceTask: 'अपने PhonePe, GPay या Paytm के History सेक्शन में जाएं और किसी पुरानी ट्रांजैक्शन को खोलकर देखें कि "Need Help" या "Raise Dispute" का विकल्प कहां होता है।',
    safetyNotice: 'याद रखें: पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन दर्ज नहीं करना पड़ता। पिन केवल खाते से पैसे भेजने के लिए होता है। क्यूआर कोड स्कैन करने से हमेशा आपके खाते से पैसा कटता है, आता कभी नहीं।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'account-lockout-password-reset',
    prevTopicTitle: 'पासवर्ड भूल जाएं तो रीसेट करें',
    nextTopicSlug: 'hardware-freeze-black-screen-restart',
    nextTopicTitle: 'फोन हैंग होने पर फोर्स रीस्टार्ट'
  },
  'safety-part8-hardware-freeze-black-screen-restart': {
    badge: 'हार्डवेयर ट्रबलशूटिंग (#175)',
    topicTitle: 'फोन हैंग या स्क्रीन काली होने पर फोर्स रीस्टार्ट',
    subtitle: 'टच काम न करना, स्क्रीन काली होना और गर्म फोन को सुरक्षित ठंडा करने के सरल कदम',
    infographicNum: '#175',
    problemDesc: 'फोन अचानक पूरी तरह फ्रीज हो गया या स्क्रीन काली पड़ गई। दुकान पर ले जाने से पहले घर पर ही इसे रीस्टार्ट किया जा सकता है।',
    keyLearnings: [
      'फोर्स रीस्टार्ट (Force Restart): पावर बटन और वॉल्यूम डाउन (या कुछ मॉडल्स में वॉल्यूम अप) बटन को एक साथ 10-15 सेकंड तक दबाकर रखें, जब तक फोन का लोगो न दिख जाए।',
      'यदि स्क्रीन बिल्कुल न जले, तो ओरिजिनल चार्जर से कम से कम 30 मिनट तक चार्जिंग पर लगाकर छोड़ें, फिर ऑन करें।',
      'यदि फोन बहुत गर्म हो जाए, तो कवर हटाएं और 15 मिनट के लिए फ्लाइट मोड में रखकर ठंडा होने दें।',
      'फोन स्टोरेज 85% से ज्यादा भरने पर फोन धीमा होता है — समय-समय पर गैर-जरूरी वीडियो डिलीट करते रहें।'
    ],
    practiceTitle: 'फोन का फोर्स रीस्टार्ट समझें',
    practiceTask: 'अपने फोन के पावर और वॉल्यूम बटन को पहचानें। सामान्य स्थिति में फोन को महीने में एक बार सामान्य रूप से रीस्टार्ट जरूर करें।',
    safetyNotice: 'ध्यान दें: अलग-अलग फोन मॉडल में फोर्स रीस्टार्ट के बटन अलग हो सकते हैं (जैसे पावर + वॉल्यूम डाउन, या पावर + वॉल्यूम अप)। गर्म फोन को ठंडा करने के लिए कभी फ्रिज में न रखें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'payment-hurdles-collect-traps',
    prevTopicTitle: 'गलत पैसे कटें या UPI अटके तो क्या करें',
    nextTopicSlug: 'digital-arrest-scam-defense',
    nextTopicTitle: 'डिजिटल अरेस्ट से बचाव'
  },
  'safety-part9-digital-arrest-scam-psychology': {
    badge: 'स्कैम साइकोलॉजी (#176)',
    topicTitle: '"डिजिटल अरेस्ट" और फर्जी पुलिस कॉल से बचाव',
    subtitle: 'वीडियो कॉल पर गिरफ्तारी का डर दिखाकर पैसे ऐंठने वाली ठगी का पर्दाफाश',
    infographicNum: '#176',
    problemDesc: 'ठग फोन करके कहते हैं: "आपके पार्सल में गैरकानूनी सामान मिला है, आपके खिलाफ अरेस्ट वारंट है"। फिर वीडियो कॉल पर नकली पुलिस अफसर बनकर कमरे में बंद रहने और पैसे ट्रांसफर करने का दबाव बनाते हैं।',
    keyLearnings: [
      'कानूनी सच्चाई: भारत के कानून में "डिजिटल अरेस्ट" नाम की कोई व्यवस्था नहीं है। यह 100% ठगी है।',
      'पुलिस, सीबीआई, ईडी या कोई भी एजेंसी कभी भी व्हाट्सएप वीडियो कॉल या स्काइप पर पूछताछ या गिरफ्तारी नहीं करती।',
      'सरकारी एजेंसियां कभी भी सत्यापन या जमानत के नाम पर अपने निजी बैंक खातों में पैसे ट्रांसफर करने को नहीं कहतीं।',
      'जैसे ही कोई वीडियो कॉल पर गिरफ्तारी की धमकी दे, बिना डरे तुरंत फोन काटें और स्थानीय पुलिस (112) या 1930 पर सूचना दें।'
    ],
    practiceTitle: 'ठगों के 3 मुख्य पैंतरे पहचानें',
    practiceTask: 'याद रखें: (1) डर पैदा करना, (2) किसी को न बताने का दबाव, और (3) तुरंत पैसे ट्रांसफर करने की जल्दीबाजी। इनमें से कोई भी दिखे तो फोन तुरंत काटें और परिवार को बताएं।',
    safetyNotice: 'सरकारी जांच एजेंसियां कभी भी वीडियो कॉल पर हिरासत में नहीं लेतीं और न ही सत्यापन के लिए पैसे मांगती हैं। ऐसा कॉल आते ही तुरंत काटें, परिवार को बताएं और 1930 पर रिपोर्ट करें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'hardware-freeze-black-screen-restart',
    prevTopicTitle: 'फोन हैंग होने पर फोर्स रीस्टार्ट',
    nextTopicSlug: 'first-5-minutes-fraud-response',
    nextTopicTitle: 'फ्रॉड के पहले 5 मिनट'
  },
  'safety-part9-digital-arrest-scam-defense': {
    badge: 'स्कैम साइकोलॉजी (#176)',
    topicTitle: '"डिजिटल अरेस्ट" और फर्जी पुलिस कॉल से बचाव',
    subtitle: 'वीडियो कॉल पर गिरफ्तारी का डर दिखाकर पैसे ऐंठने वाली ठगी का पर्दाफाश',
    infographicNum: '#176',
    problemDesc: 'ठग फोन करके कहते हैं: "आपके पार्सल में गैरकानूनी सामान मिला है, आपके खिलाफ अरेस्ट वारंट है"। फिर वीडियो कॉल पर नकली पुलिस अफसर बनकर कमरे में बंद रहने और पैसे ट्रांसफर करने का दबाव बनाते हैं।',
    keyLearnings: [
      'कानूनी सच्चाई: भारत के कानून में "डिजिटल अरेस्ट" नाम की कोई व्यवस्था नहीं है। यह 100% ठगी है।',
      'पुलिस, सीबीआई, ईडी या कोई भी एजेंसी कभी भी व्हाट्सएप वीडियो कॉल या स्काइप पर पूछताछ या गिरफ्तारी नहीं करती।',
      'सरकारी एजेंसियां कभी भी सत्यापन या जमानत के नाम पर अपने निजी बैंक खातों में पैसे ट्रांसफर करने को नहीं कहतीं।',
      'जैसे ही कोई वीडियो कॉल पर गिरफ्तारी की धमकी दे, बिना डरे तुरंत फोन काटें और स्थानीय पुलिस (112) या 1930 पर सूचना दें।'
    ],
    practiceTitle: 'ठगों के 3 मुख्य पैंतरे पहचानें',
    practiceTask: 'याद रखें: (1) डर पैदा करना, (2) किसी को न बताने का दबाव, और (3) तुरंत पैसे ट्रांसफर करने की जल्दीबाजी। इनमें से कोई भी दिखे तो फोन तुरंत काटें और परिवार को बताएं।',
    safetyNotice: 'सरकारी जांच एजेंसियां कभी भी वीडियो कॉल पर हिरासत में नहीं लेतीं और न ही सत्यापन के लिए पैसे मांगती हैं। ऐसा कॉल आते ही तुरंत काटें, परिवार को बताएं और 1930 पर रिपोर्ट करें।',
    sectionGroup: 'emergency-masterclass',
    prevTopicSlug: 'hardware-freeze-black-screen-restart',
    prevTopicTitle: 'फोन हैंग होने पर फोर्स रीस्टार्ट',
    nextTopicSlug: 'first-5-minutes-fraud-response',
    nextTopicTitle: 'फ्रॉड के पहले 5 मिनट'
  },
  'safety-incident-response-critical-first-5-minutes': {
    badge: 'गोल्डन ऑवर रिस्पॉन्स (#177)',
    topicTitle: 'फ्रॉड होते ही पहले 5 मिनट में क्या करें',
    subtitle: 'धोखाधड़ी का अहसास होते ही त्वरित कदम उठाकर अपने खाते सुरक्षित करने का प्रोटोकॉल',
    infographicNum: '#177',
    problemDesc: 'गलती से फ्रॉड लिंक पर क्लिक होने या खाते से पैसे कटने का मैसेज आने पर घबराने के बजाय पहले 5 मिनट में सही कदम उठाना सबसे महत्वपूर्ण है।',
    keyLearnings: [
      'मिनट 1: फोन का इंटरनेट तुरंत बंद करें (Flight Mode ऑन करें या वाई-फाई/डेटा बंद करें)।',
      'मिनट 2: बैंक के टोल-फ्री नंबर पर कॉल करके अपना डेबिट कार्ड, नेट बैंकिंग और यूपीआई तुरंत ब्लॉक करवाएं।',
      'मिनट 3: राष्ट्रीय साइबर हेल्पलाइन 1930 पर कॉल करें और लेन-देन का समय, राशि और बैंक विवरण दर्ज कराएं।',
      'मिनट 4: cybercrime.gov.in पर जाकर formal complaint दर्ज कराएं और पावती संख्या (Acknowledgement No) संभालें।',
      'मिनट 5: नजदीकी पुलिस थाने में जाकर लिखित शिकायत दें ताकि कानूनी प्रक्रिया शुरू हो सके।'
    ],
    practiceTitle: 'बैंक का ब्लॉक नंबर अपने फोन में रखें',
    practiceTask: 'अपने बैंक का 24x7 फ्रॉड हेल्पलाइन नंबर अपने फोन में "Bank Emergency Block" नाम से सेव करें ताकि संकट के समय खोजना न पड़े।',
    safetyNotice: 'धोखाधड़ी का अहसास होते ही बिना देरी किए 1930 पर कॉल करें। जितनी जल्दी शिकायत दर्ज होगी, ठग के बैंक खाते को चिन्हित करने में उतनी मदद मिलती है।',
    sectionGroup: 'incident-defense',
    prevTopicSlug: 'digital-arrest-scam-defense',
    prevTopicTitle: 'डिजिटल अरेस्ट से बचाव',
    nextTopicSlug: 'whatsapp-unauthorized-messages-recovery',
    nextTopicTitle: 'अनजान WhatsApp मैसेज जाएं तो क्या करें'
  }
}
