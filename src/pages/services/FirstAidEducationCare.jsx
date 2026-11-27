import { Link } from 'react-router-dom';

export default function FirstAidEducationCare() {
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
                HLTAID012
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                First Aid in Education
                <br />
                <span className="text-[#ca1254]">
                  {"& Care Settings"}
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Specifically designed for professionals working with children and infants in childcare, early education, and school settings. Includes all HLTAID011 content plus paediatric-specific emergency training.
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
                <img alt="Education and care first aid training" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-childcare.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                    <path d="M15 12h.01" />
                    <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                    <path d="M9 12h.01" />
                  </svg>
                  HLTAID012 Certified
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
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-4 h-4" aria-hidden="true">
                <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                <path d="M15 12h.01" />
                <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                <path d="M9 12h.01" />
              </svg>
              <span>
                Paediatric Focus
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
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/[0.06] text-[#ca1254] text-sm font-semibold mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-4 h-4" aria-hidden="true">
                  <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                  <path d="M15 12h.01" />
                  <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                  <path d="M9 12h.01" />
                </svg>
                Paediatric Emergencies Covered
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                Child-Specific Emergency Training
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Infant CPR
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Child CPR
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Choking
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Asthma
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Anaphylaxis
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Febrile Seizures
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Head Injuries
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  {"Burns & Scalds"}
                </span>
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
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-8 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                    <path d="M15 12h.01" />
                    <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                    <path d="M9 12h.01" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  {"Child & Infant Emergencies"}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Infant and child CPR
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Childhood choking emergencies
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Asthma management in children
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
                      Febrile seizures
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Head injuries and falls in children
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Burns, scalds and fractures
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Risk Management in Education Settings
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Duty of care responsibilities
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Managing medical conditions in childcare
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Incident reporting and documentation
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Infection control in childcare environments
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Managing emergencies during excursions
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
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-transparent blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/10 text-[#ca1254] text-sm font-semibold mb-5 border border-[#ca1254]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
              Delivery Method
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              How This Training Is Delivered
            </h2>
            <p className="text-white/80 text-base leading-relaxed mb-8 max-w-2xl">
              We deliver the HLTAID012 course in formats that suit education and care settings, with practical components essential for compliance.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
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
                  Full practical training delivered at your education setting or training facility.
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
                  Online theory with in-person practical assessment, ideal for busy educators.
                </p>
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
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Childcare educators
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Early childhood workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Teachers and school staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Education support workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Preschool staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Family day care providers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Out-of-school-hours care staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Anyone working with children
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#3b3f69" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {"Ready to Book Education & Care First Aid Training?"}
                </h2>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  Equip your team with the required qualification for educators in regulated care settings.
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
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.08] rounded-2xl p-5 border border-white/10">
                  <div className="text-white font-bold text-sm mb-1">
                    Nationally Recognised
                  </div>
                  <div className="text-white/60 text-xs">
                    HLTAID012 qualification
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
                    Education Sector
                  </div>
                  <div className="text-white/60 text-xs">
                    {"Childcare & school focus"}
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
                  HLTAID012
                  {": "}
                  Provide First Aid in an Education and Care Setting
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
