/**
 * Citizen Services Topic Metadata
 * Shopping, Utilities & Daily Citizen Services (citizen-services)
 * 21 infographics → 13 topics across 4 sections
 */

export type CitizenServicesSectionGroup =
  | 'gov-portals'
  | 'online-shopping'
  | 'food-delivery'
  | 'utilities-bills'

export interface CitizenServicesTopicMetadata {
  badge: string
  topicTitle: string
  subtitle: string
  infographicNums: string   // e.g. "#71" or "#72, #73, #74"
  summary: string
  keyLearnings: string[]
  practiceTitle: string
  practiceTask: string
  safetyNote?: string
  sectionGroup: CitizenServicesSectionGroup
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 1 — सरकारी पोर्टल (Gov Portals)
// ─────────────────────────────────────────────────────────────────────────────

export const CITIZEN_SERVICES_TOPIC_METADATA: Record<string, CitizenServicesTopicMetadata> = {

  'essential-gov-portals': {
    badge: 'सचित्र संदर्भ पोस्टर',
    topicTitle: 'सरकारी वेबसाइटें — असली पहचान',
    subtitle: 'जरूरी सरकारी पोर्टल और उनके सही URL',
    infographicNums: '#4',
    summary: 'Aadhaar, PAN, DigiLocker, UMANG और IRCTC जैसे जरूरी सरकारी पोर्टल के असली URL का एक-पेज संदर्भ चार्ट। नकली वेबसाइटों से बचाव के लिए .gov.in और .nic.in डोमेन पहचानना सीखें।',
    keyLearnings: [
      'सरकारी वेबसाइट का URL हमेशा .gov.in या .nic.in से खत्म होता है',
      'Google में सर्च करने पर सरकारी साइट आमतौर पर पहले नंबर पर आती है',
      'Aadhaar: uidai.gov.in | PAN: incometax.gov.in | DigiLocker: digilocker.gov.in',
      'UMANG ऐप से 1200+ सरकारी सेवाएं एक जगह मिलती हैं',
      'किसी भी लिंक पर क्लिक करने से पहले URL ध्यान से जांचें'
    ],
    practiceTitle: 'आज का अभ्यास',
    practiceTask: 'Chrome में DigiLocker की वेबसाइट खोलें और URL में .gov.in देखें। अपना Aadhaar या Driving Licence डिजिटल रूप में देखें।',
    safetyNote: 'Google में "Aadhaar Card" सर्च करने पर कभी-कभी फर्जी वेबसाइट भी दिखती हैं। हमेशा URL में "uidai.gov.in" देखकर ही खोलें।',
    sectionGroup: 'gov-portals',
    nextTopicSlug: 'grocery-overview',
    nextTopicTitle: 'ऑनलाइन शॉपिंग और सेवाएं: 5 काम के क्षेत्र'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 2 — ऑनलाइन शॉपिंग (Online Shopping)
  // ─────────────────────────────────────────────────────────────────────────

  'grocery-overview': {
    badge: 'अवलोकन चार्ट',
    topicTitle: 'ऑनलाइन शॉपिंग और सेवाएं: 5 काम के क्षेत्र',
    subtitle: 'किराना, खाना, दवाई, बिल और कपड़े — सब एक मोबाइल से',
    infographicNums: '#71',
    summary: 'ऑनलाइन खरीदारी और सेवाओं के 5 मुख्य क्षेत्रों का परिचय: किराना (Blinkit, BigBasket), खाना (Swiggy, Zomato), दवाई (PharmEasy), बिल भुगतान, और ई-कॉमर्स (Amazon, Flipkart)।',
    keyLearnings: [
      'किराना: BigBasket (बड़ा ऑर्डर) या Blinkit/Zepto (10 मिनट डिलीवरी)',
      'खाना: Swiggy और Zomato से रेस्टोरेंट का खाना घर पर',
      'दवाई: PharmEasy या 1mg से दवाएं और डॉक्टर परामर्श',
      'बिल: PhonePe, Google Pay से बिजली, गैस, DTH रिचार्ज',
      'ई-कॉमर्स: Amazon और Flipkart से घरेलू सामान, कपड़े'
    ],
    practiceTitle: 'पहला कदम',
    practiceTask: 'अपने फोन में Blinkit या BigBasket ऐप खोजें और देखें कि आपके घर तक डिलीवरी उपलब्ध है या नहीं।',
    sectionGroup: 'online-shopping',
    prevTopicSlug: 'essential-gov-portals',
    prevTopicTitle: 'सरकारी वेबसाइटें — असली पहचान',
    nextTopicSlug: 'quick-grocery-delivery',
    nextTopicTitle: 'Blinkit और Zepto: 10 मिनट में किराना'
  },

  'quick-grocery-delivery': {
    badge: 'किराना शॉपिंग',
    topicTitle: 'Blinkit और Zepto: 10 मिनट में किराना',
    subtitle: 'तुरंत किराना डिलीवरी — दूध, सब्जी, दवाई घर तक',
    infographicNums: '#73, #74',
    summary: 'Blinkit और Zepto जैसे Quick Commerce ऐप्स से 10-15 मिनट में किराने का सामान घर पर मंगाना सीखें। ऐप इंस्टॉल से लेकर पहला ऑर्डर देने तक के आसान चरण।',
    keyLearnings: [
      'Blinkit और Zepto बड़े शहरों में 10-15 मिनट में डिलीवरी करते हैं',
      'ऐप में पता डालें → सामान खोजें → कार्ट में डालें → UPI से पेमेंट करें',
      'पहले ऑर्डर पर अक्सर 50-100 रुपये की छूट मिलती है',
      'Cash on Delivery का विकल्प भी उपलब्ध रहता है',
      'ऑर्डर की लाइव ट्रैकिंग ऐप में ही दिखती है'
    ],
    practiceTitle: 'पहला ऑर्डर',
    practiceTask: 'Blinkit ऐप में अपना पता डालें और दूध या एक सब्जी खोजें। देखें कितने मिनट में डिलीवरी होगी — ऑर्डर देने की जरूरत नहीं।',
    safetyNote: 'पहली बार कोई ऐप से ऑर्डर करते समय छोटी राशि से शुरू करें। UPI PIN कभी किसी को न बताएं।',
    sectionGroup: 'online-shopping',
    prevTopicSlug: 'grocery-overview',
    prevTopicTitle: 'ऑनलाइन शॉपिंग और सेवाएं: 5 काम के क्षेत्र',
    nextTopicSlug: 'bigbasket-grocery',
    nextTopicTitle: 'BigBasket: हफ्ते भर की किराना शॉपिंग'
  },

  'bigbasket-grocery': {
    badge: 'किराना शॉपिंग',
    topicTitle: 'BigBasket: हफ्ते भर की किराना शॉपिंग',
    subtitle: 'बड़ा किराना ऑर्डर — घर पर समय पर डिलीवरी',
    infographicNums: '#72',
    summary: 'BigBasket से हफ्ते या महीने भर का किराना एक बार में ऑर्डर करना सीखें। Senior-friendly इंटरफेस, बड़ी फ़ोटो और आसान सर्च के साथ किराने की पूरी लिस्ट बनाएं।',
    keyLearnings: [
      'BigBasket 2-4 घंटे या अगले दिन की Scheduled Delivery देता है',
      'पसंदीदा सामान की Favourite List बनाकर बार-बार एक क्लिक में ऑर्डर करें',
      'हिंदी में सामान सर्च भी कर सकते हैं (जैसे: "दूध", "चावल")',
      'Fresh Fruits & Vegetables और Staples दोनों एक साथ मंगाएं',
      'SmartBasket फीचर से पुराने ऑर्डर दोबारा डालना आसान है'
    ],
    practiceTitle: 'अभ्यास',
    practiceTask: 'BigBasket ऐप में "चावल" सर्च करें और कीमतें देखें। Smart Basket में पुरानी खरीदारी की लिस्ट देखें।',
    sectionGroup: 'online-shopping',
    prevTopicSlug: 'quick-grocery-delivery',
    prevTopicTitle: 'Blinkit और Zepto: 10 मिनट में किराना',
    nextTopicSlug: 'ecom-shopping',
    nextTopicTitle: 'Amazon और Flipkart: ऑनलाइन खरीदारी'
  },

  'ecom-shopping': {
    badge: 'ई-कॉमर्स शॉपिंग',
    topicTitle: 'Amazon और Flipkart: ऑनलाइन खरीदारी',
    subtitle: 'रेटिंग देखकर खरीदें, ट्रैक करें और बेफिक्र रहें',
    infographicNums: '#76, #77',
    summary: 'Amazon India और Flipkart से घरेलू सामान, कपड़े या इलेक्ट्रॉनिक्स खरीदना सीखें। Product Ratings पढ़ना, ऑर्डर ट्रैक करना और Customer Care से मदद लेना — सब कुछ ऐप से।',
    keyLearnings: [
      'हमेशा 4+ Star Rating वाले Products ही खरीदें और Reviews जरूर पढ़ें',
      'Delivery Date ऑर्डर से पहले ही दिखती है — Prime पर 1-2 दिन में डिलीवरी',
      'ऑर्डर की लाइव ट्रैकिंग ऐप में "My Orders" में दिखती है',
      'Amazon Customer Care: 1800-3000-9009 (Free) — 24x7 हिंदी में',
      'Cash on Delivery का विकल्प उपलब्ध रहता है'
    ],
    practiceTitle: 'खरीदारी से पहले',
    practiceTask: 'Amazon ऐप में एक घरेलू सामान खोजें (जैसे: "steel tiffin")। सबसे ज्यादा Reviews वाला Product खोलें और Rating और Return Policy देखें।',
    safetyNote: 'केवल Amazon.in या Flipkart.com से खरीदें। WhatsApp या Facebook पर मिले "Amazon Sale" लिंक पर कभी क्लिक न करें — ये नकली हो सकते हैं।',
    sectionGroup: 'online-shopping',
    prevTopicSlug: 'bigbasket-grocery',
    prevTopicTitle: 'BigBasket: हफ्ते भर की किराना शॉपिंग',
    nextTopicSlug: 'ecom-returns-refunds',
    nextTopicTitle: 'सामान वापस करना और पैसे वापस पाना'
  },

  'ecom-returns-refunds': {
    badge: 'रिटर्न और रिफंड',
    topicTitle: 'सामान वापस करना और पैसे वापस पाना',
    subtitle: 'Return Request से Refund तक — पूरा तरीका',
    infographicNums: '#78',
    summary: 'ऑनलाइन मंगाया सामान पसंद न आए, टूटा हुआ आए या गलत आए तो घबराने की जरूरत नहीं। ऐप से Return Request डालें, Pickup Schedule करें और पैसे अपने आप वापस आते हैं।',
    keyLearnings: [
      'Return Window: Amazon पर आमतौर पर 10 दिन, Flipkart पर 7 दिन',
      'My Orders → Return/Replace → कारण चुनें → Pickup Date चुनें',
      'Free Pickup — घर से सामान उठाने आते हैं, कहीं जाना नहीं',
      'UPI Refund 2-5 दिन में, Bank Refund 5-7 दिन में आता है',
      'Broken या Wrong Item आने पर Photo लेकर तुरंत Return डालें'
    ],
    practiceTitle: 'याद रखें',
    practiceTask: 'अगली बार ऑनलाइन खरीदारी करते समय Return Policy ध्यान से पढ़ें। Product Page पर "Return Policy" लिंक ढूंढें।',
    sectionGroup: 'online-shopping',
    prevTopicSlug: 'ecom-shopping',
    prevTopicTitle: 'Amazon और Flipkart: ऑनलाइन खरीदारी',
    nextTopicSlug: 'swiggy-food-delivery',
    nextTopicTitle: 'Swiggy: घर पर रेस्टोरेंट का खाना'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 3 — खाना और दवाई (Food & Health)
  // ─────────────────────────────────────────────────────────────────────────

  'swiggy-food-delivery': {
    badge: 'खाना डिलीवरी',
    topicTitle: 'Swiggy: घर पर रेस्टोरेंट का खाना',
    subtitle: 'पसंदीदा रेस्टोरेंट से ऑर्डर करें, लाइव ट्रैक करें',
    infographicNums: '#79',
    summary: 'Swiggy से आसपास के रेस्टोरेंट का खाना घर पर मंगाना सीखें। Filter से थाली, दही-भल्ले या खिचड़ी जैसा Indian Food खोजें और Live Map में डिलीवरी ट्रैक करें।',
    keyLearnings: [
      'Filter में "Pure Veg" या "Rating 4+" लगाकर सही रेस्टोरेंट चुनें',
      'रेस्टोरेंट का Menu, Rating और Delivery Time ऑर्डर से पहले दिखता है',
      'Live Map में देखें कि डिलीवरी Boy कहाँ है',
      'Swiggy Genie से कोई भी चीज एक जगह से दूसरी जगह भेजें',
      'पहले ऑर्डर पर 50% तक छूट और Free Delivery उपलब्ध'
    ],
    practiceTitle: 'ऐप एक्सप्लोर करें',
    practiceTask: 'Swiggy ऐप में अपना पता डालें और "थाली" या "dal rice" सर्च करें। आसपास के Veg रेस्टोरेंट देखें — ऑर्डर बाद में करें।',
    safetyNote: 'पैकेजिंग Sealed हो और डिलीवरी Boy पहचान पत्र दिखाए। Swiggy कभी Phone पर OTP नहीं मांगता।',
    sectionGroup: 'food-delivery',
    prevTopicSlug: 'ecom-returns-refunds',
    prevTopicTitle: 'सामान वापस करना और पैसे वापस पाना',
    nextTopicSlug: 'zomato-food-dineout',
    nextTopicTitle: 'Zomato: खाना और रेस्टोरेंट डील्स'
  },

  'zomato-food-dineout': {
    badge: 'खाना और डाइनआउट',
    topicTitle: 'Zomato: खाना और रेस्टोरेंट डील्स',
    subtitle: 'होम डिलीवरी और रेस्टोरेंट में बैठकर खाने पर छूट',
    infographicNums: '#80, #81',
    summary: 'Zomato से घर पर खाना मंगाएं या Zomato Dineout से रेस्टोरेंट में बैठकर खाने पर 20-50% की छूट पाएं। बिल में Coupon लगाकर पैसे बचाएं।',
    keyLearnings: [
      'Zomato में Review, Photos और Menu देखकर रेस्टोरेंट चुनें',
      'Dineout: रेस्टोरेंट में खाने पर 20-50% छूट — पहले Table Book करें',
      'Pro Membership से Delivery Charges माफ और Extra छूट',
      'Group Order: एक साथ कई लोगों का खाना एक ऑर्डर में',
      'Rating के साथ Photo Review डालें — अच्छा रेस्टोरेंट सबके लिए उपयोगी'
    ],
    practiceTitle: 'डाइनआउट एक्सप्लोर करें',
    practiceTask: 'Zomato ऐप में "Dineout" Tab खोलें और आसपास के रेस्टोरेंट देखें। Dineout Offer में कितनी छूट मिल रही है देखें।',
    sectionGroup: 'food-delivery',
    prevTopicSlug: 'swiggy-food-delivery',
    prevTopicTitle: 'Swiggy: घर पर रेस्टोरेंट का खाना',
    nextTopicSlug: 'food-safety-hygiene',
    nextTopicTitle: 'खाना ऑर्डर करते समय सुरक्षा और स्वच्छता'
  },

  'food-safety-hygiene': {
    badge: 'खाना सुरक्षा',
    topicTitle: 'खाना ऑर्डर करते समय सुरक्षा और स्वच्छता',
    subtitle: 'सही रेस्टोरेंट चुनें और पैकेजिंग जांचें',
    infographicNums: '#82',
    summary: 'ऑनलाइन खाना ऑर्डर करते समय FSSAI License, Hygiene Rating और Sealed Packaging की जांच करना सीखें। ताजा और सुरक्षित खाने के लिए जरूरी नियम।',
    keyLearnings: [
      'FSSAI लाइसेंस नंबर वाले रेस्टोरेंट से ही ऑर्डर करें',
      'Tamper-Proof Seal टूटी हो तो खाना वापस करें',
      'Delivery Time 30-45 मिनट से ज्यादा होने पर खाने की गुणवत्ता घट सकती है',
      'Rating 3.5 से कम वाले रेस्टोरेंट से बचें',
      'खाना आने पर तुरंत जांचें — ठंडा, गलत या खराब हो तो तुरंत Report करें'
    ],
    practiceTitle: 'स्वास्थ्य सुरक्षा',
    practiceTask: 'Swiggy या Zomato में किसी रेस्टोरेंट का पेज खोलें। "FSSAI" लाइसेंस नंबर और Hygiene Rating ढूंढें।',
    safetyNote: 'खाना Swiggy/Zomato में Report करने पर Refund मिलता है। कभी भी Delivery Boy को खाने का OTP App के बाहर न बताएं।',
    sectionGroup: 'food-delivery',
    prevTopicSlug: 'zomato-food-dineout',
    prevTopicTitle: 'Zomato: खाना और रेस्टोरेंट डील्स',
    nextTopicSlug: 'pgi-hospital-booking',
    nextTopicTitle: 'PGI Chandigarh: OPD कार्ड ऑनलाइन'
  },

  'pgi-hospital-booking': {
    badge: 'स्वास्थ्य सेवा',
    topicTitle: 'PGI Chandigarh: OPD कार्ड ऑनलाइन',
    subtitle: 'सरकारी अस्पताल में पर्ची के लिए लाइन से मुक्ति',
    infographicNums: '#89',
    summary: 'PGI Chandigarh जैसे बड़े सरकारी अस्पतालों में OPD Registration अब ऑनलाइन संभव है। लंबी लाइन से बचें और डॉक्टर की Appointment घर से ही बुक करें।',
    keyLearnings: [
      'PGI Online Registration: pgimer.edu.in या OPD App से पर्ची बनवाएं',
      'मरीज का Aadhaar और फोन नंबर जरूरी है Registration के लिए',
      'OPD Appointment की तारीख और समय SMS पर आता है',
      'ऑनलाइन बुकिंग से घंटों की लाइन से बचें',
      'यही तरीका AIIMS, PGIMS Rohtak पर भी लागू होता है'
    ],
    practiceTitle: 'वेबसाइट देखें',
    practiceTask: 'Chrome में "PGI Chandigarh OPD Registration" सर्च करें और आधिकारिक pgimer.edu.in खोलें। OPD का Section देखें।',
    sectionGroup: 'food-delivery',
    prevTopicSlug: 'food-safety-hygiene',
    prevTopicTitle: 'खाना ऑर्डर करते समय सुरक्षा और स्वच्छता',
    nextTopicSlug: 'online-medicine',
    nextTopicTitle: 'दवाई ऑनलाइन मंगाना'
  },

  'online-medicine': {
    badge: 'दवाई और फार्मेसी',
    topicTitle: 'दवाई ऑनलाइन मंगाना',
    subtitle: 'PharmEasy और 1mg से दवाएं घर पर',
    infographicNums: '#75',
    summary: 'PharmEasy, 1mg या Tata 1mg से डॉक्टर की पर्ची अपलोड करके दवाएं घर पर मंगाएं। साथ में Blood Test Home Collection और Online Consultation की सुविधा भी।',
    keyLearnings: [
      'Prescription Upload करें → दवाएं चुनें → 1-2 दिन में डिलीवरी',
      'PharmEasy और 1mg पर 20-25% तक छूट मिलती है',
      'Lab Test: घर पर Blood Sample Collection और Report Online',
      'Online Doctor Consultation: ₹200-500 में 10-15 मिनट परामर्श',
      'Emergency: Netmeds और Apollo Pharmacy 2-4 घंटे में देते हैं'
    ],
    practiceTitle: 'पहला कदम',
    practiceTask: 'PharmEasy ऐप में एक सामान्य दवाई (जैसे: Paracetamol) सर्च करें और कीमत देखें। Online और Pharmacy की कीमत में फर्क देखें।',
    safetyNote: 'केवल Licensed Pharmacy ऐप्स (PharmEasy, 1mg, Apollo) से ही दवाएं मंगाएं। कभी भी बिना Prescription के Anti-Biotics ऑनलाइन न खरीदें।',
    sectionGroup: 'food-delivery',
    prevTopicSlug: 'pgi-hospital-booking',
    prevTopicTitle: 'PGI Chandigarh: OPD कार्ड ऑनलाइन',
    nextTopicSlug: 'electricity-bill-payment',
    nextTopicTitle: 'बिजली का बिल ऑनलाइन भरना'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SECTION 4 — बिल और सेवाएं (Utilities & Bills)
  // ─────────────────────────────────────────────────────────────────────────

  'electricity-bill-payment': {
    badge: 'बिल भुगतान',
    topicTitle: 'बिजली का बिल ऑनलाइन भरना',
    subtitle: 'लाइन से मुक्ति — 2 मिनट में बिल भरें',
    infographicNums: '#83',
    summary: 'DHBVN या किसी भी बिजली बोर्ड का बिल PhonePe, Google Pay या सीधी वेबसाइट से घर बैठे भरें। Account Number से बिल देखें और तुरंत Payment Confirmation पाएं।',
    keyLearnings: [
      'PhonePe → Electricity → अपना Discom चुनें → Account Number डालें → Pay',
      'DHBVN Portal: dhbvn.org.in पर भी सीधे बिल भर सकते हैं',
      'Payment Confirmation SMS और Receipt तुरंत आती है',
      'Due Date से पहले भरने पर Late Fee नहीं लगती',
      'Auto-Pay: हर महीने अपने आप बिल भरने का विकल्प'
    ],
    practiceTitle: 'बिल देखें',
    practiceTask: 'PhonePe में "Electricity" खोजें और DHBVN या अपना बिजली बोर्ड चुनें। Account Number डालकर बकाया बिल देखें — अभी Pay नहीं करना।',
    sectionGroup: 'utilities-bills',
    prevTopicSlug: 'online-medicine',
    prevTopicTitle: 'दवाई ऑनलाइन मंगाना',
    nextTopicSlug: 'water-bill-payment',
    nextTopicTitle: 'पानी का बिल ऑनलाइन भरना'
  },

  'water-bill-payment': {
    badge: 'बिल भुगतान',
    topicTitle: 'पानी का बिल ऑनलाइन भरना',
    subtitle: 'Water & Sewerage बिल — घर से भरें',
    infographicNums: '#84',
    summary: 'नगर निगम या जल बोर्ड का पानी और सीवर का बिल PhonePe, Google Pay या Municipal Corporation की वेबसाइट से ऑनलाइन भरें।',
    keyLearnings: [
      'PhonePe → Water → अपना नगर निगम/जल बोर्ड चुनें → Connection ID डालें',
      'Consumer Number बिल के ऊपर या बोर्ड के दस्तावेज में मिलता है',
      'कुछ शहरों में SMS पर Consumer Number से भी बिल भर सकते हैं',
      'Kurukshetra, Rohtak, Chandigarh सभी में ऑनलाइन भुगतान उपलब्ध है',
      'Receipt Download करके PDF में सेव करें'
    ],
    practiceTitle: 'पोर्टल देखें',
    practiceTask: 'Google में "[अपने शहर का नाम] water bill online payment" सर्च करें और आधिकारिक नगर निगम की वेबसाइट देखें।',
    sectionGroup: 'utilities-bills',
    prevTopicSlug: 'electricity-bill-payment',
    prevTopicTitle: 'बिजली का बिल ऑनलाइन भरना',
    nextTopicSlug: 'lpg-cylinder-booking',
    nextTopicTitle: 'LPG गैस सिलेंडर ऑनलाइन बुक करना'
  },

  'lpg-cylinder-booking': {
    badge: 'गैस बुकिंग',
    topicTitle: 'LPG गैस सिलेंडर ऑनलाइन बुक करना',
    subtitle: 'HP, Bharat, Indane — ऐप से बुकिंग और सब्सिडी चेक',
    infographicNums: '#85',
    summary: 'HP Gas, Bharat Gas या Indane का LPG सिलेंडर फोन से बुक करना सीखें। सब्सिडी जमा होने की जांच करें और पुराने बुकिंग इतिहास देखें।',
    keyLearnings: [
      'HP Gas: HPGas ऐप → Book → OTP → Confirm (2-3 दिन में डिलीवरी)',
      'Bharat Gas: आधिकारिक Missed Call 7710955555 या BharatGas ऐप (ebharatgas.com) से',
      'Indane: IVR 7718955555 या indane.co.in पोर्टल से',
      'PhonePe → LPG → अपना Gas Provider चुनें → Consumer ID डालें',
      'सब्सिडी: Bank Statement में DBTL Subsidy देखें'
    ],
    practiceTitle: 'बुकिंग ऐप देखें',
    practiceTask: 'अपनी गैस कंपनी का ऐप (HP Gas / Bharat Gas / Indane) फोन में देखें। नहीं है तो Play Store से Install करें और Consumer Number से Login करें।',
    sectionGroup: 'utilities-bills',
    prevTopicSlug: 'water-bill-payment',
    prevTopicTitle: 'पानी का बिल ऑनलाइन भरना',
    nextTopicSlug: 'mobile-recharge',
    nextTopicTitle: 'मोबाइल रिचार्ज और DTH'
  },

  'mobile-recharge': {
    badge: 'रिचार्ज',
    topicTitle: 'मोबाइल रिचार्ज और DTH',
    subtitle: 'प्रीपेड रिचार्ज और DTH पैक — घर बैठे चुनें',
    infographicNums: '#86, #87',
    summary: 'Jio, Airtel, Vi या BSNL का प्रीपेड मोबाइल रिचार्ज और Tata Play, Dish TV, Airtel DTH का Channel Pack ऑनलाइन चुनें और रिचार्ज करें। Plan Comparison से पैसे बचाएं।',
    keyLearnings: [
      'PhonePe → Mobile Recharge → अपना Number → Plan देखें → Pay',
      '28 दिन vs 84 दिन Plan: 84 दिन में प्रति दिन कम खर्च',
      'DTH: Set Top Box का Smartcard Number देखें और Pack चुनें',
      'Paytm या PhonePe पर Recharge करने पर 2-5% Cashback भी मिलता है',
      'Airtel Thanks ऐप से Airtel SIM और DTH दोनों एक साथ Manage करें'
    ],
    practiceTitle: 'Plan Compare करें',
    practiceTask: 'PhonePe में अपना Mobile Number डालकर Available Plans देखें। 28 दिन और 84 दिन के Plans की कीमत Compare करें।',
    sectionGroup: 'utilities-bills',
    prevTopicSlug: 'lpg-cylinder-booking',
    prevTopicTitle: 'LPG गैस सिलेंडर ऑनलाइन बुक करना',
    nextTopicSlug: 'property-tax-payment',
    nextTopicTitle: 'प्रॉपर्टी और हाउस टैक्स ऑनलाइन'
  },

  'property-tax-payment': {
    badge: 'नागरिक कर',
    topicTitle: 'प्रॉपर्टी और हाउस टैक्स ऑनलाइन',
    subtitle: 'Kurukshetra NDC Portal और Property Tax — ऑनलाइन और ऑफलाइन',
    infographicNums: '#92, #93',
    summary: 'कुरुक्षेत्र नगर परिषद का हाउस टैक्स NDC पोर्टल से भरना और ऑनलाइन बनाम ऑफलाइन Property Tax भुगतान की तुलना। कहाँ कितनी छूट और सुविधा मिलती है।',
    keyLearnings: [
      'NDC Portal (Kurukshetra): mc.kurukshetra.gov.in से हाउस टैक्स भरें',
      'Property ID और Mobile Number से Login करें',
      'ऑनलाइन भुगतान पर 2-5% की छूट और तुरंत Receipt',
      'ऑफलाइन: कार्यालय में लंबी लाइन, समय ज्यादा',
      'अन्य शहर: Google में "[शहर] Property Tax Online" सर्च करें'
    ],
    practiceTitle: 'पोर्टल देखें',
    practiceTask: 'Chrome में "Kurukshetra house tax online" या "[अपने शहर] property tax online" सर्च करें और आधिकारिक पोर्टल देखें।',
    sectionGroup: 'utilities-bills',
    prevTopicSlug: 'mobile-recharge',
    prevTopicTitle: 'मोबाइल रिचार्ज और DTH'
  }
}
