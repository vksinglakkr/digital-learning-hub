import type { CuriosityCard } from './curiosityBannerData'

/**
 * 5 Senior-friendly curiosity cards for Shopping, Utilities & Daily Citizen Services
 * ("घर बैठे हर काम — ऑनलाइन शॉपिंग, बिल और सेवाएं")
 * Guiding Principle: First create curiosity, then explain the benefit, then teach the skill.
 * All targetUrl routes link directly to real published topics in the citizen-services category.
 */
export const CITIZEN_SERVICES_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'citizen-curiosity-grocery',
    problem: 'क्या सुबह 10 मिनट में दूध, सब्जी और दवाई घर पर मंगाई जा सकती है — बिना बाहर निकले? 🛒',
    solution: 'हाँ! Blinkit और Zepto जैसे ऐप्स से 10 मिनट में किराने का सामान सीधे दरवाजे पर पहुंच जाता है।',
    targetUrl: '/category/citizen-services/topic/quick-grocery-delivery',
    actionLabel: 'तरीका देखें',
    tag: 'Quick Grocery',
    iconType: 'drive'
  },
  {
    id: 'citizen-curiosity-electricity-bill',
    problem: 'बिजली का बिल भरने के लिए घंटों लाइन में खड़े रहना — क्या यह अब जरूरी है? ⚡',
    solution: 'बिल्कुल नहीं! Phone Pe, Google Pay या DHBVN की वेबसाइट से घर बैठे 2 मिनट में बिल भरें।',
    targetUrl: '/category/citizen-services/topic/electricity-bill-payment',
    actionLabel: 'ऑनलाइन भरना सीखें',
    tag: 'Electricity Bill',
    iconType: 'clock'
  },
  {
    id: 'citizen-curiosity-returns',
    problem: 'ऑनलाइन मंगाया सामान पसंद न आए तो क्या पैसे वापस मिल सकते हैं? 📦',
    solution: 'हाँ! Amazon और Flipkart पर 7-10 दिन की Return Policy है — ऐप से ही Return Request डालें, Pickup घर से होगा।',
    targetUrl: '/category/citizen-services/topic/ecom-returns-refunds',
    actionLabel: 'रिटर्न प्रक्रिया सीखें',
    tag: 'Return & Refund',
    iconType: 'template'
  },
  {
    id: 'citizen-curiosity-gas-booking',
    problem: 'LPG गैस सिलेंडर बुक करने के लिए क्या अब डीलर के पास जाना जरूरी है? 🫙',
    solution: 'नहीं! Phone Pe, Paytm या सीधे HP/Bharat Gas ऐप से घर बैठे बुकिंग करें और सब्सिडी भी चेक करें।',
    targetUrl: '/category/citizen-services/topic/lpg-cylinder-booking',
    actionLabel: 'बुकिंग का तरीका देखें',
    tag: 'LPG Gas Booking',
    iconType: 'filter'
  },
  {
    id: 'citizen-curiosity-gov-portals',
    problem: 'सरकारी वेबसाइट असली है या नकली — यह कैसे पहचानें? 🏛️',
    solution: 'सरकारी वेबसाइट का URL हमेशा ".gov.in" या ".nic.in" से खत्म होता है। इस चार्ट में सभी जरूरी असली पोर्टल दिए हैं।',
    targetUrl: '/category/citizen-services/topic/essential-gov-portals',
    actionLabel: 'असली पोर्टल जानें',
    tag: 'Gov Portals',
    iconType: 'drive'
  }
]
