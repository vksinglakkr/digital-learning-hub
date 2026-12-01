import type { CuriosityCard } from './curiosityBannerData'

/**
 * 5 Senior-friendly curiosity cards for Digital Banking SmartClass
 * Focus: Real-life safety, cardless ATMs, QR solutions & self-service kiosks
 * All targetUrl routes link directly to real published topics in the digital-banking category.
 */
export const SMART_BANKING_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'banking-curiosity-pin-receive',
    problem: 'क्या किसी से पैसे प्राप्त करने के लिए भी UPI PIN डालना पड़ता है? ⚠️',
    solution: 'बिल्कुल नहीं! UPI PIN केवल पैसे भेजने (Debit) के लिए होता है। पैसे आने (Credit) पर कभी कोई पिन नहीं डालना होता।',
    targetUrl: '/category/digital-banking/topic/banking-faq-basics',
    actionLabel: 'सच्चाई समझें',
    tag: 'UPI PIN Safety',
    iconType: 'filter'
  },
  {
    id: 'banking-curiosity-whatsapp-qr',
    problem: 'व्हाट्सएप पर QR कोड की फ़ोटो आई है — एक ही फोन से उसे स्कैन करके पैसे कैसे भेजें? 📲',
    solution: 'PhonePe या GPay के स्कैनर में ऊपर "गैलरी" आइकन दबाएं और वह फ़ोटो चुनकर सुरक्षित भुगतान करें।',
    targetUrl: '/category/digital-banking/topic/banking-gallery-qr-payment',
    actionLabel: 'तरीका सीखें',
    tag: 'Gallery QR',
    iconType: 'drive'
  },
  {
    id: 'banking-curiosity-cardless-atm',
    problem: 'ATM कार्ड घर छूट गया और तुरंत कैश चाहिए — क्या बिना कार्ड के ATM से पैसे निकल सकते हैं? 🏧',
    solution: 'हाँ! YONO Cash या UPI-ATM (ICCW) से ATM स्क्रीन पर QR स्कैन करके 2 मिनट में बिना कार्ड नकदी निकालें।',
    targetUrl: '/category/digital-banking/topic/banking-cardless-atm-cash',
    actionLabel: 'कैश निकालना सीखें',
    tag: 'Cardless ATM',
    iconType: 'clock'
  },
  {
    id: 'banking-curiosity-cdm-deposit',
    problem: 'बैंक में नकदी जमा करने के लिए लंबी लाइन से कैसे बचें? 🏦',
    solution: 'शाखा के बाहर लगी कैश डिपॉजिट मशीन (CDM) में अकाउंट नंबर डालकर नोट सीधे मशीन में जमा करें — तुरंत रसीद मिलती है।',
    targetUrl: '/category/digital-banking/topic/banking-self-service-kiosks',
    actionLabel: 'CDM उपयोग सीखें',
    tag: 'Cash Deposit Kiosk',
    iconType: 'template'
  },
  {
    id: 'banking-curiosity-green-pin',
    problem: 'ATM कार्ड का पिन भूल गए तो क्या बैंक शाखा में अर्जी देनी पड़ेगी? 🔑',
    solution: 'नहीं! किसी भी नजदीकी ATM पर मोबाइल OTP आधारित "ग्रीन पिन" विकल्प चुनकर 2 मिनट में नया मजबूत पिन खुद बनाएं।',
    targetUrl: '/category/digital-banking/topic/banking-atm-green-pin',
    actionLabel: 'पिन बनाना सीखें',
    tag: 'ATM Green PIN',
    iconType: 'drive'
  }
]
