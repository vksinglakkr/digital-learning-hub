import type { CuriosityCard } from './curiosityBannerData'

/**
 * 5 Senior-friendly curiosity cards for Digital Safety & Emergency Help ("सतर्क भी, सुरक्षित भी")
 * Guiding Principle: First create curiosity, then explain the benefit, then teach the skill.
 * All targetUrl routes link directly to real published topics in the digital-safety category.
 */
export const SAFETY_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'safety-curiosity-lost-mode',
    problem: 'क्या खोए हुए फोन की स्क्रीन पर अपना दूसरा नंबर और संदेश दिखाया जा सकता है? 📱',
    solution: 'हाँ! घर बैठे Find My Device से स्क्रीन लॉक करें और पाने वाले के लिए अपना दूसरा संपर्क नंबर स्क्रीन पर दिखाएं।',
    targetUrl: '/category/digital-safety/topic/lost-mode-find-my-device',
    actionLabel: 'तरीका सीखें',
    tag: 'Lost Phone Mode',
    iconType: 'drive'
  },
  {
    id: 'safety-curiosity-screen-share',
    problem: 'क्या बिना कोई OTP बताए भी सिर्फ स्क्रीन शेयर करने से बैंक खाता खाली हो सकता है? ⚠️',
    solution: 'हाँ! अनजान कॉलर के कहने पर AnyDesk या QuickSupport ऐप डालते ही वह आपकी स्क्रीन और बैंक मैसेज लाइव देख लेता है।',
    targetUrl: '/category/digital-safety/topic/fake-sms-malicious-apps',
    actionLabel: 'सावधानी जानें',
    tag: 'Screen Share Scam',
    iconType: 'filter'
  },
  {
    id: 'safety-curiosity-digital-arrest',
    problem: 'क्या "डिजिटल अरेस्ट" नाम की कोई कानूनी कार्रवाई भारत में सच में होती है? 🚨',
    solution: 'बिल्कुल नहीं! भारत के कानून में वीडियो कॉल पर अरेस्ट या जांच का कोई प्रावधान नहीं है — यह 100% फर्जीवाड़ा है।',
    targetUrl: '/category/digital-safety/topic/digital-arrest-scam-defense',
    actionLabel: 'सच्चाई समझें',
    tag: 'Digital Arrest Myth',
    iconType: 'template'
  },
  {
    id: 'safety-curiosity-golden-hour-1930',
    problem: 'साइबर फ्रॉड होते ही पहले 5 मिनट (गोल्डन ऑवर) में 1930 पर कॉल करने से पैसे कैसे बचते हैं? ⏳',
    solution: '1930 पर तुरंत सूचना देने से बैंक और पुलिस के नोडल अफसर ठग के खाते को तुरंत फ्रीज कर देते हैं ताकि पैसा निकाला न जा सके।',
    targetUrl: '/category/digital-safety/topic/first-5-minutes-fraud-response',
    actionLabel: 'गोल्डन ऑवर समझें',
    tag: 'Helpline 1930',
    iconType: 'clock'
  },
  {
    id: 'safety-curiosity-ceir-imei',
    problem: 'क्या सिम कार्ड निकाल देने के बाद भी चोरी हुआ मोबाइल हमेशा के लिए ब्लॉक हो सकता है? 🛡️',
    solution: 'हाँ! भारत सरकार के CEIR पोर्टल पर IMEI ब्लॉक करते ही फोन देश भर के सभी सिम और नेटवर्क पर हमेशा के लिए बंद हो जाता है।',
    targetUrl: '/category/digital-safety/topic/cyber-helpline-1930-ceir',
    actionLabel: 'ब्लॉक करना सीखें',
    tag: 'CEIR IMEI Block',
    iconType: 'drive'
  }
]
