import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BrainCircuit,
  Laugh,
  MessageCircleQuestion,
  Sparkles,
  Zap,
} from 'lucide-react'
import ChatbotAvatar from '../components/ChatbotAvatar'
import { personalities } from '../data/personalities'
import { useLanguage } from '../hooks/useLanguage'

const featureIcons = [BrainCircuit, Zap, Laugh]

export default function Home() {
  const { text: ui } = useLanguage()

  return (
    <main className="relative overflow-hidden">
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
            <Sparkles className="h-3.5 w-3.5" />
            {ui.home.badge}
          </span>

          <h1 className="glow-text mt-6 text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
            <span dir="ltr">
              CHAT<span className="text-fuchsia-400">'</span>FOU
            </span>
            <span className="ms-3 text-4xl sm:text-5xl">🤖</span>
          </h1>

          <p className="mt-5 text-xl font-semibold text-fuchsia-200 sm:text-2xl">
            {ui.home.slogan}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {ui.home.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/chat"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-fuchsia-900/40 transition hover:scale-[1.03]"
            >
              {ui.home.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
            >
              {ui.home.secondary}
            </Link>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
            {ui.home.features.map((feature, index) => {
              const Icon = featureIcons[index] ?? Sparkles

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <Icon className="h-5 w-5 text-fuchsia-300" />
                  <p className="mt-2 text-sm font-semibold text-white">
                    {feature.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {feature.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="glass relative rounded-[36px] p-6 sm:p-8">
          <div className="flex justify-center">
            <ChatbotAvatar emotion="confused" size="lg" />
          </div>

          <div className="mt-6 space-y-3">
            {ui.home.demo.map((message, index) => (
              <div
                key={index}
                className={`rounded-2xl border px-4 py-3 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'ms-8 border-sky-400/25 bg-sky-500/10 text-sky-100'
                    : 'me-4 border-white/10 bg-white/[0.06] text-slate-100'
                }`}
              >
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  {message.role === 'user'
                    ? ui.common.curiousHuman
                    : "CHAT'FOU"}
                </span>
                {message.text}
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            <MessageCircleQuestion className="h-4 w-4 text-fuchsia-300" />
            {ui.home.note}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
            {ui.home.ways}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            {ui.home.choose}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {personalities.map((personality) => {
            const localized =
              ui.personalities[personality.id] ?? ui.personalities.philosopher

            return (
              <Link
                key={personality.id}
                to={`/chat?mode=${personality.id}`}
                className="glass group rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/40"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${personality.gradient} text-xl shadow-lg`}
                >
                  {personality.emoji}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">
                  {localized.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {localized.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-fuchsia-300 opacity-0 transition group-hover:opacity-100">
                  {ui.common.tryMode} <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </main>
  )
}
