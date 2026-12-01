/**
 * Calendar SmartClass Metadata
 * SmartClass Part 2: 2 infographics (54b.webp, 54a.webp) -> Day 09 All-Day & Annual Events
 */

export interface CalendarSmartClassTopicMetadata {
  badge: string
  topicTitle: string
  subtitle: string
  infographicNums: string
  summary: string
  keyLearnings: string[]
  practiceTitle: string
  practiceTask: string
  safetyNote?: string
  tutorialPath?: string
}

const ALL_DAY_EVENTS_SMARTCLASS: CalendarSmartClassTopicMetadata = {
  badge: 'स्मार्ट क्लास: कभी न भूलें',
  topicTitle: 'All-Day Events — जन्मदिन, सालगिरह और पूरे दिन की छुट्टियाँ',
  subtitle: 'सालाना दोहराए जाने वाले जन्मदिन व सालगिरह रिमाइंडर सेट करें और भूलने की चिंता से मुक्त हों',
  infographicNums: '#54b, #54a',
  summary: 'डायरी या दीवार के कैलेंडर पर लिखे जन्मदिन अक्सर छूट जाते हैं और अपनों को समय पर बधाई न दे पाने का पछतावा होता है। Google Calendar में All-day और Yearly Repeat सेट करके हर साल अपने-आप रिमाइंडर पाएँ।',
  keyLearnings: [
    'All-day इवेंट चुनें: जन्मदिन किसी खास घंटे का नहीं, पूरे दिन का होता है, इसलिए "+" दबाकर इवेंट बनाते समय "All-day" चालू करें।',
    'Repeat में "Yearly" चुनें: "Does not repeat" पर टैप करके "Yearly" (सालाना) सेट करें ताकि यह इवेंट हर साल अपने-आप दोहराया जाए।',
    '1 दिन पहले का अलर्ट: Reminder में "1 day before" (या अपनी सुविधा अनुसार समय) चुनें ताकि विश करने व तैयारी का समय मिल सके।',
    'कहीं भी और हमेशा याद: एक बार सेट करने के बाद यह आपके Google Account में सुरक्षित रहता है और किसी भी डिवाइस पर समय पर याद दिलाता है।'
  ],
  practiceTitle: 'जन्मदिन रिमाइंडर अभ्यास',
  practiceTask: 'Google Calendar खोलें, "+" पर टैप करें, अपने किसी करीबी का जन्मदिन लिखें, All-day ऑन करें और Repeat में Yearly व 1 day before का रिमाइंडर लगाकर Save करें।',
  safetyNote: 'उपयोगी सुझाव: यदि आप नया फोन लेते हैं, तो भी ये जन्मदिन व सालगिरह रिमाइंडर नहीं मिटेंगे क्योंकि ये आपके Google Account में सुरक्षित रहते हैं।',
  tutorialPath: 'tutorials/calendar/all-day-events/index.html'
}

export const CALENDAR_SMARTCLASS_METADATA: Record<string, CalendarSmartClassTopicMetadata> = {
  'calendar-all-day-events': ALL_DAY_EVENTS_SMARTCLASS,
  'all-day-events': ALL_DAY_EVENTS_SMARTCLASS
}
