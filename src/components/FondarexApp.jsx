import { useState, useRef, useEffect } from 'react'
import {
  Shovel, Hammer, BrickWall, Phone, Mail, MapPin, ArrowRight, ArrowUpRight, ShieldCheck,
  Clock, HardHat, Ruler, Truck, CheckCircle2, Plus, Minus, Menu, X, Recycle, FileCheck2,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Données                                                            */
/* ------------------------------------------------------------------ */

const BRAND = 'FONDAREX'
const PHONE = '01 00 00 00 00'
const EMAIL = 'contact@votre-domaine.fr'

const services = [
  {
    id: 'terrassement',
    num: '01',
    icon: Shovel,
    title: 'Terrassement',
    tagline: 'Préparer un terrain sain, stable et prêt à bâtir.',
    text: "Avant chaque construction, le sol doit être maîtrisé. Nous réalisons l'étude d'implantation, les fouilles et l'évacuation des terres avec un parc d'engins adapté à chaque accès.",
    items: ['Décapage et nivellement', 'Fouilles en rigole et en pleine masse', 'Tranchées et VRD', 'Drainage périphérique', 'Évacuation et recyclage des terres', 'Plateformes et accès chantier'],
  },
  {
    id: 'demolition',
    num: '02',
    icon: Hammer,
    title: 'Démolition',
    tagline: 'Déconstruire proprement, sans explosifs, en toute sécurité.',
    text: "Démolition totale ou partielle, mécanique ou manuelle : nous déconstruisons de façon maîtrisée, avec tri des déchets à la source et respect du voisinage.",
    items: ['Démolition totale ou partielle', 'Ouverture de murs porteurs', 'Curage intérieur', 'Sciage et carottage béton', 'Tri et valorisation des gravats', 'Sans explosifs, faibles nuisances'],
  },
  {
    id: 'maconnerie',
    num: '03',
    icon: BrickWall,
    title: 'Maçonnerie & béton armé',
    tagline: 'Des fondations aux murs porteurs, une structure qui dure.',
    text: "Fondations, dallages, élévations, poteaux et poutres : nos maçons coffreurs-bancheurs réalisent la structure de votre bâtiment selon les règles de l'art et les calculs de l'ingénieur.",
    items: ['Fondations et semelles', 'Dalles et dallages béton', 'Murs en parpaing, brique, pierre', 'Poteaux, poutres, linteaux', 'Murs de soutènement', 'Extensions et surélévations'],
  },
]

const steps = [
  { icon: Phone, title: 'Premier contact', text: 'Vous nous décrivez votre projet par téléphone ou via le formulaire.' },
  { icon: Ruler, title: 'Visite & métré', text: 'Un chef de chantier se déplace pour mesurer, sonder et conseiller.' },
  { icon: FileCheck2, title: 'Devis détaillé', text: 'Un chiffrage clair, poste par poste, envoyé sous 48 h.' },
  { icon: HardHat, title: 'Chantier', text: 'Planning tenu, chantier sécurisé et propre, point hebdomadaire.' },
  { icon: CheckCircle2, title: 'Réception', text: 'Visite de fin de travaux, levée des réserves, garantie décennale.' },
]

const projects = [
  { cat: 'terrassement', art: 'excavation', title: 'Fouilles de maison individuelle', place: 'Secteur Nord', meta: '420 m³ de déblais' },
  { cat: 'maconnerie', art: 'concrete', title: 'Dalle et fondations de garage', place: 'Centre-ville', meta: '85 m² de dalle' },
  { cat: 'demolition', art: 'demolition', title: 'Démolition d’un hangar agricole', place: 'Zone rurale', meta: '92 % des déchets valorisés' },
  { cat: 'maconnerie', art: 'bricks', title: 'Extension en parpaing', place: 'Quartier résidentiel', meta: '+35 m² habitables' },
  { cat: 'terrassement', art: 'drainage', title: 'Drainage et VRD', place: 'Lotissement', meta: '120 ml de tranchées' },
  { cat: 'demolition', art: 'wall', title: 'Ouverture de mur porteur', place: 'Maison de ville', meta: 'IPN posé en 2 jours' },
]

const commitments = [
  { icon: ShieldCheck, title: 'Garantie décennale', text: 'Tous nos ouvrages sont couverts. Attestation fournie avec le devis.' },
  { icon: Clock, title: 'Devis sous 48 h', text: 'Après visite, un chiffrage détaillé et sans surprise.' },
  { icon: Recycle, title: 'Déchets valorisés', text: 'Tri à la source et filières de recyclage agréées.' },
  { icon: Truck, title: 'Matériel en propre', text: 'Pelles, mini-pelles, camions : pas de dépendance aux loueurs.' },
]

const faqs = [
  { q: 'Intervenez-vous pour les particuliers comme pour les professionnels ?', a: 'Oui. Nous travaillons pour des particuliers (maison, extension, garage) comme pour des promoteurs, architectes et collectivités.' },
  { q: 'Faut-il une autorisation pour démolir ?', a: 'Selon la commune et le bâtiment, un permis de démolir peut être exigé. Nous vous indiquons les démarches lors de la visite et pouvons vous accompagner.' },
  { q: 'Que deviennent les terres et gravats ?', a: 'Les terres saines sont réutilisées ou évacuées vers des sites agréés. Les gravats sont triés (béton, métaux, bois) pour être recyclés.' },
  { q: 'Peut-on ouvrir un mur porteur sans risque ?', a: 'Oui, avec une étude préalable : nous posons un étaiement, puis un linteau ou une poutre (IPN, béton) dimensionné par le calcul.' },
  { q: 'Quels sont vos délais d’intervention ?', a: 'La visite a lieu généralement sous une semaine. Le démarrage du chantier dépend de la saison et des autorisations, nous vous le précisons dans le devis.' },
]

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, y = 28, className = '' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, { rootMargin: '0px 0px -80px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : `translateY(${y}px)`,
        transition: `opacity .7s cubic-bezier(.22,1,.36,1) ${delay}s, transform .7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

function Eyebrow({ children, light = false }) {
  return (
    <div className={`flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase ${light ? 'text-sun' : 'text-safety-2'}`}>
      <span className="inline-block w-8 h-[3px] bg-current" />
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Illustrations (SVG, sans photo)                                    */
/* ------------------------------------------------------------------ */

function HeroArt() {
  return (
    <svg viewBox="0 0 520 460" className="w-full h-auto" aria-hidden="true">
      {/* sol */}
      <rect x="0" y="380" width="520" height="80" fill="#2a2f39" />
      <rect x="0" y="380" width="520" height="6" fill="#f97316" />
      {/* fouille */}
      <path d="M40 386 L80 440 L260 440 L300 386 Z" fill="#1f232b" />
      <path d="M80 440 L260 440" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 6" />
      {/* bâtiment en cours */}
      <g>
        <rect x="300" y="250" width="170" height="130" fill="#d8d3cb" />
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}-${c}`} x={300 + c * 34 + (r % 2 ? 17 : 0)} y={250 + r * 22} width="32" height="20"
            fill={(r + c) % 3 === 0 ? '#c9c2b8' : '#e9e6e1'} stroke="#b9b1a6" strokeWidth="1" />
        )))}
        <rect x="300" y="236" width="170" height="14" fill="#9ca3af" />
        {/* poteaux béton + armatures */}
        {[310, 380, 450].map((x) => (
          <g key={x}>
            <rect x={x} y="140" width="14" height="96" fill="#9ca3af" />
            <line x1={x + 4} y1="110" x2={x + 4} y2="140" stroke="#f97316" strokeWidth="2" />
            <line x1={x + 10} y1="110" x2={x + 10} y2="140" stroke="#f97316" strokeWidth="2" />
          </g>
        ))}
      </g>
      {/* grue */}
      <g stroke="#fbbf24" strokeWidth="3" fill="none">
        <line x1="200" y1="380" x2="200" y2="60" />
        <line x1="214" y1="380" x2="214" y2="60" />
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={i} x1="200" y1={380 - i * 20} x2="214" y2={360 - i * 20} />
        ))}
        <line x1="120" y1="60" x2="500" y2="60" />
        <line x1="120" y1="74" x2="500" y2="74" />
        {Array.from({ length: 19 }).map((_, i) => (
          <line key={`j${i}`} x1={120 + i * 20} y1="74" x2={140 + i * 20} y2="60" />
        ))}
        <line x1="207" y1="20" x2="120" y2="60" />
        <line x1="207" y1="20" x2="500" y2="60" />
      </g>
      <rect x="120" y="62" width="34" height="26" fill="#2a2f39" />
      <line x1="430" y1="74" x2="430" y2="160" stroke="#e5e7eb" strokeWidth="1.5" />
      {/* charge : poutre béton */}
      <rect x="395" y="160" width="70" height="14" fill="#9ca3af" />
      <g className="float-y">
        <circle cx="430" cy="160" r="3" fill="#e5e7eb" />
      </g>
      {/* pelleteuse */}
      <g transform="translate(40 318)">
        <rect x="0" y="40" width="96" height="18" rx="9" fill="#2a2f39" />
        {[12, 36, 60, 84].map((x) => <circle key={x} cx={x} cy="49" r="6" fill="#16181d" />)}
        <rect x="10" y="6" width="70" height="34" fill="#f97316" />
        <rect x="46" y="12" width="26" height="20" fill="#16181d" opacity="0.6" />
        <path d="M76 14 L150 -18 L160 -8 L92 26 Z" fill="#fbbf24" />
        <path d="M150 -18 L178 40 L168 46 L146 0 Z" fill="#fbbf24" />
        <path d="M168 40 l22 4 l-6 18 l-24 -8 z" fill="#ea580c" />
      </g>
      {/* cotes de plan */}
      <g stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none">
        <line x1="300" y1="400" x2="470" y2="400" />
        <line x1="300" y1="394" x2="300" y2="406" />
        <line x1="470" y1="394" x2="470" y2="406" />
      </g>
      <text x="385" y="420" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.55)" fontFamily="Inter">12,40 m</text>
    </svg>
  )
}

function ProjectArt({ kind }) {
  const common = { viewBox: '0 0 400 260', className: 'w-full h-full', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true }
  switch (kind) {
    case 'excavation':
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#2a2f39" />
          <rect y="90" width="400" height="40" fill="#8b6b4a" />
          <rect y="130" width="400" height="50" fill="#6f5338" />
          <rect y="180" width="400" height="80" fill="#5a4230" />
          <path d="M70 90 L110 210 L290 210 L330 90 Z" fill="#1f232b" />
          <path d="M110 210 L290 210" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
          <path d="M300 60 l40 -30 l12 10 l-38 34 z" fill="#fbbf24" />
          <rect x="320" y="60" width="60" height="30" fill="#f97316" />
        </svg>
      )
    case 'concrete':
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#d8d3cb" />
          <rect x="40" y="150" width="320" height="60" fill="#9ca3af" />
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={i} x1={50 + i * 21} y1="100" x2={50 + i * 21} y2="150" stroke="#ea580c" strokeWidth="3" />
          ))}
          {[110, 125, 140].map((y) => <line key={y} x1="40" y1={y} x2="360" y2={y} stroke="#ea580c" strokeWidth="2" />)}
          <rect x="30" y="140" width="10" height="80" fill="#a16207" />
          <rect x="360" y="140" width="10" height="80" fill="#a16207" />
        </svg>
      )
    case 'demolition':
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#1f232b" />
          <path d="M60 220 L60 90 L150 60 L240 90 L240 140 L200 150 L215 180 L180 220 Z" fill="#6b7280" />
          <path d="M240 140 L260 150 L250 175 L215 180" fill="#4b5563" />
          {[[270, 205], [300, 215], [330, 200], [285, 225], [320, 228], [350, 220]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="22" height="14" transform={`rotate(${i * 23} ${x} ${y})`} fill={i % 2 ? '#9ca3af' : '#6b7280'} />
          ))}
          <rect x="0" y="228" width="400" height="32" fill="#2a2f39" />
          <circle cx="330" cy="70" r="26" fill="#f97316" opacity="0.9" />
        </svg>
      )
    case 'bricks':
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#e9e6e1" />
          {Array.from({ length: 9 }).map((_, r) => Array.from({ length: 9 }).map((_, c) => (
            <rect key={`${r}-${c}`} x={c * 48 - (r % 2 ? 24 : 0)} y={20 + r * 26} width="46" height="24"
              fill={(r * 7 + c * 3) % 5 === 0 ? '#c9c2b8' : '#d8d3cb'} stroke="#b9b1a6" />
          )))}
          <rect x="150" y="100" width="100" height="160" fill="#16181d" />
          <rect x="140" y="88" width="120" height="14" fill="#9ca3af" />
        </svg>
      )
    case 'drainage':
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#5a4230" />
          <rect width="400" height="90" fill="#8b6b4a" />
          <path d="M0 150 Q100 120 200 150 T400 150" stroke="#fbbf24" strokeWidth="18" fill="none" />
          <path d="M0 150 Q100 120 200 150 T400 150" stroke="#16181d" strokeWidth="2" strokeDasharray="4 10" fill="none" />
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={(i * 47) % 400} cy={170 + ((i * 13) % 60)} r="4" fill="#9ca3af" />
          ))}
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <rect width="400" height="260" fill="#d8d3cb" />
          <rect x="0" y="40" width="130" height="220" fill="#e9e6e1" />
          <rect x="270" y="40" width="130" height="220" fill="#e9e6e1" />
          <rect x="110" y="70" width="180" height="22" fill="#374151" />
          <rect x="120" y="92" width="8" height="168" fill="#f97316" />
          <rect x="272" y="92" width="8" height="168" fill="#f97316" />
        </svg>
      )
  }
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Savoir-faire', '#services'], ['Méthode', '#methode'], ['Réalisations', '#realisations'], ['FAQ', '#faq']]
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="w-8 h-8" />
          <span className="font-display font-black text-white tracking-wider text-lg">{BRAND}</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-white/70 hover:text-white transition-colors">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#devis" className="hidden sm:inline-flex items-center gap-2 bg-safety hover:bg-safety-2 text-white text-sm font-semibold px-4 py-2.5 transition-colors">
            Devis gratuit <ArrowRight size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2" aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
          <nav
            className="md:hidden overflow-hidden bg-ink border-t border-white/10">
            <div className="px-5 py-4 flex flex-col gap-3">
              {links.map(([l, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="text-white/80 py-1">{l}</a>
              ))}
              <a href="#devis" onClick={() => setOpen(false)} className="bg-safety text-white font-semibold px-4 py-3 text-center">Devis gratuit</a>
            </div>
          </nav>
        )}
    </header>
  )
}

function Hero() {
  const ref = useRef(null)
  return (
    <section id="top" ref={ref} className="relative bg-ink blueprint text-white pt-28 pb-20 overflow-hidden">
      <div className="absolute -right-24 top-24 font-display font-black text-[22vw] leading-none outline-text select-none pointer-events-none">
        BTP
      </div>
      <div className="relative max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal><Eyebrow light>Entreprise de gros œuvre</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display font-black uppercase leading-[0.92] mt-6 text-[clamp(2.8rem,7vw,5.6rem)]">
              On creuse.<br />
              On démolit.<br />
              <span className="text-safety">On bâtit</span> du solide.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 text-lg text-white/70 max-w-xl leading-relaxed">
              Terrassement, démolition sans explosifs, maçonnerie et béton armé : une seule équipe, de la première pelletée à la dernière dalle.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#devis" className="inline-flex items-center gap-2 bg-safety hover:bg-safety-2 text-white font-semibold px-7 py-4 transition-colors">
                Demander un devis <ArrowRight size={18} />
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white font-semibold px-7 py-4 transition-colors">
                <Phone size={18} /> {PHONE}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60">
              {['Garantie décennale', 'Devis sous 48 h', 'Particuliers & pros'].map((t) => (
                <span key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-sun" /> {t}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="fade-in-up">
          <HeroArt />
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Terrassement', 'Démolition', 'Maçonnerie', 'Béton armé', 'Fondations', 'VRD', 'Murs porteurs', 'Dalles']
  const row = [...words, ...words]
  return (
    <div className="bg-safety text-ink py-4 overflow-hidden border-y-4 border-ink">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="font-display font-black uppercase text-2xl tracking-wide flex items-center gap-10">
            {w} <span className="w-3 h-3 bg-ink rotate-45 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Stats() {
  const stats = [['18', 'ans d’expérience'], ['650+', 'chantiers livrés'], ['12', 'engins en propre'], ['48 h', 'pour votre devis']]
  return (
    <section className="concrete-texture">
      <div className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className="bg-concrete px-6 py-8">
            <div className="font-display font-black text-5xl text-ink">{n}</div>
            <div className="mt-2 text-sm uppercase tracking-wider text-ink/60">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-24 concrete-texture">
      <div className="max-w-7xl mx-auto px-5">
        <Reveal><Eyebrow>Notre savoir-faire</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none mt-5 max-w-3xl">
            Trois métiers, <span className="text-safety-2">un seul interlocuteur.</span>
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={0.05 * i}>
              <article id={s.id} className="group grid lg:grid-cols-12 gap-8 bg-white border border-ink/10 p-8 lg:p-10 hover:border-ink transition-colors">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="font-display font-black text-6xl text-ink/10 group-hover:text-safety transition-colors">{s.num}</span>
                    <span className="w-14 h-14 bg-ink text-sun flex items-center justify-center"><s.icon size={26} /></span>
                  </div>
                  <h3 className="font-display font-black uppercase text-3xl mt-6">{s.title}</h3>
                  <p className="mt-3 font-semibold text-safety-2">{s.tagline}</p>
                  <p className="mt-4 text-ink/70 leading-relaxed">{s.text}</p>
                </div>
                <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-ink/10 self-start">
                  {s.items.map((it) => (
                    <li key={it} className="bg-white px-5 py-4 flex items-center gap-3 text-sm font-medium">
                      <span className="w-2 h-2 bg-safety flex-shrink-0" /> {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="methode" className="bg-ink text-white py-24 relative overflow-hidden">
      <div className="hazard h-3 absolute top-0 inset-x-0" />
      <div className="max-w-7xl mx-auto px-5">
        <Reveal><Eyebrow light>Notre méthode</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none mt-5">
            Un chantier <span className="text-sun">sans mauvaise surprise.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-5 gap-6 relative">
          <div className="hidden md:block absolute top-7 left-0 right-0 h-px bg-white/15" />
          {steps.map((st, i) => (
            <Reveal key={st.title} delay={i * 0.1} className="relative">
              <div className="w-14 h-14 bg-safety text-white flex items-center justify-center relative z-10">
                <st.icon size={24} />
              </div>
              <div className="mt-5 text-xs text-white/40 font-semibold tracking-widest">ÉTAPE {String(i + 1).padStart(2, '0')}</div>
              <h3 className="font-display font-bold text-xl mt-1">{st.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{st.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('tous')
  const filters = [['tous', 'Tous'], ['terrassement', 'Terrassement'], ['demolition', 'Démolition'], ['maconnerie', 'Maçonnerie & béton']]
  const list = projects.filter((p) => filter === 'tous' || p.cat === filter)
  return (
    <section id="realisations" className="py-24 concrete-texture">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><Eyebrow>Réalisations</Eyebrow></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none mt-5">Nos derniers chantiers</h2>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-4 py-2 text-sm font-semibold border transition-colors ${filter === k ? 'bg-ink text-white border-ink' : 'border-ink/20 hover:border-ink'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p) => (
              <article key={p.title} className="fade-in-up group bg-white border border-ink/10 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-700"><ProjectArt kind={p.art} /></div>
                  <span className="absolute top-4 left-4 bg-ink text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5">
                    {filters.find(([k]) => k === p.cat)[1]}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg">{p.title}</h3>
                  <div className="mt-3 flex items-center justify-between text-sm text-ink/60">
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> {p.place}</span>
                    <span className="font-semibold text-safety-2">{p.meta}</span>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  )
}

function Commitments() {
  return (
    <section className="bg-white py-24 border-y border-ink/10">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-3 gap-12">
        <div>
          <Reveal><Eyebrow>Nos engagements</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-black uppercase text-[clamp(2rem,4vw,3rem)] leading-none mt-5">
              Du sérieux, <span className="text-safety-2">du début à la fin.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-ink/70 leading-relaxed">Le gros œuvre porte tout le reste du bâtiment. C’est pourquoi nous ne laissons rien au hasard.</p>
          </Reveal>
        </div>
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          {commitments.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full p-7 bg-concrete border-l-4 border-safety">
                <c.icon size={28} className="text-ink" />
                <h3 className="font-display font-bold text-xl mt-4">{c.title}</h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24 concrete-texture">
      <div className="max-w-4xl mx-auto px-5">
        <Reveal><Eyebrow>Questions fréquentes</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none mt-5">Vous vous demandez…</h2>
        </Reveal>
        <div className="mt-12 border-t border-ink/15">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-b border-ink/15">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-6 py-6 text-left">
                <span className="font-display font-bold text-lg">{f.q}</span>
                <span className={`w-9 h-9 flex-shrink-0 flex items-center justify-center transition-colors ${open === i ? 'bg-safety text-white' : 'bg-ink text-white'}`}>
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {open === i && (
                  <div className="fade-in-up overflow-hidden">
                    <p className="pb-6 text-ink/70 leading-relaxed max-w-3xl">{f.a}</p>
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quote() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e) => { e.preventDefault(); setSent(true) }
  const input = 'w-full bg-white/5 border border-white/15 focus:border-safety outline-none px-4 py-3.5 text-white placeholder:text-white/35 transition-colors'
  return (
    <section id="devis" className="bg-ink blueprint text-white py-24">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14">
        <div>
          <Reveal><Eyebrow light>Devis gratuit</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-black uppercase text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] mt-5">
              Parlons de <span className="text-safety">votre chantier.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-white/65 text-lg leading-relaxed max-w-md">Décrivez votre projet : nous vous rappelons sous 24 h pour organiser une visite gratuite.</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col gap-5">
              {[[Phone, PHONE, `tel:${PHONE.replace(/\s/g, '')}`], [Mail, EMAIL, `mailto:${EMAIL}`], [MapPin, 'Intervention dans un rayon de 60 km', null]].map(([Ic, t, h]) => (
                <a key={t} href={h || undefined} className="flex items-center gap-4 group">
                  <span className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-safety transition-colors"><Ic size={20} /></span>
                  <span className="font-semibold">{t}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="bg-ink-2 border border-white/10 p-8 lg:p-10">
            {sent ? (
              <div className="py-16 text-center">
                <CheckCircle2 size={56} className="text-sun mx-auto" />
                <h3 className="font-display font-black text-2xl mt-5 uppercase">Demande reçue</h3>
                <p className="mt-3 text-white/60">Merci ! Nous revenons vers vous très vite.</p>
                <p className="mt-6 text-xs text-white/35">(Formulaire inactif : aucun message n’a été envoyé.)</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required className={input} placeholder="Nom et prénom" />
                  <input required type="tel" className={input} placeholder="Téléphone" />
                </div>
                <input required type="email" className={input} placeholder="Email" />
                <select required defaultValue="" className={`${input} [&>option]:text-ink`}>
                  <option value="" disabled>Type de travaux</option>
                  <option>Terrassement</option>
                  <option>Démolition</option>
                  <option>Maçonnerie & béton armé</option>
                  <option>Projet complet (plusieurs lots)</option>
                </select>
                <input className={input} placeholder="Ville du chantier" />
                <textarea required rows={4} className={input} placeholder="Décrivez votre projet (surface, délais, accès…)" />
                <button className="mt-2 inline-flex items-center justify-center gap-2 bg-safety hover:bg-safety-2 text-white font-semibold px-7 py-4 transition-colors">
                  Envoyer ma demande <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white/60 border-t border-white/10">
      <div className="hazard h-2" />
      <div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" className="w-8 h-8" />
            <span className="font-display font-black text-white tracking-wider text-lg">{BRAND}</span>
          </div>
          <p className="mt-4 leading-relaxed">Terrassement, démolition, maçonnerie et béton armé. Particuliers et professionnels.</p>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Savoir-faire</div>
          <ul className="flex flex-col gap-2">
            {services.map((s) => <li key={s.id}><a href={`#${s.id}`} className="hover:text-white">{s.title}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Contact</div>
          <ul className="flex flex-col gap-2">
            <li>{PHONE}</li>
            <li>{EMAIL}</li>
            <li>Lun – Ven : 7h30 – 18h</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        <DevCredit prefix={`© ${new Date().getFullYear()} ${BRAND} — `} />
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Process />
        <Projects />
        <Commitments />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </>
  )
}

/* ---------- Mention de création (auteur + contacts) ---------- */
function DevCredit({ prefix = '', accent = 'text-white/80' }) {
  const pill = 'inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white/85 transition hover:bg-white/20'
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <span>{prefix}Site conçu et développé par <a href="https://ilyass-saber.web.app/" target="_blank" rel="noopener" title="Portfolio d'Ilyass SABER, développeur web" className="hover:underline underline-offset-2"><strong className={`font-semibold ${accent}`}>Ilyass SABER</strong></a></span>
      <span className="inline-flex gap-2">
        <a href="https://wa.me/212623160943" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 .1C5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>
          WhatsApp
        </a>
        <a href="https://www.linkedin.com/in/saberilyass/" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#5aa9ff" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>
          LinkedIn
        </a>
      </span>
    </span>
  )
}
