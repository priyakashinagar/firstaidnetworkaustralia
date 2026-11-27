import { Link } from 'react-router-dom';

export default function AnaphylaxisAsthmaTraining() {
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
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                  Specialist Training
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/20 text-white/90 text-sm font-medium border border-[#ca1254]/30">
                  {"Schools & Childcare Settings"}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                {"Anaphylaxis & Asthma"}
                <br />
                <span className="text-[#ca1254]">
                  Management Training
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Training for the prevention, recognition, and emergency management of anaphylaxis and asthma incidents. Essential for schools and childcare settings.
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
                <img alt="Anaphylaxis and asthma training" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/anaphylaxis.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                  {"Schools & Childcare"}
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
                {"Schools & Childcare"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              <span>
                Emergency Response Focus
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/[0.06] text-[#ca1254] text-sm font-semibold mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                Dual-Condition Training
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                Two Critical Conditions, One Course
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border border-[#ca1254]/20 shadow-sm">
                <div className="bg-[#3b3f69] px-7 py-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-syringe w-5 h-5 text-white" aria-hidden="true">
                      <path d="m18 2 4 4" />
                      <path d="m17 7 3-3" />
                      <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
                      <path d="m9 11 4 4" />
                      <path d="m5 19-3 3" />
                      <path d="m14 4 6 6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Anaphylaxis Management
                  </h3>
                  <p className="text-white/80 text-sm">
                    Life-threatening allergic reactions
                  </p>
                </div>
                <div className="bg-white p-7">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Recognise early signs of anaphylaxis
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Respond to life-threatening allergic reactions
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Administer adrenaline using EpiPens or Anapen
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Develop and implement an anaphylaxis action plan
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Understand allergy triggers and prevention strategies
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#3b3f69]/20 shadow-sm">
                <div className="bg-[#3b3f69] px-7 py-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wind w-5 h-5 text-white" aria-hidden="true">
                      <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                      <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                      <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Asthma Management
                  </h3>
                  <p className="text-white/80 text-sm">
                    {"Respiratory emergencies & triggers"}
                  </p>
                </div>
                <div className="bg-white p-7">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Recognise asthma symptoms and triggers
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Identify and avoid asthma triggers
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Assist someone experiencing an asthma attack
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Use asthma inhalers and spacer devices correctly
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0 mt-0.5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-[#64648c] text-sm leading-relaxed">
                        Implement asthma management plans
                      </span>
                    </li>
                  </ul>
                </div>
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
              Delivery Method
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-8">
              How This Training Is Delivered
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative bg-[#3b3f69] rounded-2xl p-8 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/[0.03] blur-2xl" />
                <h3 className="text-xl font-semibold mb-3 relative">
                  Face-to-face
                </h3>
                <p className="text-white/85 leading-relaxed relative">
                  Hands-on practical training delivered at your school or childcare centre by experienced trainers.
                </p>
              </div>
              <div className="relative bg-[#3b3f69] rounded-2xl p-8 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/[0.03] blur-2xl" />
                <h3 className="text-xl font-semibold mb-3 relative">
                  Blended Learning
                </h3>
                <p className="text-white/85 leading-relaxed relative">
                  Online theory combined with a practical component for flexibility around school schedules.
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
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-8">
              Who Is This Training For?
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Teachers and school staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Childcare educators
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Early childhood workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Education support workers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                School canteen staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Sports coaches in schools
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                After-school care staff
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#ca1254]/[0.04] hover:border-[#ca1254]/30 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254] flex-shrink-0" />
                Any staff with duty of care for children
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#3b3f69" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 text-center">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {"Book Anaphylaxis & Asthma Training"}
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Ensure your school or care centre team is prepared to respond to allergic and asthmatic emergencies.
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
