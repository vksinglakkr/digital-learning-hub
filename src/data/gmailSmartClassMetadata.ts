/**
 * Gmail SmartClass Metadata
 * SmartClass Part 2: 3 infographics (59.png, 178.jpg, 179.jpg) -> 2 topics
 */

export interface GmailSmartClassTopicMetadata {
  badge: string
  topicTitle: string
  subtitle: string
  infographicNums: string
  summary: string
  keyLearnings: string[]
  practiceTitle: string
  practiceTask: string
  safetyNote?: string
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

export const GMAIL_SMARTCLASS_METADATA: Record<string, GmailSmartClassTopicMetadata> = {
  'gmail-inbox-decluttering': {
    badge: 'स्मार्ट क्लास: डिजिटल स्वच्छता',
    topicTitle: 'ईमेल इनबॉक्स की सफाई व व्यवस्था',
    subtitle: 'रोज़ सिर्फ 5 मिनट में 4 आसान तरीकों से अनचाही ईमेल्स हटाएं, जरूरी ईमेल लेबल व स्टार करें',
    infographicNums: '#59',
    summary: 'इनबॉक्स में अनचाहे विज्ञापन और प्रमोशनल ईमेल्स भर जाने से जरूरी संदेश ढूँढना मुश्किल हो जाता है। रोज़ केवल 5 मिनट में 4 स्मार्ट तरीके अपनाकर आप अपने Gmail को साफ और व्यवस्थित रख सकते हैं।',
    keyLearnings: [
      'Unsubscribe करना: Promotions या अनचाही ईमेल खोलकर सबसे नीचे जाएँ, Unsubscribe पर क्लिक करें और Confirm करें।',
      'Labels बनाना: Gmail मेन्यू (☰) से Labels पर + क्लिक करें (जैसे Bills, Work, Personal, Important) और ईमेल को उस Label में Move करें।',
      'Favourite / Star करना: बैंक स्टेटमेंट, टिकट या बिल जैसी महत्वपूर्ण ईमेल खोलकर ऊपर तारे (★) पर क्लिक करें ताकि वे जल्दी मिलें।',
      'अनचाही Email Delete करना: फालतू ऑफर्स व विज्ञापन चुनकर Delete (🗑️) पर क्लिक करें जिससे इनबॉक्स हल्का और साफ रहे।'
    ],
    practiceTitle: '5 मिनट का इनबॉक्स अभ्यास',
    practiceTask: 'अपने इनबॉक्स में आए किसी भी 2 पुराने प्रमोशनल ईमेल्स को Unsubscribe करें और महत्वपूर्ण बैंक या बिल ईमेल पर Star (★) लगाएँ।',
    safetyNote: 'सावधानी: किसी भी ईमेल को डिलीट करने से पहले प्रेषक का नाम जरूर जाँच लें। जरूरी बैंक स्टेटमेंट, बिल या सरकारी दस्तावेज डिलीट न करें।',
    nextTopicSlug: 'gmail-account-recovery',
    nextTopicTitle: 'Gmail अकाउंट रिकवरी व सुरक्षा'
  },
  'gmail-account-recovery': {
    badge: 'स्मार्ट क्लास: खाता सुरक्षा',
    topicTitle: 'Gmail अकाउंट रिकवरी व सुरक्षा',
    subtitle: 'पासवर्ड भूलने पर Backup मोबाइल/ईमेल और Google के g.co/recover टूल से अपना खाता वापस पाएँ',
    infographicNums: '#178, #179',
    summary: 'अगर आप Gmail का पासवर्ड भूल गए हैं या लॉगिन नहीं हो रहा है, तो "Forgot password?" के ज़रिए Backup Mobile या Backup Email से नया पासवर्ड बना सकते हैं। और यदि बैकअप विकल्प न हों, तो Google के आधिकारिक टूल g.co/recover से खाता रिकवर किया जा सकता है।',
    keyLearnings: [
      'Backup मोबाइल या ईमेल से रिकवरी: लॉगिन पेज पर "Forgot password?" चुनें और Backup Mobile Number (6-अंकीय SMS/Call कोड) या Backup Email पर कोड लेकर नया मजबूत पासवर्ड बनाएँ।',
      'आधिकारिक टूल g.co/recover: बैकअप विकल्प न होने पर g.co/recover खोलें और पुराना पासवर्ड, खाता कब बनाया था, व किस डिवाइस/स्थान से लॉगिन करते थे जैसी जानकारी भरें।',
      'स्वचालित प्रक्रिया व Support Community: Google व्यक्तिगत ईमेल का सीधा सपोर्ट नहीं देता और रिकवरी स्वचालित होती है; मदद न मिलने पर Google Support Community में Error लिख सकते हैं।',
      'रिकवर होने के बाद तुरंत सुरक्षा: खाता वापस मिलते ही Recovery Phone व Email अपडेट करें, 2-Step Verification ON करें और Unknown Devices से Logout करें।'
    ],
    practiceTitle: 'अकाउंट सुरक्षा जांच अभ्यास',
    practiceTask: 'अपने Google Account की Security सेटिंग में जाकर आज ही जाँचें कि आपका चालू Recovery Phone और Recovery Email अपडेट है, और किसी अनजान डिवाइस पर लॉगिन खुला न हो।',
    safetyNote: 'अति-महत्वपूर्ण: अपना पासवर्ड या 6-अंकीय वेरिफिकेशन कोड कभी किसी के साथ साझा न करें। दूसरों के मोबाइल या कंप्यूटर पर इस्तेमाल के बाद हमेशा Logout करें।',
    prevTopicSlug: 'gmail-inbox-decluttering',
    prevTopicTitle: 'ईमेल इनबॉक्स की सफाई व व्यवस्था'
  }
}
