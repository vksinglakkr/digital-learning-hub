import type { CuriosityCard } from './curiosityBannerData'

/**
 * 5 Senior-friendly curiosity cards for Google Maps & Travel
 * Guiding Principle: First create curiosity, then explain the benefit, then teach the skill.
 * All targetUrl routes link directly to existing, published topics in the maps-travel category.
 */
export const MAPS_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'maps-curiosity-offline',
    problem: 'क्या बिना इंटरनेट के भी Google Maps रास्ता दिखा सकता है? 🤔',
    solution: 'हाँ! सफर पर निकलने से पहले Offline Map डाउनलोड कर लें, नेटवर्क न होने पर भी नेविगेशन चलेगा।',
    targetUrl: '/category/maps-travel/topic/offline-google-maps',
    actionLabel: 'सीखें कैसे',
    tag: 'Offline Maps',
    iconType: 'drive'
  },
  {
    id: 'maps-curiosity-future-traffic',
    problem: 'क्या कल सुबह का ट्रैफिक आज ही देखा जा सकता है? 🚦',
    solution: 'बिल्कुल! "Set Depart Time" से किसी भी दिन और समय का अनुमानित ट्रैफिक पहले से जान सकते हैं।',
    targetUrl: '/category/maps-travel/topic/traffic-prediction-depart-time',
    actionLabel: 'देखें कैसे',
    tag: 'Future Traffic',
    iconType: 'clock'
  },
  {
    id: 'maps-curiosity-street-view',
    problem: 'तंग गली में गाड़ी ले जाने से पहले कैसे जानें कि आगे रास्ता बंद तो नहीं? 🚗',
    solution: 'Street View से घर बैठे रास्ते की 360° फोटो देखकर सड़क की चौड़ाई और मोड़ पहले ही देख सकते हैं।',
    targetUrl: '/category/maps-travel/topic/street-view-pre-check',
    actionLabel: 'देखें कैसे',
    tag: 'Street View',
    iconType: 'filter'
  },
  {
    id: 'maps-curiosity-measure-distance',
    problem: 'बिना गाड़ी चलाए या फीता लिए दो जगहों के बीच की सटीक दूरी कैसे नापें? 📐',
    solution: 'मैप के "Measure Distance" से स्क्रीन पर दो बिंदु जोड़कर खेत या रास्ते की दूरी मीटर में नाप सकते हैं।',
    targetUrl: '/category/maps-travel/topic/measure-distance-on-maps',
    actionLabel: 'नापना सीखें',
    tag: 'Measure Distance',
    iconType: 'template'
  },
  {
    id: 'maps-curiosity-uts-platform',
    problem: 'क्या स्टेशन पर बिना टिकट खिड़की की लंबी लाइन में लगे प्लेटफॉर्म टिकट मिल सकता है? 🎫',
    solution: 'हाँ! रेलवे के आधिकारिक UTS ऐप से केवल 1 मिनट में अपने मोबाइल से प्लेटफॉर्म टिकट निकाल सकते हैं।',
    targetUrl: '/category/maps-travel/topic/uts-paperless-rail-tickets',
    actionLabel: 'तरीका देखें',
    tag: 'UTS Ticket',
    iconType: 'task'
  }
]
