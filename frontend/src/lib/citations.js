export const CITE_PREFIX = '#lumina-cite-'

/**
 * Convert inline citation markers like [1], [2][4], or [1, 3] into internal
 * markdown anchor links so ReactMarkdown can render interactive citation pills.
 * Leaves fenced code blocks, inline code spans, markdown links, and reference
 * definitions untouched.
 */
export function injectCitations(markdown) {
  if (!markdown) return ''
  // Split out fenced code blocks and inline code so we never rewrite code.
  const segments = markdown.split(/(```[\s\S]*?```|`[^`\n]*`)/g)
  return segments
    .map((segment, idx) => {
      if (idx % 2 === 1) return segment
      return segment.replace(
        /\[(\d{1,2}(?:\s*,\s*\d{1,2})*)\](?![(:])/g,
        (match, group, offset, str) => {
          const prev = offset > 0 ? str[offset - 1] : ''
          if (prev && /[A-Za-z0-9_!]/.test(prev)) return match
          const nums = group
            .split(',')
            .map((n) => n.trim())
            .filter(Boolean)
          if (!nums.length) return match
          return nums.map((n) => `[${n}](${CITE_PREFIX}${n})`).join(' ')
        }
      )
    })
    .join('')
}

export const MODEL_META = {
  'openai/gpt-4o-mini': {
    label: 'GPT-4o mini',
    note: 'Fast · Vision',
    vision: true,
  },
  'google/gemini-2.5-flash': {
    label: 'Gemini 2.5 Flash',
    note: 'Balanced research',
    vision: false,
  },
  'anthropic/claude-3.5-sonnet': {
    label: 'Claude 3.5 Sonnet',
    note: 'Editorial clarity',
    vision: false,
  },
  'meta-llama/llama-3.1-8b-instruct': {
    label: 'Llama 3.1 8B',
    note: 'Lightweight open',
    vision: false,
  },
  'cognitivecomputations/dolphin-mistral-24b-venice-edition': {
    label: 'Dolphin Mistral 24B',
    note: 'Venice Edition · Open',
    vision: false,
  },
  'gemini-3.6-flash': {
    label: 'Gemini 3.6 Flash',
    note: 'Direct API',
    vision: false,
  },
}

export function getModelLabel(modelId) {
  if (!modelId) return 'Custom model'
  if (MODEL_META[modelId]) return MODEL_META[modelId].label
  const parts = modelId.split('/')
  return parts[parts.length - 1] || modelId
}
