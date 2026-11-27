export default function About() {
  return (
    <main>
      <section className="relative pt-12 pb-10 md:pt-14 md:pb-12 overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-[#ca1254]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "transparent", backgroundSize: "30px 30px" }} />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white/90 text-sm font-semibold border border-white/20">
                <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
                About Us
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-white leading-[1.15] tracking-tight">
                Building Confidence in
                {" "}
                <span className="text-[#ca1254]">
                  Emergency Response
                </span>
              </h1>
              <div className="space-y-5 text-lg text-white/70 leading-relaxed font-medium">
                <p>
                  First Aid Network Australia was founded with a simple mission: to make quality first aid training accessible to everyone. We believe that when more people are trained in first aid, our communities become safer places.
                </p>
                <p>
                  Today, we deliver nationally recognised training programs in partnership with Healthcorp RTO, serving workplaces, schools, community organisations, and individuals across Australia.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                  <span className="text-white/80 text-sm font-semibold">
                    RTO 91222 Partner
                  </span>
                </div>
                <span className="national-badge shadow-lg">
                  <img alt="Nationally Recognised Training" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="w-[22px] h-[22px] object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
                  <span className="text-[#3b3f69]">
                    Nationally Recognised Training Provider
                  </span>
                </span>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span className="text-white/80 text-sm font-semibold">
                    15+ Years Experience
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/4] md:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img alt="First Aid Network Australia training session" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/first.webp" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="absolute -left-4 md:-left-8 bottom-14 bg-white rounded-xl p-4 shadow-2xl border border-gray-100 hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3b3f69] flex items-center justify-center shadow-lg flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-white" aria-hidden="true">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#333333]">
                    RTO 91222
                  </p>
                  <p className="text-xs font-medium text-[#666666]">
                    Healthcorp Partner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "transparent", backgroundSize: "50px 50px" }} />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="text-center mb-10">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#3b3f69]" />
                Our Impact
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight">
                Trusted Across Australia
              </h2>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E5] border border-[#E5E5E5] rounded-2xl overflow-hidden">
              <div className="bg-white flex flex-col items-center text-center px-6 py-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#3b3f69]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <p className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-[#3b3f69]">
                  15+
                </p>
                <p className="text-sm text-[#666666] leading-snug">
                  Years Experience
                </p>
              </div>
              <div className="bg-white flex flex-col items-center text-center px-6 py-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <p className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-[#ca1254]">
                  80,000+
                </p>
                <p className="text-sm text-[#666666] leading-snug">
                  Participants Trained
                </p>
              </div>
              <div className="bg-white flex flex-col items-center text-center px-6 py-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#3b3f69]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 lucide-building-2 w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M10 12h4" />
                    <path d="M10 8h4" />
                    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                    <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                  </svg>
                </div>
                <p className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-[#3b3f69]">
                  800+
                </p>
                <p className="text-sm text-[#666666] leading-snug">
                  Organisations Served
                </p>
              </div>
              <div className="bg-white flex flex-col items-center text-center px-6 py-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <p className="text-3xl md:text-4xl font-bold tracking-tight mb-1 text-[#ca1254]">
                  100%
                </p>
                <p className="text-sm text-[#666666] leading-snug">
                  Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F5F5F5] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3b3f69] rounded-full blur-3xl pointer-events-none -z-1" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3b3f69] rounded-full blur-3xl pointer-events-none -z-1" />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="text-center mb-10 md:mb-14">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#3b3f69]" />
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-3xl md:text-4xl font-bold text-[#333333] tracking-tight leading-tight">
                What Drives Us
              </h2>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#ca1254]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-6 h-6 text-[#ca1254]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-[#333333] mb-1.5">
                    Commitment to Excellence
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    We are dedicated to delivering the highest quality training that exceeds industry standards and empowers participants with real-world skills.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-target w-6 h-6 text-[#3b3f69]" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-[#333333] mb-1.5">
                    Practical Focus
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Our training emphasises hands-on, practical skills that participants can confidently apply in emergency situations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#ca1254]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-6 h-6 text-[#ca1254]" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-[#333333] mb-1.5">
                    Community Centred
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    We believe everyone deserves access to quality first aid education, from workplaces to schools to community groups.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-6 h-6 text-[#3b3f69]" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-[#333333] mb-1.5">
                    Safety First
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Everything we do is focused on improving safety outcomes and building more prepared communities across Australia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "transparent", backgroundSize: "40px 40px" }} />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
                Our History
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-3xl md:text-4xl font-bold text-[#333333] tracking-tight leading-tight">
                Our Journey
              </h2>
              <p className="mt-3 text-base md:text-lg text-[#666666] max-w-2xl mx-auto">
                A decade and a half of building safer communities across Australia.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="relative">
              <div className="absolute left-7 top-7 bottom-0 w-0.5 bg-[#3b3f69] lg:hidden" />
              <div className="hidden lg:block absolute top-7 left-[calc(100%/12)] right-[calc(100%/12)] h-0.5 bg-[#3b3f69]" />
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#3b3f69]">
                    01
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#3b3f69]">
                      2008
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      First Aid Network Australia established
                    </p>
                  </div>
                </div>
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#ca1254]">
                    02
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#ca1254]">
                      2012
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      Expanded to deliver training nationally
                    </p>
                  </div>
                </div>
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#3b3f69]">
                    03
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#3b3f69]">
                      2015
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      Launched event medical services division
                    </p>
                  </div>
                </div>
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#ca1254]">
                    04
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#ca1254]">
                      2018
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      Partnership with Healthcorp RTO established
                    </p>
                  </div>
                </div>
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#3b3f69]">
                    05
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#3b3f69]">
                      2020
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      Introduced blended learning programs
                    </p>
                  </div>
                </div>
                <div className="relative lg:flex-1 flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center lg:px-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-lg font-bold text-sm text-white bg-[#ca1254]">
                    06
                  </div>
                  <div className="lg:mt-6">
                    <p className="text-2xl md:text-3xl font-black mb-1 tracking-tight text-[#ca1254]">
                      2023
                    </p>
                    <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-xs">
                      Trained over 10,000 participants
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="max-w-3xl mx-auto text-center mb-8 reveal-section">
              <span className="section-header-badge">
                Our Team
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#333333] leading-tight tracking-tight">
                Experienced Healthcare Professionals
              </h2>
              <p className="mt-[12px] text-lg text-[#666666] leading-relaxed">
                Our trainers bring real-world emergency response experience to every session, ensuring you receive practical, applicable knowledge.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="group bg-white rounded-2xl p-6 md:p-7 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/8 flex items-center justify-center mb-4 group-hover:bg-[#3b3f69] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-6 h-6 text-[#3b3f69] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#333333] mb-2 group-hover:text-[#3b3f69] transition-colors">
                  Qualified Trainers
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  All trainers hold Certificate IV in Training and Assessment and maintain current first aid qualifications.
                </p>
              </div>
              <div className="group bg-white rounded-2xl p-6 md:p-7 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#ca1254]/8 flex items-center justify-center mb-4 group-hover:bg-[#ca1254] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-6 h-6 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#333333] mb-2 group-hover:text-[#3b3f69] transition-colors">
                  Industry Experience
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Our trainers come from emergency services, healthcare, and education backgrounds with real-world experience.
                </p>
              </div>
              <div className="group bg-white rounded-2xl p-6 md:p-7 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/8 flex items-center justify-center mb-4 group-hover:bg-[#3b3f69] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-[#3b3f69] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#333333] mb-2 group-hover:text-[#3b3f69] transition-colors">
                  Current Knowledge
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  We stay up-to-date with the latest guidelines, techniques, and best practices in emergency care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "transparent", backgroundSize: "40px 40px" }} />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="text-center mb-10">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
                Our Clients
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight leading-tight">
                Who We Work With
              </h2>
              <p className="mt-3 text-base md:text-lg text-[#666666] max-w-2xl mx-auto">
                We deliver first aid training and event medical services across a wide range of industries and communities.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 hover:bg-white hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#3b3f69]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 lucide-building-2 w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M10 12h4" />
                    <path d="M10 8h4" />
                    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                    <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#333333] mb-1">
                    Workplaces
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Compliant first aid solutions for businesses, manufacturing, construction, and professional office environments of all sizes.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 hover:bg-white hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#333333] mb-1">
                    Schools
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Age-appropriate training for teaching staff and students, ensuring safety on campus and during excursions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 hover:bg-white hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#3b3f69]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                    <path d="M15 12h.01" />
                    <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                    <path d="M9 12h.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#333333] mb-1">
                    Childcare Services
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Specialised programs meeting ACECQA childcare compliance requirements for educators and support staff.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 hover:bg-white hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#333333] mb-1">
                    Community Organisations
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Empowering volunteers and community groups to respond confidently and effectively in emergency situations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 hover:bg-white hover:shadow-md transition-all duration-300">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#3b3f69]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M11 2v2" />
                    <path d="M5 2v2" />
                    <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                    <path d="M8 15a6 6 0 0 0 12 0v-3" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#333333] mb-1">
                    Healthcare Providers
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    Clinical refresher training aligned with the latest Australian Resuscitation Council guidelines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: "transparent", backgroundSize: "40px 40px" }} />
        <div className="reveal-section mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#3b3f69]" />
                Online Learning
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#333333] leading-tight tracking-tight">
                Flexible Online Learning Options
              </h2>
              <p className="mt-3 text-base md:text-lg text-[#666666] leading-relaxed max-w-2xl mx-auto">
                Access flexible online learning modules designed to complement practical first aid training. Our blended learning model combines self-paced online theory with hands-on practical sessions.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 md:gap-6">
              <div className="md:col-span-6 lg:col-span-5 lg:row-span-2 rounded-3xl p-8 md:p-10 relative overflow-hidden group cursor-default" style={{ background: "#3b3f69" }}>
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#ca1254]/15 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 blur-3xl pointer-events-none" />
                <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "transparent", backgroundSize: "24px 24px" }} />
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-6 group-hover:bg-[#ca1254]/20 transition-colors duration-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles w-7 h-7 text-[#ca1254]" aria-hidden="true">
                        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                        <path d="M20 2v4" />
                        <path d="M22 4h-4" />
                        <circle cx="4" cy="20" r="2" />
                      </svg>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
                      Blended Learning
                      <br />
                      <span className="text-[#ca1254]">
                        Model
                      </span>
                    </h3>
                    <p className="text-white/70 leading-relaxed text-base md:text-lg mb-8 max-w-sm">
                      Our unique approach combines flexible online theory with hands-on practical sessions for a comprehensive learning experience.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/8 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        15+
                      </p>
                      <p className="text-[10px] md:text-xs text-white/50 mt-0.5 font-medium uppercase tracking-wider">
                        Years Experience
                      </p>
                    </div>
                    <div className="bg-white/8 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        10k+
                      </p>
                      <p className="text-[10px] md:text-xs text-white/50 mt-0.5 font-medium uppercase tracking-wider">
                        Participants
                      </p>
                    </div>
                    <div className="bg-white/8 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                      <p className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        100%
                      </p>
                      <p className="text-[10px] md:text-xs text-white/50 mt-0.5 font-medium uppercase tracking-wider">
                        Satisfaction
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 lg:col-span-4 group bg-[#F7F7FA] rounded-3xl p-7 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5 group-hover:bg-[#3b3f69] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-monitor w-6 h-6 text-[#3b3f69] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <rect width="20" height="14" x="2" y="3" rx="2" />
                    <line x1="8" x2="16" y1="21" y2="21" />
                    <line x1="12" x2="12" y1="17" y2="21" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-2 group-hover:text-[#3b3f69] transition-colors">
                  Self-Paced Online Theory
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Complete theoretical components at your own pace with interactive online modules accessible 24/7 from any device.
                </p>
              </div>
              <div className="md:col-span-3 lg:col-span-3 group bg-[#F7F7FA] rounded-3xl p-7 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#ca1254]/10 flex items-center justify-center mb-5 group-hover:bg-[#ca1254] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-6 h-6 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-2 group-hover:text-[#ca1254] transition-colors">
                  Nationally Recognised
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  All qualifications are nationally recognised and delivered in partnership with Healthcorp RTO 91222.
                </p>
              </div>
              <div className="md:col-span-3 lg:col-span-3 group bg-[#F7F7FA] rounded-3xl p-7 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center mb-5 group-hover:bg-[#3b3f69] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-6 h-6 text-[#3b3f69] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-2 group-hover:text-[#3b3f69] transition-colors">
                  Practical Sessions
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Hands-on practical training with experienced professionals ensures you can confidently apply skills in real emergencies.
                </p>
              </div>
              <div className="md:col-span-3 lg:col-span-4 group bg-[#F7F7FA] rounded-3xl p-7 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-400 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#ca1254]/10 flex items-center justify-center mb-5 group-hover:bg-[#ca1254] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard-check w-6 h-6 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <path d="m9 14 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#333333] mb-2 group-hover:text-[#ca1254] transition-colors">
                  Blended Assessment
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Our blended learning model combines self-paced online theory with hands-on practical sessions for thorough competency assessment.
                </p>
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="mt-10 md:mt-14 rounded-3xl overflow-hidden border border-gray-100 bg-[#F7F7FA]">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200/60">
                <div className="group flex items-start gap-4 p-6 hover:bg-white transition-colors duration-300 cursor-default">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 bg-[#3b3f69]/10 group-hover:bg-[#3b3f69]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 group-hover:text-white transition-colors duration-300 text-[#3b3f69]" aria-hidden="true">
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                      <circle cx="12" cy="8" r="6" />
                    </svg>
                  </div>
                  <p className="text-sm text-[#666666] leading-relaxed mt-1">
                    All trainers hold current industry qualifications and certifications
                  </p>
                </div>
                <div className="group flex items-start gap-4 p-6 hover:bg-white transition-colors duration-300 cursor-default">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 bg-[#ca1254]/10 group-hover:bg-[#ca1254]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5 group-hover:text-white transition-colors duration-300 text-[#ca1254]" aria-hidden="true">
                      <path d="M12 6v6l4 2" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </div>
                  <p className="text-sm text-[#666666] leading-relaxed mt-1">
                    15+ years average industry experience per trainer
                  </p>
                </div>
                <div className="group flex items-start gap-4 p-6 hover:bg-white transition-colors duration-300 cursor-default">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 bg-[#3b3f69]/10 group-hover:bg-[#3b3f69]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 group-hover:text-white transition-colors duration-300 text-[#3b3f69]" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </div>
                  <p className="text-sm text-[#666666] leading-relaxed mt-1">
                    Trained 10,000+ participants across Australia
                  </p>
                </div>
                <div className="group flex items-start gap-4 p-6 hover:bg-white transition-colors duration-300 cursor-default">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 bg-[#ca1254]/10 group-hover:bg-[#ca1254]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 group-hover:text-white transition-colors duration-300 text-[#ca1254]" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <p className="text-sm text-[#666666] leading-relaxed mt-1">
                    Real-world emergency response backgrounds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
