import type { CuriosityCard } from './curiosityBannerData'

/**
 * 5 Senior-friendly curiosity cards for Mobile Basics & Smart Features
 * ("मोबाइल की स्मार्ट दुनिया")
 * Guiding Principle: First spark curiosity, explain the practical benefit, then link to the visual lesson.
 * Every targetUrl points directly to a published topic in the smart-work category.
 */
export const MOBILE_BASICS_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'mobile-curiosity-digital-wellbeing',
    problem: 'क्या आपको पता चलता है कि पूरे दिन में आपका फोन कितनी देर और किस ऐप पर चला? ⏱️',
    solution: 'हाँ! फोन की Digital Wellbeing सेटिंग में आपका रोज़ का समय और हर ऐप पर खर्च हुए मिनट साफ दिखते हैं — साथ ही समय सीमा (Timer) भी लग जाती है।',
    targetUrl: '/category/smart-work/topic/mobile-digital-wellbeing',
    actionLabel: 'Dashboard देखना सीखें',
    tag: 'Digital Wellbeing',
    iconType: 'clock'
  },
  {
    id: 'mobile-curiosity-battery-charging',
    problem: 'क्या रातभर फोन चार्ज पर छोड़ने से बैटरी खराब हो जाती है — या यह सिर्फ एक मिथक है? 🔋',
    solution: 'आधुनिक स्मार्टफोन 100% होते ही चार्जिंग रोक देते हैं, लेकिन 20% से 80% के बीच चार्ज रखना और गर्मी से बचाना बैटरी की उम्र बढ़ाने में मदद करता है।',
    targetUrl: '/category/smart-work/topic/mobile-battery-charging-rules',
    actionLabel: 'सही चार्जिंग नियम जानें',
    tag: 'Battery Care',
    iconType: 'template'
  },
  {
    id: 'mobile-curiosity-same-phone-qr',
    problem: 'अगर किसी ने आपके WhatsApp पर पेमेंट का QR कोड भेजा है, तो उसी फोन से कैसे स्कैन करें? 📸',
    solution: 'बहुत आसान! QR फोटो को Gallery में सेव करें और UPI ऐप में "Scan from Gallery" दबाकर भुगतान करें — दूसरे फोन की जरूरत नहीं।',
    targetUrl: '/category/smart-work/topic/mobile-scan-qr-same-phone',
    actionLabel: 'आसान तरीका देखें',
    tag: 'QR फ्रॉम गैलरी',
    iconType: 'drive'
  },
  {
    id: 'mobile-curiosity-handwriting-ocr',
    problem: 'क्या कॉपी या रजिस्टर में हाथ से लिखे नोट्स को बिना टाइप किए सीधे WhatsApp टेक्स्ट में बदला जा सकता है? 📝',
    solution: 'बिल्कुल! Google Lens से पन्ने की फोटो लें और "Copy text" दबाकर लिखावट को सीधे टाइप किए हुए टेक्स्ट में कॉपी करें।',
    targetUrl: '/category/smart-work/topic/mobile-handwriting-ocr-copy',
    actionLabel: 'Lens ट्रिक सीखें',
    tag: 'Handwriting Copy',
    iconType: 'filter'
  },
  {
    id: 'mobile-curiosity-mobile-hotspot',
    problem: 'घर का Wi-Fi बंद हो जाए या आप बाहर हों, तो अपने मोबाइल से लैपटॉप या दूसरे फोन पर इंटरनेट कैसे चलाएं? 📶',
    solution: 'फोन का Personal Hotspot चालू करें और सुरक्षित पासवर्ड के साथ अपने लैपटॉप या परिवार के फोन से Wi-Fi जोड़ें।',
    targetUrl: '/category/smart-work/topic/mobile-hotspot-setup-guide',
    actionLabel: 'Hotspot सेटअप सीखें',
    tag: 'Mobile Hotspot',
    iconType: 'mail'
  }
]
