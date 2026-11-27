import { Link } from 'react-router-dom';

export default function CprTraining() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#3b3f69] py-12 md:py-16">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/10 blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-black/10 blur-3xl animate-blob-delay" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="max-w-2xl mb-12 lg:mb-0">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-6 border border-white/10 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
                  HLTAID009 Provide cardiopulmonary resuscitation
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-4xl font-semibold text-white leading-tight mb-6">
                  Master Lifesaving CPR Skills
                </h1>
                <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-xl font-medium">
                  Comprehensive training delivered by healthcare professionals to give you the confidence to act when every second counts.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  {"Face-to-face & Blended"}
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  {"All workplaces & community"}
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                  ARC Guidelines
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#ca1254]/90 text-white font-semibold px-8 py-3 rounded-lg shadow-lg shadow-[#ca1254]/30"} to="/book-training">
                  {"Book This Training "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link data-slot="button" className={"whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"} to="/contact">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 mr-2" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="flex-shrink-0 w-full lg:w-[440px]">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 aspect-[4/3]">
                <img alt="CPR training" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/course-cpr.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                  Life-Saving Skills
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "transparent" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="text-center mb-10" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/[0.07] text-[#ca1254] text-sm font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
              Emergency Framework
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e]">
              The DRSABCD Action Plan
            </h2>
            <p className="text-[#64648c] mt-3 max-w-2xl mx-auto">
              Follow these seven steps in sequence to assess and respond to any life-threatening emergency.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#ca1254", boxShadow: "0 4px 14px #ca125440" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#3b3f69" }}>
                    D
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Danger
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Ensure the scene is safe for you, bystanders and the casualty before approaching
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#3b3f69", boxShadow: "0 4px 14px #3b3f6940" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#ca1254" }}>
                    R
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Response
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Check consciousness, call their name and squeeze their shoulders firmly
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#ca1254", boxShadow: "0 4px 14px #ca125440" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#3b3f69" }}>
                    S
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Send Help
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Call 000 or ask a bystander to call. Confirm the ambulance is dispatched
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#3b3f69", boxShadow: "0 4px 14px #3b3f6940" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#ca1254" }}>
                    A
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Airway
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Head-tilt chin-lift to open the airway. Remove any visible obstructions
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#ca1254", boxShadow: "0 4px 14px #ca125440" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#3b3f69" }}>
                    B
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Breathing
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Look, listen and feel for normal breathing, assess for no more than 10 seconds
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#3b3f69", boxShadow: "0 4px 14px #3b3f6940" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#ca1254" }}>
                    C
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  CPR
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  {"30 compressions then 2 rescue breaths. Push hard & fast at 100120 per minute"}
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#ca1254]/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full cursor-default select-none">
                <div className="relative mb-3 mt-1">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#ca1254", boxShadow: "0 4px 14px #ca125440" }}>
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm" style={{ backgroundColor: "#3b3f69" }}>
                    D
                  </span>
                </div>
                <p className="font-bold text-[#1a1a2e] text-sm mb-1">
                  Defib
                </p>
                <p className="text-[#64648c] text-[11px] leading-relaxed">
                  Attach an AED as soon as possible and follow the voice and visual prompts
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F7F7FA]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="mb-8" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/[0.07] text-[#3b3f69] text-sm font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
              Key Learning Outcomes
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e]">
              What You Will Learn
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div className="h-full" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group bg-white rounded-2xl p-7 border border-[#E8E8F0] border-l-4 border-l-[#3b3f69] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#3b3f69] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-5 h-5 text-white" aria-hidden="true">
                      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e]">
                    CPR Techniques
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#3b3f69]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Perform effective adult CPR, 30:2 ratio, 100120 compressions per minute
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#3b3f69]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Perform infant and child CPR with the correct modified technique
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#3b3f69]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Safely operate an Automated External Defibrillator (AED)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#3b3f69]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Place a casualty into the lateral (recovery) position
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#3b3f69]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Manage an unconscious but breathing casualty until help arrives
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="h-full" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group bg-white rounded-2xl p-7 border border-[#E8E8F0] border-l-4 border-l-[#ca1254] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#ca1254] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-5 h-5 text-white" aria-hidden="true">
                      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e]">
                    Emergency Response
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#ca1254]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Recognise the signs and symptoms of cardiac arrest
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#ca1254]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Communicate clearly with Triple Zero (000) emergency services
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#ca1254]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Understand the chain of survival and why each link matters
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#ca1254]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <polyline points="17 11 19 13 23 9" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Apply legal and duty of care requirements in an emergency
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#ca1254]/10 flex items-center justify-center">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5 text-[#ca1254]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </span>
                    <span className="text-[#64648c] text-sm leading-relaxed">
                      Respond confidently in workplace, home or community settings
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#ca1254]/4 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#3b3f69]/4 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="mb-10" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/10 text-[#ca1254] text-sm font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
              Delivery Options
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e]">
              How Training Is Delivered
            </h2>
            <p className="text-[#64648c] mt-3 max-w-xl">
              Choose the format that suits your team, whether a full hands-on session or flexible blended learning.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-0 rounded-2xl border border-[#E8E8F0] overflow-hidden bg-white shadow-sm">
            <div className="p-8 border-b md:border-b-0 md:border-r border-[#E8E8F0] hover:bg-[#F7F7FA] transition-colors duration-300" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md" style={{ backgroundColor: "#3b3f69", boxShadow: "0 4px 14px rgba(59,57,105,0.25)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-7 h-7 text-white" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-bold text-[#1a1a2e]">
                  Face-to-Face Training
                </h3>
                <span className="px-2.5 py-1 rounded-full bg-[#3b3f69]/10 text-[#3b3f69] text-xs font-semibold">
                  ~4 hours
                </span>
              </div>
              <p className="text-[#64648c] text-sm leading-relaxed mb-6">
                Full practical training delivered at your workplace or our training facility. Best for teams who want everything in one session.
              </p>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Hands-on CPR manikin practice
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  AED trainer operation
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  On-site at your workplace or venue
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Immediate practical assessment
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#3b3f69] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Ideal for groups of 624 participants
                </li>
              </ul>
            </div>
            <div className="p-8 hover:bg-[#F7F7FA] transition-colors duration-300" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md" style={{ backgroundColor: "#ca1254", boxShadow: "0 4px 14px rgba(203,21,78,0.25)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-monitor w-7 h-7 text-white" aria-hidden="true">
                  <rect width="20" height="14" x="2" y="3" rx="2" />
                  <line x1="8" x2="16" y1="21" y2="21" />
                  <line x1="12" x2="12" y1="17" y2="21" />
                </svg>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-bold text-[#1a1a2e]">
                  Blended Learning
                </h3>
                <span className="px-2.5 py-1 rounded-full bg-[#ca1254]/10 text-[#ca1254] text-xs font-semibold">
                  Flexible
                </span>
              </div>
              <p className="text-[#64648c] text-sm leading-relaxed mb-6">
                Complete the theory component online at your own pace, then attend a shorter face-to-face practical session. Ideal for busy teams.
              </p>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Online theory, self-paced, anytime
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Shorter in-person practical (~2 hours)
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Perfect for dispersed or multi-site teams
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Same nationally recognised outcome
                </li>
                <li className="flex items-center gap-2.5 text-sm text-[#333333]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4 text-[#ca1254] flex-shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Available at locations across the region
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F7F7FA] relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/[0.07] text-[#3b3f69] text-sm font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
                Who Should Attend
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
                Who Needs CPR Training?
              </h2>
              <p className="text-[#64648c] leading-relaxed text-base mb-7">
                CPR certification is a legal requirement across many industries in Australia and a vital life skill for everyone. This course is suitable for:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "0ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Workplace staff & safety officers"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "30ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Teachers & childcare providers"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "60ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <polyline points="17 11 19 13 23 9" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Healthcare & support workers"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "90ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Fitness instructors & coaches"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "120ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Aged care & disability workers"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "150ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Sports clubs & community groups"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "180ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    {"Parents & family caregivers"}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#3b3f69]/25 hover:shadow-sm transition-all duration-200" style={{ transitionDelay: "210ms" }}>
                  <span className="w-8 h-8 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#3b3f69]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="8" r="7" />
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                    </svg>
                  </span>
                  <span className="text-[#333333] text-sm font-medium">
                    Anyone seeking CPR certification
                  </span>
                </div>
              </div>
            </div>
            <div className="relative" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                <img alt="CPR classroom training" loading="eager" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/cpr-classroom.webp" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="bg-[#ca1254]/10 rounded-2xl p-6 border border-[#ca1254]/20 text-center">
                <p className="text-2xl font-semibold text-[#ca1254]">
                  ARC
                </p>
                <p className="text-sm font-medium mt-1">
                  Guidelines Met
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#ca1254] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "transparent, transparent)" }} />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Ready to Book CPR Training?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto font-medium">
            Book a session for your team or contact us to discuss your training needs. We deliver across the region with flexible scheduling.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 has-[>svg]:px-3 bg-white text-[#ca1254] hover:bg-white/90 font-bold px-10 py-3 rounded-lg shadow-lg text-base"} to="/book-training">
              Book This Training
            </Link>
            <Link data-slot="button" className={"whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/50 bg-[#3b3f69] text-white hover:bg-[#ca1254] hover:text-white font-semibold px-8 py-3 rounded-lg text-base transition-colors duration-200"} to="/contact">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 mr-2" aria-hidden="true">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              Contact Us
            </Link>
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
                  HLTAID009
                  {": "}
                  Provide Cardiopulmonary Resuscitation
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
