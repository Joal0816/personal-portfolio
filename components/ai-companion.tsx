
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Brush, SendHorizonal, Sparkles, X } from 'lucide-react'
import { CHARACTERS, CHARACTER_ORDER, getReply, type CharacterId } from '@/lib/companion-data'
import { cn } from '@/lib/utils'

interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  character: CharacterId
  text: string
  time: string
}
interface StoredState {
  threads: Record<CharacterId, ChatMessage[]>
  hasGreeted: Record<CharacterId, boolean>
}
interface CharacterTheme {
  avatarCrop: string
  typingLabel: string
  roleNote: string
  inputPlaceholder: string
}

const STORAGE_KEY = 'portfolio-companion-v2'
const EMPTY_THREADS: Record<CharacterId, ChatMessage[]> = { joal: [], rera: [], area: [] }
const EMPTY_GREETED: Record<CharacterId, boolean> = { joal: false, rera: false, area: false }
const CHARACTER_THEMES: Record<CharacterId, CharacterTheme> = {
  joal: { avatarCrop: '50% 20%', typingLabel: 'Joal is thinking…', roleNote: 'the engineer himself', inputPlaceholder: 'Ask about projects, firmware, OJT…' },
  rera: { avatarCrop: '32% 40%', typingLabel: 'Rera is batting at the keys…', roleNote: 'orange, chaos, no thoughts', inputPlaceholder: 'Offer Rera treats, or say hi…' },
  area: { avatarCrop: '50% 24%', typingLabel: 'Area is considering it…', roleNote: 'tabby, naps, judgment', inputPlaceholder: 'Ask Area politely…' },
}
const SPRING = { type: 'spring' as const, stiffness: 360, damping: 30 }

function getFormattedTime(): string {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

function MessageText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s<]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/g)
  return <p className="whitespace-pre-line break-words">{parts.map((part, index) => {
    if (/^https?:\/\//i.test(part)) {
      const trailing = part.match(/[),.!?]+$/)?.[0] ?? ''
      const href = trailing ? part.slice(0, -trailing.length) : part
      return <span key={index}><a className="break-all font-semibold text-primary underline underline-offset-2" href={href} target="_blank" rel="noreferrer">{href}</a>{trailing}</span>
    }
    if (/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(part)) return <a key={index} className="break-all font-semibold text-primary underline underline-offset-2" href={`mailto:${part}`}>{part}</a>
    return <span key={index}>{part}</span>
  })}</p>
}

export function AiCompanion() {
  const shouldReduceMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<CharacterId>('joal')
  const [threads, setThreads] = useState(EMPTY_THREADS)
  const [hasGreeted, setHasGreeted] = useState(EMPTY_GREETED)
  const [hydrated, setHydrated] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [avatarReaction, setAvatarReaction] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [hasPwaPrompt, setHasPwaPrompt] = useState(false)
  const messagesBoxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const reactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hintDismissedRef = useRef(false)
  const isTypingRef = useRef(false)
  const skipGreetingRef = useRef<CharacterId | null>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredState>
        if (parsed.threads && parsed.hasGreeted) {
          setThreads({ ...EMPTY_THREADS, ...parsed.threads })
          setHasGreeted({ ...EMPTY_GREETED, ...parsed.hasGreeted })
        }
      }
    } catch { /* Storage can be disabled or contain stale data. */ }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ threads, hasGreeted })) } catch { /* Private browsing may deny storage. */ }
  }, [hydrated, threads, hasGreeted])

  useEffect(() => {
    const onScroll = () => {
      if (hintDismissedRef.current || isOpen) return
      const hero = document.getElementById('top')
      setShowHint(hero ? hero.getBoundingClientRect().bottom < 8 : window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isOpen])

  useEffect(() => {
    const checkPwa = () => setHasPwaPrompt(!!document.querySelector('aside[aria-label="Install Portfolio Progressive Web App"]'))
    checkPwa()
    const observer = new MutationObserver(checkPwa)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  const activeChar = CHARACTERS[activeId]
  const currentTheme = CHARACTER_THEMES[activeId]
  const currentMessages = threads[activeId] ?? []
  const setTyping = (typing: boolean) => { isTypingRef.current = typing; setIsTyping(typing) }

  const scrollToBottom = useCallback(() => {
    const box = messagesBoxRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [])
  useEffect(() => { if (isOpen) scrollToBottom() }, [currentMessages, isTyping, isOpen, scrollToBottom])

  const reactAvatar = useCallback(() => {
    setAvatarReaction(true)
    if (reactionTimeoutRef.current) clearTimeout(reactionTimeoutRef.current)
    reactionTimeoutRef.current = setTimeout(() => setAvatarReaction(false), 450)
  }, [])

  const triggerGreetingIfNeeded = useCallback((charId: CharacterId) => {
    if (!hydrated || hasGreeted[charId] || isTypingRef.current) return
    setTyping(true)
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    typingTimeoutRef.current = setTimeout(() => {
      const greeting: ChatMessage = { id: `greet_${charId}_${Date.now()}`, sender: 'bot', character: charId, text: CHARACTERS[charId].greeting, time: getFormattedTime() }
      setThreads((prev) => ({ ...prev, [charId]: [...prev[charId], greeting] }))
      setHasGreeted((prev) => ({ ...prev, [charId]: true }))
      setTyping(false)
      reactAvatar()
    }, 450)
  }, [hasGreeted, hydrated, reactAvatar])

  useEffect(() => {
    if (!isOpen) return
    setShowHint(false)
    if (skipGreetingRef.current === activeId) skipGreetingRef.current = null
    else if (!hasGreeted[activeId]) triggerGreetingIfNeeded(activeId)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50)
    return () => window.clearTimeout(timer)
  }, [isOpen, activeId, hasGreeted, triggerGreetingIfNeeded])

  const closePanel = useCallback(() => {
    setIsOpen(false)
    window.requestAnimationFrame(() => launcherRef.current?.focus())
  }, [])
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); closePanel() } }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closePanel, isOpen])
  useEffect(() => () => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    if (reactionTimeoutRef.current) clearTimeout(reactionTimeoutRef.current)
  }, [])

  const handleSendMessage = (requestedText?: string) => {
    const text = (requestedText ?? inputValue).trim()
    if (!text || isTypingRef.current) return
    const charId = activeId
    setInputValue('')
    const userMessage: ChatMessage = { id: `usr_${Date.now()}`, sender: 'user', character: charId, text, time: getFormattedTime() }
    setThreads((previous) => ({ ...previous, [charId]: [...previous[charId], userMessage] }))
    setTyping(true)
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    typingTimeoutRef.current = setTimeout(() => {
      const botMessage: ChatMessage = { id: `bot_${Date.now()}`, sender: 'bot', character: charId, text: getReply(charId, text), time: getFormattedTime() }
      setThreads((previous) => ({ ...previous, [charId]: [...previous[charId], botMessage] }))
      setTyping(false)
      reactAvatar()
    }, 500 + Math.floor(Math.random() * 300))
  }

  const clearThread = () => {
    clearTimeout(typingTimeoutRef.current)
    skipGreetingRef.current = hasGreeted[activeId] ? activeId : null
    setTyping(false)
    setThreads((previous) => ({ ...previous, [activeId]: [] }))
    setHasGreeted((previous) => ({ ...previous, [activeId]: false }))
  }

  const switchCharacter = (nextId: CharacterId) => {
    if (nextId === activeId) return
    setActiveId(nextId)
    setTyping(false)
    if (!hasGreeted[nextId]) triggerGreetingIfNeeded(nextId)
  }
  const motionOn = !shouldReduceMotion

  return <>
    <div className={cn('fixed z-50 select-none', hasPwaPrompt ? 'companion-launcher-bottom-pwa' : 'companion-launcher-bottom', isOpen && 'pointer-events-none opacity-0')}>
      {showHint && !isOpen && <aside role="status" aria-live="polite" className="pointer-events-auto absolute bottom-full right-0 mb-2 flex w-max max-w-[15rem] items-center gap-2 border-2 border-foreground bg-card px-3 py-2 text-foreground shadow-[4px_4px_0_0_var(--foreground)] sm:max-w-xs">
        <p className="marginalia min-w-0 text-sm leading-tight">Joal &amp; the cats are in — tap to chat</p>
        <button type="button" onClick={() => { hintDismissedRef.current = true; setShowHint(false) }} aria-label="Dismiss the companion hint" className="inline-flex size-7 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
      </aside>}
      <motion.button ref={launcherRef} type="button" onClick={() => setIsOpen(true)} aria-label="Open the chat with Joal and his cats" aria-expanded={isOpen} tabIndex={isOpen ? -1 : 0} aria-hidden={isOpen}
        whileHover={motionOn ? { y: -3, scale: 1.04 } : undefined} whileTap={motionOn ? { scale: 0.96 } : undefined}
        className="group relative flex size-14 items-center justify-center rounded-full border-2 border-foreground bg-card p-1 text-foreground shadow-[4px_4px_0_0_var(--foreground)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <motion.span animate={motionOn && avatarReaction ? { scale: [1, 1.16, 1] } : undefined} className="relative size-full overflow-hidden rounded-full border border-border">
          <img src={activeChar.photo} alt={activeChar.name} className="size-full object-cover" style={{ objectPosition: currentTheme.avatarCrop }} />
        </motion.span><span className="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-card bg-primary" />
      </motion.button>
    </div>

    <AnimatePresence>
      {isOpen && <motion.section role="dialog" aria-modal="false" aria-label="Chat with Joal and his cats" aria-hidden={!isOpen} inert={!isOpen}
        initial={motionOn ? { opacity: 0, scale: 0.92, x: 22, y: 18 } : { opacity: 1 }}
        animate={{ opacity: 1, scale: motionOn ? 1 : 1, x: 0, y: 0 }} exit={motionOn ? { opacity: 0, scale: 0.94, x: 18, y: 16 } : { opacity: 1 }} transition={motionOn ? SPRING : { duration: 0 }}
        className="companion-panel-pos fixed z-50 flex min-h-0 flex-col overflow-hidden bg-card text-foreground nb-card nb-shadow-lg">
        <header className="companion-header-compact shrink-0 border-b-2 border-foreground bg-secondary px-3 pb-2 pt-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <motion.div className="companion-avatar-compact relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-foreground bg-card" animate={motionOn && avatarReaction ? { scale: [1, 1.14, 1] } : motionOn ? { y: [0, -1, 0] } : undefined} transition={motionOn && avatarReaction ? { duration: .42 } : { duration: 3.4, repeat: Infinity }}>
                <img src={activeChar.photo} alt={activeChar.name} className="size-full object-cover" style={{ objectPosition: currentTheme.avatarCrop }} />
              </motion.div>
              <div className="min-w-0"><div className="flex items-baseline gap-2"><h3 className="truncate text-sm font-extrabold">{activeChar.name}</h3><span className="truncate nb-chip nb-chip-muted">{activeChar.species}</span></div><p className="truncate text-xs text-muted-foreground">{currentTheme.roleNote}</p></div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button type="button" onClick={clearThread} aria-label={`Clear ${activeChar.name} chat`} title={`Clear ${activeChar.name} chat`} className="inline-flex size-9 items-center justify-center bg-card nb-btn nb-btn-sm hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><Brush className="size-4" /></button>
              <button type="button" onClick={closePanel} aria-label="Close the chat" className="inline-flex size-9 items-center justify-center bg-card nb-btn nb-btn-sm hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><X className="size-4" /></button>
            </div>
          </div>
          <div role="group" aria-label="Choose a chat character" className="mt-2.5 flex gap-1">
            {CHARACTER_ORDER.map((id) => {
              const char = CHARACTERS[id]
              const selected = activeId === id
              return <button key={id} type="button" onClick={() => switchCharacter(id)} disabled={isTyping} aria-pressed={selected} aria-label={`Chat as ${char.name}, ${char.species}`} className={cn('relative flex min-h-9 min-w-0 flex-1 items-center justify-center gap-1.5 px-1.5 text-xs nb-btn nb-btn-sm', selected ? 'nb-pressed' : 'bg-card text-foreground hover:bg-secondary')}>
                {selected && <motion.span layoutId={motionOn ? "companion-active-character" : undefined} className="absolute inset-0 -z-0 bg-foreground" transition={motionOn ? SPRING : { duration: 0 }} />}
                <img src={char.photo} alt="" className="relative z-10 size-5 shrink-0 rounded-full object-cover" style={{ objectPosition: CHARACTER_THEMES[id].avatarCrop }} /><span className="relative z-10 truncate">{char.name}</span>
              </button>
            })}
          </div>
        </header>

        <div ref={messagesBoxRef} role="log" aria-live="polite" aria-relevant="additions text" aria-label={`Conversation with ${activeChar.name}`} className="ruled flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 py-3">
          <AnimatePresence initial={false} mode="popLayout">
            {currentMessages.map((message, index) => {
              const isBot = message.sender === 'bot'
              return <motion.div key={message.id} initial={motionOn ? { opacity: 0, y: 8, scale: .98 } : { opacity: 1 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ ...SPRING, delay: motionOn ? index * 0.025 : 0 }} className={cn('mb-3 flex flex-col', isBot ? 'items-start' : 'items-end')}>
                <div className={cn('max-w-[90%] border-2 border-foreground px-3 py-2 text-sm leading-relaxed nb-shadow-sm', isBot ? 'rounded-br-lg bg-secondary text-foreground' : 'rounded-bl-lg bg-primary text-primary-foreground')}><MessageText text={message.text} /></div>
                <div className="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground"><span>{isBot ? CHARACTERS[message.character].name : 'You'}</span><span aria-hidden>·</span><time className="measure">{message.time}</time></div>
              </motion.div>
            })}
          </AnimatePresence>
          <AnimatePresence>{isTyping && <motion.div initial={motionOn ? { opacity: 0, y: 6 } : { opacity: 1 }} animate={motionOn ? { opacity: 1, y: 0 } : { opacity: 1 }} exit={motionOn ? { opacity: 0 } : { opacity: 1 }} transition={motionOn ? SPRING : { duration: 0 }} className="mb-3 flex items-start"><div role="status" aria-label={currentTheme.typingLabel} className="flex items-center gap-2 border-2 border-foreground bg-secondary px-3 py-2"><span className="flex gap-1" aria-hidden><motion.i className="size-1.5 rounded-full bg-primary" animate={motionOn ? { y: [0, -4, 0] } : undefined} transition={{ duration: .8, repeat: Infinity }} /><motion.i className="size-1.5 rounded-full bg-primary" animate={motionOn ? { y: [0, -4, 0] } : undefined} transition={{ duration: .8, delay: .15, repeat: Infinity }} /><motion.i className="size-1.5 rounded-full bg-primary" animate={motionOn ? { y: [0, -4, 0] } : undefined} transition={{ duration: .8, delay: .3, repeat: Infinity }} /></span><span className="text-xs text-muted-foreground">{currentTheme.typingLabel}</span></div></motion.div>}</AnimatePresence>
        </div>

        <footer className="shrink-0 border-t-2 border-foreground bg-secondary p-2.5">
          <div aria-label="Suggested topics" className="mb-2 flex items-center gap-1.5 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-muted-foreground"><Sparkles className="size-3" />Topics</span>
            {activeChar.suggestions.map((suggestion) => <button key={`${activeId}-${suggestion}`} type="button" onClick={() => handleSendMessage(suggestion)} disabled={isTyping} aria-label={`Ask: ${suggestion}`} className="nb-btn nb-btn-sm nb-btn-accent !min-h-10 shrink-0 !px-2.5 !py-1 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50">{suggestion}</button>)}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); handleSendMessage() }} className="flex items-center gap-2">
            <input ref={inputRef} type="text" value={inputValue} onChange={(event) => setInputValue(event.target.value)} placeholder={currentTheme.inputPlaceholder} disabled={isTyping} aria-label={`Message ${activeChar.name}`} className="min-w-0 flex-1 border-2 border-foreground bg-card px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60 sm:py-2 sm:text-sm" />
            <button type="submit" disabled={!inputValue.trim() || isTyping} aria-label="Send message" className="inline-flex size-11 shrink-0 items-center justify-center nb-btn nb-btn-primary disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none sm:size-10"><SendHorizonal className="size-4" /></button>
          </form>
        </footer>
      </motion.section>}
    </AnimatePresence>
  </>
}
