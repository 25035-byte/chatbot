import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Cpu,
  Database,
  Palette,
  Sparkles,
  Target,
  Trophy,
  UserRound,
} from 'lucide-react'
import ChatbotAvatar from '../components/ChatbotAvatar'
import { useLanguage } from '../hooks/useLanguage'

const pillarIcons = [Target, Sparkles, Trophy]
const stackIcons = [Cpu, Palette, Database]

export default function About() {
  const { text: ui } = useLanguage()

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="orb orb-three" />

      <section className="relative grid gap-10 lg:grid-cols-[1fr_320px] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
            {ui.about.badge}
          </span>
          <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl">
            {ui.about.titleA}{' '}
            <span className="text-fuchsia-300">{ui.about.titleB}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            {ui.about.intro}
          </p>
          <Link
            to="/chat"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-fuchsia-900/40 transition hover:scale-[1.03]"
          >
            {ui.about.cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="glass relative flex flex-col items-center rounded-[32px] p-7 text-center">
          <ChatbotAvatar emotion="laughing" size="lg" />
          <p className="mt-4 text-lg font-bold text-white dir-ltr">
            {ui.about.professor}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {ui.about.professorNote}
          </p>
        </div>
      </section>

      <section className="relative mt-16 grid gap-4 md:grid-cols-3">
        {ui.about.pillars.map((pillar, index) => {
          const Icon = pillarIcons[index] ?? Sparkles

          return (
            <article key={pillar.title} className="glass rounded-3xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-300">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-white">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {pillar.text}
              </p>
            </article>
          )
        })}
      </section>

      <section className="relative mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">{ui.about.how}</h2>
          <ol className="mt-6 space-y-5">
            {ui.about.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-slate-300">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white">{ui.about.team}</h2>
            <div className="mt-4 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                <UserRound className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold text-white">Ahmed</p>
                <p className="text-xs text-slate-400">{ui.about.teamRole}</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white">{ui.about.built}</h2>
            <div className="mt-4 space-y-4">
              {ui.about.stack.map((item, index) => {
                const Icon = stackIcons[index] ?? Sparkles

                return (
                  <div key={item.name} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-fuchsia-300" />
                    <div>
                      <p className="text-sm font-semibold text-white dir-ltr">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
