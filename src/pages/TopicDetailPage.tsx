import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ResourceDemoModal } from '../components/ResourceDemoModal'
import { NoticeModal } from '../components/NoticeModal'
import { usePublicCurriculum } from '../context/PublicCurriculumContext'
import { CurriculumLoadingState } from '../components/common/CurriculumLoadingState'
import { CurriculumErrorState } from '../components/common/CurriculumErrorState'
import type { AdminResourceType, TopicResource, TopicPresentationStyle } from '../types'
import { resolveAssetUrl } from '../utils/assetUrl'
import { 
  ArrowLeft, 
  ArrowRight,
  PlayCircle, 
  Video as VideoIcon,
  Image as ImageIcon, 
  FileText, 
  BookOpen, 
  Globe,
  HelpCircle,
  Clock,
  Layers,
  Sparkles,
  ExternalLink,
  Milestone,
  User,
  Scissors,
  Gamepad2,
  CheckCircle2,
  Award,
  ListOrdered,
  Briefcase,
  LayoutGrid,
  Eye,
  Camera,
  Folder,
  ShieldCheck,
  AlertTriangle,
  Utensils,
  Building2,
  ShoppingBag,
  Receipt,
  Mail,
  Calendar,
  Navigation,
  Car,
  Train,
  Compass,
  ChevronDown,
  ShieldAlert,
  Lock,
  Smartphone,
  Wifi,
  BatteryCharging,
  Printer,
  Wand2
} from 'lucide-react'
import { getTopicTutorial, buildTutorialUrl } from '../config/topicTutorials'
import { formatSecondsToTime, formatClipDuration } from '../utils/timeFormat'
import { extractYouTubeVideoId } from '../utils/youtubeEmbed'
import { CALENDAR_TOPIC_METADATA } from '../data/calendarTopicMetadata'
import {
  MAPS_OVERVIEW_POSTER_METADATA,
  MAPS_PAIRED_TOPIC_METADATA,
  MAPS_SINGLE_TOPIC_METADATA
} from '../data/mapsTopicMetadata'
import {
  SAFETY_OVERVIEW_POSTERS,
  SAFETY_PAIRED_TOPICS,
  SAFETY_SINGLE_TOPICS
} from '../data/safetyTopicMetadata'
import { CITIZEN_SERVICES_TOPIC_METADATA } from '../data/citizenServicesTopicMetadata'
import { SMART_BANKING_TOPIC_METADATA } from '../data/smartBankingTopicMetadata'
import { GMAIL_SMARTCLASS_METADATA } from '../data/gmailSmartClassMetadata'
import { CALENDAR_SMARTCLASS_METADATA } from '../data/calendarSmartClassMetadata'
import { MOBILE_BASICS_TOPIC_METADATA } from '../data/mobileBasicsTopicMetadata'

type ResourceTabKey = 'All' | 'Infographics' | 'Videos' | 'PDFs' | 'Tutorials' | 'External Links'

const PRESENTATION_CONFIG: Record<TopicPresentationStyle, { title: string; badge: string; icon: any }> = {
  'gallery': { title: 'Resource Gallery', badge: 'Gallery View', icon: LayoutGrid },
  'guided-sequence': { title: 'Guided Learning Sequence', badge: 'Step-by-Step', icon: ListOrdered },
  'situation-based': { title: 'Situation-Based Tutorial', badge: 'Problem & Solution', icon: Briefcase },
  'masterclass': { title: 'Interactive Masterclass', badge: 'Masterclass', icon: Sparkles },
  'custom-mixed': { title: 'Custom / Mixed Layout', badge: 'Hybrid View', icon: Layers },
}

interface GmailTopicMetadata {
  day: string
  infographics: number
  whatYouWillLearn: string[]
  practiceTask: string
}

const GMAIL_TOPIC_METADATA: Record<string, GmailTopicMetadata> = {
  'gmail-translate': {
    day: 'Day 01',
    infographics: 2,
    whatYouWillLearn: [
      'कठिन या अंग्रेज़ी भाषा के ईमेल को समझना',
      'Gmail के 3 डॉट्स (⋮) मेनू से Translate विकल्प चुनना',
      'अपनी पसंदीदा भाषा (जैसे Hindi) में तुरंत अनुवाद पाना',
    ],
    practiceTask: 'अपने Gmail इनबॉक्स से कोई भी अंग्रेज़ी ईमेल खोलें और Translate फीचर से उसका हिंदी अनुवाद देखें।',
  },
  'gmail-inbox-categories': {
    day: 'Day 05',
    infographics: 4,
    whatYouWillLearn: [
      'Primary, Updates, Promotions, Social व Forums श्रेणियों की भूमिका',
      'बैंक अलर्ट व जरूरी ईमेल्स Updates टैब में क्यों जाते हैं समझना',
      'Gmail Settings से कौन-से Category Tabs दिखें यह कस्टमाइज़ करना',
    ],
    practiceTask: 'Gmail Settings में जाकर केवल यह जाँचें कि आपके इनबॉक्स में कौन-से Category Tabs चालू हैं।',
  },
  'gmail-search-operators': {
    day: 'Day 08',
    infographics: 3,
    whatYouWillLearn: [
      'has:attachment से केवल फाइलों व PDFs वाले ईमेल खोजना',
      'from: कमांड से किसी खास प्रेषक (Sender) के ईमेल फ़िल्टर करना',
      'older_than:3m और संयुक्त सर्च से पुराने ईमेल 10 सेकंड में पाना',
    ],
    practiceTask: 'Gmail के सर्च बॉक्स में has:attachment और older_than:3m सर्च ऑपरेटर्स चलाकर देखें।',
  },
  'gmail-schedule-send': {
    day: 'Day 12',
    infographics: 2,
    whatYouWillLearn: [
      'ईमेल अभी लिखकर भविष्य के तय समय पर स्वचालित भेजना',
      'Send बटन के पास बने छोटे तीर (▼) से Schedule Send चुनना',
      'Scheduled फ़ोल्डर में जाकर समय जाँचना, बदलना या ईमेल रद्द करना',
    ],
    practiceTask: 'अपने Gmail से एक Test Email अगले दिन सुबह 8 बजे के लिए Schedule करें और Scheduled फ़ोल्डर में जाँचें।',
  },
  'gmail-email-summarize': {
    day: 'Day 02',
    infographics: 2,
    whatYouWillLearn: [
      'लंबे Email या Group Conversation पर अपने-आप दिखने वाले Summarize फीचर को समझना',
      'Summarize बटन न दिखने पर Gemini ✦ से सारांश लेना (अकाउंट व फीचर एक्सेस के अनुसार)',
      'एक ही विषय के Emails को साथ देखने के लिए Conversation view को ON करना',
    ],
    practiceTask: 'अपने Gmail इनबॉक्स में कोई लंबा Email खोलें और Summarize या Gemini ✦ विकल्प से उसका सारांश देखें।',
  },
  'gmail-preview-pane': {
    day: 'Day 03',
    infographics: 2,
    whatYouWillLearn: [
      'Desktop (Web) Gmail में बिना हर बार Back किए Inbox से ही Email पढ़ना',
      'Toolbar आइकन, Quick Settings या General Settings से Reading Pane चालू करना',
      'Mark as read after सेटिंग से 5s, 10s या Never विकल्प चुनना',
    ],
    practiceTask: 'कंप्यूटर के ब्राउज़र में Gmail खोलकर Reading pane में Right of inbox चुनें और सीधे Inbox से Email पढ़कर देखें।',
  },
  'gmail-inbox-density': {
    day: 'Day 04',
    infographics: 2,
    whatYouWillLearn: [
      'Inbox में Email खोले बिना Sender, Subject और Attachment आइकन साफ देखना',
      'Mobile App और Desktop Settings में Density (Default, Comfortable, Compact) बदलना',
      'अपनी सुविधा के अनुसार सबसे उपयोगी View (जैसे Comfortable) चुनना',
    ],
    practiceTask: 'अपने Mobile App या Desktop Gmail में Density को Default से Comfortable और Compact में बदलकर देखें।',
  },
  'gmail-inbox-type': {
    day: 'Day 06',
    infographics: 2,
    whatYouWillLearn: [
      '⭐ Star (आपकी व्यक्तिगत पसंद) और ❗ Important (Email की अहमियत) के बीच का अंतर समझना',
      'जरूरत के अनुसार एक ही Email पर Star और Important दोनों का साथ उपयोग करना',
      'Settings → Inbox type से Starred first या Important first चुनकर जरूरी Emails ऊपर रखना',
    ],
    practiceTask: 'अपने Gmail में किसी जरूरी Email पर ⭐ Star लगाएँ और Settings में Inbox type बदलकर उसका क्रम देखें।',
  },
  'gmail-multiple-inboxes': {
    day: 'Day 07',
    infographics: 2,
    whatYouWillLearn: [
      'Desktop (Web) Gmail की Settings → Inbox से Multiple Inboxes चालू करना',
      'Starred (is:starred), Drafts (is:draft) और Important (is:important) जैसे पैनल एक स्क्रीन पर देखना',
      'अधूरी Draft Emails को समय पर याद रखकर भेजना और जरूरी काम व्यवस्थित रखना',
    ],
    practiceTask: 'Desktop (Web) Gmail की Inbox Settings में Multiple Inboxes खोलकर is:draft व is:starred सेक्शन जाँचें।',
  },
  'gmail-filters': {
    day: 'Day 09',
    infographics: 3,
    whatYouWillLearn: [
      'Search (बाद में ढूँढना) और Filter (नई Email आते ही अपने-आप व्यवस्थित करना) का अंतर समझना',
      'Desktop (Web) Gmail में Filter आइकन या ⋮ → Filter messages like these से Label लगाना',
      'Filter बनाते समय Delete it और Skip the Inbox विकल्पों का उपयोग सावधानी से करना',
    ],
    practiceTask: 'Desktop Gmail में किसी नियमित बिल/स्टेटमेंट Email पर ⋮ → Filter messages like these खोलकर Apply the label विकल्प देखें।',
  },
  'gmail-block-spam-phishing': {
    day: 'Day 10',
    infographics: 2,
    whatYouWillLearn: [
      'Block (Sender रोकना), Report Spam (Junk/Ads) और Report Phishing (धोखाधड़ी) का अंतर समझना',
      'संदिग्ध Email के किसी भी लिंक, बटन या Attachment को कभी न खोलने का नियम अपनाना',
      'Email के तीन डॉट्स (⋮) मेनू में इन तीनों सुरक्षा विकल्पों की सही जगह पहचानना',
    ],
    practiceTask: 'किसी पुरानी Promotional Email के ⋮ (Three Dots) मेनू में Block, Report spam और Report phishing विकल्पों की स्थिति देखें।',
  },
  'gmail-snooze-email': {
    day: 'Day 11',
    infographics: 2,
    whatYouWillLearn: [
      'जरूरी Email को Inbox में दबाने के बजाय Snooze करके तय समय पर वापस ऊपर लाना',
      'Desktop (🕒 Clock आइकन या ⋮ → Snooze) और Mobile App (⋮ → Snooze) से समय चुनना',
      'Snooze की गई Emails को बाएँ मेनू के Snoozed फ़ोल्डर में देखना (Email Delete नहीं होती)',
    ],
    practiceTask: 'अपने Gmail में किसी Test या कम-जरूरी Email को Tomorrow के लिए Snooze करें और Snoozed फ़ोल्डर में जाँचें।',
  },
  'gmail-confidential-mode': {
    day: 'Day 13',
    infographics: 2,
    whatYouWillLearn: [
      'Compose में 🔒 Confidential mode से Expiry Time व Passcode सेट करना',
      'Sent फ़ोल्डर से Remove access क्लिक करके समय से पहले एक्सेस वापस लेना',
      'सुरक्षा सीमा: Screenshot/फोटो नहीं रुकता और Workspace खातों में Admin नियंत्रण संभव है',
    ],
    practiceTask: 'अपने ही Email पते पर बिना संवेदनशील जानकारी के एक Test Email में 1 day Expiry सेट करके Sent में Remove access देखें।',
  },
  'gmail-undo-send': {
    day: 'Day 14',
    infographics: 2,
    whatYouWillLearn: [
      'Send दबाने के तुरंत बाद दिखने वाले Undo बटन से Email वापस Draft में लाना',
      'Desktop Settings → General → Undo Send से 5 से 30 सेकंड का समय चुनना',
      'समझना कि यह कुछ सेकंड की रोक (Delay) है, डिलीवर हो चुकी Email का Recall नहीं',
    ],
    practiceTask: 'Desktop Settings में Undo Send समय (10s) जाँचें और स्वयं को Test Email भेजकर तुरंत Undo पर क्लिक करें।',
  },
  'gmail-archive-email': {
    day: 'Day 15',
    infographics: 2,
    whatYouWillLearn: [
      'Archive (सुरक्षित सहेजना) और Delete (Bin/Trash) के बीच का अंतर समझना',
      'Mobile App में गलती से Swipe होने पर हुई Archive को पहचानना',
      'More → All Mail या Search से Email ढूँढकर Move to Inbox से वापस लाना',
    ],
    practiceTask: 'किसी एक पढ़ी हुई सामान्य Email को Archive करें, फिर More → All Mail से ढूँढकर Move to Inbox द्वारा वापस लाएँ।',
  },
  'gmail-email-suggestions-contacts': {
    day: 'Day 16',
    infographics: 2,
    whatYouWillLearn: [
      'Gmail के Auto-complete Suggestions और आपके Google Contacts का अंतर समझना',
      'contacts.google.com में जरूरी संपर्कों को सही नाम व Email के साथ सेव करना',
      'आधुनिक Gmail में Other contacts / Contacts से अनचाहे सुझाव सुरक्षित रूप से हटाना',
    ],
    practiceTask: 'contacts.google.com में किसी नियमित संपर्क का नाम व Email जाँचें और Compose में To टाइप करके Suggestions देखें।',
  },
  'gmail-conversation-view': {
    day: 'Day 17',
    infographics: 2,
    whatYouWillLearn: [
      'Conversation View (एक ही विषय के सभी Replies को एक Thread में जोड़ना) का सही काम समझना',
      'Settings → General → Conversation view (या Mobile App General settings) से इसे ON या OFF करना',
      'Thread में Down/Up Arrow से पूरी बातचीत Expand/Collapse करना (सावधानी: Archive/Delete पूरी Thread पर लागू होते हैं)',
    ],
    practiceTask: 'Inbox में किसी multi-reply Conversation को खोलकर Expand/Collapse करें और General Settings में Conversation view विकल्प देखें।',
  },
  'gmail-add-to-tasks': {
    day: 'Day 18',
    infographics: 2,
    whatYouWillLearn: [
      'Email खोलकर ⋮ (Three Dots) → Add to Tasks से तुरंत काम (Task) और Related email लिंक जोड़ना',
      'Task में Due Date, Notes और Subtasks जोड़ना तथा Gmail Side Panel, tasks.google.com या Tasks App में देखना',
      'सही चुनाव: Snooze (Email बाद में देखना), Tasks (काम पूरा करना), Keep (Notes), Calendar (Meeting/Event)',
    ],
    practiceTask: 'किसी सामान्य Email पर ⋮ → Add to Tasks दबाकर कल की Due Date सेट करें और फिर Test Task को Mark complete करें।',
  },
  'gmail-signature': {
    day: 'Day 19',
    infographics: 2,
    whatYouWillLearn: [
      'Desktop (Web) Gmail में Settings → See all settings → General → Signature → + Create new से Signature बनाना',
      'Official, Personal और Short जैसे एक से अधिक Signatures बनाकर Compose में Pen (✒️) आइकन से बदलना',
      'प्लेटफ़ॉर्म अंतर समझना: Rich HTML और Multiple Signatures Desktop पर बनते हैं; Mobile App में अलग Mobile Signature सेटिंग होती है',
    ],
    practiceTask: 'Desktop Gmail की General Settings में एक संक्षिप्त Signature बनाएँ और Compose खोलकर उसकी जाँच करें।',
  },
  'gmail-templates': {
    day: 'Day 20',
    infographics: 2,
    whatYouWillLearn: [
      'Desktop (Web) Gmail में पहले Settings → See all settings → Advanced → Templates: Enable करके Save Changes करना',
      'Compose के ⋮ (More options) → Templates → Save draft as template से बार-बार उपयोग होने वाली Email सेव करना',
      'नई Email में ⋮ → Templates → Insert template से संदेश डालना (यह सुविधा केवल Desktop/Web Gmail में उपलब्ध है)',
    ],
    practiceTask: 'Desktop Gmail में Templates Enable करके एक छोटा Test Template सेव करें और नए Compose में Insert करके देखें।',
  },
  'gmail-vacation-responder': {
    day: 'Day 21',
    infographics: 2,
    whatYouWillLearn: [
      'Settings → See all settings → General (नीचे स्क्रॉल करें) से Vacation responder on करके First day व Last day सेट करना',
      'स्पष्ट Subject व Auto Reply Message लिखकर Save Changes करना (Mobile App में भी Settings → Account में उपलब्ध)',
      'निजता के लिए "Only send a reply to my Contacts" समझना (Spam व Mailing Lists को Auto Reply नहीं जाती)',
    ],
    practiceTask: 'Gmail Settings में Vacation responder विकल्प खोलकर तारीख व "Only send a reply to my Contacts" विकल्प देखें (छुट्टी न होने पर OFF रखें)।',
  },
  'gmail-storage': {
    day: 'Day 22',
    infographics: 2,
    whatYouWillLearn: [
      'यह समझना कि 15 GB Free Storage Gmail, Google Photos और Google Drive तीनों के बीच Share होती है',
      'one.google.com/storage, Google Drive या Gmail Settings → Accounts and Import से Storage उपयोग जाँचना',
      'has:attachment larger:10M से बड़ी Emails ढूँढना और ध्यान से जाँचने के बाद Trash/Spam खाली करना (सावधानी: Trash खाली करने पर डेटा स्थायी रूप से हट जाता है)',
    ],
    practiceTask: 'one.google.com/storage पर अपनी Storage स्थिति देखें और Gmail में has:attachment larger:10M सर्च चलाकर बड़ी Attachments देखें।',
  },
  'gmail-large-files-drive': {
    day: 'Day 23',
    infographics: 2,
    whatYouWillLearn: [
      'Gmail की 25 MB Attachment सीमा समझने के बाद Compose में Google Drive (▲) आइकन से बड़ी फाइलें Insert करना',
      'My Drive, Shared with me या Recent से फाइल चुनकर Drive Link के रूप में Email में जोड़ना',
      'सुरक्षा व Storage नियम: भेजने से पहले Access (Restricted / Anyone with the link) सही चुनना और ध्यान रखना कि फाइल आपके Google Storage में रहती है',
    ],
    practiceTask: 'Gmail Compose में Google Drive (▲) आइकन से अपनी एक सामान्य फाइल Drive link के रूप में Insert करके देखें (बिना Send किए)।',
  },
  'gmail-contact-labels': {
    day: 'Day 24',
    infographics: 2,
    whatYouWillLearn: [
      'Google Contacts (contacts.google.com) में "+ Create label" से Group Label बनाना और Members जोड़ना',
      'Gmail Compose में Label का नाम टाइप करके 1-Click में सभी Members को जोड़ना',
      'निजता सुझाव: बाहरी या बड़े Group को Email भेजते समय अन्य लोगों के पते छिपाने के लिए To के बजाय Bcc का उपयोग करना',
    ],
    practiceTask: 'contacts.google.com में एक Test Label बनाकर 1-2 संपर्क जोड़ें और Gmail Compose में उसका नाम टाइप करके देखें।',
  },
  'gmail-mute-conversation': {
    day: 'Day 25',
    infographics: 2,
    whatYouWillLearn: [
      'किसी Group Email Thread को खोलकर ⋮ (Three Dots) → Mute से अनावश्यक Replies को Inbox में आने से रोकना',
      'अंतर समझना: Mute केवल उस विशेष Thread पर लागू होता है, Sender की नई अलग Emails सामान्य रूप से Inbox में आती रहेंगी',
      'Mute की गई Thread को All Mail या Search से ढूँढना और जरूरत पड़ने पर ⋮ → Unmute करना',
    ],
    practiceTask: 'किसी पुरानी Email को ⋮ → Mute करके देखें, फिर More → All Mail से उसे खोजकर वापस Unmute करें।',
  },
  'gmail-mobile-vs-desktop': {
    day: 'Day 26',
    infographics: 2,
    whatYouWillLearn: [
      'Mobile App व Desktop दोनों में मिलने वाले फीचर्स (Read/Send, Star, Mute, Snooze, Schedule Send, Confidential Mode) पहचानना',
      'केवल Desktop/Web Gmail में मिलने वाले एडवांस फीचर्स (Templates, Filters, Multiple Signatures, Full Settings) को समझना',
      'सही रणनीति: चलते-फिरते काम के लिए Mobile App और सेटिंग्स/नियंत्रण के लिए Desktop/Web Gmail का उपयोग करना',
    ],
    practiceTask: 'Mobile Gmail App और Desktop Web Gmail की Settings खोलकर दोनों में उपलब्ध विकल्पों की तुलना करें।',
  },
  'gmail-delegation': {
    day: 'Day 27',
    infographics: 2,
    whatYouWillLearn: [
      'पासवर्ड शेयर किए बिना Accounts and Import से Delegate जोड़ना',
      'Delegate के अधिकारों और सीमाओं को समझना',
      'सुरक्षा सेटिंग्स और एक्सेस तुरंत हटाने की विधि',
    ],
    practiceTask: 'Settings → Accounts and Import में जाकर "Grant access to your account" विकल्प को देखें और इसके सुरक्षा नियमों को समझें।',
  },
  'gmail-forward-as-attachment': {
    day: 'Day 28',
    infographics: 2,
    whatYouWillLearn: [
      'एक से अधिक Emails को चेकबॉक्स से सेलेक्ट करना',
      '⋮ मेनू से Forward as attachment चुनकर .eml रूप में जोड़ना',
      'ओरिजिनल हेडर और प्रूफ के साथ कई ईमेल एक साथ भेजना',
    ],
    practiceTask: 'इनबॉक्स में 2 ईमेल सेलेक्ट करके ⋮ → Forward as attachment द्वारा नई कंपोज़ विंडो में अटैचमेंट के रूप में देखें।',
  },
  'gmail-alias': {
    day: 'Day 29',
    infographics: 2,
    whatYouWillLearn: [
      '+tag लगाकर असीमित स्मार्ट ईमेल पते बनाना',
      'स्पैम स्रोत और डेटा लीक की तुरंत पहचान करना',
      'Alias के आधार पर इनबॉक्स में स्वतः फिल्टर और लेबल लगाना',
    ],
    practiceTask: 'स्वयं को yourname+test@gmail.com पर ईमेल भेजकर देखें कि वह कैसे आपके मुख्य इनबॉक्स में प्राप्त होता है।',
  },
  'gmail-offline': {
    day: 'Day 30',
    infographics: 2,
    whatYouWillLearn: [
      'Desktop Chrome में Offline Mail सक्षम और कॉन्फ़िगर करना',
      'सिंक अवधि (7, 30, 90 दिन) और अटैचमेंट डाउनलोड सेटिंग्स चुनना',
      'सार्वजनिक कंप्यूटरों पर ऑफलाइन डेटा सुरक्षा की सावधानियाँ',
    ],
    practiceTask: 'Chrome में Settings → Offline टैब खोलकर Offline Mail विकल्पों और सुरक्षा सेटिंग्स का अध्ययन करें।',
  },
  'gmail-nudges': {
    day: 'Day 31',
    infographics: 2,
    whatYouWillLearn: [
      'Reply Nudge और Follow-up Nudge की कार्यप्रणाली को समझना',
      'General Settings में जाकर Nudges को ON या OFF करना',
      'महत्वपूर्ण ईमेल छूटने से बचाने के लिए AI आधारित रिमाइंडर्स का उपयोग',
    ],
    practiceTask: 'General Settings में Nudges सेक्शन खोलकर Reply और Follow up चेकबॉक्स की स्थिति जांचें।',
  },
  'gmail-smart-reply-smart-compose': {
    day: 'Day 32',
    infographics: 2,
    whatYouWillLearn: [
      'Smart Reply से 1-क्लिक में तैयार रिप्लाई भेजना',
      'Smart Compose के साथ Tab की से तेजी से ईमेल लिखना',
      'General Settings में दोनों फीचर्स को ON या OFF करना',
    ],
    practiceTask: 'Compose में एक आम वाक्य टाइप करें और हल्के ग्रे सुझाव आने पर Tab की दबाकर वाक्य पूरा करें।',
  },
  'gmail-multiple-stars': {
    day: 'Day 33',
    infographics: 2,
    whatYouWillLearn: [
      'General Settings में Stars प्रीसेट (1 star, 4 stars, all stars) चुनना',
      'लगातार क्लिक करके ईमेल पर मनचाहा स्टार रंग लगाना',
      'has:red-star जैसे सर्च ऑपरेटर से रंगीन स्टार्स खोजना',
    ],
    practiceTask: 'General Settings में 4 stars चालू करें और इनबॉक्स में किसी ईमेल के स्टार पर बार-बार क्लिक करके अलग-अलग रंग देखें।',
  },
  'gmail-send-and-archive': {
    day: 'Day 34',
    infographics: 2,
    whatYouWillLearn: [
      'General Settings से Send & Archive बटन को चालू करना',
      'उत्तर भेजते ही ईमेल को स्वतः इनबॉक्स से आर्काइव करना',
      'Inbox Zero बनाए रखने और दोबारा रिप्लाई आने पर थ्रेड लौटने की प्रक्रिया',
    ],
    practiceTask: 'General Settings में "Show Send & Archive button in reply" सक्षम करें और Reply विंडो में नया बटन देखें।',
  },
  'gmail-swipe-actions': {
    day: 'Day 35',
    infographics: 2,
    whatYouWillLearn: [
      'Gmail मोबाइल ऐप में Swipe Actions मेनू ढूँढना',
      'Right और Left स्वाइप के लिए उपयोगी एक्शन (Delete, Snooze, Archive) सेट करना',
      'गलत स्वाइप होने पर Undo विकल्प से ईमेल सुरक्षित वापस पाना',
    ],
    practiceTask: 'स्मार्टफोन के Gmail ऐप में Settings → General settings → Mail swipe actions खोलकर स्वाइप विकल्प चेक करें।',
  },
  'gmail-keyboard-shortcuts': {
    day: 'Day 36',
    infographics: 2,
    whatYouWillLearn: [
      'General Settings में Keyboard Shortcuts को सक्षम करना',
      'C, R, E, #, /, G+I जैसे मुख्य शॉर्टकट्स से बिना माउस काम करना',
      'Shift + / (?) दबाकर पूरी शॉर्टकट चीट-शीट देखना और इस्तेमाल करना',
    ],
    practiceTask: 'General Settings में Keyboard shortcuts on करें और इनबॉक्स में ? दबाकर शॉर्टकट विंडो खोलें।',
  },
}

interface CameraLessonMetadata {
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
  practiceTip: string
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

const CAMERA_TOPIC_METADATA: Record<string, CameraLessonMetadata> = {
  'camera-quick-camera-launch': {
    lessonNumber: 1,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: जब तक फोन अनलॉक किया, तब तक खास पल हाथ से निकल गया!',
    problemDesc: 'अचानक आए खूबसूरत पलों को बिना फोन अनलॉक किए 0.5 सेकंड में कैप्चर करना सीखें।',
    solutionSummary: 'पावर बटन को लगातार दो बार (Double-Press) दबाएँ — स्क्रीन बंद होने पर भी 0.5 सेकंड में कैमरा चालू।',
    storyNum: '#101',
    stepsNum: '#102',
    practiceTitle: 'अपने फोन पर अभी करके देखें:',
    practiceTask: 'अभी अपने फोन की स्क्रीन बंद (Lock) करें। अब साइड वाले पावर बटन को लगातार दो बार (Double-Press) जल्दी से दबाएँ। देखें कि क्या आपका कैमरा 0.5 सेकंड में तुरंत खुलता है!',
    practiceTip: '💡 यदि कैमरा नहीं खुला, तो Settings में जाकर "Quick Launch" या "Double press power button for Camera" को चालू करें।',
    nextTopicSlug: 'hands-free-selfie',
    nextTopicTitle: 'Hands-Free Selfie'
  },
  'camera-hands-free-selfie': {
    lessonNumber: 2,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: एक हाथ में बच्चा या सामान, और सेल्फी बटन तक उँगली नहीं पहुँचती!',
    problemDesc: 'सेल्फी लेते समय फोन पकड़ना और शटर बटन दबाना मुश्किल होता है, जिससे फोन गिरने का डर रहता है।',
    solutionSummary: 'हथेली दिखाना (Palm Gesture), स्माइल कैप्चर या आवाज़ से बिना स्क्रीन छुए ऑटोमैटिक सेल्फी लें।',
    storyNum: '#103',
    stepsNum: '#104',
    practiceTitle: 'हथेली दिखाकर सेल्फी आज़माएँ:',
    practiceTask: 'फ्रंट सेल्फी कैमरा चालू करें। कैमरे के सामने अपनी खुली हथेली (Palm) दिखाएँ। देखें कि क्या 2 सेकंड का टाइमर चलकर फोटो अपने-आप खिंचती है!',
    practiceTip: '💡 यदि यह काम न करे, तो कैमरा सेटिंग्स में जाकर "Shooting methods" या "Palm gesture" को चालू करें।',
    prevTopicSlug: 'quick-camera-launch',
    prevTopicTitle: 'Quick Camera Launch',
    nextTopicSlug: 'panorama-photography',
    nextTopicTitle: 'Panorama Photography'
  },
  'camera-panorama-group': {
    lessonNumber: 3,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: शादी या स्टेज पर 20 रिश्तेदार, और सामान्य फोटो में सब आ ही नहीं रहे!',
    problemDesc: 'कमरे या स्टेज पर पीछे हटने की जगह न होने पर किनारे के लोग फोटो से कट जाते हैं।',
    solutionSummary: 'Panorama Mode चालू करके कैमरे को तीर के निशान के साथ धीरे-धीरे घुमाएँ — 180° तक की पूरी फैमिली एक फोटो में।',
    storyNum: '#105',
    stepsNum: '#106',
    practiceTitle: 'पैनोरमा मोड का अभ्यास:',
    practiceTask: 'कैमरा ऐप में "More" सेक्शन खोलकर "Panorama" चुनें। अपने कमरे के एक छोर से दूसरे छोर तक फोन को सीधी रेखा में घुमाते हुए पूरी चौड़ाई की फोटो लें।',
    practiceTip: '💡 फोन को बहुत तेज़ी से न घुमाएँ; तीर के निशान को पीली लाइन के बीच में स्थिर रखें।',
    prevTopicSlug: 'hands-free-selfie',
    prevTopicTitle: 'Hands-Free Selfie',
    nextTopicSlug: 'dual-capture',
    nextTopicTitle: 'Dual Capture'
  },
  'camera-dual-capture': {
    lessonNumber: 4,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: बच्चे की परफॉर्मेंस का वीडियो तो बनाया, पर उसमें माँ-बाप के चेहरे की खुशी गायब रही!',
    problemDesc: 'सामान्य वीडियो में या तो सामने का दृश्य दिखता है या खुद का चेहरा; दोनों एक साथ कभी रिकॉर्ड नहीं हो पाते।',
    solutionSummary: 'Dual Capture / Director\'s View से आगे और पीछे दोनों कैमरे एक साथ चालू रखकर रिकॉर्डिंग करें।',
    storyNum: '#107',
    stepsNum: '#108',
    practiceTitle: 'ड्यूल रिकॉर्डिंग चेक करें:',
    practiceTask: 'कैमरा ऐप में "More" विकल्प में जाएँ और देखें कि क्या आपके फोन में "Dual Capture", "Dual View" या "Director\'s View" मौजूद है। इसे चालू करके Picture-in-Picture देखें।',
    practiceTip: '💡 यदि आपके फोन के डिफ़ॉल्ट कैमरे में यह नहीं है, तो कई सोशल ऐप्स (जैसे Instagram / Snapchat) में "Dual" कैमरा मोड उपलब्ध होता है।',
    prevTopicSlug: 'panorama-photography',
    prevTopicTitle: 'Panorama Photography',
    nextTopicSlug: 'slow-motion',
    nextTopicTitle: 'Slow Motion Video'
  },
  'camera-slow-motion': {
    lessonNumber: 5,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: वरमाला, मोमबत्ती बुझाना या बच्चे की हँसी — खास पल पलक झपकते ही निकल गया!',
    problemDesc: 'तेज़ी से होने वाले दिल को छूने वाले पल सामान्य वीडियो में एक ही सेकंड में खत्म हो जाते हैं।',
    solutionSummary: 'Slow Motion मोड से हर पल को 4 गुना या 8 गुना धीमा करके भव्य सिनेमैटिक वीडियो बनाएँ।',
    storyNum: '#109',
    stepsNum: '#110',
    practiceTitle: 'सिनेमैटिक स्लो-मोशन रिकॉर्ड करें:',
    practiceTask: 'कैमरा ऐप खोलकर "Slow Motion" मोड चुनें। पर्याप्त रोशनी में नल से गिरते पानी या हाथ से उछाली गई गेंद का 5 सेकंड का वीडियो बनाकर देखें।',
    practiceTip: '💡 स्लो मोशन हमेशा भरपूर रोशनी या दिन के उजाले में रिकॉर्ड करें, ताकि वीडियो में झिलमिलाहट (flicker) न आए।',
    prevTopicSlug: 'dual-capture',
    prevTopicTitle: 'Dual Capture',
    nextTopicSlug: 'video-stabilization',
    nextTopicTitle: 'Video Stabilization'
  },
  'camera-video-stabilization': {
    lessonNumber: 6,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: चलते-चलते वीडियो बनाया और पूरा वीडियो हिलता-डुलता व टेढ़ा-मेढ़ा रिकॉर्ड हुआ!',
    problemDesc: 'हाथ हिलने या चलते समय झटके लगने से फोन का वीडियो अनप्रोफेशनल और सिरदर्द जैसा बन जाता है।',
    solutionSummary: 'Super Steady / Video Stabilization और Horizon Lock ऑन रखें — कैमरा खुद वीडियो को स्थिर रखेगा।',
    storyNum: '#111',
    stepsNum: '#112',
    practiceTitle: 'सुपर स्टेडी मोड चालू करें:',
    practiceTask: 'वीडियो मोड में स्क्रीन पर ऊपर दिख रहे हाथ के आइकॉन (Super Steady / Stabilization) पर टैप करके ऑन करें। अब कमरे में चलते हुए 10 सेकंड का वीडियो बनाएँ।',
    practiceTip: '💡 वीडियो रिकॉर्ड करते समय फोन को दोनों हाथों से पकड़ें और कोहनियों को शरीर से सटाकर रखें।',
    prevTopicSlug: 'slow-motion',
    prevTopicTitle: 'Slow Motion Video',
    nextTopicSlug: 'macro-photography',
    nextTopicTitle: 'Macro Photography'
  },
  'camera-macro-mode': {
    lessonNumber: 7,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: दवाई की एक्सपायरी डेट या नल के कार्ट्रिज का नंबर पास ले जाने पर धुंधला हो जाता है!',
    problemDesc: 'सामान्य कैमरे से 5 सेमी से कम दूरी पर फोटो खींचने पर लेंस फोकस नहीं कर पाता और अक्षर पढ़ने में नहीं आते।',
    solutionSummary: 'Macro Mode (फूल का आइकॉन) चालू करें — 2 से 5 सेमी की नज़दीकी से भी हर बारीक अक्षर क्रिस्टल क्लियर दिखेगा।',
    storyNum: '#113',
    stepsNum: '#114',
    practiceTitle: 'बारीक अक्षर पढ़ने का अभ्यास:',
    practiceTask: 'किसी भी दवाई के पत्ते, सिक्के या इलेक्ट्रॉनिक चार्जर के छोटे अक्षरों के पास फोन ले जाएँ। Macro मोड (फूल का आइकॉन) चालू करके 3 सेमी की दूरी से साफ फोटो लें।',
    practiceTip: '💡 यदि फोन में अलग से Macro लेंस नहीं है, तो 2x या 3x ज़ूम का उपयोग करके थोड़ी दूरी से भी बारीक टेक्स्ट साफ देखा जा सकता है।',
    prevTopicSlug: 'video-stabilization',
    prevTopicTitle: 'Video Stabilization',
    nextTopicSlug: 'camera-timer',
    nextTopicTitle: 'Camera Timer'
  },
  'camera-camera-timer': {
    lessonNumber: 8,
    totalLessons: 8,
    badge: 'स्मार्ट कैमरा गाइड',
    problemTitle: 'समस्या: हर पारिवारिक फोटो में कोई न कोई एक सदस्य फोटो खींचने के कारण खुद यादों से गायब रहता है!',
    problemDesc: 'समारोह या पिकनिक में जो व्यक्ति फोटो खींचता है, वह खुद कभी भी पूरी फैमिली के साथ फोटो में शामिल नहीं हो पाता।',
    solutionSummary: 'कैमरा टाइमर (3s / 10s) चालू करें, फोन को किसी सुरक्षित जगह टिकाएँ और आराम से ग्रुप में आकर खड़े हो जाएँ।',
    storyNum: '#115',
    stepsNum: '#116',
    practiceTitle: 'टाइमर लगाकर ग्रुप फोटो लें:',
    practiceTask: 'कैमरा खोलकर ऊपर घड़ी वाले आइकॉन (Timer) पर टैप करें और 5 या 10 सेकंड चुनें। फोन को किसी टेबल पर टिकाकर शटर दबाएँ और आराम से सामने आकर खड़े हों।',
    practiceTip: '💡 ग्रुप फोटो में 10 सेकंड का टाइमर सबसे अच्छा रहता है ताकि शटर दबाने के बाद आराम से चलकर अपनी जगह पर खड़ा हुआ जा सके।',
    prevTopicSlug: 'macro-photography',
    prevTopicTitle: 'Macro Photography'
  }
}

const ALL_CAMERA_LESSONS = [
  { id: 'camera-quick-camera-launch', slug: 'quick-camera-launch', num: 1, title: 'Quick Launch' },
  { id: 'camera-hands-free-selfie', slug: 'hands-free-selfie', num: 2, title: 'Hands-Free Selfie' },
  { id: 'camera-panorama-group', slug: 'panorama-photography', num: 3, title: 'Panorama' },
  { id: 'camera-dual-capture', slug: 'dual-capture', num: 4, title: 'Dual Capture' },
  { id: 'camera-slow-motion', slug: 'slow-motion', num: 5, title: 'Slow Motion' },
  { id: 'camera-video-stabilization', slug: 'video-stabilization', num: 6, title: 'Stabilization' },
  { id: 'camera-macro-mode', slug: 'macro-photography', num: 7, title: 'Macro Mode' },
  { id: 'camera-camera-timer', slug: 'camera-timer', num: 8, title: 'Camera Timer' }
]

interface PhotoLessonMetadata {
  lessonNumber: number
  totalLessons: number
  badge: string
  problemTitle: string
  problemDesc: string
  keyLearning: string
  infographicNum: string
  practiceTitle: string
  practiceTask: string
  safetyNotice?: string
  deviceNote?: string
  prevTopicSlug?: string
  prevTopicTitle?: string
  nextTopicSlug?: string
  nextTopicTitle?: string
}

const PHOTOS_TOPIC_METADATA: Record<string, PhotoLessonMetadata> = {
  'photos-gallery-vs-google-photos': {
    lessonNumber: 1,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'उलझन: मेरे फोन में दो-दो फोटो ऐप क्यों हैं, और दोनों में एक ही फोटो क्यों दिखती है?',
    problemDesc: 'हर फोन में एक लोकल Gallery होती है और एक Google Photos। नए सीखने वालों को लगता है कि दोनों ऐप में फोटो सेव होने से फोन की मेमोरी डबल भर रही है, या जो दिख रहा है वह अपने-आप क्लाउड पर सुरक्षित है।',
    keyLearning: 'गैलरी केवल आपके फोन की लोकल मेमोरी में सेव फोटो दिखाती है। Google Photos आपके फोन की लोकल फोटो और क्लाउड पर बैकअप हुई फोटो दोनों को एक साथ दिखाता है। महत्वपूर्ण स्पष्टीकरण: केवल Google Photos ऐप में फोटो का दिखना यह साबित नहीं करता कि वह बैकअप हो चुकी है! बैकअप की वास्तविक स्थिति अलग से जाँचना आवश्यक है।',
    infographicNum: 'भाग 1',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'फोन की होम स्क्रीन पर दोनों ऐप के आइकॉन पहचानें — पिनव्हील (रंग-बिरंगी पंखुड़ी) वाला Google Photos और साधारण फ्रेम वाली Gallery। Google Photos खोलें और ऊपर प्रोफाइल आइकन पर देखें कि क्या बैकअप का संकेत दिख रहा है। किसी फोटो को डिलीट न करें।',
    safetyNotice: '⚠️ सुरक्षा नियम: Google Photos में फोटो दिखना क्लाउड बैकअप की गारंटी नहीं है। जब तक बैकअप पूरा न हो, फोटो केवल फोन की लोकल मेमोरी में ही होती है।',
    deviceNote: '📱 विभिन्न फोन ब्रांड्स (Samsung, Xiaomi, Vivo, Motorola) में गैलरी का नाम और डिज़ाइन थोड़ा अलग हो सकता है।',
    nextTopicSlug: 'lost-phone-photo-recovery',
    nextTopicTitle: 'Lost Phone Recovery'
  },
  'photos-lost-phone-recovery': {
    lessonNumber: 2,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'डर: अगर मेरा फोन खो जाए, गिर जाए या खराब हो जाए, तो क्या परिवार की पुरानी यादें वापस मिल सकती हैं?',
    problemDesc: 'नया फोन तो बाजार से खरीदा जा सकता है, लेकिन बच्चों के बचपन, त्योहारों और बुजुर्गों की तस्वीरें दोबारा नहीं मिल सकतीं।',
    keyLearning: 'केवल वही तस्वीरें क्लाउड से दोबारा मिल सकती हैं जिनका बैकअप सफलतापूर्वक पूरा हो चुका हो। यदि बैकअप चालू नहीं था या अधूरा था, तो लोकल फोन के साथ वे तस्वीरें हमेशा के लिए नष्ट हो जाएँगी। जब आप नए फोन में उसी Google Account (Gmail ID) से साइन-इन करते हैं, तो केवल बैकअप की गई तस्वीरें ही तुरंत वापस मिलती हैं।',
    infographicNum: 'भाग 2',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'Google Photos खोलकर ऊपर दाईं ओर अपने गोल प्रोफाइल आइकॉन/अक्षर पर टैप करें। सिर्फ यह पढ़ें कि वहाँ कौन सी Gmail ID दिख रही है। इसी अकाउंट को नए फोन में डालने पर बैकअप हुई यादें वापस मिलेंगी।',
    safetyNotice: '⚠️ याद रखें: यदि किसी फोटो का बैकअप नहीं हुआ था और फोन खराब हो गया, तो वह क्लाउड से कभी वापस नहीं आ सकती। इसलिए बैकअप स्थिति की पुष्टि अनिवार्य है।',
    deviceNote: '💡 अपनी उस Gmail ID और पासवर्ड को किसी सुरक्षित डायरी में लिखकर ज़रूर रखें ताकि नए फोन में आसानी से यादें वापस लाई जा सकें।',
    prevTopicSlug: 'gallery-vs-google-photos',
    prevTopicTitle: 'Gallery vs Google Photos',
    nextTopicSlug: 'backup-cloud-storage',
    nextTopicTitle: 'Backup and Cloud Storage'
  },
  'photos-backup-cloud-storage': {
    lessonNumber: 3,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'सवाल: बैकअप चालू (ON) रखें या बंद (OFF)? और 15 GB फ्री स्टोरेज भर जाए तो क्या होगा?',
    problemDesc: 'कई बार बिना समझे बैकअप बंद कर दिया जाता है जिससे यादें असुरक्षित हो जाती हैं, या मोबाइल डेटा जल्दी खत्म होने की चिंता रहती है।',
    keyLearning: 'गूगल अकाउंट में कुल 15 GB फ्री स्टोरेज मिलती है, जो Gmail, Google Drive और Google Photos तीनों मिलकर साझा (share) करते हैं। बैकअप ON होने पर फोटो क्लाउड पर कॉपी होती हैं। मोबाइल डेटा बचाने के लिए सेटिंग्स में "Back up over Wi-Fi only" चुनना सबसे सुरक्षित उपाय है। प्रोफाइल पर "Backup complete" दिखने पर ही बैकअप पक्का समझें।',
    infographicNum: 'भाग 3',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'Google Photos में प्रोफाइल आइकॉन पर टैप करें। सिर्फ यह पढ़ें कि बैकअप स्थिति क्या बता रही है (जैसे "Backup complete", "Backing up...", या "Backup is off") और 15 GB में से कितनी स्टोरेज उपयोग हुई है। किसी सेटिंग को न बदलें।',
    safetyNotice: '⚠️ किसी भी सेटिंग को बदले बिना सिर्फ अपनी स्टोरेज और बैकअप स्थिति का निरीक्षण करें। बैकअप और गैलरी सिंक फोन के अनुसार अलग हो सकते हैं।',
    deviceNote: '📱 सेटिंग्स में "Back up over mobile data" को बंद (OFF) या 0 MB रखने से आपका दैनिक मोबाइल डेटा अनावश्यक रूप से खर्च नहीं होता।',
    prevTopicSlug: 'lost-phone-photo-recovery',
    prevTopicTitle: 'Lost Phone Recovery',
    nextTopicSlug: 'shared-albums-permissions',
    nextTopicTitle: 'Shared Albums & Permissions'
  },
  'photos-shared-albums-permissions': {
    lessonNumber: 4,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'समस्या: शादी या जन्मदिन की 100 फोटो व्हाट्सएप पर भेजने से फोन भर गया और क्वालिटी भी खराब हो गई!',
    problemDesc: 'व्हाट्सएप पर फोटो भेजने से फोन की मेमोरी भरती है और फोटो कंप्रेस हो जाती है, लेकिन क्लाउड एल्बम शेयर करते समय प्राइवेसी और क्वालिटी का ध्यान रखना ज़रूरी है।',
    keyLearning: 'Google Photos का Shared Album फोटो शेयर करने का आसान तरीका है जिससे फोन की मेमोरी नहीं भरती। लेकिन प्राइवेसी समझना आवश्यक है: यदि आपने खुला लिंक (Link sharing) भेजा तो लिंक पाने वाला कोई भी व्यक्ति फोटो देख सकता है; जबकि विशिष्ट ईमेल से इनवाइट करना अधिक निजी और सुरक्षित है। परमिशन में तय करें कि लोग केवल देख सकते हैं (View only) या फोटो जोड़ भी सकते हैं (Collaborate)। फोटो की क्वालिटी आपके बैकअप फॉर्मेट (Storage Saver vs Original Quality) पर निर्भर करती है।',
    infographicNum: 'भाग 4',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'Google Photos में नीचे दिए गए "Collections" या "Sharing" टैब पर सिर्फ टैप करके इंटरफ़ेस देखें। किसी को लिंक भेजे बिना या नई एल्बम बनाए बिना सिर्फ शेयरिंग स्क्रीन का लेआउट समझें।',
    safetyNotice: '🔒 प्राइवेसी नियम: पारिवारिक और संवेदनशील तस्वीरों के लिए कभी भी बिना सोचे पब्लिक लिंक शेयर न करें। केवल उन्हीं रिश्तेदारों की ईमेल ID जोड़ें जिन्हें आप अनुमति देना चाहते हैं।',
    deviceNote: '⚙️ एल्बम सेटिंग्स में "Collaborate" विकल्प बंद रखने से दूसरे लोग एल्बम में अनचाही फोटो नहीं जोड़ पाएँगे।',
    prevTopicSlug: 'backup-cloud-storage',
    prevTopicTitle: 'Backup and Cloud Storage',
    nextTopicSlug: 'photo-deletion-safety',
    nextTopicTitle: 'Photo Deletion Safety'
  },
  'photos-deletion-safety': {
    lessonNumber: 5,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'सावधानी: गलती से फोटो डिलीट हो गई! क्या फोन की गैलरी और गूगल फोटोज दोनों से उड़ जाएगी?',
    problemDesc: 'यदि फोन की गैलरी और गूगल फोटोज आपस में सिंक हैं, तो गूगल फोटोज से डिलीट करने पर डिवाइस की लोकल कॉपी भी डिलीट हो सकती है!',
    keyLearning: 'सावधानी: डिवाइस गैलरी और गूगल फोटोज सिंक्रोनाइज़ हो सकते हैं, इसलिए गूगल फोटोज से डिलीट करने पर फोन से भी फोटो गायब हो सकती है। ट्रैश (Bin) के नियम: (1) क्लाउड पर बैकअप हो चुकी फोटो ट्रैश में 60 दिनों तक सुरक्षित रहती हैं, (2) केवल फोन मेमोरी में रहने वाली गैर-बैकअप फोटो सामान्यतः 30 दिनों तक ट्रैश में रह सकती हैं (डिवाइस व ऐप पर निर्भर), (3) यदि ट्रैश से भी "Empty Trash" या स्थायी डिलीट कर दिया जाए, तो फोटो कभी वापस नहीं लाई जा सकती!',
    infographicNum: 'भाग 5',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास — ट्रैश बिन देखना (Observation Only):',
    practiceTask: 'Google Photos खोलें → "Collections" या "Library" पर जाएँ → "Trash" या "Bin" पर टैप करें। केवल यह देखें कि ट्रैश कहाँ स्थित होता है और वहाँ क्या लिखा है। किसी भी फाइल को डिलीट या खाली (Empty Trash) न करें।',
    safetyNotice: '🚨 अत्यंत महत्वपूर्ण सुरक्षा नियम: सीखने या अभ्यास करने के लिए अपनी किसी भी असली या पारिवारिक फोटो को कभी डिलीट न करें! केवल ट्रैश फोल्डर का स्थान देखकर सीधे वापस आ जाएँ।',
    deviceNote: '⚠️ अलग-अलग डिवाइस (जैसे Samsung OneUI, Xiaomi HyperOS, Pixel) में गैलरी और फोटोज का सिंक व्यवहार अलग हो सकता है।',
    prevTopicSlug: 'shared-albums-permissions',
    prevTopicTitle: 'Shared Albums & Permissions',
    nextTopicSlug: 'free-up-space',
    nextTopicTitle: 'Free Up Space'
  },
  'photos-free-up-space': {
    lessonNumber: 6,
    totalLessons: 6,
    badge: 'फोटो सुरक्षा गाइड',
    problemTitle: 'समाधान: फोन की स्टोरेज भर गई! बिना कोई भी फोटो खोए मेमोरी कैसे खाली करें?',
    problemDesc: 'मेमोरी फुल होने का मैसेज आने पर घबराहट में लोग अपनी मनपसंद फोटो एक-एक करके डिलीट करने लगते हैं।',
    keyLearning: '"Free up space" केवल उन्हीं तस्वीरों की भारी फाइलें फोन की लोकल स्टोरेज से हटाता है जिनका क्लाउड बैकअप 100% पूरा हो चुका हो। तीन मुख्य नियम याद रखें: (1) इसे इस्तेमाल करने से पहले हमेशा सुनिश्चित करें कि बैकअप की स्थिति "Backup complete" हो, (2) लोकल कॉपी हटने के बाद उन तस्वीरों को बिना इंटरनेट (Offline) फुल रेजोल्यूशन में नहीं देखा जा सकेगा, (3) तस्वीरें क्लाउड पर सुरक्षित रहेंगी और इंटरनेट चालू होने पर Google Photos में सामान्य रूप से दिखेंगी।',
    infographicNum: 'भाग 6',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'Google Photos में प्रोफाइल आइकॉन पर टैप करें। देखें कि क्या वहाँ "Free up X GB" का विकल्प लिखा दिखाई दे रहा है। सिर्फ यह पढ़ें कि वह कितने GB मेमोरी खाली करने का सुझाव दे रहा है। किसी भी कन्फर्मेशन बटन पर क्लिक न करें।',
    safetyNotice: '⚠️ सावधानी: बिना समझे "Free up space" न दबाएँ। यदि बैकअप अधूरा हुआ या आप बिना इंटरनेट वाले इलाके में हैं, तो हटाई गई लोकल तस्वीरें तुरंत ऑफलाइन उपलब्ध नहीं होंगी।',
    deviceNote: '📱 जब आप "Free up space" करते हैं, तब भी Google Photos ऐप में आपकी सारी तस्वीरें दिखती रहती हैं क्योंकि वे इंटरनेट से लोड होती हैं।',
    prevTopicSlug: 'photo-deletion-safety',
    prevTopicTitle: 'Photo Deletion Safety'
  }
}

const PHOTOS_OVERVIEW_POSTER_METADATA = {
  badge: 'सचित्र संदर्भ पोस्टर • संपूर्ण सार',
  title: 'Google Photos: आपकी यादें - सुरक्षित, व्यवस्थित और हमेशा साथ',
  subtitle: '7 जरूरी बातें — आसान तरीके से (Digital Saathi Smart Life Series)',
  description: 'स्मार्टफोन में पारिवारिक फोटो संभालने, क्लाउड पर सुरक्षित बैकअप रखने, अनचाही फाइल्स हटाने और जरूरत पड़ने पर तुरंत पुरानी यादें ढूंढने का 1-पेज का संपूर्ण संदर्भ चार्ट।',
  infographicNum: 'संदर्भ पोस्टर',
  takeaways: [
    { num: 1, title: 'Gallery + Google Photos साथ इस्तेमाल करें', desc: 'सिर्फ फोन की गैलरी पर निर्भर न रहें; Google Photos आपकी सभी यादों को ऑनलाइन सुरक्षित रखता है।' },
    { num: 2, title: 'पुरानी फोटो आसानी से ढूंढें', desc: 'सर्च बार में नाम, जगह या तारीख लिखकर या People/Places/Dates पर टैप करके तुरंत फोटो पाएँ।' },
    { num: 3, title: 'अनावश्यक / डुप्लीकेट फोटो हटाएँ', desc: 'Clean up सेक्शन से Duplicate, Blurry व बड़ी वीडियो हटाकर फोन स्टोरेज खाली रखें।' },
    { num: 4, title: 'Albums बनाकर व्यवस्थित करें', desc: 'Family, Travel, Documents नाम के एल्बम बनाकर अपनी यादों को आसानी से क्रमबद्ध करें।' },
    { num: 5, title: 'फोन से ही दस्तावेज स्कैन करें', desc: '+ (Create new) → Scan documents से सीधे मोबाइल कैमरे से साफ PDF फाइल बनाएँ।' },
    { num: 6, title: 'स्क्रीनशॉट लें और बाद में खोजें', desc: 'स्क्रीनशॉट अपने-आप सेव होते हैं; बाद में Search में "Screenshot" लिखकर कभी भी पाएँ।' },
    { num: 7, title: 'Backup समझें — अगर फोन खो जाए तो?', desc: 'Wi-Fi बैकअप ON रखें; फोन खराब या चोरी होने पर भी नए फोन में Gmail लॉगिन से यादें वापस मिलेंगी।' }
  ],
  extraTips: [
    'नियमित रूप से बैकअप स्थिति चेक करें (Backup complete टिक देखें)',
    'महत्वपूर्ण पारिवारिक फोटो को Favorites (⭐) में रखें',
    'पारिवारिक यादों के लिए शेयर्ड एल्बम का सुरक्षित उपयोग करें',
    'मोबाइल डेटा बचाने के लिए Wi-Fi पर बैकअप चालू रखें',
    'फोन स्टोरेज कम हो तो बड़ी वीडियो को कंप्यूटर या क्लाउड में रखें'
  ]
}

const PHOTOS_ORGANIZATION_METADATA = {
  badge: 'डिजिटल हाइजीन • Photo Organization & Search ',
  title: 'Photo Organization & Search',
  subtitle: 'रोज़ 5 मिनट डिजिटल हाइजीन — फोटो क्लीनिंग, स्टैकिंग और सर्च आसान बनाने के तरीके',
  description: 'जैसे रोज ब्रश करते हैं, वैसे ही 5 मिनट फोन की डिजिटल व्यवस्था ज़रूरी है। जानें कंफर्टेबल व्यू, एक जैसे फोटो का ग्रुप (Stacking), अनचाही फोटो हटाना, और People, Places व Favorites (⭐) से फोटो को 2 सेकंड में सर्च करने योग्य बनाना।',
  keyLearnings: [
    'Google Photos में "Comfortable View" रखने से फोटो बड़ी दिखती हैं और डुप्लीकेट पहचानना आसान होता है।',
    '"Stack similar photos" चालू रखने से एक जैसे खींचे गए कई फोटो एक साथ ग्रुप में दिखते हैं।',
    'People & Pets में चेहरे का नाम सेव करने पर उस व्यक्ति का नाम सर्च करते ही उसकी सारी तस्वीरें 2 सेकंड में मिल जाती हैं।',
    'पारिवारिक और अनमोल तस्वीरों पर Favourite (⭐) स्टार मार्क करने से वे एक अलग एल्बम में सुरक्षित रहती हैं।'
  ],
  practiceTitle: 'सुरक्षित 5-मिनट डिजिटल आदत अभ्यास (Observation & Safe Setting):',
  practiceTask: 'Google Photos खोलें → नीचे दिए गए Search या Collections टैब पर जाएँ → People & Pets में जाकर देखें कि क्या चेहरे पहचान में आ रहे हैं। किसी एक पारिवारिक चेहरे पर टैप करके केवल उसका नाम लिखें। किसी भी फोटो को डिलीट किए बिना केवल नाम जोड़कर सर्च बार में खोजकर देखें।',
  safetyNotice: '💡 सुरक्षा व सहजता टिप: एक ही दिन में वर्षों की पुरानी फोटो साफ करने की कोशिश न करें। रोज केवल 5 मिनट दें और आज की नई तस्वीरों से शुरुआत करें।'
}

const CAMERA_ID_SCAN_METADATA = {
  badge: 'स्मार्ट कैमरा टूल्स • Scan Both Sides of an ID Card ',
  title: 'Scan Both Sides of an ID Card',
  subtitle: 'Adobe Scan का Smart ID Mode — Front + Back एक ही Page PDF!',
  description: 'आधार या पैन कार्ड के दोनों साइड अपने स्मार्टफोन कैमरे से एक ही पेज पर साफ स्कैन करें। स्मार्ट आईडी मोड आगे और पीछे दोनों साइड को अलग-अलग स्कैन करके एक साफ A4 PDF में जोड़ देता है।',
  infographicNum: 'स्मार्ट स्कैन',
  keyLearnings: [
    'स्कैनर ऐप में "ID Card Mode" चुनने पर ऐप पहले Front Side स्कैन करता है, फिर "Flip the card" बोलता है और Back Side स्कैन करता है।',
    'दोनों साइड अपने-आप एक ही A4 पेज पर ऊपर-नीचे व्यवस्थित होकर PDF में बदल जाती हैं।',
    'कार्ड को अच्छी रोशनी में किसी सादे बैकग्राउंड पर रखने से कोने (Corners) साफ और पेशेवर स्कैन होते हैं।'
  ],
  practiceTitle: 'सुरक्षित स्कैनिंग अभ्यास (Sample Document Only):',
  practiceTask: 'Adobe Scan या किसी अन्य स्कैनर ऐप में "ID Card" मोड खोलें। किसी सामान्य विजिटिंग कार्ड, गैर-गोपनीय सैंपल कार्ड या कोरे कागज के आगे-पीछे को स्कैन करके देखें कि वह कैसे एक ही पेज पर जुड़ता है।',
  safetyNotice: '🚨 अत्यंत महत्वपूर्ण सुरक्षा नियम: अभ्यास या सीखने के लिए कभी भी अपने असली आधार, पैन कार्ड या गोपनीय पहचान पत्र किसी अनजान ऐप या वेबसाइट पर अपलोड न करें! केवल सैंपल या गैर-संवेदनशील कार्ड पर अभ्यास करें।',
  appNote: '📱 विभिन्न स्कैनर ऐप्स (Adobe Scan, Microsoft Lens, Google Drive Scan) में मेन्यू का नाम और विकल्प थोड़ा भिन्न हो सकता है।'
}

const ALL_PHOTOS_LESSONS = [
  { id: 'photos-gallery-vs-google-photos', slug: 'gallery-vs-google-photos', num: 1, title: 'Gallery vs Photos' },
  { id: 'photos-lost-phone-recovery', slug: 'lost-phone-photo-recovery', num: 2, title: 'Lost Phone Recovery' },
  { id: 'photos-backup-cloud-storage', slug: 'backup-cloud-storage', num: 3, title: 'Backup & Cloud' },
  { id: 'photos-shared-albums-permissions', slug: 'shared-albums-permissions', num: 4, title: 'Shared Albums' },
  { id: 'photos-deletion-safety', slug: 'photo-deletion-safety', num: 5, title: 'Deletion Safety' },
  { id: 'photos-free-up-space', slug: 'free-up-space', num: 6, title: 'Free Up Space' }
]

export const TopicDetailPage: React.FC = () => {
  const { categorySlug, topicSlug } = useParams<{ categorySlug: string; topicSlug: string }>()
  const navigate = useNavigate()
  const { categories, topics: allTopics, isLoading, error, retry } = usePublicCurriculum()

  const [activeTab, setActiveTab] = useState<ResourceTabKey>('All')
  const [selectedDemoResource, setSelectedDemoResource] = useState<TopicResource | null>(null)
  const [isInventoryOpen, setIsInventoryOpen] = useState(false)
  
  const [noticeModalState, setNoticeModalState] = useState<{
    isOpen: boolean
    title: string
    message: string
  }>({
    isOpen: false,
    title: '',
    message: '',
  })

  const category = categories.find(
    (c) => c.slug === categorySlug || c.id === categorySlug
  )

  const topic = allTopics.find(
    (t) => (t.categoryId === category?.id) && (t.slug === topicSlug || t.id === topicSlug)
  )

  const handleNotifyComingSoon = (featureName: string) => {
    setNoticeModalState({
      isOpen: true,
      title: featureName,
      message: `The "${featureName}" feature is currently in prototype mode. Data will be fully searchable when backend indexing is connected.`,
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        <Header onNotifyComingSoon={handleNotifyComingSoon} />
        <CurriculumLoadingState />
        <Footer onNotifyComingSoon={handleNotifyComingSoon} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        <Header onNotifyComingSoon={handleNotifyComingSoon} />
        <CurriculumErrorState error={error} onRetry={retry} />
        <Footer onNotifyComingSoon={handleNotifyComingSoon} />
      </div>
    )
  }

  if (!category || !topic) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        <Header onNotifyComingSoon={handleNotifyComingSoon} />
        <div className="max-w-2xl mx-auto py-20 px-4 text-center">
          <HelpCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Topic Not Found</h1>
          <p className="text-sm text-slate-600 mb-6">
            The topic requested could not be located in this category.
          </p>
          <Link
            to={category ? `/category/${category.slug}` : '/'}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{category ? (category.id === 'maps-travel' || category.slug === 'maps-travel' ? 'सफर का साथी पर वापस जाएँ' : `Back to ${category.title}`) : 'Return to Home'}</span>
          </Link>
        </div>
        <Footer onNotifyComingSoon={handleNotifyComingSoon} />
      </div>
    )
  }

  // Filter public visible resources: ONLY 'Published' resources (Draft and Hidden are strictly excluded)
  const visibleResources = topic.resources
    .filter((r) => r.status === 'Published')
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((r) => ({
      ...r,
      url: resolveAssetUrl(r.url),
      directContentUrl: r.directContentUrl ? resolveAssetUrl(r.directContentUrl) : undefined,
      thumbnailUrl: r.thumbnailUrl ? resolveAssetUrl(r.thumbnailUrl) : undefined,
    }))

  const handlePrintInfographic = (imageUrl: string, altTitle: string) => {
    const resolvedUrl = resolveAssetUrl(imageUrl)
    const printWindow = window.open('', '_blank', 'width=900,height=1100')
    if (!printWindow) {
      window.open(resolvedUrl, '_blank', 'noopener,noreferrer')
      return
    }
    const safeTitle = altTitle.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    printWindow.document.write(
      `<!DOCTYPE html><html><head><title>${safeTitle}</title><style>@page{margin:12mm;}body{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;}img{max-width:100%;max-height:95vh;height:auto;object-fit:contain;}</style></head><body><img src="${resolvedUrl}" alt="${safeTitle}" onload="setTimeout(function(){window.print();},150);" /></body></html>`
    )
    printWindow.document.close()
  }

  // Check if topic has a registered dedicated interactive tutorial (e.g. Power BI Bookmarks or Calendar/Gmail)
  const isGmailCategory = category?.id === 'gmail'
  const isCalendarCategory = category?.id === 'calendar'
  const isCameraCategory = category?.id === 'camera-photos' || category?.slug === 'camera-photos'
  const isMapsCategory = category?.id === 'maps-travel' || category?.slug === 'maps-travel'
  const isSafetyCategory = category?.id === 'digital-safety' || category?.slug === 'digital-safety'
  const isCitizenServicesCategory = category?.id === 'citizen-services' || category?.slug === 'citizen-services'
  const isDigitalBankingCategory = category?.id === 'digital-banking' || category?.slug === 'digital-banking'
  const isMobileBasicsCategory = category?.id === 'smart-work' || category?.slug === 'smart-work'
  const isVisualMasteryCategory = isGmailCategory || isCalendarCategory

  const isMapsOverviewPoster = isMapsCategory && (topic.id === 'maps-overview-reference-poster' || topic.slug === 'google-maps-overview-poster')
  const isMapsPairedLesson = isMapsCategory && !isMapsOverviewPoster && !!MAPS_PAIRED_TOPIC_METADATA[topic.id]
  const isMapsSingleLesson = isMapsCategory && !isMapsOverviewPoster && !isMapsPairedLesson

  const mapsPairedMeta = isMapsPairedLesson ? MAPS_PAIRED_TOPIC_METADATA[topic.id] : undefined
  const mapsSingleMeta = isMapsSingleLesson ? MAPS_SINGLE_TOPIC_METADATA[topic.id] : undefined

  const isSafetyOverviewPoster = isSafetyCategory && (
    topic.id === 'safety-faq-cyber-defense' ||
    topic.id === 'safety-emergency-masterclass-roadmap' ||
    topic.slug === 'digital-safety-faq-10-rules' ||
    topic.slug === 'emergency-masterclass-roadmap'
  )
  const isSafetyPairedLesson = isSafetyCategory && !isSafetyOverviewPoster && !!SAFETY_PAIRED_TOPICS[topic.id]
  const isSafetySingleLesson = isSafetyCategory && !isSafetyOverviewPoster && !isSafetyPairedLesson

  const safetyOverviewMeta = isSafetyOverviewPoster ? SAFETY_OVERVIEW_POSTERS[topic.id] : undefined
  const safetyPairedMeta = isSafetyPairedLesson ? SAFETY_PAIRED_TOPICS[topic.id] : undefined
  const safetySingleMeta = isSafetySingleLesson ? SAFETY_SINGLE_TOPICS[topic.id] : undefined

  const citizenServicesMeta = isCitizenServicesCategory ? (CITIZEN_SERVICES_TOPIC_METADATA[topic.id] || CITIZEN_SERVICES_TOPIC_METADATA[topic.slug]) : undefined
  const smartBankingMeta = isDigitalBankingCategory ? (SMART_BANKING_TOPIC_METADATA[topic.id] || SMART_BANKING_TOPIC_METADATA[topic.slug]) : undefined
  const gmailSmartClassMeta = isGmailCategory ? (GMAIL_SMARTCLASS_METADATA[topic.id] || GMAIL_SMARTCLASS_METADATA[topic.slug]) : undefined
  const calendarSmartClassMeta = isCalendarCategory ? (CALENDAR_SMARTCLASS_METADATA[topic.id] || CALENDAR_SMARTCLASS_METADATA[topic.slug]) : undefined
  const mobileBasicsMeta = isMobileBasicsCategory ? (MOBILE_BASICS_TOPIC_METADATA[topic.id] || MOBILE_BASICS_TOPIC_METADATA[topic.slug]) : undefined

  const tutorial = getTopicTutorial(topic.id) || (isCalendarCategory ? {
    tutorialPath: `tutorials/calendar/${topic.slug}/index.html`,
    title: topic.title,
    subtitle: topic.shortDescription || 'Google Calendar चरण-दर-चरण विज़ुअल गाइड',
    hasSimulator: false,
    hasQuiz: false,
    hasChallenge: true,
    difficultyBadge: topic.difficulty || 'Beginner',
  } : null)

  // Determine active presentation style (strictly situation-based for gmail & calendar visual mastery)
  const gmailMeta = isGmailCategory ? GMAIL_TOPIC_METADATA[topic.id] : undefined
  const calendarMeta = isCalendarCategory
    ? (CALENDAR_TOPIC_METADATA[topic.id] || {
        day: 'Day 01',
        infographics: 2,
        whatYouWillLearn: [
          'Google Calendar में इस फीचर का सही उपयोग समझना',
          'स्टेप-बाय-स्टेप विज़ुअल गाइड का पालन करना',
          'वास्तविक जीवन के उदाहरणों के साथ तुरंत अभ्यास करना',
        ],
        practiceTask: 'अपने Google Calendar में इस फीचर को आज़माकर देखें और अभ्यास करें।',
      })
    : undefined
  const activeMeta = gmailMeta || calendarMeta
  const isPhotosOverviewPoster = isCameraCategory && (topic.id === 'photos-overview-reference-poster' || topic.slug === 'photos-overview-reference-poster')
  const isPhotosOrganization = isCameraCategory && (topic.id === 'photos-organization-search' || topic.slug === 'photo-organization-search')
  const isCameraIdScan = isCameraCategory && (topic.id === 'camera-id-card-scan' || topic.slug === 'scan-both-sides-id-card')
  const isPhotosCourseLesson = isCameraCategory && !isPhotosOverviewPoster && !isPhotosOrganization && !isCameraIdScan && (topic.id.startsWith('photos-') || topic.slug.includes('gallery') || topic.slug.includes('photos') || topic.slug.includes('backup') || topic.slug.includes('free-up-space'))
  const isPhotosLesson = isPhotosCourseLesson
  const isCameraLesson = isCameraCategory && !isPhotosCourseLesson && !isPhotosOverviewPoster && !isPhotosOrganization && !isCameraIdScan

  const cameraMeta = isCameraLesson ? (CAMERA_TOPIC_METADATA[topic.id] || {
    lessonNumber: 1,
    totalLessons: 8,
    badge: `स्मार्ट कैमरा गाइड • ${topic.title}`,
    problemTitle: topic.title,
    problemDesc: topic.shortDescription || '',
    solutionSummary: topic.detailedDescription || '',
    storyNum: '#Story',
    stepsNum: '#Steps',
    practiceTitle: 'अपने फोन पर अभी करके देखें:',
    practiceTask: 'इस कैमरे के फीचर को अपने फोन में आज़माकर देखें और अभ्यास करें।',
    practiceTip: '💡 यदि यह विकल्प न दिखे, तो कैमरा ऐप सेटिंग्स में जाकर इसे चालू करें।'
  }) : undefined

  const photosMeta = isPhotosLesson ? (PHOTOS_TOPIC_METADATA[topic.id] || {
    lessonNumber: 1,
    totalLessons: 6,
    badge: `फोटो सुरक्षा गाइड • ${topic.title}`,
    problemTitle: topic.title,
    problemDesc: topic.shortDescription || '',
    keyLearning: topic.detailedDescription || '',
    infographicNum: 'भाग 1',
    practiceTitle: 'सुरक्षित निरीक्षण अभ्यास (Observation Only):',
    practiceTask: 'इस फीचर को अपने फोन में सिर्फ देखें और समझें।',
    deviceNote: '📱 विभिन्न फोन में सेटिंग्स का स्थान थोड़ा भिन्न हो सकता है।'
  }) : undefined

  const presentationStyle: TopicPresentationStyle =
    isVisualMasteryCategory ? 'situation-based' : (topic.presentationStyle || (tutorial ? 'masterclass' : 'gallery'))

  // Count resources by format
  const videoCount = visibleResources.filter((r) => r.type === 'YouTube Video' || r.type === 'Facebook Video' || (r.type as any) === 'Video').length
  const infoCount = visibleResources.filter((r) => r.type === 'Infographic').length
  const pdfCount = visibleResources.filter((r) => r.type === 'PDF').length
  const tutCount = visibleResources.filter((r) => r.type === 'Tutorial').length
  const linkCount = visibleResources.filter((r) => r.type === 'External Link').length

  const tabs: Array<{ key: ResourceTabKey; label: string; count: number }> = [
    { key: 'All', label: 'All Resources', count: visibleResources.length },
    { key: 'Infographics', label: 'Infographics', count: infoCount },
    { key: 'Videos', label: 'Videos', count: videoCount },
    { key: 'PDFs', label: 'PDFs', count: pdfCount },
    { key: 'Tutorials', label: 'Tutorials', count: tutCount },
    ...(linkCount > 0 ? [{ key: 'External Links' as ResourceTabKey, label: 'External Links', count: linkCount }] : []),
  ]

  // Filter resources based on active tab
  const filteredResources = visibleResources
    .filter((r) => {
      if (activeTab === 'All') return true
      if (activeTab === 'Infographics') return r.type === 'Infographic'
      if (activeTab === 'Videos') return r.type === 'YouTube Video' || r.type === 'Facebook Video' || (r.type as any) === 'Video'
      if (activeTab === 'PDFs') return r.type === 'PDF'
      if (activeTab === 'Tutorials') return r.type === 'Tutorial'
      if (activeTab === 'External Links') return r.type === 'External Link'
      return true
    })
    .sort((a, b) => a.displayOrder - b.displayOrder)

  // Find related topics objects
  const relatedTopics = allTopics.filter((t) => (topic.relatedTopicIds || []).includes(t.id))

  const getTypeIcon = (type: AdminResourceType | string) => {
    switch (type) {
      case 'YouTube Video':
      case 'Video':
        return <PlayCircle className="w-4 h-4 text-rose-600" />
      case 'Facebook Video':
        return <VideoIcon className="w-4 h-4 text-blue-600" />
      case 'Infographic':
        return <ImageIcon className="w-4 h-4 text-emerald-600" />
      case 'PDF':
        return <FileText className="w-4 h-4 text-amber-600" />
      case 'Tutorial':
        return <BookOpen className="w-4 h-4 text-indigo-600" />
      case 'External Link':
        return <Globe className="w-4 h-4 text-teal-600" />
      default:
        return <Globe className="w-4 h-4 text-teal-600" />
    }
  }

  const getTypeBadgeStyle = (type: AdminResourceType | string) => {
    switch (type) {
      case 'YouTube Video':
      case 'Video':
        return 'bg-rose-50 text-rose-700 border-rose-200'
      case 'Facebook Video':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'Infographic':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'PDF':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'Tutorial':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200'
      case 'External Link':
        return 'bg-teal-50 text-teal-700 border-teal-200'
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200'
    }
  }

  const renderResourceCard = (resource: TopicResource) => (
    <div
      key={resource.id}
      className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-teal-300 hover:shadow-lg hover:shadow-slate-200/50 transition-all flex flex-col justify-between"
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${getTypeBadgeStyle(resource.type)}`}>
            {getTypeIcon(resource.type)}
            <span>{resource.type}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
              resource.url.startsWith('demo://') 
                ? 'bg-amber-50 text-amber-800 border-amber-200' 
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}>
              {resource.url.startsWith('demo://') ? 'DEMO' : 'VERIFIED'}
            </span>
            <span className="text-[11px] font-mono text-slate-600 font-semibold">
              #{resource.displayOrder}
            </span>
          </div>
        </div>

        {/* Video or Image Thumbnail if present */}
        {(resource.thumbnailUrl || (resource.type === 'Infographic' && (resource.directContentUrl || resource.url))) && (
          <div 
            onClick={() => setSelectedDemoResource(resource)}
            className="cursor-pointer relative aspect-video w-full rounded-xl overflow-hidden mb-3 border border-slate-200 bg-slate-950 group"
          >
            <img
              src={resolveAssetUrl(resource.thumbnailUrl || resource.directContentUrl || resource.url)}
              alt={resource.title}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
            <div className="absolute inset-0 bg-slate-900/25 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
              <div className="p-2 rounded-full bg-slate-900/80 text-white shadow-md group-hover:scale-110 transition-transform">
                {getTypeIcon(resource.type)}
              </div>
            </div>
          </div>
        )}

        {/* Resource Title */}
        <h3 className="text-base font-bold text-slate-900 leading-snug mb-1.5">
          {resource.title}
        </h3>

        {/* Creator attribution if video */}
        {resource.creatorName && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2 font-medium">
            <User className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>By {resource.creatorName}</span>
          </div>
        )}

        {/* Clip indicator if start/end times exist */}
        {((resource.startSeconds != null && resource.startSeconds > 0) || (resource.endSeconds != null && resource.endSeconds > 0)) && (
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200 mb-2">
            <Scissors className="w-3 h-3 text-rose-600 shrink-0" />
            <span>
              Clip: {resource.startTime || formatSecondsToTime(resource.startSeconds)} – {resource.endTime || (resource.endSeconds ? formatSecondsToTime(resource.endSeconds) : 'End')}
              {formatClipDuration(resource.startSeconds, resource.endSeconds) && ` (${formatClipDuration(resource.startSeconds, resource.endSeconds)})`}
            </span>
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          {resource.description || 'Comprehensive learning material tailored for this topic.'}
        </p>
      </div>

      {/* Metadata & Open Action */}
      <div className="pt-3 border-t border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{resource.durationOrPages || 'Guide'}</span>
          </div>
          <span className="text-[11px] font-medium text-slate-600">
            {resource.difficulty || 'All Levels'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {resource.type === 'External Link' ? (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{resource.actionLabel || 'Open Resource'}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          ) : (
            <button
              onClick={() => setSelectedDemoResource(resource)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
            >
              <span>Open Resource</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}

          {(resource.type === 'YouTube Video' || resource.type === 'Facebook Video' || (resource.type as string) === 'Video') && (
            <a
              href={
                resource.url.startsWith('demo://')
                  ? '#'
                  : (extractYouTubeVideoId(resource.url) && resource.startSeconds && resource.startSeconds > 0)
                    ? `https://www.youtube.com/watch?v=${extractYouTubeVideoId(resource.url)}&t=${Math.floor(resource.startSeconds)}s`
                    : resource.url
              }
              target={resource.url.startsWith('demo://') ? '_self' : '_blank'}
              rel="noreferrer"
              onClick={(e) => {
                if (resource.url.startsWith('demo://')) {
                  e.preventDefault()
                  setSelectedDemoResource(resource)
                }
              }}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center"
              title="Watch on Original Platform"
              aria-label="Watch on Original Platform"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {resource.type === 'Tutorial' && (
            <a
              href={resource.url.startsWith('http') || resource.url.startsWith('demo://') ? resource.url : buildTutorialUrl(resource.url)}
              target={resource.url.startsWith('demo://') ? '_self' : '_blank'}
              rel="noreferrer"
              onClick={(e) => {
                if (resource.url.startsWith('demo://')) {
                  e.preventDefault()
                  setSelectedDemoResource(resource)
                }
              }}
              className="p-2 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold transition-colors flex items-center justify-center border border-teal-200"
              title="Launch Tutorial in New Tab"
              aria-label="Launch Tutorial in New Tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 flex flex-col justify-between font-sans">
      <div>
        <Header onNotifyComingSoon={handleNotifyComingSoon} />

        {/* Working Breadcrumbs */}
        <div className="bg-white border-b border-slate-200">
          <Breadcrumbs
            items={[
              { label: isMapsCategory ? 'सफर का साथी' : isSafetyCategory ? 'सतर्क भी, सुरक्षित भी' : isCitizenServicesCategory ? 'घर बैठे हर काम' : isDigitalBankingCategory ? 'डिजिटल बैंकिंग' : isMobileBasicsCategory ? 'मोबाइल की स्मार्ट दुनिया' : category.title, to: `/category/${category.slug}` },
              { label: topic.title },
            ]}
          />
        </div>

        {/* Topic Header */}
        <section className={`bg-white border-b border-slate-200 ${isVisualMasteryCategory || isMapsCategory || isSafetyCategory || isCitizenServicesCategory || isDigitalBankingCategory || isMobileBasicsCategory ? 'py-6 sm:py-8' : 'py-10 sm:py-14'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {!isVisualMasteryCategory && (
              <button
                onClick={() => navigate(`/category/${category.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors mb-4 sm:mb-5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isMapsCategory ? 'सफर का साथी पर वापस जाएँ' : isSafetyCategory ? 'सतर्क भी, सुरक्षित भी पर वापस जाएँ' : isCitizenServicesCategory ? 'घर बैठे हर काम पर वापस जाएँ' : isDigitalBankingCategory ? 'डिजिटल बैंकिंग पर वापस जाएँ' : isMobileBasicsCategory ? 'मोबाइल की स्मार्ट दुनिया पर वापस जाएँ' : `Back to ${category.title}`}</span>
              </button>
            )}

            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-3.5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100 uppercase tracking-wider">
                    {isCameraCategory ? 'कैमरा, फोटो और यादें' : isMapsCategory ? 'सफर का साथी' : isSafetyCategory ? 'सतर्क भी, सुरक्षित भी' : isCitizenServicesCategory ? 'घर बैठे हर काम' : isDigitalBankingCategory ? 'डिजिटल बैंकिंग' : isMobileBasicsCategory ? 'मोबाइल की स्मार्ट दुनिया' : category.title}
                  </span>
                  {gmailSmartClassMeta && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      {gmailSmartClassMeta.badge}
                    </span>
                  )}
                  {calendarSmartClassMeta && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                      {calendarSmartClassMeta.badge}
                    </span>
                  )}
                  {mobileBasicsMeta && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                      {mobileBasicsMeta.badge}
                    </span>
                  )}
                  {!isMapsCategory && !isSafetyCategory && !isCitizenServicesCategory && !isDigitalBankingCategory && !isMobileBasicsCategory && !gmailSmartClassMeta && !calendarSmartClassMeta && !isVisualMasteryCategory && (
                    <>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {topic.difficulty}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 flex items-center gap-1">
                        {React.createElement(PRESENTATION_CONFIG[presentationStyle].icon, { className: 'w-3 h-3 text-teal-600' })}
                        <span>{PRESENTATION_CONFIG[presentationStyle].badge}</span>
                      </span>
                    </>
                  )}
                  {isVisualMasteryCategory && !gmailSmartClassMeta && !calendarSmartClassMeta && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                      {isGmailCategory ? 'Gmail स्मार्ट गाइड' : 'Calendar स्मार्ट गाइड'}
                    </span>
                  )}
                </div>

                <h1 className={`${isMapsCategory || isSafetyCategory || isCitizenServicesCategory || isDigitalBankingCategory || isMobileBasicsCategory || !!gmailSmartClassMeta || !!calendarSmartClassMeta ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl lg:text-5xl'} font-extrabold text-slate-900 tracking-tight leading-snug`}>
                  {topic.title}
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-3xl">
                  {topic.shortDescription || topic.detailedDescription}
                </p>

                {/* Collapsible Resource Inventory for Safar Ka Saathi & Digital Safety */}
                {(isMapsCategory || isSafetyCategory || isCitizenServicesCategory || isDigitalBankingCategory || isMobileBasicsCategory || !!gmailSmartClassMeta || !!calendarSmartClassMeta) && (
                  <div className="pt-3 border-t border-slate-100 mt-4">
                    <button
                      type="button"
                      onClick={() => setIsInventoryOpen(!isInventoryOpen)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-teal-700 transition-colors py-1 cursor-pointer"
                      aria-expanded={isInventoryOpen}
                    >
                      <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isInventoryOpen ? 'rotate-180 text-teal-600' : ''}`} />
                      <span>सामग्री का विवरण</span>
                      <span className="text-[11px] font-normal text-slate-400">({visibleResources.length} संसाधन)</span>
                    </button>

                    {isInventoryOpen && (
                      <div className="mt-3 p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl max-w-sm space-y-2 text-xs animate-in fade-in duration-200">
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                            <span>इन्फोग्राफिक्स (Infographics)</span>
                          </span>
                          <span className="font-semibold text-slate-900">{infoCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <PlayCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>वीडियो (Videos)</span>
                          </span>
                          <span className="font-semibold text-slate-900">{videoCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-amber-600" />
                            <span>पीडीएफ हैंडबुक (PDF Handbooks)</span>
                          </span>
                          <span className="font-semibold text-slate-900">{pdfCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                            <span>ट्यूटोरियल / लैब्स</span>
                          </span>
                          <span className="font-semibold text-slate-900">{tutCount}</span>
                        </div>
                        {linkCount > 0 && (
                          <div className="flex items-center justify-between text-slate-600">
                            <span className="flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5 text-teal-600" />
                              <span>एक्सटर्नल लिंक्स</span>
                            </span>
                            <span className="font-semibold text-slate-900">{linkCount}</span>
                          </div>
                        )}
                        <div className="pt-2 border-t border-slate-200 flex items-center justify-between font-bold text-slate-900">
                          <span>कुल सामग्री (Total Resources)</span>
                          <span>{visibleResources.length}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Topic Resource Summary Box (omitted for visual mastery, maps, safety, and mobile basics categories) */}
              {!isVisualMasteryCategory && !isMapsCategory && !isSafetyCategory && !isCitizenServicesCategory && !isDigitalBankingCategory && !isMobileBasicsCategory && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shrink-0 w-full lg:w-72">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-3">
                    Resource Inventory
                  </span>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Infographics</span>
                      </span>
                      <span className="font-semibold text-slate-900">{infoCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <PlayCircle className="w-3.5 h-3.5 text-rose-600" />
                        <span>Videos</span>
                      </span>
                      <span className="font-semibold text-slate-900">{videoCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-amber-600" />
                        <span>PDF Handbooks</span>
                      </span>
                      <span className="font-semibold text-slate-900">{pdfCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Tutorials / Labs</span>
                      </span>
                      <span className="font-semibold text-slate-900">{tutCount}</span>
                    </div>
                    {linkCount > 0 && (
                      <div className="flex items-center justify-between text-slate-600">
                        <span className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-teal-600" />
                          <span>External Links</span>
                        </span>
                        <span className="font-semibold text-slate-900">{linkCount}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between font-bold text-slate-900">
                      <span>Total Resources</span>
                      <span>{visibleResources.length}</span>
                    </div>
                    <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span>Layout Style</span>
                      <span className="text-teal-800 font-semibold">{PRESENTATION_CONFIG[presentationStyle].title}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          
          {visibleResources.length === 0 && !tutorial ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500">
              <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 text-lg mb-1">No Published Resources Yet</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
                Teaching materials for this topic are currently being prepared or saved in draft review.
              </p>
              <button
                onClick={() => navigate(`/category/${category.slug}`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to {category.title}</span>
              </button>
            </section>
          ) : isSafetyOverviewPoster && safetyOverviewMeta ? (
            <section className="space-y-8">
              {/* Overview Navigation Ribbon */}
              <div className="bg-white border border-rose-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {safetyOverviewMeta.title} ({safetyOverviewMeta.infographicNum})
                      </h3>
                      <p className="text-xs text-slate-500">
                        सचित्र संदर्भ पोस्टर • {safetyOverviewMeta.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {topic.id === 'safety-faq-cyber-defense' ? (
                      <Link
                        to="/category/digital-safety/topic/smartphone-security-pillars"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 transition-colors w-fit"
                      >
                        <span>पहला पाठ शुरू करें →</span>
                      </Link>
                    ) : (
                      <Link
                        to="/category/digital-safety/topic/7-urgent-emergency-situations"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 transition-colors w-fit"
                      >
                        <span>संकट गाइड देखें →</span>
                      </Link>
                    )}
                    <Link
                      to="/category/digital-safety"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                  <span>{safetyOverviewMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {safetyOverviewMeta.title}
                </h2>
                <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed max-w-2xl mb-4">
                  {safetyOverviewMeta.description}
                </p>
                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-rose-300 block mb-1">💡 इस चार्ट का उद्देश्य:</span>
                  <span className="leading-relaxed">यह त्वरित संदर्भ चार्ट है ताकि वरिष्ठ नागरिक किसी भी धोखाधड़ी या आपातकाल में बिना घबराए सही कदम उठा सकें। इसे घर में सुरक्षित रखें या प्रिंट करके फोन के पास रखें।</span>
                </div>
              </div>

              {/* Key Takeaway Points */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    पोस्टर की जरूरी बातें:
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {safetyOverviewMeta.takeaways.map(item => (
                    <div key={item.num} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Infographic Display Card */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      सचित्र गाइड
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      बारीकी से पढ़ने के लिए इन्फोग्राफिक पर क्लिक करके बड़ा देखें।
                    </p>
                  </div>
                </div>

                {visibleResources[0] && (
                  <div className="max-w-4xl mx-auto">
                    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-rose-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-rose-700">
                        <button
                          type="button"
                          onClick={() => setSelectedDemoResource(visibleResources[0])}
                          className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>चार्ट बड़ा करके देखें</span>
                        </button>
                        <span className="text-[11px] text-slate-400 font-mono">{safetyOverviewMeta.infographicNum}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Extra Safety Tips Card */}
              {safetyOverviewMeta.extraTips.length > 0 && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1.5">
                        वरिष्ठ नागरिकों के लिए विशेष सुरक्षा सलाह:
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-amber-800">
                        {safetyOverviewMeta.extraTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/digital-safety"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                </Link>

                <Link
                  to={topic.id === 'safety-faq-cyber-defense' ? '/category/digital-safety/topic/smartphone-security-pillars' : '/category/digital-safety/topic/7-urgent-emergency-situations'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                >
                  <span>अगला विषय शुरू करें →</span>
                </Link>
              </div>
            </section>
          ) : isSafetyPairedLesson && safetyPairedMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-emerald-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-emerald-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        सतर्क भी, सुरक्षित भी • प्रैक्टिकल सुरक्षा गाइड
                      </h3>
                      <p className="text-xs text-slate-500">
                        {topic.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/digital-safety"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                    </Link>
                    <Link
                      to="/category/digital-safety/topic/digital-safety-faq-10-rules"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition-colors w-fit"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>⭐ सुरक्षा नियम पोस्टर</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {safetyPairedMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/digital-safety/topic/${safetyPairedMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-emerald-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {safetyPairedMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {safetyPairedMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/digital-safety/topic/${safetyPairedMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {safetyPairedMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{safetyPairedMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {topic.title}
                </h2>
                <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl mb-4">
                  {topic.shortDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-3.5 border-t border-white/10 text-xs sm:text-sm">
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="font-bold text-rose-300 block mb-1">⚠️ समस्या:</span>
                    <span className="text-slate-200 leading-relaxed">{safetyPairedMeta.problemDesc}</span>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <span className="font-bold text-emerald-300 block mb-1">✅ समाधान:</span>
                    <span className="text-slate-200 leading-relaxed">{safetyPairedMeta.solutionSummary}</span>
                  </div>
                </div>
              </div>

              {/* Adaptive Vertical Stack (Problem First -> Solution Next) */}
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Story Infographic (Problem First) */}
                {visibleResources[0] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
                          भाग 1: समस्या की पहचान
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {safetyPairedMeta.storyNum}
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {visibleResources[0].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>कहानी पोस्टर बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">भाग 1</span>
                    </div>
                  </div>
                )}

                {/* Progression Connector: Problem -> Solution */}
                {visibleResources[0] && visibleResources[1] && (
                  <div className="flex items-center justify-center gap-3 py-1">
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold shadow-xs">
                      <span>↓ अब सीखें हल करने का तरीका (Solution Steps)</span>
                    </div>
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                  </div>
                )}

                {/* Steps Infographic (Solution Next) */}
                {visibleResources[1] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                          भाग 2: समाधान और सीखने के कदम
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {safetyPairedMeta.stepsNum}
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[1].directContentUrl || visibleResources[1].url}
                          alt={visibleResources[1].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[1].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {visibleResources[1].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>प्रैक्टिकल कदम बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">भाग 2</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Practical Steps Summary Checklist */}
              {safetyPairedMeta.practicalStepsSummary.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      जरूरी कदम संक्षेप में:
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {safetyPairedMeta.practicalStepsSummary.map((step, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {safetyPairedMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {safetyPairedMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security / Safety Notice Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <AlertTriangle className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
                      वरिष्ठ नागरिक सुरक्षा नियम:
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                      {safetyPairedMeta.safetyNotice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/digital-safety"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {safetyPairedMeta.prevTopicSlug && (
                    <Link
                      to={`/category/digital-safety/topic/${safetyPairedMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {safetyPairedMeta.nextTopicSlug && (
                    <Link
                      to={`/category/digital-safety/topic/${safetyPairedMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({safetyPairedMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isSafetySingleLesson && safetySingleMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                      {safetySingleMeta.sectionGroup === 'emergency-masterclass' ? (
                        <AlertTriangle className="w-5 h-5 text-rose-600" />
                      ) : safetySingleMeta.sectionGroup === 'emergency-prep' ? (
                        <Lock className="w-5 h-5 text-amber-600" />
                      ) : (
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {safetySingleMeta.badge}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/digital-safety"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {safetySingleMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/digital-safety/topic/${safetySingleMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-rose-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {safetySingleMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {safetySingleMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/digital-safety/topic/${safetySingleMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-rose-700 hover:text-rose-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {safetySingleMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className={`relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border ${
                safetySingleMeta.sectionGroup === 'emergency-masterclass'
                  ? 'bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 border-rose-500/30'
                  : safetySingleMeta.sectionGroup === 'emergency-prep'
                  ? 'bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 border-amber-500/30'
                  : 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border-emerald-500/30'
              }`}>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{safetySingleMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {safetySingleMeta.topicTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {safetySingleMeta.subtitle}
                </p>

                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-amber-300 block mb-1">🎯 यह स्थिति कब आती है:</span>
                  <span className="leading-relaxed">{safetySingleMeta.problemDesc}</span>
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    जरूरी बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {safetySingleMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Single Centered Infographic Display */}
              {visibleResources[0] && (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                    <div 
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                    >
                      <img
                        src={visibleResources[0].directContentUrl || visibleResources[0].url}
                        alt={visibleResources[0].title}
                        className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                          <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {visibleResources[0].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {visibleResources[0].description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">1 सचित्र गाइड</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Safe Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {safetySingleMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {safetySingleMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security / Safety Notice Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <AlertTriangle className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
                      सुरक्षा व सतर्कता नियम:
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                      {safetySingleMeta.safetyNotice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/digital-safety"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सतर्क भी, सुरक्षित भी पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {safetySingleMeta.prevTopicSlug && (
                    <Link
                      to={`/category/digital-safety/topic/${safetySingleMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {safetySingleMeta.nextTopicSlug && (
                    <Link
                      to={`/category/digital-safety/topic/${safetySingleMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({safetySingleMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isCitizenServicesCategory && citizenServicesMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                      {citizenServicesMeta.sectionGroup === 'gov-portals' ? (
                        <Building2 className="w-5 h-5 text-sky-600" />
                      ) : citizenServicesMeta.sectionGroup === 'online-shopping' ? (
                        <ShoppingBag className="w-5 h-5 text-emerald-600" />
                      ) : citizenServicesMeta.sectionGroup === 'food-delivery' ? (
                        <Utensils className="w-5 h-5 text-amber-600" />
                      ) : (
                        <Receipt className="w-5 h-5 text-indigo-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {citizenServicesMeta.badge}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/citizen-services"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>घर बैठे हर काम पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {citizenServicesMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/citizen-services/topic/${citizenServicesMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-indigo-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {citizenServicesMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {citizenServicesMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/citizen-services/topic/${citizenServicesMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-indigo-700 hover:text-indigo-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {citizenServicesMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className={`relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border ${
                citizenServicesMeta.sectionGroup === 'gov-portals'
                  ? 'bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 border-sky-500/30'
                  : citizenServicesMeta.sectionGroup === 'online-shopping'
                  ? 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border-emerald-500/30'
                  : citizenServicesMeta.sectionGroup === 'food-delivery'
                  ? 'bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 border-amber-500/30'
                  : 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border-indigo-500/30'
              }`}>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{citizenServicesMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {citizenServicesMeta.topicTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {citizenServicesMeta.subtitle}
                </p>

                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-amber-300 block mb-1">🎯 क्या सीखेंगे:</span>
                  <span className="leading-relaxed">{citizenServicesMeta.summary}</span>
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    जरूरी बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {citizenServicesMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infographic Display (Single Centered or 2-Grid) */}
              {visibleResources.length === 1 ? (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                    <div 
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                    >
                      <img
                        src={resolveAssetUrl(visibleResources[0].directContentUrl || visibleResources[0].url)}
                        alt={visibleResources[0].title}
                        className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                          <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {visibleResources[0].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {visibleResources[0].description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">1 सचित्र गाइड</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {visibleResources.map((res, idx) => (
                    <React.Fragment key={res.id || idx}>
                      {idx > 0 && (
                        <div className="flex items-center justify-center gap-3 py-1">
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs sm:text-sm font-bold shadow-xs">
                            <span>↓ भाग {idx + 1}: अगला चरण व सचित्र गाइड</span>
                          </div>
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                        </div>
                      )}
                      <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                              भाग {idx + 1}: {idx === 0 ? 'पहला चरण' : 'समाधान व अगला चरण'}
                            </span>
                            <span className="text-xs font-mono text-slate-400 font-semibold">
                              {idx + 1} of {visibleResources.length}
                            </span>
                          </div>

                          <div 
                            onClick={() => setSelectedDemoResource(res)}
                            className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                          >
                            <img
                              src={resolveAssetUrl(res.directContentUrl || res.url)}
                              alt={res.title}
                              className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                                <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                              </span>
                            </div>
                          </div>

                          <h4 className="text-lg font-bold text-slate-900 mb-2">
                            {res.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                            {res.description}
                          </p>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                            <button
                              type="button"
                              onClick={() => setSelectedDemoResource(res)}
                              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>भाग {idx + 1} पूरा बड़ा देखें</span>
                            </button>
                            <span className="text-[11px] text-slate-400 font-mono">भाग {idx + 1}/{visibleResources.length}</span>
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {citizenServicesMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {citizenServicesMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security / Safety Notice Card (if any) */}
              {citizenServicesMeta.safetyNote && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
                        सुरक्षा व सतर्कता नियम:
                      </h4>
                      <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                        {citizenServicesMeta.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/citizen-services"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>घर बैठे हर काम पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {citizenServicesMeta.prevTopicSlug && (
                    <Link
                      to={`/category/citizen-services/topic/${citizenServicesMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {citizenServicesMeta.nextTopicSlug && (
                    <Link
                      to={`/category/citizen-services/topic/${citizenServicesMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({citizenServicesMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isDigitalBankingCategory && smartBankingMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {smartBankingMeta.badge}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/digital-banking"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>डिजिटल बैंकिंग पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {smartBankingMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/digital-banking/topic/${smartBankingMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-emerald-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {smartBankingMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {smartBankingMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/digital-banking/topic/${smartBankingMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {smartBankingMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border-emerald-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{smartBankingMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {smartBankingMeta.topicTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {smartBankingMeta.subtitle}
                </p>

                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-amber-300 block mb-1">🎯 क्या सीखेंगे:</span>
                  <span className="leading-relaxed">{smartBankingMeta.summary}</span>
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    जरूरी बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {smartBankingMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infographic Display (Single Centered or Vertical Stacked for Paired) */}
              {visibleResources.length === 1 ? (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                    <div 
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                    >
                      <img
                        src={resolveAssetUrl(visibleResources[0].directContentUrl || visibleResources[0].url)}
                        alt={visibleResources[0].title}
                        className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                          <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {visibleResources[0].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {visibleResources[0].description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">1 सचित्र गाइड</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {visibleResources.map((res, idx) => (
                    <React.Fragment key={res.id || idx}>
                      {idx > 0 && (
                        <div className="flex items-center justify-center gap-3 py-1">
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold shadow-xs">
                            <span>↓ भाग {idx + 1}: अगला चरण व सचित्र गाइड</span>
                          </div>
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                        </div>
                      )}
                      <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                              भाग {idx + 1}: {idx === 0 ? 'पहला भाग' : 'समाधान व अगला भाग'}
                            </span>
                            <span className="text-xs font-mono text-slate-400 font-semibold">
                              {idx + 1} of {visibleResources.length}
                            </span>
                          </div>

                          <div 
                            onClick={() => setSelectedDemoResource(res)}
                            className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                          >
                            <img
                              src={resolveAssetUrl(res.directContentUrl || res.url)}
                              alt={res.title}
                              className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                                <Eye className="w-4 h-4 text-emerald-700" /> बड़ा देखें (Click to Enlarge)
                              </span>
                            </div>
                          </div>

                          <h4 className="text-lg font-bold text-slate-900 mb-2">
                            {res.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                            {res.description}
                          </p>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                            <button
                              type="button"
                              onClick={() => setSelectedDemoResource(res)}
                              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>भाग {idx + 1} पूरा बड़ा देखें</span>
                            </button>
                            <span className="text-[11px] text-slate-400 font-mono">भाग {idx + 1}/{visibleResources.length}</span>
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {smartBankingMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {smartBankingMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security / Safety Notice Card */}
              {smartBankingMeta.safetyNote && (
                <div className="bg-rose-50/80 border border-rose-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-rose-100 text-rose-800 border border-rose-200 shrink-0">
                      <ShieldAlert className="w-5 h-5 text-rose-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-rose-900 mb-1">
                        सुरक्षा व सतर्कता नियम:
                      </h4>
                      <p className="text-xs sm:text-sm text-rose-800 leading-relaxed">
                        {smartBankingMeta.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/digital-banking"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>डिजिटल बैंकिंग पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {smartBankingMeta.prevTopicSlug && (
                    <Link
                      to={`/category/digital-banking/topic/${smartBankingMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {smartBankingMeta.nextTopicSlug && (
                    <Link
                      to={`/category/digital-banking/topic/${smartBankingMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({smartBankingMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isGmailCategory && gmailSmartClassMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {gmailSmartClassMeta.badge} • इन्फोग्राफिक {gmailSmartClassMeta.infographicNums}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/gmail"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Gmail पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {gmailSmartClassMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/gmail/topic/${gmailSmartClassMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-rose-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {gmailSmartClassMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {gmailSmartClassMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/gmail/topic/${gmailSmartClassMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-rose-700 hover:text-rose-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {gmailSmartClassMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 border-rose-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{gmailSmartClassMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {gmailSmartClassMeta.topicTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {gmailSmartClassMeta.subtitle}
                </p>

                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-amber-300 block mb-1">🎯 क्या सीखेंगे:</span>
                  <span className="leading-relaxed">{gmailSmartClassMeta.summary}</span>
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-rose-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    जरूरी बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {gmailSmartClassMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infographic Display (Single Centered or Vertical Stacked for Paired) */}
              {visibleResources.length === 1 ? (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                    <div 
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                    >
                      <img
                        src={resolveAssetUrl(visibleResources[0].directContentUrl || visibleResources[0].url)}
                        alt={visibleResources[0].title}
                        className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                          <Eye className="w-4 h-4 text-rose-700" /> बड़ा देखें (Click to Enlarge)
                        </span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {visibleResources[0].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {visibleResources[0].description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-rose-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">1 सचित्र गाइड</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {visibleResources.map((res, idx) => (
                    <React.Fragment key={res.id || idx}>
                      {idx > 0 && (
                        <div className="flex items-center justify-center gap-3 py-1">
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-xs sm:text-sm font-bold shadow-xs">
                            <span>↓ भाग {idx + 1}: अगला चरण व सचित्र गाइड</span>
                          </div>
                          <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                        </div>
                      )}
                      <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold px-3 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
                              भाग {idx + 1}: {idx === 0 ? 'पहला भाग' : 'समाधान व अगला भाग'}
                            </span>
                            <span className="text-xs font-mono text-slate-400 font-semibold">
                              {idx + 1} of {visibleResources.length}
                            </span>
                          </div>

                          <div 
                            onClick={() => setSelectedDemoResource(res)}
                            className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                          >
                            <img
                              src={resolveAssetUrl(res.directContentUrl || res.url)}
                              alt={res.title}
                              className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                                <Eye className="w-4 h-4 text-rose-700" /> बड़ा देखें (Click to Enlarge)
                              </span>
                            </div>
                          </div>

                          <h4 className="text-lg font-bold text-slate-900 mb-2">
                            {res.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                            {res.description}
                          </p>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-rose-700">
                            <button
                              type="button"
                              onClick={() => setSelectedDemoResource(res)}
                              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>भाग {idx + 1} पूरा बड़ा देखें</span>
                            </button>
                            <span className="text-[11px] text-slate-400 font-mono">भाग {idx + 1}/{visibleResources.length}</span>
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Practice Task */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  🎯 {gmailSmartClassMeta.practiceTitle}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {gmailSmartClassMeta.practiceTask}
                </p>
              </div>

              {/* Safety Note */}
              {gmailSmartClassMeta.safetyNote && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-amber-900 mb-1">
                        सुरक्षा सलाह:
                      </h4>
                      <p className="text-xs sm:text-sm text-amber-800 leading-relaxed font-medium">
                        {gmailSmartClassMeta.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
                <Link
                  to="/category/gmail"
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सभी Gmail विषय</span>
                </Link>

                <div className="flex items-center gap-3">
                  {gmailSmartClassMeta.prevTopicSlug && (
                    <Link
                      to={`/category/gmail/topic/${gmailSmartClassMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}
                  {gmailSmartClassMeta.nextTopicSlug && (
                    <Link
                      to={`/category/gmail/topic/${gmailSmartClassMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-700 hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({gmailSmartClassMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isCalendarCategory && calendarSmartClassMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {calendarSmartClassMeta.badge} • इन्फोग्राफिक {calendarSmartClassMeta.infographicNums}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/calendar"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Google Calendar पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-blue-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{calendarSmartClassMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {calendarSmartClassMeta.topicTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {calendarSmartClassMeta.subtitle}
                </p>

                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-amber-300 block mb-1">🎯 क्या सीखेंगे:</span>
                    <span className="leading-relaxed">{calendarSmartClassMeta.summary}</span>
                  </div>
                  {tutorial && (
                    <a
                      href={buildTutorialUrl(tutorial.tutorialPath)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shrink-0"
                    >
                      <span>पूरा Interactive Tutorial खोलें</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Key Learnings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    जरूरी बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {calendarSmartClassMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infographic Display (Vertical Stacked for 54b.webp + 54a.webp) */}
              <div className="space-y-8">
                {visibleResources.filter(r => r.type === 'Infographic').map((res, idx) => (
                  <React.Fragment key={res.id || idx}>
                    {idx > 0 && (
                      <div className="flex items-center justify-center gap-3 py-1">
                        <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs sm:text-sm font-bold shadow-xs">
                          <span>↓ भाग {idx + 1}: अगला चरण व सचित्र गाइड</span>
                        </div>
                        <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                      </div>
                    )}
                    <div className="max-w-4xl mx-auto">
                      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold px-3 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200">
                            भाग {idx + 1}: {idx === 0 ? 'समस्या व स्थिति (Story)' : 'चरण-दर-चरण समाधान (Steps)'}
                          </span>
                          <span className="text-xs font-mono text-slate-400 font-semibold">
                            {idx + 1} of {visibleResources.filter(r => r.type === 'Infographic').length}
                          </span>
                        </div>

                        <div 
                          onClick={() => setSelectedDemoResource(res)}
                          className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                        >
                          <img
                            src={resolveAssetUrl(res.directContentUrl || res.url)}
                            alt={res.title}
                            className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                              <Eye className="w-4 h-4 text-blue-700" /> बड़ा देखें (Click to Enlarge)
                            </span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 mb-2">
                          {res.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                          {res.description}
                        </p>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-blue-700">
                          <button
                            type="button"
                            onClick={() => setSelectedDemoResource(res)}
                            className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>भाग {idx + 1} पूरा बड़ा देखें</span>
                          </button>
                          <span className="text-[11px] text-slate-400 font-mono">भाग {idx + 1}/{visibleResources.filter(r => r.type === 'Infographic').length}</span>
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Practice Task */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      🎯 {calendarSmartClassMeta.practiceTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {calendarSmartClassMeta.practiceTask}
                    </p>
                  </div>
                  {tutorial && (
                    <a
                      href={buildTutorialUrl(tutorial.tutorialPath, '#section-3')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shrink-0"
                    >
                      <span>अभ्यास शुरू करें</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Safety Note */}
              {calendarSmartClassMeta.safetyNote && (
                <div className="bg-blue-50/80 border border-blue-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-blue-900 mb-1">
                        खास सलाह:
                      </h4>
                      <p className="text-xs sm:text-sm text-blue-800 leading-relaxed font-medium">
                        {calendarSmartClassMeta.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
                <Link
                  to="/category/calendar"
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सभी Google Calendar विषय</span>
                </Link>
                {tutorial && (
                  <a
                    href={buildTutorialUrl(tutorial.tutorialPath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                  >
                    <span>पूरा Tutorial खोलें</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </section>
          ) : isMobileBasicsCategory && mobileBasicsMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 shrink-0">
                      {mobileBasicsMeta.sectionGroup === 'whatsapp-connectivity' ? (
                        <Wifi className="w-5 h-5" />
                      ) : mobileBasicsMeta.sectionGroup === 'google-tools-browser' ? (
                        <Globe className="w-5 h-5" />
                      ) : mobileBasicsMeta.sectionGroup === 'voice-ai-tools' ? (
                        <Wand2 className="w-5 h-5" />
                      ) : mobileBasicsMeta.sectionGroup === 'battery-phone-care' ? (
                        <BatteryCharging className="w-5 h-5" />
                      ) : (
                        <Smartphone className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider block">
                        {mobileBasicsMeta.sectionGroup === 'phone-basics-settings'
                          ? '1. फोन की शुरुआत और जरूरी सेटिंग्स'
                          : mobileBasicsMeta.sectionGroup === 'whatsapp-connectivity'
                          ? '2. WhatsApp, संदेश, Hotspot और ब्लूटूथ'
                          : mobileBasicsMeta.sectionGroup === 'google-tools-browser'
                          ? '3. Google टूल्स, ब्राउज़र, Lens और YouTube'
                          : mobileBasicsMeta.sectionGroup === 'voice-ai-tools'
                          ? '4. बोलकर काम और स्मार्ट AI सहायता'
                          : '5. बैटरी बचत, चार्जिंग नियम और फोन देखभाल'}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900">
                        {mobileBasicsMeta.topicTitle}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {mobileBasicsMeta.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {mobileBasicsMeta.prevTopicSlug && (
                      <Link
                        to={`/category/smart-work/topic/${mobileBasicsMeta.prevTopicSlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>पिछला</span>
                      </Link>
                    )}
                    {mobileBasicsMeta.nextTopicSlug && (
                      <Link
                        to={`/category/smart-work/topic/${mobileBasicsMeta.nextTopicSlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-teal-700 hover:bg-teal-600 px-3 py-1.5 rounded-lg transition-colors shadow-xs"
                      >
                        <span>अगला →</span>
                      </Link>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {mobileBasicsMeta.summary}
                </p>
              </div>

              {/* Printable Worksheet Callout if Applicable */}
              {mobileBasicsMeta.isPrintableWorksheet && (
                <div className="bg-amber-50/90 border-2 border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                        <Printer className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-amber-950">
                          प्रिंट करने योग्य अभ्यास वर्कशीट (Printable A4 Worksheet)
                        </h3>
                        <p className="text-xs sm:text-sm text-amber-900/90 mt-0.5 leading-relaxed">
                          आप नीचे दिए "प्रिंट करें (Print)" बटन से यह शीट कागज़ पर निकाल सकते हैं या "बड़ा देखें" पर दबाकर आराम से पढ़ सकते हैं।
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Key Learnings Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    इस पाठ की मुख्य बातें:
                  </h3>
                </div>
                <div className="space-y-3">
                  {mobileBasicsMeta.keyLearnings.map((point, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infographic Display (Single Centered or Vertical Stacked for Paired/Group) */}
              {visibleResources.length === 1 ? (() => {
                const singleRes = visibleResources[0]
                const rawUrl = singleRes.directContentUrl || singleRes.url || ''
                const aspectType = Object.entries(mobileBasicsMeta.aspectOverrides || {}).find(([fname]) => rawUrl.includes(fname))?.[1]
                const aspectClass =
                  aspectType === 'square'
                    ? 'aspect-square max-w-2xl mx-auto'
                    : aspectType === 'landscape'
                    ? 'aspect-[3/2]'
                    : 'aspect-[3/4]'

                return (
                  <div className="max-w-4xl mx-auto">
                    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                      <div
                        onClick={() => setSelectedDemoResource(singleRes)}
                        className={`group cursor-pointer relative ${aspectClass} w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4`}
                      >
                        <img
                          src={resolveAssetUrl(rawUrl)}
                          alt={singleRes.title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-teal-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {singleRes.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {singleRes.description}
                      </p>

                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold text-teal-700">
                        <div className="flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedDemoResource(singleRes)}
                            className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                          </button>
                          {mobileBasicsMeta.isPrintableWorksheet && (
                            <>
                              <button
                                type="button"
                                onClick={() => handlePrintInfographic(rawUrl, singleRes.title)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
                              >
                                <Printer className="w-3.5 h-3.5" />
                                <span>शीट प्रिंट करें (Print)</span>
                              </button>
                              <a
                                href={resolveAssetUrl(rawUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>अलग टैब में खोलें</span>
                              </a>
                            </>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">1 सचित्र गाइड</span>
                      </div>
                    </div>
                  </div>
                )
              })() : (
                <div className="space-y-8">
                  {visibleResources.map((res, idx) => {
                    const rawUrl = res.directContentUrl || res.url || ''
                    const aspectType = Object.entries(mobileBasicsMeta.aspectOverrides || {}).find(([fname]) => rawUrl.includes(fname))?.[1]
                    const aspectClass =
                      aspectType === 'square'
                        ? 'aspect-square max-w-2xl mx-auto'
                        : aspectType === 'landscape'
                        ? 'aspect-[3/2]'
                        : 'aspect-[3/4]'

                    return (
                      <React.Fragment key={res.id || idx}>
                        {idx > 0 && (
                          <div className="flex items-center justify-center gap-3 py-1">
                            <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs sm:text-sm font-bold shadow-xs">
                              <span>↓ भाग {idx + 1}: अगला चरण व सचित्र गाइड</span>
                            </div>
                            <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                          </div>
                        )}
                        <div className="max-w-4xl mx-auto">
                          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-bold px-3 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                                {res.durationOrPages || `भाग ${idx + 1}`}
                              </span>
                              <span className="text-xs font-mono text-slate-400 font-semibold">
                                {idx + 1} of {visibleResources.length}
                              </span>
                            </div>

                            <div
                              onClick={() => setSelectedDemoResource(res)}
                              className={`group cursor-pointer relative ${aspectClass} w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4`}
                            >
                              <img
                                src={resolveAssetUrl(rawUrl)}
                                alt={res.title}
                                className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                              />
                              <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                                  <Eye className="w-4 h-4 text-teal-700" /> बड़ा देखें (Click to Enlarge)
                                </span>
                              </div>
                            </div>

                            <h4 className="text-lg font-bold text-slate-900 mb-2">
                              {res.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                              {res.description}
                            </p>

                            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold text-teal-700">
                              <div className="flex flex-wrap items-center gap-4">
                                <button
                                  type="button"
                                  onClick={() => setSelectedDemoResource(res)}
                                  className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>भाग {idx + 1} पूरा बड़ा देखें</span>
                                </button>
                                {mobileBasicsMeta.isPrintableWorksheet && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handlePrintInfographic(rawUrl, res.title)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
                                    >
                                      <Printer className="w-3.5 h-3.5" />
                                      <span>शीट {idx + 1} प्रिंट करें</span>
                                    </button>
                                    <a
                                      href={resolveAssetUrl(rawUrl)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                                    >
                                      <ExternalLink className="w-3.5 h-3.5" />
                                      <span>अलग टैब में खोलें</span>
                                    </a>
                                  </>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-400 font-mono">भाग {idx + 1}/{visibleResources.length}</span>
                            </div>
                          </div>
                        </div>
                      </React.Fragment>
                    )
                  })}
                </div>
              )}

              {/* Practice Task Card */}
              <div className="bg-teal-50/70 border border-teal-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-teal-100 text-teal-800 border border-teal-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-teal-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-200/80 text-teal-950 inline-block">
                      🎯 {mobileBasicsMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {mobileBasicsMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Safety / Caution Notice Card */}
              {mobileBasicsMeta.safetyNote && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                      <ShieldAlert className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-amber-950 mb-1">
                        सावधानी और उपयोगी सलाह:
                      </h4>
                      <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
                        {mobileBasicsMeta.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/smart-work"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सभी विषय — मोबाइल की स्मार्ट दुनिया</span>
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  {mobileBasicsMeta.prevTopicSlug && (
                    <Link
                      to={`/category/smart-work/topic/${mobileBasicsMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {mobileBasicsMeta.nextTopicSlug && (
                    <Link
                      to={`/category/smart-work/topic/${mobileBasicsMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-700 hover:bg-teal-600 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({mobileBasicsMeta.nextTopicTitle}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isMapsOverviewPoster ? (
            <section className="space-y-8">
              {/* Overview Navigation Ribbon */}
              <div className="bg-white border border-sky-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Google Maps संपूर्ण मार्गदर्शिका
                      </h3>
                      <p className="text-xs text-slate-500">
                        सचित्र संदर्भ चार्ट • 7 जरूरी बातें (Quick Reference & Overview Roadmap)
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/maps-travel/topic/senior-maps-orientation"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg border border-sky-200 transition-colors w-fit"
                    >
                      <span>पहला पाठ शुरू करें →</span>
                    </Link>
                    <Link
                      to="/category/maps-travel"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सफर का साथी पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>{MAPS_OVERVIEW_POSTER_METADATA.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {MAPS_OVERVIEW_POSTER_METADATA.title}
                </h2>
                <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-2xl mb-4">
                  {MAPS_OVERVIEW_POSTER_METADATA.description}
                </p>
                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-sky-300 block mb-1">💡 संदर्भ उद्देश्य (Reference Purpose):</span>
                  <span className="leading-relaxed">यह कोई अनिवार्य पाठ नहीं है बल्कि एक त्वरित संदर्भ रोडमैप है। इसमें गूगल मैप्स और आधुनिक यात्रा गतिशीलता के 7 मुख्य स्तंभों का संपूर्ण सार संक्षेप में दर्शाया गया है।</span>
                </div>
              </div>

              {/* 7 Key Roadmap Points */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-sky-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    पोस्टर के 7 मुख्य बिंदु (7 Key Roadmap Points):
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {MAPS_OVERVIEW_POSTER_METADATA.takeaways.map(item => (
                    <div key={item.num} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Infographic Display Card */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      सचित्र संदर्भ पोस्टर (Reference Poster Display)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      बारीकी से पढ़ने के लिए इन्फोग्राफिक पर क्लिक करके बड़ा देखें।
                    </p>
                  </div>
                </div>

                {visibleResources[0] && (
                  <div className="max-w-4xl mx-auto">
                    <div
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-sky-400 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold px-3 py-1 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
                            सचित्र संदर्भ पोस्टर (Overview Poster)
                          </span>
                          <span className="text-xs font-mono text-slate-400 font-semibold">
                            #136
                          </span>
                        </div>

                        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4">
                          <img
                            src={visibleResources[0].directContentUrl || visibleResources[0].url}
                            alt={visibleResources[0].title}
                            className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                              <Eye className="w-4 h-4 text-sky-700" /> बड़ा देखें (Click to Enlarge)
                            </span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-1.5 leading-snug">
                          {visibleResources[0].title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {visibleResources[0].description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-sky-700">
                        <span>पूरा पोस्टर देखें (Full Size)</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Extra Practical Tips Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-700" />
                  </div>
                  <div className="space-y-2.5 w-full">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900 inline-block">
                      सफर के जरूरी सुरक्षा सुझाव (Travel Safety Tips)
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                      {MAPS_OVERVIEW_POSTER_METADATA.extraTips.map((tip, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Related Pathways */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-3">
                  विस्तृत सेक्शन्स व पाठ देखें:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <Link
                    to="/category/maps-travel/topic/senior-maps-orientation"
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 mb-1 inline-block">
                        4 टॉपिक्स
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        मैप्स ओरिएंटेशन व बेसिक्स
                      </div>
                      <div className="text-[11px] text-slate-500">
                        माइक सर्च व आसपास के स्थान
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-sky-600 transform group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </Link>

                  <Link
                    to="/category/maps-travel/topic/personal-location-diary"
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 mb-1 inline-block">
                        10 पाठ (20 इन्फोग्राफिक्स)
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        Smart Navigation Masterclass
                      </div>
                      <div className="text-[11px] text-slate-500">
                        कहानी + प्रैक्टिकल स्टेप्स
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-600 transform group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </Link>

                  <Link
                    to="/category/maps-travel/topic/rapido-bike-auto-booking"
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 mb-1 inline-block">
                        4 कैब + 3 ट्रांजिट
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        कैब बुकिंग व ट्रेन/टोल
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Uber, Ola, Rapido, UTS, FASTag
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-600 transform group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </Link>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 text-center">
                  <Link
                    to="/category/maps-travel"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 py-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>सफर का साथी पर वापस जाएँ</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : isMapsPairedLesson && mapsPairedMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-sky-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-sky-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        सफर का साथी • स्मार्ट नेविगेशन
                      </h3>
                      <p className="text-xs text-slate-500">
                        {topic.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/maps-travel"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सफर का साथी पर वापस जाएँ</span>
                    </Link>
                    <Link
                      to="/category/maps-travel/topic/google-maps-overview-poster"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg border border-sky-200 transition-colors w-fit"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>⭐ संदर्भ पोस्टर</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {mapsPairedMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/maps-travel/topic/${mapsPairedMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-sky-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {mapsPairedMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {mapsPairedMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/maps-travel/topic/${mapsPairedMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {mapsPairedMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>{mapsPairedMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {mapsPairedMeta.problemTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {mapsPairedMeta.problemDesc}
                </p>
                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-sky-300 block mb-1">💡 समाधान का मुख्य सार:</span>
                  <span className="leading-relaxed">{mapsPairedMeta.solutionSummary}</span>
                </div>
              </div>

              {/* Adaptive Infographic Presentation: Problem First -> Solution Next */}
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Story Infographic (Problem First) */}
                {visibleResources[0] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                          भाग 1: परिस्थिति व समस्या (Story)
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {mapsPairedMeta.storyNum}
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-sky-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {visibleResources[0].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-sky-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>कहानी पोस्टर बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">Part 1</span>
                    </div>
                  </div>
                )}

                {/* Progression Connector: Problem -> Solution */}
                {visibleResources[0] && visibleResources[1] && (
                  <div className="flex items-center justify-center gap-3 py-1">
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-xs sm:text-sm font-bold shadow-xs">
                      <span>↓ अब सीखें हल करने का तरीका (Solution Steps)</span>
                    </div>
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                  </div>
                )}

                {/* Steps Infographic (Solution Next) */}
                {visibleResources[1] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
                          भाग 2: समाधान व प्रैक्टिकल कदम (Steps)
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {mapsPairedMeta.stepsNum}
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[1].directContentUrl || visibleResources[1].url}
                          alt={visibleResources[1].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-sky-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[1].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                        {visibleResources[1].description}
                      </p>

                      {/* Practical Steps Summary */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2 text-slate-700">
                        <div className="font-bold text-sky-800 mb-1">प्रमुख 4 कदम (Practical Guide):</div>
                        {mapsPairedMeta.practicalStepsSummary.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-sky-600 font-bold">›</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-sky-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>कदम इन्फोग्राफिक बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">Part 2</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Safe Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {mapsPairedMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {mapsPairedMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Safety & Content Notice Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <AlertTriangle className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
                      सुरक्षा व सही उपयोग नियम:
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                      {mapsPairedMeta.safetyNotice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/maps-travel"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सफर का साथी पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {mapsPairedMeta.prevTopicSlug && (
                    <Link
                      to={`/category/maps-travel/topic/${mapsPairedMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {mapsPairedMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/maps-travel/topic/${mapsPairedMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला विषय ({mapsPairedMeta.nextTopicTitle}) →</span>
                    </Link>
                  ) : (
                    <Link
                      to="/category/maps-travel"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
                    >
                      <span>← सफर का साथी पर वापस जाएँ</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isMapsSingleLesson && mapsSingleMeta ? (
            <section className="space-y-8">
              {/* Navigation Ribbon */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                      {mapsSingleMeta.categoryGroup === 'cabs' ? (
                        <Car className="w-5 h-5 text-emerald-600" />
                      ) : mapsSingleMeta.categoryGroup === 'transit' ? (
                        <Train className="w-5 h-5 text-indigo-600" />
                      ) : (
                        <Compass className="w-5 h-5 text-sky-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {mapsSingleMeta.badge}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/maps-travel"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>सफर का साथी पर वापस जाएँ</span>
                    </Link>
                  </div>
                </div>

                {/* Previous / Next Lesson Bar */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  {mapsSingleMeta.prevTopicSlug ? (
                    <Link
                      to={`/category/maps-travel/topic/${mapsSingleMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-sky-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला विषय: {mapsSingleMeta.prevTopicTitle}</span>
                    </Link>
                  ) : <span />}

                  {mapsSingleMeta.nextTopicSlug ? (
                    <Link
                      to={`/category/maps-travel/topic/${mapsSingleMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-800 transition-colors ml-auto"
                    >
                      <span>अगला विषय: {mapsSingleMeta.nextTopicTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : <span />}
                </div>
              </div>

              {/* Hero Card */}
              <div className={`relative overflow-hidden text-white rounded-3xl p-6 sm:p-8 shadow-xl border ${
                mapsSingleMeta.categoryGroup === 'cabs'
                  ? 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border-emerald-500/30'
                  : mapsSingleMeta.categoryGroup === 'transit'
                  ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border-indigo-500/30'
                  : 'bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 border-sky-500/30'
              }`}>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{mapsSingleMeta.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {mapsSingleMeta.topicTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 font-semibold mb-2">
                  {mapsSingleMeta.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mb-4">
                  {mapsSingleMeta.problemDesc}
                </p>

                {/* Key Learnings Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
                  {mapsSingleMeta.keyLearnings.map((learning, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{learning}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Single Infographic Display */}
              {visibleResources[0] && (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
                          {visibleResources[0].durationOrPages || 'गाइड इन्फोग्राफिक'}
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {mapsSingleMeta.infographicNum}
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-sky-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {visibleResources[0].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-bold text-sky-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">1 Infographic</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Safe Practice Task Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {mapsSingleMeta.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {mapsSingleMeta.practiceTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security / Safety Notice Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <AlertTriangle className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
                      सुरक्षा व सतर्कता नियम:
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                      {mapsSingleMeta.safetyNotice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/category/maps-travel"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>सफर का साथी पर वापस जाएँ</span>
                </Link>

                <div className="flex items-center gap-2">
                  {mapsSingleMeta.prevTopicSlug && (
                    <Link
                      to={`/category/maps-travel/topic/${mapsSingleMeta.prevTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>पिछला</span>
                    </Link>
                  )}

                  {mapsSingleMeta.nextTopicSlug && (
                    <Link
                      to={`/category/maps-travel/topic/${mapsSingleMeta.nextTopicSlug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>अगला ({mapsSingleMeta.nextTopicTitle?.split('(')[0]}) →</span>
                    </Link>
                  )}
                </div>
              </div>
            </section>
          ) : isPhotosOverviewPoster ? (
            <section className="space-y-8">
              {/* Overview Navigation Ribbon */}
              <div className="bg-white border border-indigo-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Google Photos संपूर्ण मार्गदर्शिका
                      </h3>
                      <p className="text-xs text-slate-500">
                        सचित्र संदर्भ चार्ट • 7 जरूरी बातें (Quick Reference & Overview Roadmap)
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/camera-photos/topic/gallery-vs-google-photos"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors w-fit"
                    >
                      <span>6-पाठ कोर्स शुरू करें →</span>
                    </Link>
                    <Link
                      to="/category/camera-photos"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>कैटलॉग पर लौटें</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{PHOTOS_OVERVIEW_POSTER_METADATA.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {PHOTOS_OVERVIEW_POSTER_METADATA.title}
                </h2>
                <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed max-w-2xl mb-4">
                  {PHOTOS_OVERVIEW_POSTER_METADATA.description}
                </p>
                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-indigo-300 block mb-1">💡 संदर्भ उद्देश्य (Reference Purpose):</span>
                  <span className="leading-relaxed">यह कोई अनिवार्य पाठ नहीं है बल्कि एक त्वरित संदर्भ रोडमैप है। इसमें 6-पाठ वाली सम्पूर्ण गूगल फोटोज मास्टरक्लास का मुख्य सार 7 बिंदुओं में दर्शाया गया है।</span>
                </div>
              </div>

              {/* 7 Key Roadmap Points */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    पोस्टर के 7 मुख्य बिंदु (7 Key Roadmap Points):
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {PHOTOS_OVERVIEW_POSTER_METADATA.takeaways.map(item => (
                    <div key={item.num} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Infographic Display Card */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      सचित्र संदर्भ पोस्टर (Reference Poster Display)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      बारीकी से पढ़ने के लिए इन्फोग्राफिक पर क्लिक करके बड़ा देखें।
                    </p>
                  </div>
                </div>

                {visibleResources[0] && (
                  <div className="max-w-4xl mx-auto">
                    <div
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-indigo-400 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                            सचित्र संदर्भ पोस्टर (Overview Poster)
                          </span>
                          <span className="text-xs font-mono text-slate-400 font-semibold">
                            #100
                          </span>
                        </div>

                        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4">
                          <img
                            src={visibleResources[0].directContentUrl || visibleResources[0].url}
                            alt={visibleResources[0].title}
                            className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                              <Eye className="w-4 h-4 text-indigo-700" /> बड़ा देखें (Click to Enlarge)
                            </span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors mb-1.5 leading-snug">
                          {visibleResources[0].title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {visibleResources[0].description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-indigo-700">
                        <span>पूरा पोस्टर देखें (Full Size)</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Extra Practical Tips Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-700" />
                  </div>
                  <div className="space-y-2.5 w-full">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900 inline-block">
                      कुछ अतिरिक्त उपयोगी सुझाव (Practical Tips)
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                      {PHOTOS_OVERVIEW_POSTER_METADATA.extraTips.map((tip, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Related Learning Navigation Pathways */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-3">
                  संबंधित कोर्सेज व विस्तृत पाठ देखें:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <Link
                    to="/category/camera-photos/topic/gallery-vs-google-photos"
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 mb-1 inline-block">
                        6-भाग कोर्स
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        Gallery vs Google Photos कोर्स
                      </div>
                      <div className="text-[11px] text-slate-500">
                        बैकअप, रिकवरी, शेयरिंग व डिलीट सुरक्षा के 6 पाठ
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-indigo-600 transform group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </Link>

                  <Link
                    to="/category/camera-photos/topic/camera-quick-launch"
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-rose-300 hover:shadow-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 mb-1 inline-block">
                        8-भाग मास्टरक्लास
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-rose-700 transition-colors">
                        Smart Camera Masterclass
                      </div>
                      <div className="text-[11px] text-slate-500">
                        क्विक लॉन्च, सेल्फी, पैनोरमा व स्टेबिलाइज़ेशन के 8 पाठ
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-rose-600 transform group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </Link>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 text-center">
                  <Link
                    to="/category/camera-photos"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 py-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>कैमरा व फोटो कैटलॉग पर लौटें (Return to Category)</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : isPhotosOrganization ? (
            <section className="space-y-8">
              {/* Organization Navigation Ribbon */}
              <div className="bg-white border border-teal-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-700">
                      <Folder className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Photo Organization & Search 
                      </h3>
                      <p className="text-xs text-slate-500">
                        डिजिटल हाइजीन • फोटो क्लीनिंग, स्टैकिंग और सर्च आसान बनाने के तरीके
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/camera-photos/topic/photos-overview-reference-poster"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors w-fit"
                    >
                      <span>⭐ संदर्भ पोस्टर</span>
                    </Link>
                    <Link
                      to="/category/camera-photos"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>कैटलॉग पर लौटें</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  <span>{PHOTOS_ORGANIZATION_METADATA.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {PHOTOS_ORGANIZATION_METADATA.title}
                </h2>
                <p className="text-xs sm:text-sm text-teal-200 font-semibold mb-2">
                  {PHOTOS_ORGANIZATION_METADATA.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {PHOTOS_ORGANIZATION_METADATA.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/10">
                  {PHOTOS_ORGANIZATION_METADATA.keyLearnings.map((learning, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-teal-100/90 bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{learning}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Adaptive Infographic Presentation: Problem First -> Solution Next */}
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Part 1: Day 49 Infographic (#57) */}
                {visibleResources[0] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
                          भाग 1: फोटो क्लीनिंग और स्टैकिंग
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          भाग 1
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-teal-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                        {visibleResources[0].description}
                      </p>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2 text-slate-700">
                        <div className="font-bold text-teal-800">प्रमुख 4 कदम (सफाई व स्टैकिंग):</div>
                        <div>1. <span className="font-semibold">Comfortable View:</span> फोटो बड़ी दिखेंगी, ब्लर और खराब फोटो तुरंत पहचानें।</div>
                        <div>2. <span className="font-semibold">Stack Similar Photos:</span> एक जैसे फोटो का अपने-आप ग्रुप बनेगा।</div>
                        <div>3. <span className="font-semibold">Clean up:</span> डुप्लीकेट, ब्लर और बड़ी वीडियो हटाकर फोन स्टोरेज खाली रखें।</div>
                        <div>4. <span className="font-semibold">Move to Drive:</span> अति महत्वपूर्ण फाइल्स को Google Drive में रखें।</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-teal-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">सफाई गाइड</span>
                    </div>
                  </div>
                )}

                {/* Progression Connector: Part 1 -> Part 2 */}
                {visibleResources[0] && visibleResources[1] && (
                  <div className="flex items-center justify-center gap-3 py-1">
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs sm:text-sm font-bold shadow-xs">
                      <span>↓ अगला भाग: सर्च और एल्बम्स आसान बनाएँ (Search & Albums)</span>
                    </div>
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                  </div>
                )}

                {/* Part 2: Day 50 Infographic (#58) */}
                {visibleResources[1] && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                          भाग 2: सर्च और एल्बम्स आसान बनाएँ
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          भाग 2
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[1].directContentUrl || visibleResources[1].url}
                          alt={visibleResources[1].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-indigo-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[1].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                        {visibleResources[1].description}
                      </p>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2 text-slate-700">
                        <div className="font-bold text-indigo-800">प्रमुख 3 टूल्स (सर्च और एल्बम):</div>
                        <div>1. <span className="font-semibold">People & Pets:</span> चेहरे पहचानकर नाम लिखें, नाम सर्च करते ही 2 सेकंड में फोटो पाएँ।</div>
                        <div>2. <span className="font-semibold">Favourites (⭐):</span> बेस्ट पारिवारिक यादों को स्टार मार्क करें ताकि वे हमेशा सामने रहें।</div>
                        <div>3. <span className="font-semibold">Places / Locations:</span> शहर, शादी या ट्रिप की जगह के नाम से फोटो तुरंत खोजें।</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-indigo-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[1])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>इन्फोग्राफिक बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">सर्च गाइड</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 5-Minute Practice Habit Card */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-200/80 text-emerald-900 inline-block">
                      {PHOTOS_ORGANIZATION_METADATA.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {PHOTOS_ORGANIZATION_METADATA.practiceTask}
                    </p>
                    <div className="p-3 bg-white/80 rounded-xl border border-emerald-200 text-xs text-slate-700 leading-relaxed">
                      {PHOTOS_ORGANIZATION_METADATA.safetyNotice}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Pathways */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">अगला टॉपिक या संपूर्ण कैटलॉग देखें:</h4>
                  <p className="text-xs text-slate-500">ID कार्ड स्कैनिंग या Google Photos संदर्भ पोस्टर पर जाएँ</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/category/camera-photos/topic/scan-both-sides-id-card"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    <span>ID कार्ड स्कैनिंग देखें →</span>
                  </Link>
                  <Link
                    to="/category/camera-photos"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>कैमरा कैटलॉग</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : isCameraIdScan ? (
            <section className="space-y-8">
              {/* ID Scan Navigation Ribbon */}
              <div className="bg-white border border-amber-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Scan Both Sides of an ID Card 
                      </h3>
                      <p className="text-xs text-slate-500">
                        Adobe Scan का Smart ID Mode — Front + Back एक ही Page PDF
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/camera-photos/topic/photo-organization-search"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-lg border border-teal-200 transition-colors w-fit"
                    >
                      <span>← Photo Organization</span>
                    </Link>
                    <Link
                      to="/category/camera-photos"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>कैटलॉग पर लौटें</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{CAMERA_ID_SCAN_METADATA.badge}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {CAMERA_ID_SCAN_METADATA.title}
                </h2>
                <p className="text-xs sm:text-sm text-amber-200 font-semibold mb-2">
                  {CAMERA_ID_SCAN_METADATA.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl mb-4">
                  {CAMERA_ID_SCAN_METADATA.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-white/10">
                  {CAMERA_ID_SCAN_METADATA.keyLearnings.map((learning, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-amber-100/90 bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{learning}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prominent Document Security Safety Warning */}
              <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-5 sm:p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-rose-100 text-rose-700 border border-rose-200 shrink-0">
                    <AlertTriangle className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-rose-900">
                      🚨 पहचान पत्र सुरक्षा नियम (ID Security & Privacy First):
                    </h4>
                    <p className="text-xs sm:text-sm text-rose-800 leading-relaxed font-medium">
                      {CAMERA_ID_SCAN_METADATA.safetyNotice}
                    </p>
                    <p className="text-xs text-rose-700 leading-relaxed">
                      सीखने और अभ्यास के उद्देश्य से केवल सादा विजिटिंग कार्ड, गैर-गोपनीय परिचय पत्र या कागज की पर्ची का इस्तेमाल करें। असली दस्तावेज केवल सुरक्षित और अधिकृत सरकारी पोर्टलों पर ही उपयोग करें।
                    </p>
                  </div>
                </div>
              </div>

              {/* Single Infographic Display */}
              {visibleResources[0] && (
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                          स्मार्ट आईडी स्कैन गाइड
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          सचित्र गाइड
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="group cursor-pointer relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4"
                      >
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                            <Eye className="w-4 h-4 text-amber-700" /> बड़ा देखें (Click to Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 mb-2">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {visibleResources[0].description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700">
                        <div>
                          <span className="font-bold text-slate-900 block mb-1">चरण 1 & 2: Front Scan</span>
                          <span>Adobe Scan में ID Card मोड चुनें और कार्ड के आगे के हिस्से को फ्रेम में रखें।</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block mb-1">चरण 3 & 4: Back Scan & Merge</span>
                          <span>कार्ड पलटें और पीछे का हिस्सा स्कैन करें। ऐप दोनों साइड को एक A4 PDF में जोड़ देगा।</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-bold text-amber-700">
                      <button
                        type="button"
                        onClick={() => setSelectedDemoResource(visibleResources[0])}
                        className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>गाइड पूरा बड़ा देखें</span>
                      </button>
                      <span className="text-[11px] text-slate-400 font-mono">Adobe Scan ID Mode</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Safe Practice Task Card */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-amber-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900 inline-block">
                      {CAMERA_ID_SCAN_METADATA.practiceTitle}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {CAMERA_ID_SCAN_METADATA.practiceTask}
                    </p>
                    <div className="p-3 bg-white/80 rounded-xl border border-amber-200 text-xs text-slate-700 leading-relaxed">
                      {CAMERA_ID_SCAN_METADATA.appNote}
                    </div>
                  </div>
                </div>
              </div>

              {/* Return Pathways */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">कैमरा व फोटो के अन्य पाठ देखें:</h4>
                  <p className="text-xs text-slate-500">फोटो ऑर्गेनाइजेशन या 8-पाठ वाली कैमरा मास्टरक्लास</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/category/camera-photos/topic/camera-quick-launch"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors"
                  >
                    <span>Camera Masterclass (8 पाठ) →</span>
                  </Link>
                  <Link
                    to="/category/camera-photos"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>कैमरा कैटलॉग</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : isPhotosCourseLesson ? (
            <section className="space-y-8">
              {/* Gallery vs Google Photos Navigation Ribbon */}
              <div className="bg-white border border-indigo-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-indigo-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Gallery vs Google Photos (6-Part Course)
                      </h3>
                      <p className="text-xs text-slate-500">
                        {topic.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to="/category/camera-photos/topic/photos-overview-reference-poster"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors w-fit"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>7-सूत्रीय संदर्भ चार्ट</span>
                    </Link>
                    <Link
                      to="/category/camera-photos"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors w-fit"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>कैटलॉग पर लौटें</span>
                    </Link>
                  </div>
                </div>

                {/* Quick Lesson Selector Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {ALL_PHOTOS_LESSONS.map((item) => {
                    const isActive = item.slug === topic.slug || item.id === topic.id
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(`/category/camera-photos/topic/${item.slug}`)}
                        className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-center transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-gradient-to-b from-indigo-600 to-indigo-700 text-white border-indigo-600 shadow-sm font-bold'
                            : 'bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-slate-200/80 hover:border-indigo-200'
                        }`}
                      >
                        <span className={`text-[10px] font-mono uppercase tracking-wider block ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>
                          Part {item.num}
                        </span>
                        <span className="text-xs font-medium line-clamp-1 leading-snug">
                          {item.title}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Problem Statement Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 w-fit mb-3">
                  <Camera className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{photosMeta?.badge || `Gallery vs Google Photos — Part ${photosMeta?.lessonNumber || 1} of 6`}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {photosMeta?.problemTitle || topic.title}
                </h2>
                <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed max-w-2xl mb-4">
                  {photosMeta?.problemDesc || topic.shortDescription}
                </p>
                <div className="pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-bold text-indigo-300 block mb-1">💡 मुख्य सीख (Core Concept):</span>
                  <span className="leading-relaxed">{photosMeta?.keyLearning || topic.detailedDescription}</span>
                </div>
              </div>

              {/* Single-Focus Infographic Card */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      सचित्र मास्टरक्लास गाइड (Visual Course Guide)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      बारीकी से समझने के लिए इन्फोग्राफिक पर क्लिक करके बड़ा देखें।
                    </p>
                  </div>
                </div>

                {visibleResources[0] && (
                  <div className="max-w-4xl mx-auto">
                    <div
                      onClick={() => setSelectedDemoResource(visibleResources[0])}
                      className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-indigo-400 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                            सचित्र गाइड (Infographic Guide)
                          </span>
                          <span className="text-xs font-mono text-slate-400 font-semibold">
                            {photosMeta?.infographicNum || 'सचित्र गाइड'}
                          </span>
                        </div>

                        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4">
                          <img
                            src={visibleResources[0].directContentUrl || visibleResources[0].url}
                            alt={visibleResources[0].title}
                            className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                              <Eye className="w-4 h-4 text-indigo-700" /> बड़ा देखें (Click to Enlarge)
                            </span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors mb-1.5 leading-snug">
                          {visibleResources[0].title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {visibleResources[0].description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-indigo-700">
                        <span>पूरा इन्फोग्राफिक देखें</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Safe Hands-on Observation Activity */}
              <div className="bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-amber-50/90 border border-amber-200/90 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-700" />
                  </div>
                  <div className="space-y-3 w-full">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900">
                        {photosMeta?.practiceTitle || 'हाथों-हाथ अभ्यास (Observation Only)'}
                      </span>
                    </div>
                    <p className="text-base text-slate-800 leading-relaxed font-medium">
                      {photosMeta?.practiceTask}
                    </p>

                    {photosMeta?.safetyNotice && (
                      <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-900 font-medium">
                        <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{photosMeta.safetyNotice}</span>
                      </div>
                    )}

                    {photosMeta?.deviceNote && (
                      <p className="text-xs text-slate-500">
                        {photosMeta.deviceNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Next / Previous Lesson Navigation */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
                {photosMeta?.prevTopicSlug ? (
                  <Link
                    to={`/category/camera-photos/topic/${photosMeta.prevTopicSlug}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    <span>पिछला विषय: {photosMeta.prevTopicTitle}</span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <Link
                  to="/category/camera-photos"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 py-2 transition-colors"
                >
                  <span>सभी 6 विषय देखें</span>
                </Link>

                {photosMeta?.nextTopicSlug ? (
                  <Link
                    to={`/category/camera-photos/topic/${photosMeta.nextTopicSlug}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all group"
                  >
                    <span>अगला विषय: {photosMeta.nextTopicTitle}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link
                    to="/category/camera-photos"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    <span>सभी विषय देखें (Category पर वापस जाएँ)</span>
                  </Link>
                )}
              </div>
            </section>
          ) : isCameraLesson ? (
            <section className="space-y-8">
              {/* Smart Camera Masterclass Navigation Ribbon */}
              <div className="bg-white border border-rose-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-rose-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        Smart Camera Masterclass (8 Lessons)
                      </h3>
                      <p className="text-xs text-slate-500">
                        {topic.title}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/category/camera-photos"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 transition-colors w-fit"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>कैटलॉग पर लौटें</span>
                  </Link>
                </div>

                {/* Quick Lesson Selector Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                  {ALL_CAMERA_LESSONS.map((item) => {
                    const isActive = item.slug === topic.slug || item.id === topic.id
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(`/category/camera-photos/topic/${item.slug}`)}
                        className={`flex flex-col items-center justify-center p-2.5 rounded-xl text-center transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-gradient-to-b from-rose-600 to-rose-700 text-white border-rose-600 shadow-sm font-bold'
                            : 'bg-slate-50 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border-slate-200/80 hover:border-rose-200'
                        }`}
                      >
                        <span className={`text-[10px] font-mono uppercase tracking-wider block ${isActive ? 'text-rose-200' : 'text-slate-400'}`}>
                          {item.title}
                        </span>
                        <span className="text-xs font-medium line-clamp-1 leading-snug">
                          {item.title}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Problem Statement Hero Card */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-500/30">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30 w-fit mb-3">
                  <Camera className="w-3.5 h-3.5 text-rose-400" />
                  <span>{cameraMeta?.badge || `Smart Camera Masterclass — Lesson ${cameraMeta?.lessonNumber || 1} of 8`}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                  {cameraMeta?.problemTitle || topic.title}
                </h2>
                <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed max-w-2xl">
                  {cameraMeta?.problemDesc || topic.shortDescription}
                </p>
                <div className="mt-4 pt-3.5 border-t border-white/10 text-xs sm:text-sm text-slate-300 flex items-start sm:items-center gap-2">
                  <span className="font-bold text-rose-300 shrink-0">💡 समाधान:</span>
                  <span>{cameraMeta?.solutionSummary || topic.detailedDescription}</span>
                </div>
              </div>

              {/* Adaptive Infographic Presentation: Problem First -> Solution Next */}
              <div className="max-w-4xl mx-auto space-y-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    सचित्र चरण-दर-चरण गाइड (Visual Step-by-Step Guide)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    पहले परिस्थिति को समझें, फिर हल करने का तरीका देखें। (बड़ा देखने के लिए चित्र पर क्लिक करें)
                  </p>
                </div>

                {/* Part 1: Story (Problem First) */}
                {visibleResources[0] && (
                  <div
                    onClick={() => setSelectedDemoResource(visibleResources[0])}
                    className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-lg hover:border-rose-400 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md border bg-rose-50 text-rose-700 border-rose-200">
                          भाग 1: परिस्थिति व समस्या (Story)
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {cameraMeta?.storyNum || '#Story'}
                        </span>
                      </div>

                      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4">
                        <img
                          src={visibleResources[0].directContentUrl || visibleResources[0].url}
                          alt={visibleResources[0].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-2">
                            <Eye className="w-4 h-4 text-teal-700" /> बड़ा देखें (Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2 leading-snug">
                        {visibleResources[0].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {visibleResources[0].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-teal-700">
                      <span>कहानी इन्फोग्राफिक पूरा देखें</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                )}

                {/* Progression Connector: Story -> Steps */}
                {visibleResources[0] && visibleResources[1] && (
                  <div className="flex items-center justify-center gap-3 py-1">
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold shadow-xs">
                      <span>↓ अब सीखें हल करने का तरीका (Solution Steps)</span>
                    </div>
                    <div className="h-px bg-slate-200 flex-1 max-w-[120px]" />
                  </div>
                )}

                {/* Part 2: Practical Steps (Solution Next) */}
                {visibleResources[1] && (
                  <div
                    onClick={() => setSelectedDemoResource(visibleResources[1])}
                    className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-lg hover:border-emerald-400 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md border bg-emerald-50 text-emerald-700 border-emerald-200">
                          भाग 2: समाधान व प्रैक्टिकल कदम (Steps)
                        </span>
                        <span className="text-xs font-mono text-slate-400 font-semibold">
                          {cameraMeta?.stepsNum || '#Steps'}
                        </span>
                      </div>

                      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 mb-4">
                        <img
                          src={visibleResources[1].directContentUrl || visibleResources[1].url}
                          alt={visibleResources[1].title}
                          className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-2">
                            <Eye className="w-4 h-4 text-teal-700" /> बड़ा देखें (Enlarge)
                          </span>
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2 leading-snug">
                        {visibleResources[1].title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {visibleResources[1].description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs sm:text-sm font-bold text-teal-700">
                      <span>कदम इन्फोग्राफिक पूरा देखें</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                )}
              </div>

              {/* Simple Hands-on Practice Task */}
              <div className="bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-amber-50/90 border border-amber-200/90 rounded-3xl p-6 sm:p-7 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-700" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900">
                        हाथों-हाथ अभ्यास (Quick Practice Task)
                      </span>
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                      {cameraMeta?.practiceTitle || 'अपने फोन पर अभी करके देखें:'}
                    </h4>
                    <p className="text-base text-slate-800 leading-relaxed font-medium">
                      {cameraMeta?.practiceTask}
                    </p>
                    {cameraMeta?.practiceTip && (
                      <p className="text-xs text-slate-500">
                        {cameraMeta.practiceTip}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Next / Previous Lesson Navigation */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
                {cameraMeta?.prevTopicSlug ? (
                  <Link
                    to={`/category/camera-photos/topic/${cameraMeta.prevTopicSlug}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:border-rose-300 text-slate-700 hover:text-rose-700 text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    <span>पिछला विषय: {cameraMeta.prevTopicTitle}</span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <Link
                  to="/category/camera-photos"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 py-2 transition-colors"
                >
                  <span>सभी 8 विषय देखें</span>
                </Link>

                {cameraMeta?.nextTopicSlug ? (
                  <Link
                    to={`/category/camera-photos/topic/${cameraMeta.nextTopicSlug}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all group"
                  >
                    <span>अगला विषय: {cameraMeta.nextTopicTitle}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link
                    to="/category/camera-photos"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    <span>सभी विषय देखें (Camera पर वापस जाएँ)</span>
                  </Link>
                )}
              </div>
            </section>
          ) : (
            <>
              {/* ARCHETYPE 1: Guided Learning Sequence */}
              {presentationStyle === 'guided-sequence' && (
                <section className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100">
                        <ListOrdered className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Guided Learning Sequence</h2>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                            {visibleResources.length} Steps
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                          Follow this structured sequence in order. Each step builds logically from foundations to real-world execution.
                        </p>
                      </div>
                    </div>
                  </div>

                  {tutorial && (
                    <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-2xl p-5 border border-teal-500/30 flex items-center justify-between gap-4 shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider block">Interactive Lab Companion</span>
                          <h4 className="font-bold text-base text-white">{tutorial.title}</h4>
                        </div>
                      </div>
                      <a
                        href={buildTutorialUrl(tutorial.tutorialPath)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs rounded-xl transition-colors shrink-0"
                      >
                        <span>Start Lab</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  <div className="space-y-4">
                    {visibleResources.map((resource, idx) => (
                      <div
                        key={resource.id}
                        className="bg-white border border-slate-200 hover:border-teal-300 rounded-2xl p-5 sm:p-6 transition-all hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5"
                      >
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-11 h-11 rounded-2xl bg-teal-600 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-xs">
                            {idx + 1}
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getTypeBadgeStyle(resource.type)}`}>
                                {getTypeIcon(resource.type)}
                                <span>{resource.type}</span>
                              </span>
                              <span className="text-xs text-slate-500 font-medium">Step {idx + 1} of {visibleResources.length}</span>
                              <span className="text-xs text-slate-400">•</span>
                              <span className="text-xs text-slate-600 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-400" />
                                <span>{resource.durationOrPages || 'Guide'}</span>
                              </span>
                              {resource.creatorName && (
                                <>
                                  <span className="text-xs text-slate-400">•</span>
                                  <span className="text-xs text-slate-500 font-medium">By {resource.creatorName}</span>
                                </>
                              )}
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900">{resource.title}</h3>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                              {resource.description || 'Step-by-step learning resource for this topic.'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-stretch md:self-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                          <button
                            onClick={() => setSelectedDemoResource(resource)}
                            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                          >
                            <span>Open Step</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          {(resource.type === 'YouTube Video' || resource.type === 'Facebook Video') && (
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              title="Watch on Platform"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {resource.type === 'Tutorial' && (
                            <a
                              href={resource.url.startsWith('http') || resource.url.startsWith('demo://') ? resource.url : buildTutorialUrl(resource.url)}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 transition-colors border border-teal-200"
                              title="Launch Tutorial"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* ARCHETYPE 2: Situation-Based / Visual Mastery (Gmail & Calendar) */}
              {presentationStyle === 'situation-based' && (
                isVisualMasteryCategory && activeMeta ? (
                  <section className="space-y-8">
                    {/* Simplified Hero Action Card */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-500/30">
                      <div className="absolute -right-20 -top-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
                      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                            चरण-दर-चरण विज़ुअल गाइड और अभ्यास
                          </h2>
                          <p className="text-base text-slate-200 leading-relaxed">
                            {isCalendarCategory
                              ? 'आसान चित्रों और वास्तविक जीवन के उदाहरणों के साथ इस विषय को अपने Google Calendar में तुरंत लागू करना सीखें।'
                              : 'आसान चित्रों और व्यावहारिक उदाहरणों के साथ इस विषय को अपने Gmail में तुरंत लागू करना सीखें।'}
                          </p>
                        </div>

                        {tutorial && (
                          <div className="shrink-0 flex flex-col gap-2 w-full sm:w-auto">
                            <a
                              href={buildTutorialUrl(tutorial.tutorialPath)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-base rounded-2xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5"
                            >
                              <span>पूरा Tutorial खोलें</span>
                              <ExternalLink className="w-5 h-5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* What You Will Learn (आप क्या सीखेंगे) */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
                        <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                          आप क्या सीखेंगे
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {activeMeta.whatYouWillLearn.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex items-start gap-3.5"
                          >
                            <span className="w-7 h-7 rounded-full bg-teal-600 text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <p className="text-base sm:text-[17px] text-slate-800 font-medium leading-relaxed">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hands-on Practice Info */}
                    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1.5 max-w-2xl">
                          <h3 className="text-lg font-bold text-slate-900">
                            हाथों-हाथ अभ्यास (Self Practice)
                          </h3>
                          <p className="text-base text-slate-700 leading-relaxed">
                            {activeMeta.practiceTask}
                          </p>
                        </div>
                        {tutorial && (
                          <a
                            href={buildTutorialUrl(tutorial.tutorialPath, '#section-3')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-colors shrink-0"
                          >
                            <span>अभ्यास शुरू करें</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </section>
                ) : (
                  <section className="space-y-8">
                    <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl p-7 sm:p-9 shadow-lg border border-slate-800">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30 w-fit mb-3">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>Business Challenge & Practical Context</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                        Scenario & Objective: {topic.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-3xl">
                        {topic.detailedDescription}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
                        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                          <span className="font-bold text-teal-300 block mb-0.5">Phase 1: Architecture</span>
                          <span className="text-slate-400">Conceptual foundation & diagrams</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                          <span className="font-bold text-teal-300 block mb-0.5">Phase 2: Walkthrough</span>
                          <span className="text-slate-400">Implementation demonstrations</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                          <span className="font-bold text-teal-300 block mb-0.5">Phase 3: Execution</span>
                          <span className="text-slate-400">Reference guides & practice</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Solution Toolkit & Resources</h3>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Curated resources positioned to solve this real-world business challenge.</p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {visibleResources.length} Solution Items
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visibleResources.map(renderResourceCard)}
                      </div>
                    </div>
                  </section>
                )
              )}

              {/* ARCHETYPE 3: Custom / Mixed Layout */}
              {presentationStyle === 'custom-mixed' && (
                <section className="space-y-10">
                  {visibleResources[0] && (
                    <div className="bg-white border-2 border-teal-500/30 rounded-3xl p-6 sm:p-8 shadow-sm">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-bold tracking-wider uppercase mb-3">
                        <Sparkles className="w-4 h-4 text-teal-600" />
                        <span>Featured Primary Learning Material</span>
                      </div>
                      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div className="space-y-3 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${getTypeBadgeStyle(visibleResources[0].type)}`}>
                              {getTypeIcon(visibleResources[0].type)}
                              <span>{visibleResources[0].type}</span>
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>{visibleResources[0].durationOrPages || 'Guide'}</span>
                            </span>
                            {visibleResources[0].creatorName && (
                              <span className="text-xs text-slate-500">By {visibleResources[0].creatorName}</span>
                            )}
                          </div>
                          <h3 className="text-2xl font-extrabold text-slate-900">{visibleResources[0].title}</h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{visibleResources[0].description}</p>
                        </div>
                        <div className="shrink-0 flex items-center gap-3 w-full lg:w-auto">
                          <button
                            onClick={() => setSelectedDemoResource(visibleResources[0])}
                            className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-colors shadow-xs"
                          >
                            <span>Launch Featured Resource</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {visibleResources.length > 1 && (
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Supporting Resources</h3>
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Additional infographics, walkthroughs, and reference materials.</p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {visibleResources.length - 1} Supporting Items
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visibleResources.slice(1).map(renderResourceCard)}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* ARCHETYPE 4: Interactive Masterclass (Bookmark layout) */}
              {presentationStyle === 'masterclass' && (
                <>
                  {/* STAGE A — START LEARNING HERO CARD */}
                  {tutorial && (
                    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-teal-950 text-white rounded-3xl p-7 sm:p-10 shadow-xl border border-teal-500/30">
                      <div className="absolute -right-20 -top-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
                      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="space-y-4 max-w-3xl">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Stage A • Interactive Masterclass</span>
                          </div>

                          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                            {tutorial.title}
                          </h2>

                          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            {tutorial.subtitle}
                          </p>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                              <span className="block text-lg font-black text-teal-400">5 WOW</span>
                              <span className="text-[11px] text-slate-300">Live Demonstrations</span>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                              <span className="block text-lg font-black text-teal-400">20 Steps</span>
                              <span className="text-[11px] text-slate-300">Illustrated Micro-Steps</span>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                              <span className="block text-lg font-black text-teal-400">Simulator</span>
                              <span className="text-[11px] text-slate-300">Hands-on Practice</span>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                              <span className="block text-lg font-black text-teal-400">Interactive</span>
                              <span className="text-[11px] text-slate-300">Self-Assessment Quiz</span>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                          <a
                            href={buildTutorialUrl(tutorial.tutorialPath)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-base rounded-2xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5"
                          >
                            <span>Start Learning</span>
                            <ExternalLink className="w-5 h-5" />
                          </a>

                          <a
                            href="#resources"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-xl border border-white/15 transition-colors"
                          >
                            <span>Browse {visibleResources.length} Resources Below</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Section: Recommended Learning Sequence */}
                  {topic.recommendedSequence && topic.recommendedSequence.length > 0 && (
                    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                            <Milestone className="w-5 h-5" />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                              Recommended Learning Sequence
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500">
                              A structured multi-format progression combining visual infographics, video walkthroughs, hands-on tutorials, and reference documentation.
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 self-start sm:self-auto shrink-0">
                          {topic.recommendedSequence.length} Ordered Steps
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {topic.recommendedSequence.map((step) => {
                          const linkedResource = topic.resources.find((r) => r.id === step.resourceId)

                          return (
                            <div
                              key={step.stepNumber}
                              onClick={() => linkedResource && setSelectedDemoResource(linkedResource)}
                              className="group cursor-pointer bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-4 transition-all duration-150 flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                                    {step.stepNumber}
                                  </span>
                                  {linkedResource && (
                                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getTypeBadgeStyle(linkedResource.type)}`}>
                                      {getTypeIcon(linkedResource.type)}
                                      <span>{linkedResource.type}</span>
                                    </span>
                                  )}
                                </div>

                                <h4 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-teal-800 transition-colors">
                                  {step.phaseTitle}
                                </h4>
                                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                                  {step.objective}
                                </p>
                              </div>

                              {linkedResource && (
                                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-teal-700 font-semibold">
                                  <span className="line-clamp-1">{linkedResource.title}</span>
                                  <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-1 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </section>
                  )}

                  {/* Section: All Topic Resources organized by Tabs (STAGE B) */}
                  <section id="resources" className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        {tutorial && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 mb-1.5">
                            <Layers className="w-3.5 h-3.5 text-teal-600" />
                            <span>Stage B • Reference & Learning Materials</span>
                          </div>
                        )}
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                          Learning Resource Library
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                          Explore and filter all {visibleResources.length} available resources dedicated to {topic.title}.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto">
                        {tabs.map((tab) => {
                          const isActive = activeTab === tab.key
                          return (
                            <button
                              key={tab.key}
                              onClick={() => setActiveTab(tab.key)}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                                isActive
                                  ? 'bg-slate-900 text-white shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                              }`}
                            >
                              <span>{tab.label}</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                                isActive ? 'bg-slate-800 text-teal-300' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {tab.count}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {filteredResources.length === 0 ? (
                      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500">
                        <Layers className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                        <p className="font-semibold text-slate-700">No resources found in this category tab</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map(renderResourceCard)}
                      </div>
                    )}
                  </section>

                  {/* STAGE C — PRACTICE & ASSESSMENT */}
                  {tutorial && (tutorial.hasSimulator || tutorial.hasQuiz || tutorial.hasChallenge) && (
                    <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                        <div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 mb-2">
                            <Award className="w-3.5 h-3.5" />
                            <span>Stage C • Practice & Assessment</span>
                          </div>
                          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                            Hands-on Practice & Self-Assessment
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-1">
                            Reinforce your understanding through simulated exercises, guided challenges, and quick quizzes.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center mb-3">
                              <Gamepad2 className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-slate-900 text-base mb-1">
                              Bookmark Simulator
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                              Practice capturing visual states, updating display vs data toggles, and binding buttons in a simulated Power BI Desktop environment.
                            </p>
                          </div>
                          <a
                            href={buildTutorialUrl(tutorial.tutorialPath, '#simulator')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                          >
                            <span>Launch Simulator</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center justify-center mb-3">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-slate-900 text-base mb-1">
                              Practice Challenge
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                              Test your skills with a hands-on multi-view dashboard navigation challenge. Can you configure 3 toggles in under 3 minutes?
                            </p>
                          </div>
                          <a
                            href={buildTutorialUrl(tutorial.tutorialPath, '#challenge')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                          >
                            <span>Try Challenge</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center mb-3">
                              <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-slate-900 text-base mb-1">
                              Knowledge Check Quiz
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                              Check your understanding of Data, Display, Current Page, and Selected Visuals with 5 instant-scored questions.
                            </p>
                          </div>
                          <a
                            href={buildTutorialUrl(tutorial.tutorialPath, '#quiz')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                          >
                            <span>Take Quiz</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </section>
                  )}
                </>
              )}

              {/* ARCHETYPE 5: Resource Gallery (Default Tabbed View) */}
              {presentationStyle === 'gallery' && (
                <section id="resources" className="space-y-6">
                  {tutorial && (
                    <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-teal-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-md mb-8">
                      <div className="space-y-2 max-w-2xl">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Interactive Tutorial Available</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">{tutorial.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300">{tutorial.subtitle}</p>
                      </div>
                      <a
                        href={buildTutorialUrl(tutorial.tutorialPath)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-colors shrink-0"
                      >
                        <span>Start Interactive Lab</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Learning Resource Library
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Explore and filter all {visibleResources.length} available resources dedicated to {topic.title}.
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto">
                      {tabs.map((tab) => {
                        const isActive = activeTab === tab.key
                        return (
                          <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                              isActive
                                ? 'bg-slate-900 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                            }`}
                          >
                            <span>{tab.label}</span>
                            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                              isActive ? 'bg-slate-800 text-teal-300' : 'bg-slate-100 text-slate-500'
                            }`}>
                              {tab.count}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {filteredResources.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500">
                      <Layers className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                      <p className="font-semibold text-slate-700">No resources found in this category tab</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredResources.map(renderResourceCard)}
                    </div>
                  )}
                </section>
              )}
            </>
          )}

          {/* Section: Related Topics */}
          {!isVisualMasteryCategory && !isCameraCategory && relatedTopics.length > 0 && (() => {
            const isHindiTopicCategory = isMapsCategory || isSafetyCategory || isCitizenServicesCategory || isDigitalBankingCategory || isMobileBasicsCategory
            const localizedCategoryTitle = isMapsCategory
              ? 'सफर का साथी'
              : isSafetyCategory
              ? 'सतर्क भी, सुरक्षित भी'
              : isCitizenServicesCategory
              ? 'घर बैठे हर काम'
              : isDigitalBankingCategory
              ? 'डिजिटल बैंकिंग'
              : isMobileBasicsCategory
              ? 'मोबाइल की स्मार्ट दुनिया'
              : category.title

            return (
              <section className="pt-8 border-t border-slate-200">
                <div className="mb-6">
                  {!isHindiTopicCategory && (
                    <div className="flex items-center gap-2 text-teal-700 text-xs font-bold tracking-wider uppercase mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Cross-Discipline Connections</span>
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {isHindiTopicCategory ? `${localizedCategoryTitle} के अन्य जुड़े विषय` : `Related Topics in ${category.title}`}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {relatedTopics.map((relTopic) => (
                    <Link
                      key={relTopic.id}
                      to={`/category/${category.slug}/topic/${relTopic.slug}`}
                      className="group bg-white border border-slate-200 hover:border-teal-300 rounded-xl p-5 transition-all hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          {!isHindiTopicCategory ? (
                            <span className="text-[11px] font-bold text-teal-700 uppercase">
                              {relTopic.difficulty}
                            </span>
                          ) : (
                            <span className="text-[11px] font-bold text-teal-700">
                              जुड़ा पाठ
                            </span>
                          )}
                          <span className="text-xs text-slate-600 font-medium">
                            {isHindiTopicCategory ? `${relTopic.resources.length} सचित्र गाइड` : `${relTopic.resources.length} items`}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-base mb-1.5 group-hover:text-teal-800 transition-colors">
                          {relTopic.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                          {relTopic.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                        <span>{isHindiTopicCategory ? 'पाठ देखें' : 'View Topic'}</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )
          })()}

        </main>
      </div>

      <Footer onNotifyComingSoon={handleNotifyComingSoon} />

      {/* Demo Resource Inspector Modal */}
      <ResourceDemoModal
        resource={selectedDemoResource}
        onClose={() => setSelectedDemoResource(null)}
      />

      {/* Notice Modal */}
      <NoticeModal
        isOpen={noticeModalState.isOpen}
        title={noticeModalState.title}
        message={noticeModalState.message}
        onClose={() => setNoticeModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  )
}
