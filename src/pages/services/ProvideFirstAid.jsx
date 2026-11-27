import { Link } from 'react-router-dom';

export default function ProvideFirstAid() {
  return (
    <main>
      <section className="relative min-h-[400px] flex items-center overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-transparent blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-transparent blur-3xl animate-blob-delay" />
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-transparent blur-3xl animate-blob-delay-2" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="national-badge ">
                  <img alt="Nationally Recognised Training" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="w-[22px] h-[22px] object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
                  <span className="text-[#3b3f69]">
                    Nationally Recognised Training Provider
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/20 text-white/90 text-sm font-medium border border-[#ca1254]/30">
                  In partnership with Healthcorp (RTO 91222)
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-white/70 text-xs font-mono mb-4 border border-white/10">
                HLTAID011
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Provide First Aid
                <br />
                <span className="text-[#ca1254]">
                  Including CPR
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Australia's most comprehensive general first aid qualification. Suitable for workplaces, community groups, support workers, healthcare assistants and individuals wanting life-saving skills.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#ca1254]/90 text-white font-semibold px-8 py-3 h-auto rounded-xl shadow-lg shadow-[#ca1254]/20"} to="/book-training">
                  {"Book Training "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link data-slot="button" className={"whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 h-auto rounded-xl transition-colors duration-200"} to="/contact">
                  Enquire Now
                </Link>
              </div>
            </div>
            <div className="flex-shrink-0 w-full lg:w-[420px]">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 aspect-[4/3]">
                <img alt="First aid training session" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-first-aid.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="M9 12h6" />
                    <path d="M12 9v6" />
                  </svg>
                  HLTAID011 Certified
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm border-t border-white/10">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-4 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4" aria-hidden="true">
                <path d="M12 6v6l4 2" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              <span>
                {"Face-to-face & Blended"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              <span>
                All industries
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-4 h-4" aria-hidden="true">
                <path d="M12 7v14" />
                <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
              </svg>
              <span>
                Nationally Recognised
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/[0.06] text-[#ca1254] text-sm font-semibold mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                What You'll Be Ready For
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                Medical Emergencies Covered
              </h2>
            </div>
          </div>
        </div>
        <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
          <div className="relative">
            <style>{`
              @keyframes scrollCards {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .scroll-track {
                display: flex;
                gap: 1rem;
                width: max-content;
                animation: scrollCards 30s linear infinite;
              }
              .scroll-track:hover {
                animation-play-state: paused;
              }
            `}</style>
            <div className="scroll-track">
              <div className="flex-shrink-0 w-[260px] bg-[#FEF0F4] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#ca1254]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Severe Bleeding
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Control life-threatening haemorrhage with pressure and tourniquets
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#EEF0FF] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#3b3f69]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  {"Burns & Scalds"}
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Treat thermal, chemical and electrical burns safely
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FFF5EC] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#E67E22]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#E67E22]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Fractures
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Immobilise broken bones and manage spinal injuries
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#ECFDF5] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#10B981]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#10B981]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Asthma Attack
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Administer reliever medication and manage breathing emergencies
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#F0F4FE] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#6366F1]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#6366F1]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Stroke
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Recognise FAST signs and provide urgent first response
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FEF3F2] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#EF4444]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#EF4444]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Anaphylaxis
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Use adrenaline auto-injectors for severe allergic reactions
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FDF4FF] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#A855F7]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#A855F7]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Heart Attack
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Recognise symptoms and perform CPR with AED
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#F0FDFA] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#14B8A6]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Seizures
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Manage convulsions and protect the casualty from harm
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FEF0F4] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#ca1254]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Severe Bleeding
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Control life-threatening haemorrhage with pressure and tourniquets
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#EEF0FF] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#3b3f69]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  {"Burns & Scalds"}
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Treat thermal, chemical and electrical burns safely
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FFF5EC] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#E67E22]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#E67E22]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Fractures
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Immobilise broken bones and manage spinal injuries
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#ECFDF5] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#10B981]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#10B981]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Asthma Attack
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Administer reliever medication and manage breathing emergencies
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#F0F4FE] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#6366F1]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#6366F1]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Stroke
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Recognise FAST signs and provide urgent first response
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FEF3F2] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#EF4444]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#EF4444]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Anaphylaxis
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Use adrenaline auto-injectors for severe allergic reactions
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#FDF4FF] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#A855F7]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#A855F7]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Heart Attack
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Recognise symptoms and perform CPR with AED
                </p>
              </div>
              <div className="flex-shrink-0 w-[260px] bg-[#F0FDFA] rounded-2xl p-5 border border-transparent hover:shadow-lg transition-shadow duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/15 flex items-center justify-center mb-3">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#14B8A6]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-[#1a1a2e] mb-1.5">
                  Seizures
                </h3>
                <p className="text-xs text-[#64648c] leading-relaxed">
                  Manage convulsions and protect the casualty from harm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F7F7FA]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/[0.07] text-[#3b3f69] text-sm font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
              Key Learning Outcomes
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-10">
              What You Will Learn
            </h2>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-7 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="M9 12h6" />
                    <path d="M12 9v6" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Core Skills
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Assess emergencies using DRSABCD
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      {"CPR for adults, children & infants"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Use an Automated External Defibrillator (AED)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Manage casualties until help arrives
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Duty of care and legal principles
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-7 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Medical Emergencies
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Heart attack and stroke
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Anaphylaxis and severe allergic reactions
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Asthma attacks
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Seizures and diabetic emergencies
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Shock, unconsciousness and fainting
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-7 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Injury Management
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Severe bleeding and wound care
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Burns and scalds
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Fractures and sprains
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Head and spinal injuries
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Poisoning, bites and marine stings
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#3b3f69] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: "transparent", backgroundSize: "32px 32px" }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#ca1254]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#3b3f69]/5 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/10 text-[#ca1254] text-sm font-semibold mb-5 border border-[#ca1254]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                  Delivery Method
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  How This Training Is Delivered
                </h2>
                <p className="text-white/80 text-base leading-relaxed mb-8">
                  We deliver HLTAID011 in formats that work for your situation, whether you need a full day at your workplace or the flexibility of online theory with in-person assessment.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:border-[#ca1254]/40 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-[#3b3f69] flex items-center justify-center mb-4 hover:bg-[#ca1254] transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4 text-white" aria-hidden="true">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>
                    </div>
                    <h3 className="text-[#1a1a2e] font-semibold mb-2">
                      Face-to-face
                    </h3>
                    <p className="text-[#64648c] text-sm leading-relaxed">
                      Full day practical training at your workplace or our training facility.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:border-[#ca1254]/40 transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-[#ca1254] flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-4 h-4 text-white" aria-hidden="true">
                        <path d="M12 7v14" />
                        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                      </svg>
                    </div>
                    <h3 className="text-[#1a1a2e] font-semibold mb-2">
                      Blended Learning
                    </h3>
                    <p className="text-[#64648c] text-sm leading-relaxed">
                      Online theory combined with in-person practical assessment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img alt="First aid training delivery" loading="eager" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/first%20aid.webp" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/[0.07] text-[#3b3f69] text-sm font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
              Who Should Attend
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-8">
              Who Is This Training For?
            </h2>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                All workplace employees
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Support workers and carers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Healthcare assistants
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Community group members
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Teachers and educators
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Childcare workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Fitness instructors
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Anyone seeking first aid certification
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#3b3f69" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Book First Aid Training?
                </h2>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  Equip your team with Australia's most comprehensive general first aid qualification. Delivered on-site or at our training facility.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#ca1254]/90 text-white font-semibold px-8 py-3 h-auto rounded-xl shadow-lg"} to="/book-training">
                    {"Book Training "}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                  <Link data-slot="button" className={"whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 h-auto rounded-xl transition-colors duration-200"} to="/contact">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 mr-2" aria-hidden="true">
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.08] rounded-2xl p-5 border border-white/10">
                  <div className="text-white font-bold text-sm mb-1">
                    Nationally Recognised
                  </div>
                  <div className="text-white/60 text-xs">
                    HLTAID011 qualification
                  </div>
                </div>
                <div className="bg-white/[0.08] rounded-2xl p-5 border border-white/10">
                  <div className="text-white font-bold text-sm mb-1">
                    RTO Partner
                  </div>
                  <div className="text-white/60 text-xs">
                    Healthcorp (RTO 91222)
                  </div>
                </div>
                <div className="bg-white/[0.08] rounded-2xl p-5 border border-white/10">
                  <div className="text-white font-bold text-sm mb-1">
                    All Formats
                  </div>
                  <div className="text-white/60 text-xs">
                    {"F2F & Blended options"}
                  </div>
                </div>
                <div className="bg-white/[0.08] rounded-2xl p-5 border border-white/10">
                  <div className="text-white font-bold text-sm mb-1">
                    All Industries
                  </div>
                  <div className="text-white/60 text-xs">
                    {"Workplaces & community"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-10 md:py-12 bg-[#F5F5F5] ">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row items-start gap-5 rounded-2xl bg-white border border-[#3b3f69]/15 border-l-4 border-l-[#3b3f69] shadow-sm px-6 py-6 md:px-8 md:py-7">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-6 h-6 text-[#3b3f69]" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3b3f69] mb-1.5">
                Nationally Recognised Training
              </p>
              <p className="text-sm text-[#444] leading-relaxed">
                This training is delivered in partnership with
                {" "}
                <strong className="text-[#1a1a2e]">
                  Healthcorp (RTO 91222)
                </strong>
                , a Registered Training Organisation approved to deliver nationally recognised qualifications under the Australian Skills Quality Authority (ASQA).
              </p>
              <p className="text-sm text-[#444] leading-relaxed mt-2">
                Upon successful completion, participants receive the nationally recognised unit of competency
                {" "}
                <strong className="text-[#1a1a2e]">
                  HLTAID011
                  {": "}
                  Provide First Aid
                </strong>
                , issued by Healthcorp (RTO 91222).
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="rto-badge rto-badge--primary">
                  <span className="rto-badge__dot bg-[#3b3f69]" />
                  RTO 91222 Accredited
                </span>
                <span className="rto-badge rto-badge--accent">
                  <span className="rto-badge__dot bg-[#ca1254]" />
                  ASQA Approved
                </span>
                <span className="rto-badge rto-badge--success">
                  <span className="rto-badge__dot bg-green-600" />
                  Nationally Recognised Qualification
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
