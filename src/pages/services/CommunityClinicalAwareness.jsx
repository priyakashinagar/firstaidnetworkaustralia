import { Link } from 'react-router-dom';

export default function CommunityClinicalAwareness() {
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
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium backdrop-blur-sm border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-4 h-4" aria-hidden="true">
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                  Non-Accredited Training
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/20 text-white/90 text-sm font-medium border border-[#ca1254]/30">
                  {"NDIS & Community Support Workers"}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Community Clinical
                <br />
                <span className="text-[#ca1254]">
                  Awareness Training
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Recognising early warning signs of clinical deterioration in community settings. Designed for support workers, carers, and NDIS staff who work with vulnerable clients.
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
                <img alt="Community clinical awareness training" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/community.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                  {"NDIS & Community Focus"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm border-t border-white/10">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-4 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-4 h-4" aria-hidden="true">
                <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
              </svg>
              <span>
                Clinical Recognition
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-4 h-4" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
              <span>
                Vital Signs Assessment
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
                {"Community & NDIS Focus"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-14 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/[0.06] text-[#ca1254] text-sm font-semibold mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                Clinical Warning Signs Covered
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                Conditions You'll Learn to Recognise
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Stroke
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Heart Attack
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Sepsis
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Breathing Distress
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Sudden Confusion
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Diabetic Complications
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Infection
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#3b3f69]/[0.04] border border-[#3b3f69]/10 hover:border-[#ca1254]/30 hover:bg-[#ca1254]/[0.03] transition-colors">
                <span className="text-3xl" />
                <span className="text-sm font-semibold text-[#1a1a2e] text-center">
                  Dehydration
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
              Topics Covered
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-8 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Clinical Signs Recognition
                </h3>
                <p className="text-[#64648c] text-sm mb-4">
                  Participants learn how to recognise symptoms of:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Stroke
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Heart attack
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Sepsis
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Sudden confusion or delirium
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Breathing distress
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Diabetic complications
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Infection and dehydration
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 border border-[#E8E8F0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[#1a1a2e] mb-4">
                  Practical Vital Signs Skills
                </h3>
                <p className="text-[#64648c] text-sm mb-4">
                  Participants learn how to safely perform basic observations including:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Checking blood pressure
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Monitoring blood glucose levels
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Recognising abnormal vital signs
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Identifying when escalation of care is required
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#3b3f69] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#3b3f69]/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-5 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              Delivery Method
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              How This Training Is Delivered
            </h2>
            <p className="text-white/60 mb-8 max-w-xl">
              Delivered in formats that work for your organisation and client base.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
              <div className="bg-white/[0.07] rounded-2xl p-6 border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-[#3b3f69] flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4 text-white" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Face-to-face
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Delivered at your organisation or care facility with hands-on practical components.
                </p>
              </div>
              <div className="bg-white/[0.07] rounded-2xl p-6 border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-[#ca1254] flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-4 h-4 text-white" aria-hidden="true">
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                  </svg>
                </div>
                <h3 className="text-white font-semibold mb-2">
                  Group Training
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Tailored sessions for teams of community workers, support staff, and carers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/[0.07] text-[#3b3f69] text-sm font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
              Who Should Attend
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-3">
              Who Is This Training For?
            </h2>
            <p className="text-[#64648c] mb-6">
              This training is particularly valuable for workers who support clients in community settings.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Disability support workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Aged care workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Community carers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                NDIS support staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Social workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Community health workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Home care staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.04] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Volunteer support workers
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#3b3f69" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 text-center">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book Community Clinical Awareness Training
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Equip your team with the knowledge to recognise and respond to clinical deterioration in the community.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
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
      </section>
      <section className="py-20 bg-[#F7F7FA] border-t border-[#E8E8F0]">
        <div className="mx-auto max-w-4xl px-6 lg:px-12 text-center">
          <p className="text-[#64648c] text-sm leading-relaxed">
            This training is delivered in partnership with
            {" "}
            <strong className="text-[#1a1a2e]">
              Healthcorp (RTO 91222)
            </strong>
            , a Registered Training Organisation approved to deliver nationally recognised qualifications under the Australian Skills Quality Authority (ASQA).
          </p>
        </div>
      </section>
    </main>
  );
}
