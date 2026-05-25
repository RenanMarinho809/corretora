import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Suspense, lazy, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Keyboard, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import {
  FaArrowRight,
  FaBolt,
  FaBriefcase,
  FaCircleCheck,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaPhone,
  FaScaleBalanced,
  FaStar,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6'
import { company, featuredProperties, reviews } from './content'

const HeroSceneLazy = lazy(() => import('./HeroScene'))

function waLink(message: string) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${company.phoneDigitsBR}?text=${text}`
}

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ')
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  )
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/70">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-white/70 sm:text-lg">
        {subtitle}
      </p>
    </div>
  )
}

function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-ink"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative">
        <motion.div
          className="mx-auto h-20 w-20 rounded-3xl border border-white/10 bg-white/5 shadow-glow"
          initial={{ scale: 0.9, rotate: -6 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute -inset-10 rounded-full bg-gradient-to-r from-gold/30 via-white/10 to-transparent blur-2xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
        />
        <div className="mt-6 text-center">
          <div className="font-display text-xl text-white">{company.name}</div>
          <div className="mt-1 text-sm text-white/60">Carregando experiência…</div>
        </div>
      </div>
    </motion.div>
  )
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md sm:px-5">
          <a href="#topo" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold/30 to-white/5 ring-1 ring-white/10">
              <FaBriefcase className="text-gold" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold text-white">{company.name}</div>
              <div className="text-xs text-white/60">{company.type}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-sm text-white/75 md:flex">
            <a className="hover:text-white" href="#sobre">
              Sobre
            </a>
            <a className="hover:text-white" href="#imoveis">
              Imóveis
            </a>
            <a className="hover:text-white" href="#diferenciais">
              Diferenciais
            </a>
            <a className="hover:text-white" href="#avaliacoes">
              Avaliações
            </a>
            <a className="hover:text-white" href="#contato">
              Contato
            </a>
          </nav>

          <a
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2 text-sm font-semibold text-ink shadow-glow transition hover:brightness-110"
            href={waLink('Olá! Vim pelo site e gostaria de falar sobre imóveis em Campina Grande.')}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="topo" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-80">
          <Suspense fallback={<div className="h-full w-full bg-ink" />}>
            <HeroSceneLazy reducedMotion={Boolean(reducedMotion)} />
          </Suspense>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/75 to-ink" />
        <div className="absolute -top-24 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/70 backdrop-blur-md">
                <span className="inline-flex items-center gap-1 text-white">
                  <FaStar className="text-gold" />
                  {company.rating.toFixed(1)}
                </span>
                <span className="text-white/40">•</span>
                <span>{company.ratingCount} avaliações</span>
                <span className="text-white/40">•</span>
                <span className="inline-flex items-center gap-2">
                  <FaLocationDot className="text-white/60" />
                  {company.extraLocation}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="mt-6">
              <h1 className="font-display text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
                {company.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                Transformando sonhos em lares reais.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#imoveis"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-glow transition hover:brightness-110"
              >
                Ver Imóveis
                <FaArrowRight />
              </a>
              <a
                href={waLink(
                  'Olá, Lucas! Quero ver opções de imóveis e entender as melhores oportunidades em Campina Grande.',
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
              >
                <FaWhatsapp className="text-gold" />
                Falar no WhatsApp
              </a>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2">
              <Pill>Atendimento premium</Pill>
              <Pill>Campina Grande - PB</Pill>
              <Pill>Negociação segura</Pill>
              <Pill>Resposta rápida</Pill>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-glow">
              <div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative">
                <div className="text-sm text-white/60">Status</div>
                <div className="mt-1 text-lg font-semibold text-white">{company.status}</div>
                <div className="mt-6 grid gap-3">
                  <a
                    href={`tel:+${company.phoneDigitsBR}`}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white transition hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                        <FaPhone className="text-gold" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{company.phoneDisplay}</div>
                        <div className="text-xs text-white/60">Toque para ligar</div>
                      </div>
                    </div>
                    <FaArrowRight className="text-white/40" />
                  </a>

                  <a
                    href={waLink('Olá! Vim pelo site e quero falar sobre um imóvel em destaque.')}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-gold px-4 py-4 text-ink shadow-glow transition hover:brightness-110"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-black/10">
                        <FaWhatsapp />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">WhatsApp</div>
                        <div className="text-xs opacity-80">Atendimento rápido</div>
                      </div>
                    </div>
                    <FaArrowRight className="opacity-70" />
                  </a>
                </div>

                <div className="mt-6 text-xs text-white/60">
                  Endereço: {company.address}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="sobre" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Sobre"
            title="Autoridade, confiança e estratégia"
            subtitle="Atendimento personalizado para encontrar o imóvel ideal com segurança jurídica, negociação inteligente e suporte total."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal className="glass rounded-3xl p-7 shadow-glow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-white/60">Avaliação</div>
                <div className="mt-2 flex items-center gap-2 text-2xl font-semibold text-white">
                  <FaStar className="text-gold" />
                  {company.rating.toFixed(1)}
                </div>
                <div className="mt-1 text-sm text-white/70">
                  Baseado em {company.ratingCount} avaliações
                </div>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                <FaCircleCheck className="text-gold" />
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Reputação construída com transparência, comunicação clara e foco em resultado.
            </p>
          </Reveal>

          <Reveal className="glass rounded-3xl p-7 shadow-glow" delay={0.05}>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <FaLocationDot className="text-gold" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">
              Especialista em Campina Grande
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Curadoria de imóveis com foco em localização, valorização e qualidade de vida.
            </p>
          </Reveal>

          <Reveal className="glass rounded-3xl p-7 shadow-glow" delay={0.1}>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <FaBolt className="text-gold" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">Agilidade na negociação</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Processo objetivo: visitas, proposta, documentação e fechamento com rapidez e tranquilidade.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section id="imoveis" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Imóveis em destaque"
            title="Curadoria premium para você"
            subtitle="Seleção de oportunidades com alto potencial, excelente localização e condições especiais."
          />
        </Reveal>

        <Reveal className="mt-12" delay={0.05}>
          <Swiper
            modules={[Pagination, Autoplay, Keyboard]}
            pagination={{ clickable: true }}
            keyboard={{ enabled: true }}
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            spaceBetween={18}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {featuredProperties.map((p) => (
              <SwiperSlide key={p.id}>
                <article className="glass group overflow-hidden rounded-3xl shadow-glow">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/55">
                      {p.location}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {p.title}
                    </h3>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="text-lg font-semibold text-gold">{p.price}</div>
                      <a
                        href={waLink(
                          `Olá, Lucas! Gostaria de mais informações sobre: ${p.title} (${p.location}).`,
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        Ver mais
                        <FaArrowRight className="text-white/50" />
                      </a>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  )
}

function Differentials() {
  const items = useMemo(
    () => [
      {
        icon: FaCircleCheck,
        title: 'Atendimento personalizado',
        text: 'Entendimento do seu perfil e curadoria assertiva, sem perder tempo com opções fora do seu objetivo.',
      },
      {
        icon: FaLocationDot,
        title: 'Especialista na região',
        text: 'Campina Grande na ponta dos dedos: bairros, valorização e melhores oportunidades.',
      },
      {
        icon: FaBolt,
        title: 'Rapidez na negociação',
        text: 'Estratégia e condução para acelerar visitas, propostas e fechamento, com clareza em cada etapa.',
      },
      {
        icon: FaScaleBalanced,
        title: 'Segurança jurídica',
        text: 'Orientação de documentação e checagens essenciais para um negócio tranquilo e sem surpresas.',
      },
    ],
    [],
  )

  return (
    <section id="diferenciais" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Diferenciais"
            title="Uma jornada simples até a chave"
            subtitle="Experiência moderna: estética premium, processos eficientes e foco em confiança."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                className="glass rounded-3xl p-7 shadow-glow"
                delay={idx * 0.05}
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <Icon className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="avaliacoes" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Avaliações"
            title="5 estrelas em confiança"
            subtitle={`Nota ${company.rating.toFixed(1)} com ${company.ratingCount} avaliações. Depoimentos realistas para ilustrar a experiência.`}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviews.map((r, idx) => (
            <Reveal
              key={r.id}
              className="glass rounded-3xl p-7 shadow-glow"
              delay={idx * 0.04}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-white">{r.name}</div>
                  <div className="text-xs text-white/60">{r.place}</div>
                </div>
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const mapSrc =
    'https://www.google.com/maps?q=R.%20Quebra%20Quilos%20-%20Centro,%20Campina%20Grande%20-%20PB,%2058400-208&output=embed'

  return (
    <section id="contato" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Contato"
            title="Vamos conversar sobre seu próximo imóvel?"
            subtitle="Atendimento rápido por WhatsApp, telefone clicável e localização integrada no mapa."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="glass rounded-3xl p-7 shadow-glow">
            <div className="text-sm text-white/60">Telefone</div>
            <a
              href={`tel:+${company.phoneDigitsBR}`}
              className="mt-2 inline-flex items-center gap-3 text-lg font-semibold text-white hover:text-gold"
            >
              <FaPhone className="text-gold" />
              {company.phoneDisplay}
            </a>

            <div className="mt-6 text-sm text-white/60">WhatsApp</div>
            <a
              href={waLink('Olá! Quero atendimento para encontrar um imóvel ideal.')}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-3 text-lg font-semibold text-white hover:text-gold"
            >
              <FaWhatsapp className="text-gold" />
              {company.phoneDigitsLocal}
            </a>

            <div className="mt-6 text-sm text-white/60">Endereço</div>
            <div className="mt-2 flex items-start gap-3 text-sm text-white/75">
              <FaLocationDot className="mt-0.5 text-gold" />
              <div>
                <div>{company.address}</div>
                <div className="mt-1 text-xs text-white/55">{company.status}</div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#imoveis"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink shadow-glow transition hover:brightness-110"
              >
                Ver Imóveis
                <FaArrowRight />
              </a>
              <a
                href={waLink(
                  'Olá, Lucas! Vim pelo site e quero falar sobre imóveis em Campina Grande.',
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-ink shadow-glow transition hover:brightness-110"
              >
                <FaWhatsapp />
                Chamar no WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal className="glass overflow-hidden rounded-3xl shadow-glow" delay={0.05}>
            <iframe
              title="Mapa - Lucas Menezes Corretor Imobiliário"
              src={mapSrc}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const social = [
    { label: 'Instagram', href: '#', icon: FaInstagram },
    { label: 'Facebook', href: '#', icon: FaFacebookF },
    { label: 'X', href: '#', icon: FaXTwitter },
  ]

  const links = [
    { label: 'Topo', href: '#topo' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Imóveis', href: '#imoveis' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contato', href: '#contato' },
  ]

  return (
    <footer className="border-t border-white/10 bg-ink/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="font-display text-xl text-white">{company.name}</div>
            <div className="mt-2 text-sm text-white/65">{company.type}</div>
            <div className="mt-4 text-sm text-white/65">{company.address}</div>
            <a
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:brightness-110"
              href={waLink('Olá! Vim pelo site e quero falar sobre imóveis.')}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
              Atendimento via WhatsApp
            </a>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Links rápidos</div>
            <ul className="mt-4 grid gap-2 text-sm text-white/70">
              {links.map((l) => (
                <li key={l.href}>
                  <a className="hover:text-white" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Redes sociais</div>
            <div className="mt-4 flex items-center gap-3">
              {social.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
            <div className="mt-6 text-xs text-white/50">
              © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppFloating() {
  return (
    <a
      href={waLink('Olá! Vim pelo site e gostaria de atendimento.')}
      target="_blank"
      rel="noreferrer"
      className={classNames(
        'fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-ink shadow-glow transition hover:brightness-110',
        'focus-visible:outline-none',
      )}
      aria-label="Falar no WhatsApp"
    >
      <FaWhatsapp className="text-2xl" />
    </a>
  )
}

export default function Site() {
  const reducedMotion = useReducedMotion()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), reducedMotion ? 250 : 900)
    return () => window.clearTimeout(t)
  }, [reducedMotion])

  return (
    <div className="min-h-screen bg-ink text-white">
      <AnimatePresence>{loading ? <LoadingScreen /> : null}</AnimatePresence>

      <Header />
      <main>
        <Hero />
        <About />
        <Featured />
        <Differentials />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  )
}
