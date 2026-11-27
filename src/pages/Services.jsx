import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <main className="bg-white">
      <div className="pt-8 md:pt-12">
        <section className="pt-8 pb-16 md:pt-10 md:pb-24 relative overflow-hidden bg-white">
          <div className="absolute top-0 left-0 w-full h-px bg-gray-100" />
          <div className="relative z-10 mx-auto max-w-[1200px] px-4 lg:px-8 mb-14">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="max-w-3xl mx-auto text-center">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6" style={{ background: "rgba(202,18,84,0.08)", color: "#ca1254", border: "1px solid rgba(202,18,84,0.15)" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                  What We Offer
                </span>
                <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-[#1a1a2e] leading-tight tracking-tight mb-4">
                  Our Services
                </h2>
                <p className="text-base md:text-[18px] text-gray-500 leading-relaxed font-medium max-w-3xl mx-auto">
                  Training is delivered by qualified and experienced registered nurses. Upon successful completion, participants will receive a nationally recognised certification.
                </p>
              </div>
            </div>
          </div>
          <div className="relative z-10">
            <button className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer bg-white shadow-lg border border-gray-100 hover:shadow-xl" aria-label="Scroll left">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer bg-white shadow-lg border border-gray-100 hover:shadow-xl" aria-label="Scroll right">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #ffffff, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #ffffff, transparent)" }} />
            <div className="overflow-hidden cursor-grab active:cursor-grabbing select-none">
              <div className="flex items-stretch gap-7 will-change-transform" style={{ width: "max-content" }}>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-cpr.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-5 h-5 text-white" aria-hidden="true">
                          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course covers the essential skills needed to perform CPR in line with Australian Resuscitation Council guidelines. Participants will learn to respond to cardiac emergencies, perform chest compressions and rescue breaths, and use an automated external defibrillator (AED).
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/cpr-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID011 Provide First Aid (Including CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/compensive%20first%20aid.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-5 h-5 text-white" aria-hidden="true">
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="M9 12h6" />
                          <path d="M12 9v6" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID011 Provide First Aid (Including CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This comprehensive course includes all elements of HLTAID009 plus additional first aid skills. Participants will learn to manage a range of common emergencies including bleeding, burns, fractures, and medical conditions like asthma or anaphylaxis.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/provide-first-aid">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID012 Provide First Aid in an Education and Care Setting" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/education.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                          <path d="M15 12h.01" />
                          <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                          <path d="M9 12h.01" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID012 Provide First Aid in an Education and Care Setting
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course is tailored for those working in childcare, early education, and school settings. It covers first aid response to infants and children, including asthma, anaphylaxis, and other childhood-specific emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/first-aid-education-care">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Anaphylaxis and Asthma Management Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/anaphylaxis.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wind w-5 h-5 text-white" aria-hidden="true">
                          <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                          <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                          <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Anaphylaxis and Asthma Management Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This training focuses on the prevention, recognition, and emergency management of anaphylaxis and asthma incidents. It is particularly useful for schools and childcare settings to ensure staff are equipped to respond to allergic and asthmatic emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/anaphylaxis-asthma-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="RAMOAP Training for NSW Teachers" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/infection.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5 text-white" aria-hidden="true">
                          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                          <path d="M22 10v6" />
                          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        RAMOAP Training for NSW Teachers
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A specialised course designed for New South Wales school teachers. It focuses on recognizing and managing medical emergencies in a school environment, ensuring staff can respond effectively to student health crises.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/ramoap-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Community Clinical Awareness Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/community.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5 text-white" aria-hidden="true">
                          <path d="M11 2v2" />
                          <path d="M5 2v2" />
                          <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                          <path d="M8 15a6 6 0 0 0 12 0v-3" />
                          <circle cx="20" cy="10" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Community Clinical Awareness Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A non-accredited course aimed at community support workers. It includes training on recognizing clinical signs of conditions like stroke, heart attack, sepsis, and diabetes-related complications. It also covers practical skills like checking blood pressure and blood glucose levels.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/community-clinical-awareness">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Drug and Alcohol Testing" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/drug.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical w-5 h-5 text-white" aria-hidden="true">
                          <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
                          <path d="M6.453 15h11.094" />
                          <path d="M8.5 2h7" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Drug and Alcohol Testing
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We offer on-site saliva-based drug and alcohol testing to help organisations maintain a safe workplace. This service can be integrated into training schedules as we move through different regions.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/drug-alcohol-testing">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Event Medics and On-Site Medical Support" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event%20medical%20services.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ambulance w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 10H6" />
                          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                          <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
                          <path d="M8 8v4" />
                          <path d="M9 18h6" />
                          <circle cx="17" cy="18" r="2" />
                          <circle cx="7" cy="18" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Event Medics and On-Site Medical Support
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        In addition to training, we provide qualified medics for events such as school carnivals, excursions, corporate functions, and community gatherings. Our event medics are equipped to handle on-site medical situations and ensure participant safety.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/event-medics">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Custom and Tailored Training Solutions" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/custom%20and%20tailored.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-5 h-5 text-white" aria-hidden="true">
                          <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Custom and Tailored Training Solutions
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We understand that every organisation has unique needs. Therefore, we offer the flexibility to create tailored training modules, including non-accredited mental health strategies, additional infection control topics, or any other area of focus your team requires.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/custom-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-cpr.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-5 h-5 text-white" aria-hidden="true">
                          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course covers the essential skills needed to perform CPR in line with Australian Resuscitation Council guidelines. Participants will learn to respond to cardiac emergencies, perform chest compressions and rescue breaths, and use an automated external defibrillator (AED).
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/cpr-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID011 Provide First Aid (Including CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/compensive%20first%20aid.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-5 h-5 text-white" aria-hidden="true">
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="M9 12h6" />
                          <path d="M12 9v6" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID011 Provide First Aid (Including CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This comprehensive course includes all elements of HLTAID009 plus additional first aid skills. Participants will learn to manage a range of common emergencies including bleeding, burns, fractures, and medical conditions like asthma or anaphylaxis.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/provide-first-aid">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID012 Provide First Aid in an Education and Care Setting" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/education.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                          <path d="M15 12h.01" />
                          <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                          <path d="M9 12h.01" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID012 Provide First Aid in an Education and Care Setting
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course is tailored for those working in childcare, early education, and school settings. It covers first aid response to infants and children, including asthma, anaphylaxis, and other childhood-specific emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/first-aid-education-care">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Anaphylaxis and Asthma Management Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/anaphylaxis.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wind w-5 h-5 text-white" aria-hidden="true">
                          <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                          <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                          <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Anaphylaxis and Asthma Management Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This training focuses on the prevention, recognition, and emergency management of anaphylaxis and asthma incidents. It is particularly useful for schools and childcare settings to ensure staff are equipped to respond to allergic and asthmatic emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/anaphylaxis-asthma-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="RAMOAP Training for NSW Teachers" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/infection.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5 text-white" aria-hidden="true">
                          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                          <path d="M22 10v6" />
                          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        RAMOAP Training for NSW Teachers
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A specialised course designed for New South Wales school teachers. It focuses on recognizing and managing medical emergencies in a school environment, ensuring staff can respond effectively to student health crises.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/ramoap-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Community Clinical Awareness Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/community.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5 text-white" aria-hidden="true">
                          <path d="M11 2v2" />
                          <path d="M5 2v2" />
                          <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                          <path d="M8 15a6 6 0 0 0 12 0v-3" />
                          <circle cx="20" cy="10" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Community Clinical Awareness Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A non-accredited course aimed at community support workers. It includes training on recognizing clinical signs of conditions like stroke, heart attack, sepsis, and diabetes-related complications. It also covers practical skills like checking blood pressure and blood glucose levels.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/community-clinical-awareness">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Drug and Alcohol Testing" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/drug.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical w-5 h-5 text-white" aria-hidden="true">
                          <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
                          <path d="M6.453 15h11.094" />
                          <path d="M8.5 2h7" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Drug and Alcohol Testing
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We offer on-site saliva-based drug and alcohol testing to help organisations maintain a safe workplace. This service can be integrated into training schedules as we move through different regions.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/drug-alcohol-testing">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Event Medics and On-Site Medical Support" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event%20medical%20services.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ambulance w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 10H6" />
                          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                          <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
                          <path d="M8 8v4" />
                          <path d="M9 18h6" />
                          <circle cx="17" cy="18" r="2" />
                          <circle cx="7" cy="18" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Event Medics and On-Site Medical Support
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        In addition to training, we provide qualified medics for events such as school carnivals, excursions, corporate functions, and community gatherings. Our event medics are equipped to handle on-site medical situations and ensure participant safety.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/event-medics">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Custom and Tailored Training Solutions" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/custom%20and%20tailored.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-5 h-5 text-white" aria-hidden="true">
                          <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Custom and Tailored Training Solutions
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We understand that every organisation has unique needs. Therefore, we offer the flexibility to create tailored training modules, including non-accredited mental health strategies, additional infection control topics, or any other area of focus your team requires.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/custom-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-cpr.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-5 h-5 text-white" aria-hidden="true">
                          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID009 Provide Cardiopulmonary Resuscitation (CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course covers the essential skills needed to perform CPR in line with Australian Resuscitation Council guidelines. Participants will learn to respond to cardiac emergencies, perform chest compressions and rescue breaths, and use an automated external defibrillator (AED).
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/cpr-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID011 Provide First Aid (Including CPR)" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/compensive%20first%20aid.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-5 h-5 text-white" aria-hidden="true">
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="M9 12h6" />
                          <path d="M12 9v6" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID011 Provide First Aid (Including CPR)
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This comprehensive course includes all elements of HLTAID009 plus additional first aid skills. Participants will learn to manage a range of common emergencies including bleeding, burns, fractures, and medical conditions like asthma or anaphylaxis.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/provide-first-aid">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="HLTAID012 Provide First Aid in an Education and Care Setting" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/education.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-baby w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
                          <path d="M15 12h.01" />
                          <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
                          <path d="M9 12h.01" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        HLTAID012 Provide First Aid in an Education and Care Setting
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This course is tailored for those working in childcare, early education, and school settings. It covers first aid response to infants and children, including asthma, anaphylaxis, and other childhood-specific emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/first-aid-education-care">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Anaphylaxis and Asthma Management Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/anaphylaxis.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wind w-5 h-5 text-white" aria-hidden="true">
                          <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                          <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                          <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Anaphylaxis and Asthma Management Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        This training focuses on the prevention, recognition, and emergency management of anaphylaxis and asthma incidents. It is particularly useful for schools and childcare settings to ensure staff are equipped to respond to allergic and asthmatic emergencies.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/anaphylaxis-asthma-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="RAMOAP Training for NSW Teachers" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/infection.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5 text-white" aria-hidden="true">
                          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                          <path d="M22 10v6" />
                          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        RAMOAP Training for NSW Teachers
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A specialised course designed for New South Wales school teachers. It focuses on recognizing and managing medical emergencies in a school environment, ensuring staff can respond effectively to student health crises.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/ramoap-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Community Clinical Awareness Training" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/community.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5 text-white" aria-hidden="true">
                          <path d="M11 2v2" />
                          <path d="M5 2v2" />
                          <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                          <path d="M8 15a6 6 0 0 0 12 0v-3" />
                          <circle cx="20" cy="10" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Community Clinical Awareness Training
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        A non-accredited course aimed at community support workers. It includes training on recognizing clinical signs of conditions like stroke, heart attack, sepsis, and diabetes-related complications. It also covers practical skills like checking blood pressure and blood glucose levels.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/community-clinical-awareness">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Drug and Alcohol Testing" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/drug.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical w-5 h-5 text-white" aria-hidden="true">
                          <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
                          <path d="M6.453 15h11.094" />
                          <path d="M8.5 2h7" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Drug and Alcohol Testing
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We offer on-site saliva-based drug and alcohol testing to help organisations maintain a safe workplace. This service can be integrated into training schedules as we move through different regions.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/drug-alcohol-testing">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Event Medics and On-Site Medical Support" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event%20medical%20services.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#3b3f69", boxShadow: "0 4px 16px #3b3f6950" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ambulance w-5 h-5 text-white" aria-hidden="true">
                          <path d="M10 10H6" />
                          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                          <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
                          <path d="M8 8v4" />
                          <path d="M9 18h6" />
                          <circle cx="17" cy="18" r="2" />
                          <circle cx="7" cy="18" r="2" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Event Medics and On-Site Medical Support
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        In addition to training, we provide qualified medics for events such as school carnivals, excursions, corporate functions, and community gatherings. Our event medics are equipped to handle on-site medical situations and ensure participant safety.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#3b3f69" }} to="/services/event-medics">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#3b3f69" }} />
                  </div>
                </div>
                <div className="group relative flex-shrink-0 w-[300px] sm:w-[330px] md:w-[350px] self-stretch">
                  <div className="relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img alt="Custom and Tailored Training Solutions" loading="eager" decoding="async" data-nimg="fill" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/custom%20and%20tailored.webp" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: "#ca1254", boxShadow: "0 4px 16px #ca125450" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-5 h-5 text-white" aria-hidden="true">
                          <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-gray-800 shadow-md">
                          View Course
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3 h-3" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <h3 className="text-base md:text-[17px] font-bold text-[#1a1a2e] leading-snug mb-3 min-h-[44px] md:min-h-[48px] line-clamp-2">
                        Custom and Tailored Training Solutions
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed line-clamp-3">
                        We understand that every organisation has unique needs. Therefore, we offer the flexibility to create tailored training modules, including non-accredited mental health strategies, additional infection control topics, or any other area of focus your team requires.
                      </p>
                      <div className="mt-auto pt-5">
                        <Link className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3" style={{ color: "#ca1254" }} to="/services/custom-training">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" style={{ background: "#ca1254" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
