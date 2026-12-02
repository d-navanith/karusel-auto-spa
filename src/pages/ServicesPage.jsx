import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplets, 
  Sparkles, 
  Shield, 
  Disc, 
  Truck, 
  Zap, 
  Check, 
  Clock, 
  ArrowUpRight, 
  Car, 
  HelpCircle, 
  ChevronDown,
  Layers,
  Award,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { id: 'all', label: 'Toate' },
  { id: 'tunel', label: 'Tunel' },
  { id: 'interior', label: 'Interior' },
  { id: 'protectie', label: 'Protecție' },
  { id: 'detailing', label: 'Detailing' },
  { id: 'self', label: 'Self 24/7' },
];

const VEHICLE_CLASSES = [
  { id: 'compact', label: 'Compact', sub: 'Hatch / Mini / Coupe', factor: 1.0 },
  { id: 'sedan', label: 'Sedan', sub: 'Sedan / Break / Wagon', factor: 1.15 },
  { id: 'suv', label: 'SUV', sub: 'SUV / Crossover / 4x4', factor: 1.35 },
  { id: 'van', label: 'Van', sub: 'Microbuz / Dubă / Pick-up', factor: 1.6 }
];

const SERVICES_DATA = [
  {
    id: 'tunel-washtec',
    category: 'tunel',
    badge: 'FLAGSHIP • MAX 5 MINUTE',
    title: 'Spălătorie Automată Tunel WashTec 32m',
    subtitle: 'Tehnologie germană de top cu perii textile SofTecs ce nu produc micro-zgârieturi.',
    image: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
    basePrice: 40,
    duration: '3 - 5 min',
    tags: ['WashTec SoftCare', 'SofTecs Linear', 'Uscare Urmărire Contur'],
    highlights: [
      'Prespălare activă de înaltă presiune pentru eliminarea peliculei rutiere abrazive',
      'Spălare roți cu jeturi rotative și perii dedicate pentru jante forjate sau aliaj',
      'Spălare inferioară a șasiului pentru eliminarea sării și depunerilor corozive',
      'Polish lichid cu luciu intens RainTecs și ceară caldă de conservare',
      'Clătire finală cu apă 100% demineralizată prin osmoză inversă (uscare fără pete)',
      'Tunel de uscare liniară robotizată cu suflante articulate după profilul mașinii'
    ],
    technicalSpec: 'Conveyor 32 metri lungime • Presiune 85 Bar • Fără urme de calcar • Înălțime max. 2.20m'
  },
  {
    id: 'spahub-interior',
    category: 'interior',
    badge: 'CURĂȚARE SIMULTANĂ • HALĂ 600 MP',
    title: 'Curățare Interioară în SpaHub Karusel',
    subtitle: 'Echipă dedicată de 2-3 operatori specializați în habitaclu în timp ce te relaxezi.',
    image: '/images/red_theme/Gemini_Generated_Image_3ir0ej3ir0ej3ir0.jpg',
    basePrice: 55,
    duration: '15 - 25 min',
    tags: ['2-3 Operatori', 'Hală Încălzită', 'Lounge Wi-Fi & Cafea'],
    highlights: [
      'Aspirare industrială completă: mochetă, scaune, portbagaj și spații greu accesibile',
      'Ștergere și decontaminare plastice bord și fețe uși cu soluții antistatice mate',
      'Degresare și curățare geamuri pe ambele fețe cu microfibră ultrasonică fără reflexii',
      'Curățare covorașe textile sau cauciuc cu automate dedicate WashTec',
      'Parfumare discretă habitaclu cu esențe premium de lungă durată',
      'Hală interioară complet închisă și climatizată la 22°C, ferită de vânt, praf și soare'
    ],
    technicalSpec: 'Suprafață 600 mp • Capacitate până la 10 mașini simultan • Praf 0% datorită halei închise'
  },
  {
    id: 'ceara-premium',
    category: 'protectie',
    badge: 'PROTECȚIE HIDROFOBĂ • 6 LUNI',
    title: 'Tratament Manual de Luciu & Ceară Carnauba',
    subtitle: 'Aplicare orbitală precisă pentru efect hidrofob spectaculos și luciu adânc de showroom.',
    image: '/images/red_theme/Gemini_Generated_Image_m1l625m1l625m1l6.jpg',
    basePrice: 120,
    duration: '45 - 60 min',
    tags: ['Efect Lotus', 'Anti-UV', 'Orbital Dual-Action'],
    highlights: [
      'Decontaminare chimică prealabilă a suprafeței lacului înainte de aplicare',
      'Ceară polimerică cu conținut ridicat de Carnauba naturală de gradul 1',
      'Aplicare mecanică uniformă cu mașini orbitale flexibile fără halouri sau holograme',
      'Efect intens de beading (rotunjirea picăturilor de apă la unghi de 115°)',
      'Scut protector împotriva excrementelor de păsări, sevei de copac și oxidării solare',
      'Finisare manuală cu microfibră cu densitate de 800 GSM pentru strălucire impecabilă'
    ],
    technicalSpec: 'Durabilitate testată: până la 180 zile • Unghi de contact apă: 115° • Adâncime nuanță sporită'
  },
  {
    id: 'detailing-polish',
    category: 'detailing',
    badge: 'CORECȚIE LAC • 95%+ DEFECTE ELIMINATE',
    title: 'Polish Profesional & Corecție Lac în Pași Multipli',
    subtitle: 'Restaurarea purității optice a vopselei, eliminarea zgârieturilor superficiale și hologramelor.',
    image: '/images/red_theme/Gemini_Generated_Image_ukxiquukxiquukxi.jpg',
    basePrice: 450,
    duration: '4 - 8 ore',
    tags: ['Menzerna / Koch Chemie', 'Dual Action Rupes', 'Clearcoat Safe'],
    highlights: [
      'Măsurare ultrasonică a grosimii stratului de lac pe fiecare panou în parte',
      'Decontaminare fizică cu argilă (clay bar) și chimică împotriva particulelor de fier',
      'Pas 1: Cut abraziv pentru eliminarea zgârieturilor adânci de spălătorii neconforme',
      'Pas 2: Polish mediu pentru rafinarea texturii și uniformizarea reflexiei',
      'Pas 3: Ultra-finish pentru claritate oglindă și eliminarea oricărei holograme',
      'Degresare completă cu alcool izopropilic pentru verificarea fidelă sub lămpi LED'
    ],
    technicalSpec: 'Elimină peste 95% din pânza de păianjen (swirls) • Safe pentru orice vopsea OEM sau refinisată'
  },
  {
    id: 'tapiterie-extractie',
    category: 'interior',
    badge: 'IGIENA TOTALĂ • ABUR & EXTRACȚIE',
    title: 'Curățare Tapițerie cu Injecție-Extracție & Ozon',
    subtitle: 'Igienizare profundă cu abur cald, neutralizare bacterii, acarieni și mirosuri neplăcute.',
    image: '/images/red_theme/Gemini_Generated_Image_78jsjx78jsjx78js.jpg',
    basePrice: 220,
    duration: '2 - 3 ore',
    tags: ['Extracție Kärcher', 'Generator Ozon 10g/h', 'Uscare Rapidă'],
    highlights: [
      'Injecție sub presiune a soluției biodegradabile cu enzime active de descompunere',
      'Agitare mecanică cu perii moi pentru desprinderea murdăriei din profunzimea fibrelor',
      'Extracție cu vid puternic pentru extragerea reziduurilor dizolvate și apei',
      'Curățare și hidratare cu loțiuni pe bază de lanolină pentru interiorul din piele',
      'Tratament cu generator de ozon pentru sterilizarea sistemului de climatizare și tubulaturilor',
      'Uscare forțată cu suflante speciale cu aer cald pentru prevenirea mirosului de umezeală'
    ],
    technicalSpec: 'Îndepărtează 99.8% din bacterii și alergeni • Fără reziduuri toxice sau parfumuri grele'
  },
  {
    id: 'portal-comercial',
    category: 'tunel',
    badge: 'VEHICULE MARI • PÂNĂ LA 8.5M',
    title: 'Spălătorie Automată Portal Comercial WashTec',
    subtitle: 'Soluție dedicată pentru flote, microbuze de pasageri, dube de marfă și ambulanțe.',
    image: '/images/red_theme/Gemini_Generated_Image_oshvdboshvdboshv.jpg',
    basePrice: 65,
    duration: '6 - 8 min',
    tags: ['Gabarit Mare', 'B2B & Flote', 'Factură Fiscală'],
    highlights: [
      'Dimensiuni generoase: acceptă vehicule cu înălțimea de până la 3.00m și lungime de 8.50m',
      'Presiune ridicată laterală profilată pe caroseriile înalte de utilitare',
      'Programe adaptate pentru prezența scărilor exterioare, barelor de plafon sau hayoanelor',
      'Posibilitate de contractare flotă cu discount progresiv și carduri individuale',
      'Facturare centralizată lunară cu decontare facilă și raport detaliat al tranzacțiilor'
    ],
    technicalSpec: 'Înălțime utilă: 3.00m • Lățime utilă: 2.40m • Lungime max: 8.50m • Debit mare de spumă'
  },
  {
    id: 'self-service-bays',
    category: 'self',
    badge: 'NON-STOP 24/7 • 6 PISTE',
    title: 'Piste Self-Service cu Spumă Frișcă & Apă Osmozată',
    subtitle: 'Spală-ți mașina oricând cu produse profesionale la cele mai mari standarde de presiune.',
    image: '/images/red_theme/Gemini_Generated_Image_dy8vkjdy8vkjdy8v.jpg',
    basePrice: 15,
    duration: 'Flexibil (fise/card)',
    tags: ['Non-Stop 24/7', 'Spumă Frișcă', 'Card Contactless'],
    highlights: [
      'Lance dedicată pentru Spumă Frișcă (Snow Foam) densă cu aderență ridicată',
      'Presiune constantă de 140 Bar pentru desprinderea murdăriei persistente din pasajele roților',
      'Perie moale din păr natural de cal cu injecție continuă de șampon lubrifiat',
      'Clătire cu apă osmozată ultra-pură (0 calcar): mașina se usucă la aer fără nicio pată albă',
      'Plată rapidă cu Cardul Karusel VIP, card bancar contactless sau fise cash',
      'Insule de aspirare ultra-puternice cu tubulaturi ergonomice suspendate'
    ],
    technicalSpec: '6 piste acoperite • Iluminare nocturnă LED puternică • Automate de spălat covorașe'
  },
  {
    id: 'protectie-ceramica',
    category: 'protectie',
    badge: 'PROTECȚIE SUPREMĂ • 2-5 ANI',
    title: 'Acoperire Ceramică cu Matrice Cuarț 9H',
    subtitle: 'Armură protectoare din dioxid de siliciu ce se leagă molecular de lacul caroseriei.',
    image: '/images/red_theme/Gemini_Generated_Image_1989nz1989nz1989.jpg',
    basePrice: 1200,
    duration: '24 - 48 ore',
    tags: ['Gyeon / CarPro', 'Garanție Scrisă', '9H Hardness'],
    highlights: [
      'Pregătire chirurgicală prin corecție lac în 2-3 pași înainte de aplicarea ceramicii',
      'Strat cu duritate 9H care crește rezistența la micro-zgârieturi de spălare',
      'Unghi de alunecare a apei extrem de redus: murdăria este spălată simplu de jetul de apă',
      'Protecție impenetrabilă împotriva substanțelor chimice cu pH de la 2 la 12',
      'Intensificarea neegalat a profunzimii culorii și luciu de sticlă de lungă durată',
      'Include certificat de garanție și ghid complet de întreținere periodică'
    ],
    technicalSpec: 'Grosime strat: 2-3 µm • Durabilitate: 24 până la 60 luni • Include tratament jante și geamuri'
  }
];

const FAQS = [
  {
    q: 'Zgârie periile tunelului WashTec vopseaua mașinii?',
    a: 'Nu! Tunelul nostru Karusel utilizează exclusiv tehnologia germană WashTec SofTecs, realizată din fibre textile micro-poroase speciale, premiate de ADAC Germania ca fiind cele mai sigure din industrie. În plus, prespălarea automată de înaltă presiune elimină orice fir de nisip înainte ca periile să atingă caroseria.'
  },
  {
    q: 'Ce înseamnă clătirea cu apă osmozată și de ce nu rămân pete?',
    a: 'Apa osmozată trece printr-o stație industrială de osmoză inversă care elimină 100% din minerale, calcar și săruri dizolvate (0 ppm). Când apa se evaporă de pe mașină, nu lasă absolut nicio urmă albă de calcar, chiar dacă nu o ștergi cu laveta.'
  },
  {
    q: 'Cât timp durează curățarea completă a interiorului în SpaHub?',
    a: 'Curățarea interioară standard durează între 15 și 20 de minute, deoarece în hala noastră de 600 mp o echipă formată din 2-3 operatori Karusel lucrează sincronizat pe același vehicul, în timp ce te poți relaxa în zona de lounge cu cafea premium și Wi-Fi de mare viteză.'
  },
  {
    q: 'Trebuie să fac programare prealabilă pentru tunelul WashTec?',
    a: 'Pentru tunelul automat WashTec și pistele Self-Service NU este nevoie de programare – fluxul este continuu și timpul de așteptare este de obicei sub 3-5 minute. Pentru curățarea profundă a tapițeriei, polish sau ceramică, vă recomandăm să rezervați un interval orar.'
  }
];

export default function ServicesPage({ onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedClass, setSelectedClass] = useState('compact');
  const [openFaq, setOpenFaq] = useState(null);

  const currentClass = VEHICLE_CLASSES.find(c => c.id === selectedClass) || VEHICLE_CLASSES[0];

  const filteredServices = activeCategory === 'all' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  return (
    <div className="pt-28 pb-20 bg-[#040507] text-zinc-100 min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="relative px-6 max-w-7xl mx-auto mb-14">
        {/* Glow backdrop */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-[#ff2a1a]/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff2a1a]/10 border border-[#ff2a1a]/30 text-xs font-mono font-bold text-[#ff2a1a] uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4 text-[#ff2a1a]" />
            <span>CATALOG COMPLET SERVICII AUTO SPA</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">
            Tehnologie Germană & Îngrijire Fără Compromis
          </h1>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            De la tunelul automat WashTec de 32 metri și curățarea simultană în hala de 600 mp, până la corecții de lac cu lămpi multispectrale și protecție ceramică 9H.
          </p>

          {/* Quick Technical Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="p-3 rounded-2xl glass-panel border border-white/10 text-center">
              <span className="block font-mono text-[10px] text-zinc-400 uppercase">TUNEL WASHTEC</span>
              <span className="block font-heading font-black text-base text-[#ff2a1a] mt-0.5">32 METRI</span>
            </div>
            <div className="p-3 rounded-2xl glass-panel border border-white/10 text-center">
              <span className="block font-mono text-[10px] text-zinc-400 uppercase">HALĂ CURĂȚARE</span>
              <span className="block font-heading font-black text-base text-white mt-0.5">600 MP</span>
            </div>
            <div className="p-3 rounded-2xl glass-panel border border-white/10 text-center">
              <span className="block font-mono text-[10px] text-zinc-400 uppercase">APĂ OSMOZATĂ</span>
              <span className="block font-heading font-black text-base text-[#ff2a1a] mt-0.5">100% PUR</span>
            </div>
            <div className="p-3 rounded-2xl glass-panel border border-white/10 text-center">
              <span className="block font-mono text-[10px] text-zinc-400 uppercase">DISPONIBILITATE</span>
              <span className="block font-heading font-black text-base text-white mt-0.5">24/7 SELF</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIMPLIFIED CONTROLS BAR: CATEGORY TABS & VEHICLE CLASS */}
      <section className="sticky top-[58px] sm:top-[68px] lg:top-[76px] z-30 bg-[#050608]/95 backdrop-blur-xl border-y border-white/10 py-3 sm:py-3.5 px-4 sm:px-6 mb-10 sm:mb-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Minimal Category Tabs — zero scrollbar, clean wrap */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#ff2a1a] text-white shadow-[0_0_16px_rgba(255,42,26,0.45)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Clean Vehicle Class Segmented Control */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 shrink-0">
            {VEHICLE_CLASSES.map(cls => (
              <button
                key={cls.id}
                onClick={() => setSelectedClass(cls.id)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-heading font-bold uppercase tracking-wider transition-all duration-200 ${
                  selectedClass === cls.id
                    ? 'bg-[#ff2a1a] text-white shadow-[0_0_12px_rgba(255,42,26,0.4)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
                title={cls.sub}
              >
                {cls.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 3. IN-DEPTH SERVICE CARDS GRID */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const estimatedPrice = Math.round(service.basePrice * currentClass.factor);

              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-3xl glass-panel border border-white/10 hover:border-[#ff2a1a]/40 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
                >
                  {/* Card Image Header with Duration Overlay */}
                  <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040507] via-black/40 to-transparent" />
                    
                    {/* Badge top-left */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/75 border border-[#ff2a1a]/50 text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-wider backdrop-blur-md">
                        {service.badge}
                      </span>
                    </div>

                    {/* Time & Price Pill top-right */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-black/80 border border-white/20 text-[10px] font-mono text-zinc-300 flex items-center gap-1.5 backdrop-blur-md">
                        <Clock className="w-3 h-3 text-[#ff2a1a]" />
                        <span>{service.duration}</span>
                      </span>
                    </div>

                    {/* Title inside bottom of image */}
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="font-heading font-black text-xl sm:text-2xl text-white uppercase tracking-tight leading-snug drop-shadow-md">
                        {service.title}
                      </h3>
                      <p className="text-xs text-zinc-300 mt-1 line-clamp-1">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {service.tags.map((t, i) => (
                          <span 
                            key={i}
                            className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>

                      {/* Highlights checklist */}
                      <div className="space-y-2.5 mb-6">
                        {service.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#ff2a1a] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical Specs & Footer Action */}
                    <div className="pt-5 border-t border-white/10 mt-auto">
                      <div className="font-mono text-[10px] text-zinc-400 mb-4 bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <span className="text-[#ff2a1a] font-bold">SPECIFICAȚII:</span> {service.technicalSpec}
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <span className="block text-[10px] font-mono uppercase text-zinc-400">
                            DE LA ({currentClass.label})
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="font-heading font-black text-2xl sm:text-3xl text-[#ff2a1a]">
                              {estimatedPrice}
                            </span>
                            <span className="font-mono text-xs text-zinc-300 font-bold">RON</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Link
                            to="/prices"
                            className="px-3.5 py-2 rounded-full glass-panel border border-white/15 text-xs font-mono font-bold text-zinc-300 hover:text-white transition-colors"
                          >
                            Vezi Tarife
                          </Link>
                          <button
                            onClick={onOpenBooking}
                            className="px-4 py-2.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white text-xs font-heading font-black uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,42,26,0.45)] hover:shadow-[0_0_30px_rgba(255,42,26,0.75)] transition-all"
                          >
                            <span>Programează</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. WORKFLOW STEP-BY-STEP BREAKDOWN */}
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff2a1a]/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-2">
              STANDARDE DE LUCRU KLAUSEN & AUTOGLOBUS
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-white">
              Ciclul de Îngrijire în 6 Pași Tehnici
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Inspecție Preliminară & Decontaminare',
                desc: 'Evaluarea stării lacului și a contaminării grosiere. Prespălare activă cu spumă densă pH-neutră.'
              },
              {
                step: '02',
                title: 'Spălare Roți & Șasiu Sub Presiune',
                desc: 'Jeturi pulsatorii de 85 Bar orientate pe pasajele roților și pe șasiu pentru dizolvarea sării și noroiului.'
              },
              {
                step: '03',
                title: 'Curățare Textilă SofTecs WashTec',
                desc: 'Perii liniare cu fibre celulare care lustruiesc lacul fără să producă micro-zgârieturi circulare.'
              },
              {
                step: '04',
                title: 'Tratament de Luciu RainTecs & Ceară',
                desc: 'Injecție de nano-polimeri ce creează o peliculă hidrofobă de protecție împotriva ploilor acide.'
              },
              {
                step: '05',
                title: 'Clătire cu Apă Pură Osmozată',
                desc: 'Filtrare prin osmoză inversă cu 0 ppm calcar – uscarea nu lasă picături sau depuneri minerale.'
              },
              {
                step: '06',
                title: 'Uscare Robotizată & Finisaj SpaHub',
                desc: 'Suflante articulate după curbura plafonului și inspecție manuală de 2-3 tehnicieni în hală climatizată.'
              }
            ].map((st, i) => (
              <div 
                key={i}
                className="p-5 rounded-2xl bg-black/50 border border-white/10 hover:border-[#ff2a1a]/40 transition-colors"
              >
                <div className="font-mono text-2xl font-black text-[#ff2a1a] mb-2">
                  {st.step}
                </div>
                <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight mb-2">
                  {st.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQS ACCORDION */}
      <section className="px-6 max-w-4xl mx-auto mb-20">
        <div className="text-center mb-10">
          <span className="text-[10px] font-mono font-bold text-[#ff2a1a] uppercase tracking-widest block mb-2">
            CLARITATE ȘI TRANSPARENȚĂ
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
            Întrebări Frecvente despre Servicii
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx}
              className="rounded-2xl glass-panel border border-white/10 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-white uppercase tracking-tight"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#ff2a1a] transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. BOTTOM ACTION CALLOUT */}
      <section className="px-6 max-w-7xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-[#0a0d0a] to-zinc-950 border border-[#ff2a1a]/30 shadow-[0_0_50px_rgba(255,42,26,0.1)]">
          <h3 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-tight mb-4">
            Gata să-ți aduci mașina la Karusel Auto Spa?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-8">
            Vino direct în Timișoara, Calea Șagului 203 (în incinta Autoglobus) sau fă o programare pentru curățare interioară ori detailing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 rounded-full bg-[#ff2a1a] hover:bg-[#ff3b30] text-white font-heading font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_30px_rgba(255,42,26,0.55)] transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Programare Online Imediată</span>
            </button>
            <Link
              to="/prices"
              className="px-8 py-3.5 rounded-full glass-panel border border-white/20 text-white font-heading font-bold text-xs uppercase tracking-wider hover:border-[#ff2a1a] transition-colors"
            >
              Consultă Toate Tarifele
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
