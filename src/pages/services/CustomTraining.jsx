import { Link } from 'react-router-dom';

export default function CustomTraining() {
  return (
    <main>
      <section className="relative min-h-[400px] flex items-center overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-transparent blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-transparent blur-3xl animate-blob-delay" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-transparent blur-3xl animate-blob-delay-2" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(59,57,105,0.85) 0%, rgba(45,43,94,0.75) 50%, rgba(203,21,78,0.4) 100%)" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium backdrop-blur-sm border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-4 h-4" aria-hidden="true">
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Fully Customisable
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium border border-white/20">
                  Tailored to Your Organisation
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                {"Custom & Tailored"}
                <br />
                <span className="text-[#ca1254]">
                  Training Solutions
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                We design and deliver training programs built specifically for your organisation, practical, relevant, and engaging content tailored to your workforce.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#ca1254]/90 text-white font-semibold px-8 py-3 h-auto rounded-xl shadow-lg shadow-[#ca1254]/20"} to="/book-training">
                  {"Discuss Your Needs "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link data-slot="button" className={"whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 h-auto rounded-xl transition-colors duration-200"} to="/contact">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="flex-shrink-0 w-full lg:w-[420px]">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 aspect-[4/3]">
                <img alt="Custom training programs" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/custom%20and%20tailored.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Fully Customisable
                </div>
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
              Training Options
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-4">
              What We Can Build For You
            </h2>
            <p className="text-[#64648c] text-base mb-10 max-w-2xl">
              Our custom programs can be designed around any of the following areas, or a combination that fits your needs:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building w-5 h-5" aria-hidden="true">
                    <path d="M12 10h.01" />
                    <path d="M12 14h.01" />
                    <path d="M12 6h.01" />
                    <path d="M16 10h.01" />
                    <path d="M16 14h.01" />
                    <path d="M16 6h.01" />
                    <path d="M8 10h.01" />
                    <path d="M8 14h.01" />
                    <path d="M8 6h.01" />
                    <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Workplace Safety Training
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Industry-specific safety inductions, emergency procedures and compliance training tailored to your workspace.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-5 h-5" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Health Awareness Programs
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Tailored health education for your workforce covering topics relevant to your team's specific health risks.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5" aria-hidden="true">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Mental Health Strategies
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Awareness and response training for mental health challenges in the workplace, built for your team culture.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers w-5 h-5" aria-hidden="true">
                    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Industry-Specific Medical
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Specialist medical training designed around the unique risks and requirements of your specific industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#3b3f69" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-5 border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  Our Process
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  How We Build Your Program
                </h2>
                <p className="text-white/70 leading-relaxed mb-8">
                  We work closely with your organisation to understand your workforce, risks, and goals, then build a program from the ground up that delivers real value.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      We consult with you to understand your organisation's specific needs
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      We design content tailored to your workforce and industry
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      We deliver training at your location or online
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      We ensure practical, relevant and engaging learning outcomes
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img alt="Custom training session" loading="eager" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/custom1.webp" />
                <div className="absolute inset-0 bg-black/20" />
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
              Who We Work With
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-8">
              Organisations We Build Custom Programs For
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Corporations and businesses
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Schools and education providers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Healthcare providers
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                NDIS and disability services
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Mining and resource companies
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Construction and trade
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Hospitality and events
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F7FA] border border-[#E8E8F0] text-[#333333] font-medium text-sm hover:bg-[#3b3f69]/[0.05] hover:border-[#3b3f69]/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69] flex-shrink-0" />
                Any organisation with unique training needs
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#ca1254" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 text-center">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let's Build Your Custom Program
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Tell us about your organisation and we'll design a training solution that fits your team perfectly.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-white text-[#ca1254] hover:bg-white/90 font-semibold px-8 py-3 h-auto rounded-xl shadow-lg"} to="/book-training">
                {"Start the Conversation "}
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
