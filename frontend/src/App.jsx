import { useEffect, useMemo, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  ArrowRightIcon,
  ArrowUpIcon,
  AtomIcon,
  BrandMark,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  CodeIcon,
  CompassIcon,
  CopyIcon,
  CpuIcon,
  GlobeIcon,
  ImageIcon,
  KeyIcon,
  LeafIcon,
  LockIcon,
  MoonIcon,
  PlusIcon,
  PulseIcon,
  SearchIcon,
  SettingsIcon,
  ShuffleIcon,
  SunIcon,
  TrashIcon,
  TrendIcon,
  TrophyIcon,
} from './components/Icons.jsx'
import { CITE_PREFIX, MODEL_META, getModelLabel, injectCitations } from './lib/citations.js'

const API =
  import.meta.env.VITE_API_URL ||
  (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:8000'
    : '')
const OR_DEFAULT = 'openai/gpt-4o-mini'
export const DOLPHIN_MODEL = 'cognitivecomputations/dolphin-mistral-24b-venice-edition'
const OR_PRESETS = [
  OR_DEFAULT,
  'google/gemini-2.5-flash',
  'anthropic/claude-3.5-sonnet',
  'meta-llama/llama-3.1-8b-instruct',
  DOLPHIN_MODEL,
]

const SUGGESTIONS = [
  { Icon: CpuIcon, label: 'Latest in AI', q: 'What are the latest breakthroughs in AI this week?' },
  { Icon: AtomIcon, label: 'Explain simply', q: 'Explain quantum computing in simple terms with examples' },
  { Icon: TrendIcon, label: 'Markets today', q: 'What is happening in global markets today?' },
  { Icon: PulseIcon, label: 'Sleep science', q: 'What does science say about improving sleep quality?' },
  { Icon: CompassIcon, label: 'Space discoveries', q: 'What are the most exciting recent discoveries in space?' },
  { Icon: CodeIcon, label: 'Learn Python', q: 'What is the best way to learn Python as a beginner in 2026?' },
  { Icon: LeafIcon, label: 'Climate progress', q: 'What is the latest progress on climate change solutions?' },
  { Icon: TrophyIcon, label: 'Sports headlines', q: 'What are the biggest sports headlines right now?' },
]

const FOLLOW_UPS = [
  "Explain it like I'm 5",
  'What are the latest updates?',
  'What are the pros and cons?',
  'Give real-world examples',
  'What do experts disagree on?',
]

const DEPTH_OPTIONS = [
  { value: 1, label: 'Quick', desc: '1 query' },
  { value: 3, label: 'Standard', desc: '3 queries' },
  { value: 5, label: 'Deep', desc: '5 queries' },
]

const RESEARCH_MODES = [
  { id: 'web', label: 'All Web', desc: 'General multi-angle research' },
  { id: 'academic', label: 'Academic', desc: 'Papers, studies & benchmarks' },
  { id: 'tech', label: 'Tech & Code', desc: 'Official docs & architecture' },
  { id: 'news', label: 'News & Live', desc: 'Latest developments & dates' },
  { id: 'compare', label: 'Compare', desc: 'Side-by-side matrix & verdict' },
]

const STEPS = [
  'Planning search angles',
  'Searching the web',
  'Reading sources',
  'Synthesizing cited answer',
]

const HISTORY_KEY = 'px_history'
const MAX_HISTORY = 24

const pick4 = () => [...SUGGESTIONS].sort(() => Math.random() - 0.5).slice(0, 4)

const favicon = (domain) => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain || '')}&sz=32`

function loadInitialTheme() {
  const saved = localStorage.getItem('px_theme')
  if (saved === 'light' || saved === 'dark') return saved
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function sanitizeMessagesForStorage(messages) {
  return messages.map((m) => ({
    ...m,
    // Avoid exceeding localStorage quota with large inline data URLs
    image: m.image && m.image.startsWith('data:') ? null : m.image || null,
  }))
}

function relativeTime(ts) {
  const diff = Math.max(0, Date.now() - ts)
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return new Date(ts).toLocaleDateString()
}

function AnswerMarkdown({ content, sources, msgIndex, onHoverCite }) {
  const sourceMap = useMemo(() => {
    const map = new Map()
    ;(sources || []).forEach((s) => map.set(Number(s.n), s))
    return map
  }, [sources])

  const processed = useMemo(() => injectCitations(content), [content])

  const components = useMemo(
    () => ({
      a: ({ href = '', children, ...props }) => {
        if (href.startsWith(CITE_PREFIX)) {
          const num = Number(href.slice(CITE_PREFIX.length))
          const src = sourceMap.get(num)
          if (src) {
            return (
              <a
                className="cite-pill"
                href={src.url}
                target="_blank"
                rel="noreferrer"
                title={src.title ? `${src.title} — ${src.domain}` : src.domain}
                aria-label={`Source ${num}: ${src.domain}`}
                onMouseEnter={() => onHoverCite({ msgIndex, n: num })}
                onMouseLeave={() => onHoverCite(null)}
              >
                {num}
              </a>
            )
          }
          return <span className="cite-pill is-orphan">{num}</span>
        }
                const safeHref = /^https?:\/\//i.test(href) || href.startsWith('#') ? href : '#'
        return (
          <a href={safeHref} target="_blank" rel="noopener noreferrer" {...props}>
            {children}
          </a>
        )
      },
      // OWASP AI Security: block arbitrary remote Markdown image beacons/exfiltration
      img: ({ alt = '' }) => (
        <span className="mono" style={{ fontSize: '0.8em', color: 'var(--muted)' }}>
          [Image blocked for privacy{alt ? ': ' + alt : ''}]
        </span>
      ),
    }),
    [sourceMap, msgIndex, onHoverCite]
  )

  return <ReactMarkdown components={components}>{processed}</ReactMarkdown>
}

export default function App() {
  const [theme, setTheme] = useState(loadInitialTheme)
  const [provider, setProvider] = useState(() => localStorage.getItem('px_provider') || 'openrouter')
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('px_key') || '')
  const [model, setModel] = useState(() => localStorage.getItem('px_model') || OR_DEFAULT)
  const [depth, setDepth] = useState(() => {
    const saved = Number(localStorage.getItem('px_depth'))
    return Number.isFinite(saved) && saved >= 1 && saved <= 5 ? saved : 3
  })
  const [openMenu, setOpenMenu] = useState(null) // 'model' | 'settings' | 'history' | null
  const [showKey, setShowKey] = useState(false)
  const [showCustomModel, setShowCustomModel] = useState(() => {
    const saved = localStorage.getItem('px_model') || OR_DEFAULT
    return !OR_PRESETS.includes(saved)
  })
  const [showImageInput, setShowImageInput] = useState(false)
  const [messages, setMessages] = useState([]) // {role, content, sources, queries, image, modelUsed}
  const [threadId, setThreadId] = useState(null)
  const [history, setHistory] = useState(loadHistory)
  const [input, setInput] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [error, setError] = useState('')
  const [heroSugg, setHeroSugg] = useState(pick4)
  const [typed, setTyped] = useState(null)
  const [hoveredCite, setHoveredCite] = useState(null) // {msgIndex, n}
  const [copiedIdx, setCopiedIdx] = useState(-1)
  const [sharedIdx, setSharedIdx] = useState(-1)
  const [researchMode, setResearchMode] = useState(() => {
    const saved = localStorage.getItem('px_mode')
    return RESEARCH_MODES.some((m) => m.id === saved) ? saved : 'web'
  })

  const animFor = useRef(-1)
  const bottomRef = useRef(null)
  const timers = useRef([])
  const topActionsRef = useRef(null)
  const composerRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('px_depth', String(depth))
  }, [depth])

  useEffect(() => {
    localStorage.setItem('px_mode', researchMode)
  }, [researchMode])

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const qParam = params.get('q')
      const modeParam = params.get('mode')
      const depthParam = Number(params.get('depth'))
      if (modeParam && RESEARCH_MODES.some((m) => m.id === modeParam)) {
        setResearchMode(modeParam)
      }
      if ([1, 3, 5].includes(depthParam)) {
        setDepth(depthParam)
      }
      if (qParam && qParam.trim()) {
        setInput(qParam.trim())
        setTimeout(() => composerRef.current?.focus(), 60)
      }
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('px_theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e1014' : '#f7f8fa')
  }, [theme])

  useEffect(() => {
    localStorage.setItem('px_provider', provider)
    localStorage.setItem('px_key', apiKey)
    localStorage.setItem('px_model', model)
  }, [provider, apiKey, model])

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)))
    } catch {
      // ignore storage quota errors
    }
  }, [history])

  // Close popovers on outside click or Escape; Cmd/Ctrl+K focuses composer
  useEffect(() => {
    function onPointerDown(e) {
      if (topActionsRef.current && !topActionsRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setShowImageInput(false)
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        composerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  // Auto-resize composer textarea cleanly
  useEffect(() => {
    const el = composerRef.current
    if (!el) return
    el.style.height = 'auto'
    const next = Math.min(el.scrollHeight, 180)
    el.style.height = `${Math.max(next, messages.length === 0 ? 52 : 24)}px`
  }, [input, messages.length])

  useEffect(() => {
    if (messages.length > 0 || loading) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages.length, loading, stepIdx])

  // Typewriter reveal for newest assistant answer
  useEffect(() => {
    const last = messages[messages.length - 1]
    if (
      last?.role === 'assistant' &&
      last.content &&
      !last.content.startsWith('⚠️') &&
      animFor.current !== messages.length
    ) {
      animFor.current = messages.length
      const full = last.content.length
      setTyped(0)
      const id = setInterval(() => {
        setTyped((t) => {
          if (t === null) return t
          const next = t + Math.max(12, Math.ceil(full / 55))
          if (next >= full) {
            clearInterval(id)
            return full
          }
          return next
        })
      }, 24)
      return () => clearInterval(id)
    }
    if (!last || last.role !== 'assistant') setTyped(null)
  }, [messages])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function saveThread(id, nextMessages) {
    const firstUser = nextMessages.find((m) => m.role === 'user')?.content?.trim()
    if (!firstUser) return
    const entry = {
      id,
      title: firstUser.slice(0, 78),
      updatedAt: Date.now(),
      messages: sanitizeMessagesForStorage(nextMessages),
    }
    setHistory((prev) => [entry, ...prev.filter((item) => item.id !== id)].slice(0, MAX_HISTORY))
  }

  function startNewThread() {
    timers.current.forEach(clearTimeout)
    setMessages([])
    setThreadId(null)
    setInput('')
    setError('')
    setImageUrl('')
    setShowImageInput(false)
    setOpenMenu(null)
    setTyped(null)
    animFor.current = -1
    setTimeout(() => composerRef.current?.focus(), 20)
  }

  function openThread(entry) {
    timers.current.forEach(clearTimeout)
    const loaded = Array.isArray(entry.messages) ? entry.messages : []
    animFor.current = loaded.length
    setTyped(null)
    setMessages(loaded)
    setThreadId(entry.id)
    setError('')
    setOpenMenu(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function deleteThread(id, e) {
    e.stopPropagation()
    setHistory((prev) => prev.filter((item) => item.id !== id))
    if (threadId === id) startNewThread()
  }

  function handleFileChange(e) {
    const f = e.target.files?.[0]
    if (!f) return
    const rd = new FileReader()
    rd.onload = () => {
      setImageUrl(String(rd.result || ''))
      setShowImageInput(false)
    }
    rd.readAsDataURL(f)
    e.target.value = ''
  }

  async function ask(question) {
    const q = (question ?? input).trim()
    if (!q || loading) return
    if (!apiKey.trim()) {
      setError('Add your API key in Settings to start researching. It stays in your browser only.')
      setOpenMenu('settings')
      return
    }
    const img = imageUrl.trim() || null
    if (img && provider !== 'openrouter') {
      setError('Image questions require OpenRouter with a vision model such as openai/gpt-4o-mini.')
      return
    }
    setError('')
    setInput('')
    setOpenMenu(null)
    setShowImageInput(false)

    const currentThreadId = threadId || `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    if (!threadId) setThreadId(currentThreadId)

    const usedModel = provider === 'openrouter' ? (model.trim() || OR_DEFAULT) : 'gemini-3.6-flash'
    const userMsg = { role: 'user', content: q, queries: [], image: img }
    const optimistic = [...messages, userMsg]
    setMessages(optimistic)
    setImageUrl('')
    setLoading(true)
    setStepIdx(0)

    try {
      timers.current = [
        setTimeout(() => setStepIdx(1), 2400),
        setTimeout(() => setStepIdx(2), 8500),
        setTimeout(() => setStepIdx(3), 15500),
      ]
      const res = await fetch(`${API}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          provider,
          api_key: apiKey.trim(),
          model: provider === 'openrouter' ? model.trim() : '',
          depth,
          mode: researchMode,
          image_url: img || '',
          history: messages.slice(-6).map((m) => ({ role: m.role, content: (m.content || '').slice(0, 600) })),
        }),
      })
      timers.current.forEach(clearTimeout)
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || `Request failed (${res.status})`)

      setMessages((prev) => {
        const copy = [...prev]
        const lastUserIdx = copy.length - 1
        if (lastUserIdx >= 0 && copy[lastUserIdx].role === 'user') {
          copy[lastUserIdx] = { ...copy[lastUserIdx], queries: data.queries || [] }
        }
        const updated = [
          ...copy,
          {
            role: 'assistant',
            content: data.answer,
            sources: data.sources || [],
            queries: data.queries || [],
            modelUsed: usedModel,
            mode: data.mode || researchMode,
            elapsedMs: data.elapsed_ms || 0,
          },
        ]
        saveThread(currentThreadId, updated)
        return updated
      })
    } catch (e) {
      timers.current.forEach(clearTimeout)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `⚠️ ${e.message}`, sources: [], queries: [], modelUsed: usedModel },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleComposerKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ask()
    }
  }

  async function copyAnswer(text, idx) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx((curr) => (curr === idx ? -1 : curr)), 1800)
    } catch {
      // clipboard blocked
    }
  }

  function exportBrief(msg, msgIdx) {
    const userQuestion = messages.slice(0, msgIdx).reverse().find((m) => m.role === 'user')?.content || 'Lumina Research Brief'
    const lines = [
      '# ' + userQuestion,
      '',
      '> Generated by Lumina Next-Level Research (' + (msg.mode || 'web').toUpperCase() + ' mode · ' + (msg.modelUsed || activeModel) + ')',
      '',
    ]
    if (msg.queries?.length) {
      lines.push('## Search Angles', ...msg.queries.map((q) => '- ' + q), '')
    }
    lines.push('## Research Answer', '', msg.content || '', '')
    if (msg.sources?.length) {
      lines.push('## Cited Sources', ...msg.sources.map((s) => s.n + '. [' + s.title + '](' + s.url + ') — *' + s.domain + '*'), '')
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'lumina-research-' + Date.now() + '.md'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  async function shareQuestionLink(msgIdx) {
    const userQuestion = messages.slice(0, msgIdx).reverse().find((m) => m.role === 'user')?.content || ''
    if (!userQuestion) return
    const shareUrl = window.location.origin + '/?q=' + encodeURIComponent(userQuestion) + '&mode=' + encodeURIComponent(researchMode) + '&depth=' + depth
    try {
      await navigator.clipboard.writeText(shareUrl)
      setSharedIdx(msgIdx)
      setTimeout(() => setSharedIdx((curr) => (curr === msgIdx ? -1 : curr)), 1800)
    } catch {}
  }

  const activeModel = provider === 'openrouter' ? (model.trim() || OR_DEFAULT) : 'gemini-3.6-flash'
  const activeModelLabel = getModelLabel(activeModel)
  const depthInfo = DEPTH_OPTIONS.find((d) => d.value === depth) || DEPTH_OPTIONS[1]
  const lastUserQ = () => [...messages].reverse().find((m) => m.role === 'user')?.content || ''
  const isNewestAnswer = (i, m) =>
    i === messages.length - 1 && m.role === 'assistant' && typed !== null && typed < m.content.length
  const hasThread = messages.length > 0
  const lastMsg = messages[messages.length - 1]
  const showRelated = !loading && hasThread && lastMsg?.role === 'assistant' && (lastMsg.sources?.length || 0) > 0

  function renderComposer(variant) {
    const isHero = variant === 'hero'
    return (
      <form
        className={`composer ${isHero ? 'composer-hero' : 'composer-dock'}`}
        onSubmit={(e) => {
          e.preventDefault()
          ask()
        }}
      >
        {imageUrl.trim() && (
          <div className="attached-preview">
            <img src={imageUrl} alt="Attached preview" />
            <div className="attached-meta">
              <span>Image attached</span>
              <span className="mono">{provider === 'openrouter' ? activeModel : 'Switch to OpenRouter'}</span>
            </div>
            <button
              type="button"
              className="mini-icon-btn"
              onClick={() => setImageUrl('')}
              aria-label="Remove attached image"
            >
              <CloseIcon size={13} />
            </button>
          </div>
        )}

        {showImageInput && (
          <div className="image-popover pop-in">
            <div className="image-popover-row">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Paste image URL (https://…)"
                autoFocus
              />
              <button
                type="button"
                className="subtle-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                Upload
              </button>
              <button
                type="button"
                className="mini-icon-btn"
                onClick={() => setShowImageInput(false)}
                aria-label="Close image input"
              >
                <CloseIcon size={13} />
              </button>
            </div>
            <p className="field-hint">
              Vision requires OpenRouter with <code className="mono">{OR_DEFAULT}</code>.
            </p>
          </div>
        )}

        {isHero && (
          <div className="mode-bar" role="radiogroup" aria-label="Research focus mode">
            {RESEARCH_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={researchMode === m.id}
                className={'mode-pill' + (researchMode === m.id ? ' is-active' : '')}
                onClick={() => setResearchMode(m.id)}
                title={m.desc}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        <textarea
          ref={composerRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleComposerKeyDown}
          placeholder={isHero ? 'Ask anything…' : 'Ask a follow-up…'}
          disabled={loading}
          aria-label={isHero ? 'Ask Lumina' : 'Ask a follow-up question'}
        />

        <div className="composer-bar">
          <div className="composer-tools">
            <button
              type="button"
              className={`tool-chip${showImageInput || imageUrl.trim() ? ' is-active' : ''}`}
              onClick={() => setShowImageInput((s) => !s)}
              title="Attach image for vision (OpenRouter)"
            >
              <ImageIcon size={15} />
              {isHero && <span>Image</span>}
            </button>

            <div className="depth-inline" role="group" aria-label="Research depth">
              {DEPTH_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`depth-btn${depth === opt.value ? ' is-active' : ''}`}
                  onClick={() => setDepth(opt.value)}
                  title={`${opt.label} (${opt.desc})`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="composer-send-group">
            {!isHero && (
              <span className="dock-meta mono" title={activeModel}>
                {depthInfo.desc}
              </span>
            )}
            <button
              type="submit"
              className="send-btn"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              title="Send (Enter)"
            >
              {loading ? <span className="spinner spinner-light" /> : <ArrowUpIcon size={16} />}
            </button>
          </div>
        </div>
      </form>
    )
  }

  return (
    <div className={`app theme-${theme}${loading ? ' is-loading' : ''}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
        tabIndex={-1}
      />

      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button type="button" className="brand" onClick={startNewThread} title="New search">
            <span className="brand-mark">
              <BrandMark size={16} />
            </span>
            <span className="brand-word">lumina</span>
          </button>
          <a
            href="https://my-website-profiles.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="lumina-hub-link"
            title="Return to Studio Hub"
          >
            &larr; Hub
          </a>
        </div>

        <div className="top-actions" ref={topActionsRef}>
          <div className="menu-anchor">
            <button
              type="button"
              className={`model-trigger${openMenu === 'model' ? ' is-open' : ''}`}
              onClick={() => setOpenMenu((m) => (m === 'model' ? null : 'model'))}
              aria-expanded={openMenu === 'model'}
              aria-haspopup="dialog"
              title={activeModel}
            >
              <span className="model-trigger-name">{activeModelLabel}</span>
              <ChevronDownIcon size={13} />
            </button>

            {openMenu === 'model' && (
              <div className="popover popover-model pop-in" role="dialog" aria-label="Select model">
                <div className="popover-head">
                  <span>Provider</span>
                </div>
                <div className="segmented">
                  <button
                    type="button"
                    className={provider === 'openrouter' ? 'is-active' : ''}
                    onClick={() => setProvider('openrouter')}
                  >
                    OpenRouter
                  </button>
                  <button
                    type="button"
                    className={provider === 'gemini' ? 'is-active' : ''}
                    onClick={() => setProvider('gemini')}
                  >
                    Gemini direct
                  </button>
                </div>

                {provider === 'openrouter' ? (
                  <>
                    <div className="popover-head">
                      <span>Models</span>
                    </div>
                    <div className="model-list">
                      {OR_PRESETS.map((id) => {
                        const meta = MODEL_META[id]
                        const selected = model === id && !showCustomModel
                        return (
                          <button
                            key={id}
                            type="button"
                            className={`model-option${selected ? ' is-selected' : ''}`}
                            onClick={() => {
                              setModel(id)
                              setShowCustomModel(false)
                            }}
                          >
                            <div className="model-option-main">
                              <span className="model-option-title">
                                {meta?.label || id}
                                {meta?.vision && <span className="tag-quiet">Vision</span>}
                              </span>
                              <span className="model-option-id mono">{id}</span>
                            </div>
                            <div className="model-option-right">
                              {meta?.note && <span className="model-option-note">{meta.note}</span>}
                              {selected && <CheckIcon size={14} />}
                            </div>
                          </button>
                        )
                      })}
                      <button
                        type="button"
                        className={`model-option${showCustomModel || !OR_PRESETS.includes(model) ? ' is-selected' : ''}`}
                        onClick={() => {
                          setShowCustomModel(true)
                          if (OR_PRESETS.includes(model)) setModel('')
                        }}
                      >
                        <div className="model-option-main">
                          <span className="model-option-title">Custom OpenRouter model</span>
                          <span className="model-option-id mono">Any provider/model slug</span>
                        </div>
                        {(showCustomModel || !OR_PRESETS.includes(model)) && <CheckIcon size={14} />}
                      </button>
                    </div>

                    {(showCustomModel || !OR_PRESETS.includes(model)) && (
                      <div className="custom-model-box">
                        <input
                          value={model}
                          onChange={(e) => setModel(e.target.value)}
                          placeholder={DOLPHIN_MODEL}
                          className="mono"
                          aria-label="Custom OpenRouter model ID"
                          autoFocus
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="model-list">
                    <div className="model-option is-selected is-static">
                      <div className="model-option-main">
                        <span className="model-option-title">Gemini 3.6 Flash</span>
                        <span className="model-option-id mono">gemini-3.6-flash</span>
                      </div>
                      <CheckIcon size={14} />
                    </div>
                  </div>
                )}

                <div className="popover-divider" />
                <div className="popover-head">
                  <span>Research depth</span>
                </div>
                <div className="segmented segmented-3">
                  {DEPTH_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={depth === opt.value ? 'is-active' : ''}
                      onClick={() => setDepth(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="menu-anchor">
            <button
              type="button"
              className={`icon-btn${openMenu === 'history' ? ' is-open' : ''}`}
              onClick={() => setOpenMenu((m) => (m === 'history' ? null : 'history'))}
              title="Search history"
              aria-label="Search history"
              aria-expanded={openMenu === 'history'}
            >
              <ClockIcon size={16} />
            </button>

            {openMenu === 'history' && (
              <div className="popover popover-history pop-in" role="dialog" aria-label="Search history">
                <div className="popover-head popover-head-row">
                  <span>Recent searches</span>
                  {history.length > 0 && (
                    <button type="button" className="text-btn" onClick={() => setHistory([])}>
                      Clear all
                    </button>
                  )}
                </div>
                {history.length === 0 ? (
                  <p className="empty-state">Your past research threads will appear here.</p>
                ) : (
                  <div className="history-list">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        className={`history-item${item.id === threadId ? ' is-active' : ''}`}
                        onClick={() => openThread(item)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            openThread(item)
                          }
                        }}
                      >
                        <div className="history-item-text">
                          <span className="history-title">{item.title}</span>
                          <span className="history-time">{relativeTime(item.updatedAt)}</span>
                        </div>
                        <button
                          type="button"
                          className="mini-icon-btn history-del"
                          onClick={(e) => deleteThread(item.id, e)}
                          aria-label={`Delete ${item.title}`}
                        >
                          <TrashIcon size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-btn"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? <MoonIcon size={16} /> : <SunIcon size={16} />}
          </button>

          <div className="menu-anchor">
            <button
              type="button"
              className={`icon-btn${openMenu === 'settings' ? ' is-open' : ''}`}
              onClick={() => setOpenMenu((m) => (m === 'settings' ? null : 'settings'))}
              title="API key & settings"
              aria-label="API key and settings"
              aria-expanded={openMenu === 'settings'}
            >
              <SettingsIcon size={16} />
              {!apiKey.trim() && <span className="status-dot" aria-hidden="true" />}
            </button>

            {openMenu === 'settings' && (
              <div className="popover popover-settings pop-in" role="dialog" aria-label="Settings">
                <div className="popover-head popover-head-row">
                  <span>API settings</span>
                  <button
                    type="button"
                    className="mini-icon-btn"
                    onClick={() => setOpenMenu(null)}
                    aria-label="Close settings"
                  >
                    <CloseIcon size={14} />
                  </button>
                </div>

                <div className="privacy-banner">
                  <LockIcon size={13} />
                  <span>
                    Stored in your browser only (<code className="mono">localStorage</code>) and sent per request.
                  </span>
                </div>

                <div className="field">
                  <label htmlFor="provider-select">Provider</label>
                  <select
                    id="provider-select"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                  >
                    <option value="openrouter">OpenRouter</option>
                    <option value="gemini">Gemini direct</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="api-key-input">
                    <KeyIcon size={12} />{' '}
                    {provider === 'openrouter' ? 'OpenRouter API key' : 'Gemini API key'}
                  </label>
                  <div className="key-input-wrap">
                    <input
                      id="api-key-input"
                      type={showKey ? 'text' : 'password'}
                      className="mono"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder={provider === 'openrouter' ? 'sk-or-v1-...' : 'AIza...'}
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      className="text-btn key-toggle"
                      onClick={() => setShowKey((s) => !s)}
                    >
                      {showKey ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <p className="field-hint">
                    {provider === 'openrouter' ? (
                      <>
                        Get a key at{' '}
                        <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer">
                          openrouter.ai/keys
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        Get a key at{' '}
                        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
                          aistudio.google.com/apikey
                        </a>
                        .
                      </>
                    )}
                  </p>
                </div>

                {provider === 'openrouter' && (
                  <div className="field">
                    <label htmlFor="settings-model-select">Active model</label>
                    <select
                      id="settings-model-select"
                      value={OR_PRESETS.includes(model) && !showCustomModel ? model : '__custom__'}
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setShowCustomModel(true)
                          setModel('')
                        } else {
                          setShowCustomModel(false)
                          setModel(e.target.value)
                        }
                      }}
                    >
                      {OR_PRESETS.map((m) => (
                        <option key={m} value={m}>
                          {MODEL_META[m]?.label || m} — {m}
                        </option>
                      ))}
                      <option value="__custom__">Custom model ID…</option>
                    </select>
                    {(showCustomModel || !OR_PRESETS.includes(model)) && (
                      <input
                        className="mono"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        placeholder={DOLPHIN_MODEL}
                      />
                    )}
                    <p className="field-hint">
                      Text supports all presets incl. Dolphin Mistral 24B Venice Edition. Vision requires{' '}
                      <code className="mono">{OR_DEFAULT}</code>.
                    </p>
                  </div>
                )}

                <div className="field">
                  <label htmlFor="depth-select">Default research depth</label>
                  <select
                    id="depth-select"
                    value={depth}
                    onChange={(e) => setDepth(Number(e.target.value))}
                  >
                    {DEPTH_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label} ({opt.desc})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="new-btn"
            onClick={startNewThread}
            title="Start a new thread"
          >
            <PlusIcon size={14} />
            <span>New</span>
          </button>
        </div>
      </header>

      <div className={`workspace${hasThread ? ' has-thread' : ' is-home'}`}>
        {!hasThread ? (
          <section className="hero fade-up">
            <h1 className="hero-title">What do you want to know?</h1>
            <p className="hero-sub">
              Multi-angle web research with inline citations, powered by your own key.
            </p>

            {error && <div className="error-banner pop-in" role="alert">{error}</div>}

            {renderComposer('hero')}

            <div className="sugg-grid">
              {heroSugg.map(({ Icon, label, q }) => (
                <button key={q} type="button" className="sugg-card" onClick={() => ask(q)}>
                  <span className="sugg-icon">
                    <Icon size={15} />
                  </span>
                  <span className="sugg-body">
                    <span className="sugg-label">{label}</span>
                    <span className="sugg-q">{q}</span>
                  </span>
                  <span className="sugg-arrow">
                    <ArrowRightIcon size={13} />
                  </span>
                </button>
              ))}
            </div>

            <div className="hero-foot">
              <button
                type="button"
                className="shuffle-btn"
                onClick={() => setHeroSugg(pick4())}
              >
                <ShuffleIcon size={13} />
                <span>Shuffle prompts</span>
              </button>
              {!apiKey.trim() && (
                <button
                  type="button"
                  className="key-cta"
                  onClick={() => setOpenMenu('settings')}
                >
                  <KeyIcon size={13} />
                  <span>Add API key</span>
                </button>
              )}
            </div>
          </section>
        ) : (
          <main id="lumina-main" className="thread">
            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className={`turn-user fade-up${i > 0 ? ' has-divider' : ''}`}>
                  <h2 className="q-title">{m.content}</h2>
                  {m.image && (
                    <div className="q-image-wrap">
                      <img src={m.image} alt="Uploaded query attachment" className="q-image" />
                    </div>
                  )}
                  {m.queries?.length > 0 && (
                    <div className="query-row" aria-label="Search queries used">
                      {m.queries.map((q) => (
                        <span key={q} className="query-tag">
                          <SearchIcon size={11} />
                          <span>{q}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <article key={i} className="turn-answer fade-up">
                  {m.sources?.length > 0 && (
                    <section className="sources-section" aria-label="Sources">
                      <div className="section-label">
                        <GlobeIcon size={13} />
                        <span>
                          {m.sources.length} sources · {m.queries?.length || 1}{' '}
                          {(m.queries?.length || 1) === 1 ? 'query' : 'queries'}
                        </span>
                      </div>
                      <div className="src-strip" role="list">
                        {m.sources.map((s) => {
                          const isHighlighted =
                            hoveredCite?.msgIndex === i && hoveredCite?.n === Number(s.n)
                          return (
                            <a
                              key={s.n}
                              role="listitem"
                              className={`src-card${isHighlighted ? ' is-highlighted' : ''}`}
                              href={s.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <div className="src-top">
                                <img
                                  src={favicon(s.domain)}
                                  width="14"
                                  height="14"
                                  alt=""
                                  loading="lazy"
                                />
                                <span className="src-domain">{s.domain}</span>
                                <span className="src-num">{s.n}</span>
                              </div>
                              <div className="src-title">{s.title}</div>
                            </a>
                          )
                        })}
                      </div>
                    </section>
                  )}

                  {m.content?.startsWith('⚠️') ? (
                    <div className="error-banner" role="alert">
                      {m.content.replace(/^⚠️\s*/, '')}
                    </div>
                  ) : (
                    <>
                      <div className="answer-prose">
                        <AnswerMarkdown
                          content={isNewestAnswer(i, m) ? m.content.slice(0, typed) : m.content}
                          sources={m.sources}
                          msgIndex={i}
                          onHoverCite={setHoveredCite}
                        />
                        {isNewestAnswer(i, m) && <span className="caret" aria-hidden="true" />}
                      </div>

                      {!isNewestAnswer(i, m) && (
                        <div className="answer-footer">
                          <div className="answer-actions-group">
                            <button
                              type="button"
                              className="action-link"
                              onClick={() => copyAnswer(m.content, i)}
                            >
                              {copiedIdx === i ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                              <span>{copiedIdx === i ? 'Copied' : 'Copy'}</span>
                            </button>
                            <button
                              type="button"
                              className="action-link"
                              onClick={() => exportBrief(m, i)}
                              title="Download cited Markdown research brief"
                            >
                              <span>Export .md</span>
                            </button>
                            <button
                              type="button"
                              className="action-link"
                              onClick={() => shareQuestionLink(i)}
                              title="Copy shareable Lumina research link"
                            >
                              <span>{sharedIdx === i ? 'Link copied' : 'Share'}</span>
                            </button>
                          </div>
                          <div className="answer-meta-pills">
                            {m.mode && <span className="meta-badge">{m.mode}</span>}
                            {m.elapsedMs > 0 && (
                              <span className="answer-model mono">{(m.elapsedMs / 1000).toFixed(1)}s</span>
                            )}
                            {m.modelUsed && (
                              <span className="answer-model mono">{m.modelUsed}</span>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </article>
              )
            )}

            {loading && (
              <div className="research-panel pop-in" aria-live="polite">
                <div className="timeline">
                  {STEPS.map((s, idx) => (
                    <div
                      key={s}
                      className={`t-step ${idx < stepIdx ? 'done' : idx === stepIdx ? 'active' : ''}`}
                    >
                      <span className="t-dot">
                        {idx < stepIdx ? (
                          <CheckIcon size={11} />
                        ) : idx === stepIdx ? (
                          <span className="spinner" />
                        ) : (
                          <span className="t-idle" />
                        )}
                      </span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
                <div className="skeleton" aria-hidden="true">
                  <span />
                  <span />
                  <span className="short" />
                </div>
              </div>
            )}

            {error && <div className="error-banner pop-in" role="alert">{error}</div>}

            {showRelated && (
              <section className="related-section fade-up" aria-label="Related follow-ups">
                <div className="section-label">
                  <span>Related</span>
                </div>
                <div className="rel-list">
                  {FOLLOW_UPS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      className="rel-row"
                      onClick={() => ask(`${f} (about: "${lastUserQ()}")`)}
                    >
                      <span>{f}</span>
                      <PlusIcon size={14} />
                    </button>
                  ))}
                </div>
              </section>
            )}

            <div ref={bottomRef} className="thread-anchor" />
          </main>
        )}
      </div>

      {hasThread && (
        <div className="dock-wrap">
          <div className="dock-inner">{renderComposer('dock')}</div>
        </div>
      )}

      {!hasThread && (
        <footer className="site-footer">
          <LockIcon size={12} />
          <span>Browser-only API key · Always verify cited sources</span>
        </footer>
      )}
    </div>
  )
}
