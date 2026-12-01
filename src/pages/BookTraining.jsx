export default function BookTraining() {
  return (
    <main className="book-page">
      <section className="noise-bg relative overflow-hidden" style={{ background: "#3b3f69", minHeight: "520px" }}>
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: "transparent", filter: "blur(12px)" }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "transparent", filter: "blur(12px)" }} />
        <div className="dot-grid-bg absolute inset-0 opacity-40 pointer-events-none" style={{ zIndex: "2" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10 pt-16 pb-20 md:pt-20 md:pb-28" style={{ zIndex: "3" }}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="flex flex-col gap-6">
              <div className="anim-up d1">
                <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 text-white/90 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full backdrop-blur-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                  </svg>
                  Training Enquiry
                </div>
              </div>
              <div className="anim-up d2">
                <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1] tracking-tight">
                  Book Your
                  {" "}
                  <span className="gradient-text">
                    First Aid
                  </span>
                  {" "}
                  Training
                </h1>
              </div>
              <div className="anim-up d3">
                <p className="text-base md:text-lg leading-relaxed max-w-lg" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Workplace, school, or community — our certified trainers come to you. Fill in the form and we'll tailor a program around your needs.
                </p>
              </div>
              <div className="anim-up d4 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                <div className="bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl px-4 py-4 text-center hover:bg-white/8 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4 text-[#ca1254] mx-auto mb-2" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  <p className="text-xl md:text-2xl font-extrabold text-white leading-none">
                    10,000+
                  </p>
                  <p className="text-[0.65rem] text-white/40 mt-1 font-medium uppercase tracking-wider">
                    People Trained
                  </p>
                </div>
                <div className="bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl px-4 py-4 text-center hover:bg-white/8 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 lucide-building-2 w-4 h-4 text-[#ca1254] mx-auto mb-2" aria-hidden="true">
                    <path d="M10 12h4" />
                    <path d="M10 8h4" />
                    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                    <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                  </svg>
                  <p className="text-xl md:text-2xl font-extrabold text-white leading-none">
                    500+
                  </p>
                  <p className="text-[0.65rem] text-white/40 mt-1 font-medium uppercase tracking-wider">
                    Organisations
                  </p>
                </div>
                <div className="bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl px-4 py-4 text-center hover:bg-white/8 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-4 h-4 text-[#ca1254] mx-auto mb-2" aria-hidden="true">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                  <p className="text-xl md:text-2xl font-extrabold text-white leading-none">
                    15+
                  </p>
                  <p className="text-[0.65rem] text-white/40 mt-1 font-medium uppercase tracking-wider">
                    Years Experience
                  </p>
                </div>
                <div className="bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl px-4 py-4 text-center hover:bg-white/8 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check w-4 h-4 text-[#ca1254] mx-auto mb-2" aria-hidden="true">
                    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <p className="text-xl md:text-2xl font-extrabold text-white leading-none">
                    100%
                  </p>
                  <p className="text-[0.65rem] text-white/40 mt-1 font-medium uppercase tracking-wider">
                    Cert. Pass Rate
                  </p>
                </div>
              </div>
              <div className="anim-up d5 flex flex-wrap gap-5 items-center mt-1">
                <a href="tel:0296272659" className="flex items-center gap-2.5 text-white/50 hover:text-white/80 transition-colors text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </div>
                  02 9627 2659
                </a>
                <a href="mailto:admin@firstaidnetworkaustralia.com.au" className="flex items-center gap-2.5 text-white/50 hover:text-white/80 transition-colors text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                  </div>
                  admin@firstaidnetworkaustralia.com.au
                </a>
              </div>
            </div>
            <div className="anim-right d3">
              <div className="bg-white rounded-3xl overflow-hidden" style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.25)" }}>
                <div className="px-8 pt-8 pb-5">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-9 h-9 rounded-xl bg-[#3b3f69] flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles w-4 h-4 text-white" aria-hidden="true">
                        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                        <path d="M20 2v4" />
                        <path d="M22 4h-4" />
                        <circle cx="4" cy="20" r="2" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-bold text-[#222544]">
                      Training Request
                    </h2>
                  </div>
                  <p className="text-sm text-[#999] mt-1 ml-12">
                    Fill in your details and we'll handle the rest.
                  </p>
                </div>
                <div className="px-8 pb-6">
                  <form noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="fullName" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                          {"Full Name "}
                          <span className="text-[#ca1254]">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb]" aria-hidden="true">
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                          <input id="fullName" type="text" placeholder="Jane Smith" className="form-input w-full pl-9 pr-4 py-3 rounded-xl border text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69] bg-[#f8f8fb] border-gray-200" name="fullName" defaultValue="" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="organisation" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                          Organisation
                        </label>
                        <div className="relative">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 lucide-building-2 absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb]" aria-hidden="true">
                            <path d="M10 12h4" />
                            <path d="M10 8h4" />
                            <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                            <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                            <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                          </svg>
                          <input id="organisation" type="text" placeholder="Company / School" className="form-input w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#f8f8fb] text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69]" name="organisation" defaultValue="" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="participants" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                        Number of Participants
                      </label>
                      <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb]" aria-hidden="true">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <circle cx="9" cy="7" r="4" />
                        </svg>
                        <input id="participants" type="number" min="1" placeholder="e.g. 15" className="form-input w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#f8f8fb] text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69]" name="participants" defaultValue="" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="phone" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                          {"Phone "}
                          <span className="text-[#ca1254]">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb]" aria-hidden="true">
                            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                          </svg>
                          <input id="phone" type="tel" placeholder="0400 000 000" className="form-input w-full pl-9 pr-4 py-3 rounded-xl border text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69] bg-[#f8f8fb] border-gray-200" name="phone" defaultValue="" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                          {"Email "}
                          <span className="text-[#ca1254]">
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb]" aria-hidden="true">
                            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                          </svg>
                          <input id="email" type="email" placeholder="you@example.com" className="form-input w-full pl-9 pr-4 py-3 rounded-xl border text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69] bg-[#f8f8fb] border-gray-200" name="email" defaultValue="" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-[11px] font-bold text-[#3b3f69] uppercase tracking-wider mb-1.5">
                        Message
                      </label>
                      <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square absolute left-3 top-3.5 w-4 h-4 text-[#bbb]" aria-hidden="true">
                          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                        </svg>
                        <textarea id="message" name="message" rows="3" placeholder="Tell us about your training requirements, preferred dates, location..." className="form-input w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#f8f8fb] text-sm text-[#333] placeholder:text-[#ccc] focus:outline-none focus:border-[#3b3f69] resize-none" />
                      </div>
                    </div>
                    <button type="submit" className="btn-submit group w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-xl text-white font-bold text-sm hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed" style={{ background: "#ca1254", boxShadow: "0 8px 24px rgba(203,21,78,0.35), inset 0 1px 0 rgba(255,255,255,0.15)" }}>
                      Request Training Consultation
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </form>
                </div>
                <div className="border-t border-gray-100 bg-[#fbfbfd] px-8 py-3.5 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#aaa]">
                  <span className="flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-3.5 h-3.5 text-[#10b981]" aria-hidden="true">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    {"Secure & private"}
                  </span>
                  <span className="w-px h-3 bg-gray-200" />
                  <span className="flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5 text-[#3b3f69]" aria-hidden="true">
                      <path d="M12 6v6l4 2" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    Reply within 1 day
                  </span>
                  <span className="w-px h-3 bg-gray-200" />
                  <span className="flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    No spam, ever
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-px left-0 right-0 pointer-events-none" style={{ zIndex: "4" }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full" preserveAspectRatio="none">
            <path d="M0 40L48 36.7C96 33.3 192 26.7 288 26.7C384 26.7 480 33.3 576 40C672 46.7 768 53.3 864 50C960 46.7 1056 33.3 1152 30C1248 26.7 1344 33.3 1392 36.7L1440 40V80H0V40Z" fill="#FAFAFA" />
          </svg>
        </div>
      </section>
      <section className="bg-[#FAFAFA] py-16 lg:py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#ca1254] mb-2 block">
              Simple Process
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#222544]">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
            <div className="relative flex flex-col items-center text-center px-6">
              <div className="hidden md:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-0.5" style={{ background: "#ca1254" }} />
              <div className="relative w-11 h-11 rounded-full flex items-center justify-center text-sm font-extrabold text-white mb-4" style={{ background: "#ca1254", boxShadow: "0 6px 16px rgba(203,21,78,0.3)" }}>
                01
              </div>
              <h3 className="text-base font-bold text-[#222544] mb-1.5">
                Submit Enquiry
              </h3>
              <p className="text-sm text-[#888] leading-relaxed max-w-[220px]">
                Fill in the form with your details and requirements.
              </p>
            </div>
            <div className="relative flex flex-col items-center text-center px-6">
              <div className="hidden md:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-0.5" style={{ background: "#ca1254" }} />
              <div className="relative w-11 h-11 rounded-full flex items-center justify-center text-sm font-extrabold text-white mb-4" style={{ background: "#ca1254", boxShadow: "0 6px 16px rgba(203,21,78,0.3)" }}>
                02
              </div>
              <h3 className="text-base font-bold text-[#222544] mb-1.5">
                Get a Tailored Quote
              </h3>
              <p className="text-sm text-[#888] leading-relaxed max-w-[220px]">
                We design a program around your needs and schedule.
              </p>
            </div>
            <div className="relative flex flex-col items-center text-center px-6">
              <div className="relative w-11 h-11 rounded-full flex items-center justify-center text-sm font-extrabold text-white mb-4" style={{ background: "#ca1254", boxShadow: "0 6px 16px rgba(203,21,78,0.3)" }}>
                03
              </div>
              <h3 className="text-base font-bold text-[#222544] mb-1.5">
                Training Delivered
              </h3>
              <p className="text-sm text-[#888] leading-relaxed max-w-[220px]">
                Our certified trainers come to you — anywhere in Australia.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#ca1254] mb-2 block">
              Why Choose Us
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#222544] mb-3">
              Everything you need, nothing you don't.
            </h2>
            <p className="text-sm text-[#888] max-w-lg mx-auto">
              We make first aid training simple, flexible, and effective for organisations of every size.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#6366f112" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5" aria-hidden="true" style={{ color: "#6366f1" }}>
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                Nationally Recognised
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                All courses are RTO-certified and nationally accredited.
              </p>
            </div>
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#ca125412" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-5 h-5" aria-hidden="true" style={{ color: "#ca1254" }}>
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                We Come to You
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                On-site training at your workplace, school, or venue.
              </p>
            </div>
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#0ea5e912" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5" aria-hidden="true" style={{ color: "#0ea5e9" }}>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                Any Group Size
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                From small teams to large corporate events, fully flexible.
              </p>
            </div>
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#f59e0b12" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-check w-5 h-5" aria-hidden="true" style={{ color: "#f59e0b" }}>
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                  <path d="m9 16 2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                Flexible Scheduling
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                Weekdays, weekends, and after-hours sessions available.
              </p>
            </div>
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#10b98112" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5" aria-hidden="true" style={{ color: "#10b981" }}>
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                Expert Trainers
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                Delivered by qualified healthcare professionals.
              </p>
            </div>
            <div className="benefit-card bg-[#fafafa] rounded-2xl border border-gray-100 p-6 cursor-default">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "#8b5cf612" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headphones w-5 h-5" aria-hidden="true" style={{ color: "#8b5cf6" }}>
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-[#222544] mb-1">
                Ongoing Support
              </h3>
              <p className="text-sm text-[#888] leading-relaxed">
                Post-training support and refresher courses included.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#FAFAFA] py-16 lg:py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative bg-[#3b3f69] rounded-3xl p-10 lg:p-14 overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-transparent blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-transparent blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex gap-1 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                </div>
                <blockquote className="text-white/90 text-base lg:text-lg leading-relaxed font-medium italic mb-6">
                  “The trainer was fantastic — engaging, knowledgeable, and incredibly professional. Our whole team felt confident after the session.”
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm">
                    S
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Sarah M.
                    </p>
                    <p className="text-white/45 text-xs">
                      HR Manager, Brisbane
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-3">
                  Ready to get started?
                </h3>
                <p className="text-white/55 text-sm leading-relaxed mb-6">
                  Get in touch today and we'll have your training organised in no time.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:0296272659" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-white/15 transition-all backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 text-[#ca1254]" aria-hidden="true">
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    02 9627 2659
                  </a>
                  <a href="mailto:admin@firstaidnetworkaustralia.com.au" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-white/15 transition-all backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-4 h-4 text-[#ca1254]" aria-hidden="true">
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                    Email Us
                  </a>
                </div>
                <div className="flex items-center gap-2 text-white/40 text-xs mt-4 justify-center md:justify-start">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  We typically respond within 1 business day
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
