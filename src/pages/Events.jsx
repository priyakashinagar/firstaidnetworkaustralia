export default function Events() {
  return (
    <main>
      <section className="relative py-16 md:py-20 overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full bg-[#ca1254]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "transparent", backgroundSize: "30px 30px" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-white/90 text-sm font-semibold border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                Event Medical Services
              </span>
              <h1 className="text-3xl md:text-[42px] lg:text-[52px] font-bold leading-[1.15] tracking-tight text-white">
                Event Medical Support for
                {" "}
                <span className="text-[#ca1254]">
                  Schools, Sports and Community Events
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed font-medium">
                Qualified first aid medics ensuring safety at events across Australia.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#event-services" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#ca1254] text-white font-semibold text-base hover:bg-[#a81040] transition-colors duration-300 shadow-lg shadow-[#ca1254]/40">
                  Explore Event Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-5 h-5" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <a href="#types" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-base hover:bg-white/20 border border-white/20 transition-colors duration-300">
                  View Event Types
                </a>
              </div>
              <div className="flex flex-wrap gap-10 pt-4 border-t border-white/10">
                <div>
                  <p className="text-2xl font-black text-white">
                    24/7
                  </p>
                  <p className="text-sm text-white/60 mt-0.5">
                    On-site Support
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">
                    100+
                  </p>
                  <p className="text-sm text-white/60 mt-0.5">
                    Events Covered
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">
                    Fast
                  </p>
                  <p className="text-sm text-white/60 mt-0.5">
                    Response Time
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img alt="Event medic team providing first aid support at a community event" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event-medical.webp" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="absolute -bottom-5 right-6 bg-[#ca1254] text-white rounded-2xl px-6 py-4 shadow-xl shadow-[#ca1254]/40 hidden sm:block">
                <p className="text-xl font-bold">
                  Nationally
                </p>
                <p className="text-sm font-medium text-white/80">
                  Qualified Medics
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="event-services" className="py-20 bg-white relative">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="space-y-8">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-sm font-bold tracking-wide uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                  Overview
                </span>
                <h2 className="text-4xl md:text-3xl md:text-4xl font-bold text-[#333333] leading-tight tracking-tight">
                  Dedicated Event Medical Support
                </h2>
                <div className="space-y-4 text-lg text-[#666666] leading-relaxed">
                  <p>
                    First Aid Network Australia also provides qualified medics for events, ensuring the safety and wellbeing of participants.
                  </p>
                  <p>
                    Our trained medical personnel are equipped to respond quickly to medical incidents and provide immediate care.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 pt-4">
                  <div className="bg-white rounded-2xl p-6 text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 mx-auto bg-[#ca1254]/10 rounded-xl flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-[#ca1254]" aria-hidden="true">
                        <path d="M12 6v6l4 2" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    </div>
                    <p className="text-2xl font-bold text-[#333333]">
                      24/7
                    </p>
                    <p className="text-sm font-medium text-[#666666] mt-1">
                      Available
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 mx-auto bg-[#ca1254]/10 rounded-xl flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-6 h-6 text-[#ca1254]" aria-hidden="true">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      </svg>
                    </div>
                    <p className="text-2xl font-bold text-[#333333]">
                      100+
                    </p>
                    <p className="text-sm font-medium text-[#666666] mt-1">
                      Events Covered
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 mx-auto bg-[#ca1254]/10 rounded-xl flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-6 h-6 text-[#ca1254]" aria-hidden="true">
                        <path d="M11 2v2" />
                        <path d="M5 2v2" />
                        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                        <path d="M8 15a6 6 0 0 0 12 0v-3" />
                        <circle cx="20" cy="10" r="2" />
                      </svg>
                    </div>
                    <p className="text-2xl font-bold text-[#333333]">
                      Rapid
                    </p>
                    <p className="text-sm font-medium text-[#666666] mt-1">
                      Response
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative lg:ml-10">
                <div className="relative aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
                  <img alt="Event medical team providing first aid support at a community event" loading="eager" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event-medical.webp" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div className="absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hidden sm:flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#ca1254] rounded-full flex items-center justify-center shadow-lg shadow-[#ca1254]/30">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-6 h-6 text-white" aria-hidden="true">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#333333]">
                      24/7
                    </p>
                    <p className="text-sm font-medium text-[#666666]">
                      Event Support
                    </p>
                  </div>
                </div>
              </div>
              {"              "}
            </div>
            {"            "}
          </div>
        </div>
      </section>
      <section id="types" className="py-20 bg-[#F5F5F5] overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
                Types of Events
              </span>
              <h2 className="text-4xl md:text-3xl md:text-4xl font-bold text-[#333333] leading-tight tracking-tight">
                Types of Events Supported
              </h2>
              <p className="mt-6 text-xl text-[#666666] max-w-2xl mx-auto">
                Our event medical services are available for a wide range of events across Australia.
              </p>
            </div>
          </div>
        </div>
        <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
          <div className="relative group/carousel">
            <button aria-label="Scroll left" className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-gray-200 flex items-center justify-center text-[#3b3f69] hover:bg-white hover:scale-110 transition-all duration-200 opacity-0 group-hover/carousel:opacity-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-5 h-5" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button aria-label="Scroll right" className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-gray-200 flex items-center justify-center text-[#3b3f69] hover:bg-white hover:scale-110 transition-all duration-200 opacity-0 group-hover/carousel:opacity-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className="absolute left-0 top-0 bottom-0 w-8 md:w-16 bg-[#3b3f69] z-[5] pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 md:w-16 bg-[#3b3f69] z-[5] pointer-events-none" />
            <div className="flex gap-5 overflow-x-hidden cursor-grab active:cursor-grabbing select-none px-4 md:px-8" style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt={"School Carnivals & Excursions"} draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/cpr-classroom.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      {"School Carnivals & Excursions"}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      On-site first aid coverage for school sporting carnivals, excursions and outdoor activities.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Sports Competitions" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/hero-training.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Sports Competitions
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Professional medical support for local and regional sporting tournaments and competitions.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Community Festivals" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-childcare.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Community Festivals
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Qualified medics ensuring safety at community festivals, fairs and public celebrations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Corporate Events" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-first-aid.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Corporate Events
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Medical personnel for corporate functions, team-building days and workplace gatherings.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Event Medical Staff" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event-medical.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Event Medical Staff
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Dedicated medical professionals equipped to handle any on-site emergency.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Public Gatherings" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/trainer.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Public Gatherings
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      First aid services for concerts, markets, charity runs and large public events.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt={"School Carnivals & Excursions"} draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/cpr-classroom.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      {"School Carnivals & Excursions"}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      On-site first aid coverage for school sporting carnivals, excursions and outdoor activities.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Sports Competitions" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/hero-training.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Sports Competitions
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Professional medical support for local and regional sporting tournaments and competitions.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Community Festivals" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-childcare.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Community Festivals
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Qualified medics ensuring safety at community festivals, fairs and public celebrations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Corporate Events" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-first-aid.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Corporate Events
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Medical personnel for corporate functions, team-building days and workplace gatherings.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Event Medical Staff" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event-medical.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Event Medical Staff
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      Dedicated medical professionals equipped to handle any on-site emergency.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] group/card">
                <div className="relative h-[340px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                  <img alt="Public Gatherings" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover group-hover/card:scale-105 transition-transform duration-700" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/trainer.webp" />
                  <div className="absolute inset-0 bg-[#222544]/60" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-white" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-white font-bold text-lg mb-2 leading-snug drop-shadow-md">
                      Public Gatherings
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                      First aid services for concerts, markets, charity runs and large public events.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-bold tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
                Why It Matters
              </span>
              <h2 className="mt-5 text-4xl md:text-3xl md:text-4xl font-bold text-[#333333] leading-tight tracking-tight">
                Why Professional Event Medics Are Important
              </h2>
              <p className="mt-6 text-xl text-[#666666] max-w-3xl mx-auto leading-relaxed">
                Having qualified medical personnel at events ensures that any medical incidents are handled swiftly and professionally, providing peace of mind for organisers and participants alike.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-7 h-7 text-[#ca1254]" aria-hidden="true">
                    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Rapid response to medical incidents on site
                </p>
              </div>
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#3b3f69]/8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-7 h-7 text-[#3b3f69]" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Professional first aid coverage for events of all sizes
                </p>
              </div>
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-7 h-7 text-[#ca1254]" aria-hidden="true">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Experienced and qualified medical personnel
                </p>
              </div>
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#3b3f69]/8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-7 h-7 text-[#3b3f69]" aria-hidden="true">
                    <path d="M11 2v2" />
                    <path d="M5 2v2" />
                    <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                    <path d="M8 15a6 6 0 0 0 12 0v-3" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Comprehensive medical equipment on site
                </p>
              </div>
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#ca1254]/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-7 h-7 text-[#ca1254]" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Compliance with event safety requirements
                </p>
              </div>
              <div className="group bg-[#F5F5F5] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#3b3f69]/8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-7 h-7 text-[#3b3f69]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <p className="text-base font-medium text-[#333333] leading-relaxed">
                  Peace of mind for event organisers and participants
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
