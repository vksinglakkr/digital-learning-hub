import type { CategoryItem, TopicItem, TopicResource } from '../types'
import { isTopicPublished, getSingleExternalResource } from '../config/topicTutorials'

export interface MatchingTopic {
  topic: TopicItem
  category?: CategoryItem
  score?: number
}

export interface MatchingResource {
  resource: TopicResource
  topic: TopicItem
  category?: CategoryItem
  score?: number
}

export interface TopicSuggestion {
  topic: TopicItem
  categoryTitle: string
  categorySlug: string
  topicUrl: string
  externalUrl?: string
  actionLabel?: string
  score: number
}

export interface SearchResults {
  query: string
  terms: string[]
  totalCount: number
  matchingCategories: CategoryItem[]
  matchingTopics: MatchingTopic[]
  matchingResources: MatchingResource[]
}

/**
 * Friendly Hindi category labels matching learner-facing UI
 */
export function getCategoryDisplayTitle(category?: CategoryItem): string {
  if (!category) return ''
  switch (category.id) {
    case 'camera-photos':
      return 'कैमरा, फोटो और यादें'
    case 'maps-travel':
      return 'सफर का साथी'
    case 'digital-safety':
      return 'सतर्क भी, सुरक्षित भी'
    case 'citizen-services':
      return 'घर बैठे हर काम'
    case 'digital-banking':
      return 'डिजिटल बैंकिंग'
    case 'smart-work':
      return 'मोबाइल की स्मार्ट दुनिया'
    default:
      return category.title
  }
}

/**
 * Common filler stopwords ignored when interpreting problem-based search phrases
 */
const STOPWORDS = new Set([
  'है', 'हैं', 'हूँ', 'था', 'थे', 'का', 'के', 'की', 'को', 'में', 'पर', 'से', 'ने',
  'और', 'या', 'भी', 'तो', 'ही', 'यह', 'वह', 'इस', 'उस', 'अपने', 'मेरा', 'मेरी', 'मेरे',
  'क्या', 'कैसे', 'कब', 'कहाँ', 'क्यों', 'कौन', 'करें', 'करना', 'करने', 'जाता', 'जाती',
  'जाएं', 'होता', 'होती', 'होते', 'सकता', 'सकते', 'वाला', 'वाली', 'वाले', 'लिए',
  'चल', 'रहा', 'रही', 'रहे', 'गया', 'गई', 'गए', 'नहीं', 'बहुत', 'बार', 'हो',
  'how', 'to', 'the', 'is', 'are', 'in', 'on', 'for', 'of', 'with', 'my', 'your', 'and', 'or', 'can', 'i', 'do'
])

/**
 * Bilingual synonyms & problem-phrase groups (partial Hindi / English / common problems)
 */
const SYNONYM_GROUPS: string[][] = [
  ['battery', 'charging', 'saver', 'drain', 'adaptive', 'बैटरी', 'चार्जिंग', 'चार्जर', 'पावर', 'overcharge'],
  ['whatsapp', 'वाट्सऐप', 'व्हाट्सएप', 'status', 'स्टेटस', 'transcript', 'वॉइस', 'चैट', 'लिंक', 'linked'],
  ['hotspot', 'हॉटस्पॉट', 'wifi', 'वाईफाई', 'इंटरनेट', 'internet', 'नेट', 'laptop', 'लैपटॉप', 'tethering'],
  ['bluetooth', 'ब्लूटूथ', 'speaker', 'स्पीकर', 'earbuds', 'इयरबड', 'aux', 'कनेक्ट', 'pair'],
  ['storage', 'cleanup', 'space', 'memory', 'slow', 'hang', 'downloads', 'स्टोरेज', 'मेमोरी', 'सफाई', 'जगह', 'धीमा', 'धीरे', 'स्लो', 'अटक', 'फ्रीज', 'काला', 'restart'],
  ['qr', 'क्यूआर', 'scan', 'स्कैन', 'gallery', 'गैलरी', 'upi', 'यूपीआई', 'payment', 'पेमेंट', 'पैसा', 'पैसे', 'भुगतान', 'rupay', '2000'],
  ['bank', 'banking', 'बैंक', 'बैंकिंग', 'atm', 'एटीएम', 'cash', 'कैश', 'pin', 'पिन', 'yono', 'cdm', 'cheque', 'चेक', 'ग्रीन'],
  ['scam', 'fraud', 'cyber', '1930', 'fake', 'arrest', 'otp', 'फर्जी', 'ठगी', 'धोखा', 'धोखाधड़ी', 'फ्रॉड', 'स्कैम', 'ओटीपी', 'अरेस्ट', 'लॉटरी'],
  ['lost', 'stolen', 'theft', 'imei', 'ceir', 'find', 'खोया', 'खो', 'गुम', 'चोरी', 'ब्लॉक', 'तलाश'],
  ['bill', 'electricity', 'water', 'gas', 'lpg', 'recharge', 'dth', 'tax', 'बिल', 'बिजली', 'पानी', 'गैस', 'सिलेंडर', 'रिचार्ज', 'टैक्स'],
  ['grocery', 'shopping', 'kirana', 'blinkit', 'zepto', 'bigbasket', 'amazon', 'flipkart', 'return', 'refund', 'किराना', 'राशन', 'शॉपिंग', 'खरीद', 'वापसी', 'रिफंड'],
  ['food', 'swiggy', 'zomato', 'medicine', 'pharmacy', 'doctor', 'hospital', 'pgi', 'esanjeevani', 'खाना', 'दवा', 'दवाई', 'अस्पताल', 'डॉक्टर', 'एम्बुलेंस', 'इलाज', '112', '108'],
  ['gov', 'government', 'aadhaar', 'pan', 'digilocker', 'umang', 'सरकारी', 'आधार', 'पैन', 'डिजिलॉकर', 'कागज़', 'दस्तावेज़', 'पोर्टल'],
  ['maps', 'map', 'मैप', 'मैप्स', 'रास्ता', 'navigation', 'location', 'लोकेशन', 'सफर', 'यात्रा', 'offline', 'street'],
  ['cab', 'taxi', 'auto', 'uber', 'ola', 'rapido', 'blablacar', 'train', 'uts', 'ticket', 'fastag', 'toll', 'कैब', 'ऑटो', 'बाइक', 'ट्रेन', 'टिकट', 'फास्टैग', 'टोल'],
  ['camera', 'photo', 'photos', 'कैमरा', 'फोटो', 'तस्वीर', 'selfie', 'सेल्फी', 'panorama', 'backup', 'बैकअप', 'album', 'एल्बम', 'delete', 'डिलीट', 'वापस'],
  ['google', 'गूगल', 'chrome', 'क्रोम', 'browser', 'ब्राउज़र', 'search', 'सर्च', 'खोज'],
  ['lens', 'लेंस', 'translate', 'अनुवाद', 'अंग्रेजी', 'hindi', 'हिंदी', 'ocr', 'handwriting', 'लिखावट', 'कॉपी', 'pdf', 'scan'],
  ['screenshot', 'स्क्रीनशॉट', 'youtube', 'यूट्यूब', 'audio', 'आवाज़', 'भाषा'],
  ['voice', 'assistant', 'hey google', 'बोलकर', 'आवाज़', 'माइक', 'ai', 'एआई', 'chatgpt', 'gemini'],
  ['screen', 'display', 'font', 'text', 'wellbeing', 'timer', 'अक्षर', 'छोटा', 'बड़ा', 'रोशनी', 'आंख', 'स्क्रीन', 'लॉक', 'lock', 'password', 'पासवर्ड'],
  ['gmail', 'email', 'ईमेल', 'जीमेल', 'spam', 'स्पैम', 'unsubscribe', 'recover', 'रिकवर', 'रिकवरी', 'undo', 'schedule', 'drive'],
  ['calendar', 'कैलेंडर', 'birthday', 'जन्मदिन', 'anniversary', 'सालगिरह', 'reminder', 'रिमाइंडर', 'alarm', 'अलार्म', 'event', 'meeting', 'मीटिंग'],
  ['sms', 'मैसेज', 'एसएमएस', 'हेडर', 'header', 'messages'],
  ['n8n', 'automation', 'ऑटोमेशन', 'workflow', 'workflows', 'वर्कफ़्लो', 'no-code', 'low-code', 'learning log', 'webhook', 'webhooks'],
  ['power bi', 'dax'],
  ['excel'],
  ['math', 'vedic', 'गुणा', 'गणित']
]

function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[?!।,.;:'"()[\]{}—–\-_/\\|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function getQueryTerms(query: string): { rawTerms: string[]; meaningfulTerms: string[]; expandedGroups: string[][] } {
  const norm = normalizeText(query)
  if (!norm) return { rawTerms: [], meaningfulTerms: [], expandedGroups: [] }

  const rawTerms = norm.split(' ').filter(Boolean)
  const filtered = rawTerms.filter((t) => !STOPWORDS.has(t))
  const meaningfulTerms = filtered.length > 0 ? filtered : rawTerms

  const expandedGroups = meaningfulTerms.map((term) => {
    const expansions = new Set<string>([term])
    if (term.length >= 2) {
      for (const group of SYNONYM_GROUPS) {
        const hitsGroup = group.some((word) => word === term || (term.length >= 3 && (word.includes(term) || term.includes(word))))
        if (hitsGroup) {
          group.forEach((w) => expansions.add(w))
        }
      }
    }
    return Array.from(expansions)
  })

  return { rawTerms, meaningfulTerms, expandedGroups }
}

const CATEGORY_EXTRA_KEYWORDS: Record<string, string> = {
  n8n: 'automation n8n workflow workflows project projects setup guides learning log ऑटोमेशन वर्कफ़्लो',
  'camera-photos': 'कैमरा फोटो यादें camera photos backup google photos selfie gallery',
  'maps-travel': 'सफर का साथी google maps यात्रा रास्ता cab ola uber rapido train uts fastag',
  'digital-safety': 'सतर्क भी सुरक्षित भी cyber fraud scam 1930 lost phone imei ceir otp safety',
  'citizen-services': 'घर बैठे हर काम shopping grocery blinkit zepto zomato swiggy bill electricity gas lpg pgi',
  'digital-banking': 'डिजिटल बैंकिंग bank upi qr payment atm green pin yono cdm',
  'smart-work': 'मोबाइल की स्मार्ट दुनिया mobile phone settings whatsapp hotspot bluetooth chrome google lens ai chatgpt battery',
  gmail: 'gmail email ईमेल स्पैम रिकवरी पासवर्ड',
  calendar: 'calendar google calendar कैलेंडर जन्मदिन रिमाइंडर अलार्म'
}

export function scoreTopicForQuery(
  topic: TopicItem,
  query: string,
  category?: CategoryItem
): number {
  const normQuery = normalizeText(query)
  if (!normQuery) return 0

  const { meaningfulTerms, expandedGroups } = getQueryTerms(query)
  if (meaningfulTerms.length === 0) return 0

  const normTitle = normalizeText(topic.title)
  const normSlug = normalizeText(topic.slug)
  const normShort = normalizeText(topic.shortDescription || '')
  const normDetail = normalizeText(topic.detailedDescription || '')
  const catDisplayTitle = getCategoryDisplayTitle(category)
  const normCat = normalizeText(`${category?.title || ''} ${catDisplayTitle} ${CATEGORY_EXTRA_KEYWORDS[topic.categoryId] || ''}`)

  const pubResources = (topic.resources || []).filter((r) => r.status === 'Published')
  const normResText = normalizeText(
    pubResources
      .map((r) => `${r.title} ${r.description || ''} ${Array.isArray(r.keywords) ? r.keywords.join(' ') : ''}`)
      .join(' ')
  )

  const combinedText = `${normTitle} ${normSlug} ${normCat} ${normShort} ${normDetail} ${normResText}`

  // Every meaningful concept group must match at least directly or via synonym
  for (let i = 0; i < meaningfulTerms.length; i++) {
    const term = meaningfulTerms[i]
    const groupTerms = expandedGroups[i]
    const matchesCombined =
      combinedText.includes(term) || groupTerms.some((syn) => combinedText.includes(syn))
    if (!matchesCombined) return 0
  }

  let score = 0

  // Strong reward for full-phrase match in title
  if (normTitle === normQuery) score += 200
  else if (normTitle.startsWith(normQuery)) score += 140
  else if (normTitle.includes(normQuery)) score += 110

  // Score each meaningful query term separately
  const titleWords = normTitle.split(' ').filter(Boolean)

  for (let i = 0; i < meaningfulTerms.length; i++) {
    const term = meaningfulTerms[i]
    const syns = expandedGroups[i]

    // Direct title word/prefix/substring match ranked highest
    if (titleWords.some((w) => w === term)) {
      score += 75
    } else if (titleWords.some((w) => w.startsWith(term))) {
      score += 60
    } else if (normTitle.includes(term) || normSlug.includes(term)) {
      score += 48
    } else if (syns.some((syn) => normTitle.includes(syn) || normSlug.includes(syn))) {
      score += 32
    }

    // Category title match
    if (normCat.includes(term)) {
      score += 20
    } else if (syns.some((syn) => normCat.includes(syn))) {
      score += 12
    }

    // Description / resource match ranked lower than title match
    if (normShort.includes(term)) {
      score += 14
    } else if (normDetail.includes(term) || normResText.includes(term)) {
      score += 10
    } else if (syns.some((syn) => normShort.includes(syn) || normResText.includes(syn) || normDetail.includes(syn))) {
      score += 6
    }
  }

  return score
}

/**
 * Instant autocomplete topic suggestions (top 6 ranked matches, Published only)
 */
export function getTopicSuggestions(
  query: string,
  categories: CategoryItem[],
  topics: TopicItem[],
  limit = 6
): TopicSuggestion[] {
  if (!query.trim()) return []

  const categoryMap = new Map<string, CategoryItem>()
  categories.forEach((c) => categoryMap.set(c.id, c))

  const scored: TopicSuggestion[] = []

  for (const topic of topics) {
    if (!isTopicPublished(topic)) continue
    const cat = categoryMap.get(topic.categoryId)
    const score = scoreTopicForQuery(topic, query, cat)
    if (score > 0) {
      const externalRes = getSingleExternalResource(topic)
      scored.push({
        topic,
        categoryTitle: getCategoryDisplayTitle(cat) || topic.categoryId,
        categorySlug: cat?.slug || topic.categoryId,
        topicUrl: `/category/${cat?.slug || topic.categoryId}/topic/${topic.slug}`,
        externalUrl: externalRes?.url,
        actionLabel: externalRes?.actionLabel,
        score,
      })
    }
  }

  scored.sort((a, b) => b.score - a.score || a.topic.title.localeCompare(b.topic.title))
  return scored.slice(0, limit)
}

/**
 * Check if a topic matches a category-local filter query with bilingual synonyms
 */
export function topicMatchesSmartQuery(
  topic: TopicItem,
  query: string,
  category?: CategoryItem
): boolean {
  if (!query.trim()) return true
  return scoreTopicForQuery(topic, query, category) > 0
}

/**
 * Executes a relevance-ranked, bilingual synonym-aware global search across public categories, topics, and resources.
 * Draft and Hidden items are strictly excluded.
 */
export function executeGlobalSearch(
  query: string,
  categories: CategoryItem[],
  topics: TopicItem[]
): SearchResults {
  const trimmed = query.trim()
  if (!trimmed) {
    return {
      query: '',
      terms: [],
      totalCount: 0,
      matchingCategories: [],
      matchingTopics: [],
      matchingResources: [],
    }
  }

  const { meaningfulTerms, expandedGroups } = getQueryTerms(trimmed)
  const categoryMap = new Map<string, CategoryItem>()
  categories.forEach((c) => categoryMap.set(c.id, c))

  // Only include categories that have at least one published topic (or Banking/Math portals)
  const publishedCategoryIds = new Set<string>()
  topics.forEach((t) => {
    if (isTopicPublished(t)) publishedCategoryIds.add(t.categoryId)
  })
  publishedCategoryIds.add('digital-banking')
  publishedCategoryIds.add('math-magic')

  // 1. Search Categories
  const matchingCategories = categories.filter((cat) => {
    if (!publishedCategoryIds.has(cat.id) || (cat.resourceCount ?? 0) === 0 && !topics.some((t) => t.categoryId === cat.id && isTopicPublished(t))) {
      return false
    }
    const searchable = normalizeText(`${cat.title} ${getCategoryDisplayTitle(cat)} ${cat.description || ''} ${cat.slug} ${CATEGORY_EXTRA_KEYWORDS[cat.id] || ''}`)
    return meaningfulTerms.every((term, idx) => searchable.includes(term) || expandedGroups[idx].some((s) => searchable.includes(s)))
  })

  // 2. Search & Rank Topics (Published only)
  const matchingTopics: MatchingTopic[] = []
  topics.forEach((topic) => {
    if (!isTopicPublished(topic)) return
    const parentCategory = categoryMap.get(topic.categoryId)
    const score = scoreTopicForQuery(topic, trimmed, parentCategory)
    if (score > 0) {
      matchingTopics.push({
        topic,
        category: parentCategory,
        score,
      })
    }
  })
  matchingTopics.sort((a, b) => (b.score || 0) - (a.score || 0))

  // 3. Search Public Resources (Published only, ranked with title ahead of description)
  const matchingResources: MatchingResource[] = []
  topics.forEach((topic) => {
    if (!isTopicPublished(topic)) return
    const parentCategory = categoryMap.get(topic.categoryId)

    topic.resources.forEach((res) => {
      if (res.status !== 'Published') return

      const keywordsStr = Array.isArray(res.keywords) ? res.keywords.join(' ') : ''
      const resTitleNorm = normalizeText(res.title)
      const searchable = normalizeText(
        `${res.title} ${res.description || ''} ${res.type} ${res.creatorName || ''} ${keywordsStr} ${topic.title} ${getCategoryDisplayTitle(parentCategory)}`
      )

      const allMatch = meaningfulTerms.every(
        (term, idx) => searchable.includes(term) || expandedGroups[idx].some((s) => searchable.includes(s))
      )
      if (!allMatch) return

      let score = 0
      for (let i = 0; i < meaningfulTerms.length; i++) {
        const term = meaningfulTerms[i]
        if (resTitleNorm.includes(term)) score += 50
        else if (expandedGroups[i].some((s) => resTitleNorm.includes(s))) score += 25
        else score += 10
      }

      matchingResources.push({
        resource: res,
        topic,
        category: parentCategory,
        score,
      })
    })
  })
  matchingResources.sort((a, b) => (b.score || 0) - (a.score || 0))

  const totalCount = matchingCategories.length + matchingTopics.length + matchingResources.length

  return {
    query: trimmed,
    terms: meaningfulTerms,
    totalCount,
    matchingCategories,
    matchingTopics,
    matchingResources,
  }
}
