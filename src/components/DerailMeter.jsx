import { useLanguage } from '../hooks/useLanguage'

export default function DerailMeter({ value }) {
  const level = Math.max(0, Math.min(100, Math.round(value)))
  const { text: ui } = useLanguage()
  const labels = ui.chat.derailLabels
  const label =
    level < 30
      ? labels[0]
      : level < 60
        ? labels[1]
        : level < 85
          ? labels[2]
          : labels[3]

  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            {ui.chat.derail}
          </p>
          <p className="text-xs text-slate-300">{label}</p>
        </div>
        <span className="dir-ltr font-mono text-sm font-bold text-fuchsia-300">
          {level}%
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500 transition-all duration-700 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}
