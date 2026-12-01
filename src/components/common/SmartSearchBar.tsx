import React, { useState, useMemo, useRef, useEffect, useId } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, X, ArrowRight, BookOpen, ExternalLink } from 'lucide-react'
import { usePublicCurriculum } from '../../context/PublicCurriculumContext'
import { getTopicSuggestions } from '../../utils/searchEngine'

interface SmartSearchBarProps {
  value: string
  onChange: (value: string) => void
  onSubmitQuery: (trimmedQuery: string) => void
  placeholder?: string
  submitButtonLabel?: string
  variant?: 'hero' | 'page'
  autoFocus?: boolean
}

export const SmartSearchBar: React.FC<SmartSearchBarProps> = ({
  value,
  onChange,
  onSubmitQuery,
  placeholder = 'क्या सीखना चाहते हैं? जैसे: बैटरी, WhatsApp, QR स्कैन, बिजली बिल...',
  submitButtonLabel = 'खोजें',
  variant = 'hero',
  autoFocus = false,
}) => {
  const { categories, topics } = usePublicCurriculum()
  const navigate = useNavigate()
  const listboxId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const trimmed = value.trim()

  const suggestions = useMemo(() => {
    if (!trimmed) return []
    return getTopicSuggestions(trimmed, categories, topics, 6)
  }, [trimmed, categories, topics])

  // Close dropdown only on outside pointer interaction (safe for mobile touch taps)
  useEffect(() => {
    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('pointerdown', handleOutsidePointerDown)
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown)
  }, [])

  const showDropdown = isOpen && trimmed.length > 0
  // Extra row index for "सभी परिणाम देखें" footer item
  const viewAllIndex = suggestions.length

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value
    onChange(nextVal)
    setIsOpen(nextVal.trim().length > 0)
    setActiveIndex(-1)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trimmed) return

    if (showDropdown && activeIndex >= 0 && activeIndex < suggestions.length) {
      const target = suggestions[activeIndex]
      setIsOpen(false)
      setActiveIndex(-1)
      if (target.externalUrl) {
        window.open(target.externalUrl, '_blank', 'noopener,noreferrer')
      } else {
        navigate(target.topicUrl)
      }
      return
    }

    setIsOpen(false)
    setActiveIndex(-1)
    onSubmitQuery(trimmed)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!trimmed) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        setActiveIndex(0)
        return
      }
      setActiveIndex((prev) => (prev < viewAllIndex ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        setActiveIndex(viewAllIndex)
        return
      }
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : viewAllIndex))
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      setActiveIndex(-1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (showDropdown && activeIndex >= 0 && activeIndex < suggestions.length) {
        const target = suggestions[activeIndex]
        setIsOpen(false)
        setActiveIndex(-1)
        if (target.externalUrl) {
          window.open(target.externalUrl, '_blank', 'noopener,noreferrer')
        } else {
          navigate(target.topicUrl)
        }
      } else {
        setIsOpen(false)
        setActiveIndex(-1)
        onSubmitQuery(trimmed)
      }
    }
  }

  const handleClear = () => {
    onChange('')
    setIsOpen(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  const isHero = variant === 'hero'

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${isHero ? 'max-w-xl mx-auto lg:mx-0' : ''}`}
    >
      <form
        onSubmit={handleFormSubmit}
        className={`relative flex items-center bg-white rounded-2xl border border-slate-300 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100 transition-all p-1.5 ${
          isHero ? 'shadow-md shadow-slate-200/60' : 'shadow-sm'
        }`}
      >
        <div className="pl-3 sm:pl-4 pr-2 text-slate-400 shrink-0">
          <Search className="w-5 h-5 text-slate-400" />
        </div>

        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listboxId : undefined}
          aria-activedescendant={
            showDropdown && activeIndex >= 0
              ? activeIndex < suggestions.length
                ? `${listboxId}-opt-${activeIndex}`
                : `${listboxId}-all`
              : undefined
          }
          value={value}
          onChange={handleInputChange}
          onFocus={() => {
            if (trimmed.length > 0) setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          className="w-full min-w-0 py-2.5 px-1.5 sm:px-2 text-sm sm:text-base text-slate-900 placeholder-slate-400 bg-transparent focus:outline-hidden"
        />

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 mr-1 transition-colors shrink-0 cursor-pointer"
            aria-label="खोज साफ करें"
            title="खोज साफ करें"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          type="submit"
          className={`inline-flex items-center gap-1.5 px-4 sm:px-6 py-2.5 text-white text-sm font-bold rounded-xl transition-colors shrink-0 shadow-xs cursor-pointer ${
            isHero ? 'bg-teal-600 hover:bg-teal-700' : 'bg-slate-900 hover:bg-slate-800'
          }`}
        >
          <span>{submitButtonLabel}</span>
          {!isHero && <ArrowRight className="w-4 h-4 hidden sm:inline" />}
        </button>
      </form>

      {/* Instant Suggestions Dropdown */}
      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="सुझाए गए पाठ"
          className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-900/10 z-50 overflow-hidden max-h-[75vh] overflow-y-auto text-left"
        >
          {suggestions.length > 0 ? (
            <>
              <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">
                  सुझाए गए पाठ ({suggestions.length})
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  ↑ ↓ से चुनें • Enter दबाएँ
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {suggestions.map((item, idx) => {
                  const isActive = activeIndex === idx
                  const rowClassName = `flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                    isActive ? 'bg-teal-50' : 'hover:bg-slate-50 active:bg-teal-50/70'
                  }`
                  const rowContent = (
                    <>
                      <div className="flex items-start gap-2.5 min-w-0">
                        <BookOpen className={`w-4 h-4 mt-0.5 shrink-0 ${isActive ? 'text-teal-700' : 'text-slate-400'}`} />
                        <div className="min-w-0">
                          <p className={`text-sm font-bold leading-snug line-clamp-2 sm:line-clamp-1 ${isActive ? 'text-teal-900' : 'text-slate-900'}`}>
                            {item.topic.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200/80">
                              {item.categoryTitle}
                            </span>
                            {item.externalUrl && (
                              <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200/80">
                                {item.actionLabel || 'External Link'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      {item.externalUrl ? (
                        <ExternalLink className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-700' : 'text-slate-400'}`} />
                      ) : (
                        <ArrowRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-700 translate-x-0.5' : 'text-slate-300'} transition-transform`} />
                      )}
                    </>
                  )

                  return (
                    <li key={item.topic.id}>
                      {item.externalUrl ? (
                        <a
                          id={`${listboxId}-opt-${idx}`}
                          role="option"
                          aria-selected={isActive}
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => {
                            setIsOpen(false)
                            setActiveIndex(-1)
                          }}
                          className={rowClassName}
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <Link
                          id={`${listboxId}-opt-${idx}`}
                          role="option"
                          aria-selected={isActive}
                          to={item.topicUrl}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => {
                            setIsOpen(false)
                            setActiveIndex(-1)
                          }}
                          className={rowClassName}
                        >
                          {rowContent}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <div className="px-4 py-3 text-xs sm:text-sm text-slate-500">
              सीधे सुझाव नहीं मिले — नीचे दबाकर सभी परिणाम देखें।
            </div>
          )}

          {/* Footer: सभी परिणाम देखें */}
          <button
            id={`${listboxId}-all`}
            type="button"
            role="option"
            aria-selected={activeIndex === viewAllIndex}
            onMouseEnter={() => setActiveIndex(viewAllIndex)}
            onClick={() => {
              setIsOpen(false)
              setActiveIndex(-1)
              onSubmitQuery(trimmed)
            }}
            className={`w-full px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeIndex === viewAllIndex
                ? 'bg-teal-700 text-white'
                : 'bg-slate-50 hover:bg-teal-50 text-teal-800'
            }`}
          >
            <span className="truncate">सभी परिणाम देखें (&ldquo;{trimmed}&rdquo;)</span>
            <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
          </button>
        </div>
      )}
    </div>
  )
}
