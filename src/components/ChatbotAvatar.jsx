import { useId } from 'react'
import { getEmotion } from '../data/emotions'
import { useLanguage } from '../hooks/useLanguage'

const sizeClasses = {
  sm: 'h-16 w-16',
  md: 'h-24 w-24',
  lg: 'h-40 w-40',
}

const faceParts = {
  happy: {
    eyes: (
      <>
        <path d="M66 98 Q78 86 90 98" />
        <path d="M110 98 Q122 86 134 98" />
      </>
    ),
    mouth: <path d="M84 118 Q100 134 116 118" />,
    extra: <text x="150" y="92" className="fill-fuchsia-300 text-[13px]">!</text>,
  },
  angry: {
    eyes: (
      <>
        <path d="M66 91 L89 101" />
        <path d="M134 91 L111 101" />
      </>
    ),
    mouth: <path d="M86 126 Q100 113 114 126" />,
    extra: <path d="M62 75 L74 69 M126 69 L138 75" />,
  },
  confused: {
    eyes: (
      <>
        <circle cx="76" cy="98" r="7" />
        <path d="M108 98 C108 87 126 87 126 98 C126 109 108 109 108 98 C108 92 119 92 119 98" />
      </>
    ),
    mouth: <path d="M85 121 L94 116 L103 123 L112 116 L117 121" />,
    extra: <text x="146" y="80" className="fill-sky-300 text-[16px]">?</text>,
  },
  sleepy: {
    eyes: (
      <>
        <path d="M67 98 L88 98" />
        <path d="M112 98 L133 98" />
      </>
    ),
    mouth: <path d="M90 122 Q100 126 110 122" />,
    extra: <text x="142" y="86" className="fill-slate-300 text-[14px]">z z</text>,
  },
  surprised: {
    eyes: (
      <>
        <circle cx="76" cy="97" r="11" />
        <circle cx="124" cy="97" r="11" />
      </>
    ),
    mouth: <ellipse cx="100" cy="122" rx="10" ry="12" />,
    extra: <path d="M100 62 L100 52" />,
  },
  laughing: {
    eyes: (
      <>
        <path d="M66 96 Q78 84 90 96" />
        <path d="M110 96 Q122 84 134 96" />
      </>
    ),
    mouth: <path d="M80 114 Q100 142 120 114 Z" />,
    extra: <text x="148" y="114" className="fill-pink-300 text-[15px]">ha</text>,
  },
}

export default function ChatbotAvatar({
  emotion = 'confused',
  size = 'md',
  effect = null,
  className = '',
}) {
  const rawId = useId()
  const gradientId = `chatfou-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`
  const mood = getEmotion(emotion)
  const { text: ui } = useLanguage()
  const face = faceParts[mood.id] ?? faceParts.confused
  const effectClass = effect ? `avatar-${effect}` : ''

  return (
    <div
      role="img"
      aria-label={`${ui.common.professor} - ${ui.emotions[mood.id]?.label ?? mood.label}`}
      className={`${sizeClasses[size] ?? sizeClasses.md} ${effectClass} ${className}`}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-2xl">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="48%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <radialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f0abfc" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="100" cy="100" r="90" fill={`url(#${gradientId}-glow)`} />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#ffffff" strokeOpacity="0.12" />

        <path d="M100 46 L100 28" stroke="#e9d5ff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="24" r="8" fill="#f472b6" className="animate-pulse" />

        <rect x="28" y="86" width="18" height="34" rx="9" fill="#7c3aed" />
        <rect x="154" y="86" width="18" height="34" rx="9" fill="#db2777" />

        <rect
          x="36"
          y="44"
          width="128"
          height="116"
          rx="38"
          fill={`url(#${gradientId})`}
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="2"
        />

        <rect x="52" y="70" width="96" height="64" rx="26" fill="#10091f" fillOpacity="0.9" />

        <g
          stroke="#f5d0fe"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {face.eyes}
          {face.mouth}
          {face.extra}
        </g>

        {mood.id === 'surprised' && (
          <g fill="#f5d0fe">
            <circle cx="76" cy="97" r="3" />
            <circle cx="124" cy="97" r="3" />
          </g>
        )}

        {mood.id === 'laughing' && <path d="M91 128 Q100 136 109 128" fill="#fb7185" stroke="none" />}

        <rect x="66" y="140" width="68" height="14" rx="7" fill="#05030a" fillOpacity="0.65" />
        <text
          x="100"
          y="151"
          textAnchor="middle"
          className="fill-fuchsia-200 text-[8px] font-semibold tracking-[0.14em]"
        >
          PhD IN NONSENSE
        </text>
      </svg>
    </div>
  )
}
