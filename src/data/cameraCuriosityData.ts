import type { CuriosityCard } from './curiosityBannerData'

/**
 * 4 Senior-friendly curiosity cards for Camera, Photos & Backup
 * Guiding Principle: First create curiosity, then explain the benefit, then teach the skill.
 * All targetUrl routes link directly to existing, published topics in the camera-photos category.
 */
export const CAMERA_CURIOSITY_CARDS: CuriosityCard[] = [
  {
    id: 'camera-curiosity-palm-selfie',
    problem: 'क्या बिना स्क्रीन छुए सिर्फ हाथ दिखाकर सेल्फी ली जा सकती है? ✋',
    solution: 'हाँ! कैमरे के सामने बस अपनी हथेली (Palm) दिखाएँ, 3 सेकंड में अपने आप फोटो खिंच जाएगी।',
    targetUrl: '/category/camera-photos/topic/hands-free-selfie',
    actionLabel: 'ट्राई करें',
    tag: 'Palm Gesture',
    iconType: 'template'
  },
  {
    id: 'camera-curiosity-lost-phone',
    problem: 'अगर फोन खो जाए, तो क्या परिवार की पुरानी तस्वीरें हमेशा के लिए चली जाती हैं? 📱',
    solution: 'नहीं! अगर Google Photos Backup चालू है, तो नए फोन में ईमेल डालते ही सारी फोटो सुरक्षित मिल जाती हैं।',
    targetUrl: '/category/camera-photos/topic/lost-phone-photo-recovery',
    actionLabel: 'सुरक्षित करें',
    tag: 'Cloud Backup',
    iconType: 'drive'
  },
  {
    id: 'camera-curiosity-free-space',
    problem: 'क्या फोन की मेमोरी खाली करने पर भी हमारी तस्वीरें सुरक्षित रह सकती हैं? 💾',
    solution: '"Free Up Space" सिर्फ उन फोटो को फोन से हटाता है जो गूगल क्लाउड पर पहले से सुरक्षित हैं।',
    targetUrl: '/category/camera-photos/topic/free-up-space',
    actionLabel: 'स्पेस बनाएं',
    tag: 'Free Up Space',
    iconType: 'filter'
  },
  {
    id: 'camera-curiosity-quick-launch',
    problem: 'क्या फोन को अनलॉक किए बिना सिर्फ 1 सेकंड में कैमरा खोला जा सकता है? ⚡',
    solution: 'हाँ! फोन के पावर बटन को लगातार दो बार दबाते ही कैमरा तुरंत चालू हो जाता है।',
    targetUrl: '/category/camera-photos/topic/quick-camera-launch',
    actionLabel: 'सेटिंग देखें',
    tag: 'Quick Launch',
    iconType: 'clock'
  }
]
