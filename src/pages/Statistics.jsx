import { Link } from 'react-router-dom';

export default function Statistics() {
  return (
    <main>
      <section className="relative pt-16 pb-14 md:pt-20 md:pb-16 overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full bg-[#ca1254]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-32 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
        <svg className="absolute bottom-0 left-0 right-0 w-full opacity-[0.05] pointer-events-none" height="100" viewBox="0 0 1440 100" preserveAspectRatio="none" fill="none">
          <path d="M0 50 L280 50 L295 20 L310 80 L325 10 L340 75 L355 48 L580 48 L595 50 L870 50 L885 20 L900 80 L915 10 L930 75 L945 48 L1160 48 L1175 50 L1440 50" stroke="white" strokeWidth="2" />
        </svg>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "transparent", backgroundSize: "28px 28px" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12 z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 text-white/80 text-xs font-semibold border border-white/15 mb-8 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                {"CPR & First Aid Statistics  Australia"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-6">
                The Numbers That Make
                <br />
                <span className="text-[#ca1254]">
                  First Aid Training
                </span>
                <br />
                <span className="text-[#ca1254]">
                  Essential
                </span>
              </h1>
              <p className="text-base md:text-lg text-white/60 leading-relaxed max-w-lg mb-10 font-medium">
                Every statistic on this page represents a real life. These are the facts behind why knowing CPR is one of the most important skills any Australian can have.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive py-2 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 px-8 h-12 text-sm"} to="/services">
                  Explore Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 py-2 has-[>svg]:px-3 border-white/25 text-white bg-white/8 hover:bg-white/15 font-semibold rounded-full px-8 h-12 text-sm transition-all duration-300"} to="/book-training">
                  Book Training
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="rounded-3xl bg-[#ca1254]/20 border border-[#ca1254]/35 p-6 text-center backdrop-blur-sm hover:scale-105 shadow-lg transition-all duration-300">
                <p className="text-3xl font-semibold text-white tracking-tight mb-2">
                  32,000+
                </p>
                <div className="w-8 h-px bg-white/30 mx-auto mb-2" />
                <p className="text-xs text-white/80 font-medium leading-snug">
                  Cardiac arrests
                  <br />
                  per year in Australia
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 border border-white/20 p-6 text-center backdrop-blur-sm hover:scale-105 shadow-lg transition-all duration-300">
                <p className="text-3xl font-semibold text-white tracking-tight mb-2">
                  ~70
                </p>
                <div className="w-8 h-px bg-white/30 mx-auto mb-2" />
                <p className="text-xs text-white/80 font-medium leading-snug">
                  Cardiac arrests
                  <br />
                  every single day
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 border border-white/20 p-6 text-center backdrop-blur-sm hover:scale-105 shadow-lg transition-all duration-300">
                <p className="text-3xl font-semibold text-white tracking-tight mb-2">
                  Only 10%
                </p>
                <div className="w-8 h-px bg-white/30 mx-auto mb-2" />
                <p className="text-xs text-white/80 font-medium leading-snug">
                  Currently survive
                  <br />
                  out-of-hospital arrest
                </p>
              </div>
              <div className="rounded-3xl bg-[#ca1254]/20 border border-[#ca1254]/35 p-6 text-center backdrop-blur-sm hover:scale-105 shadow-lg transition-all duration-300">
                <p className="text-3xl font-semibold text-white tracking-tight mb-2">
                  80%
                </p>
                <div className="w-8 h-px bg-white/30 mx-auto mb-2" />
                <p className="text-xs text-white/80 font-medium leading-snug">
                  Of cardiac arrests
                  <br />
                  happen at home
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="mb-16">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-xs font-bold uppercase tracking-widest mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                Cardiac Arrest in Australia
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#222544] tracking-tight leading-tight max-w-lg">
                Understanding the Scale of the Crisis
              </h2>
            </div>
          </div>
          <div className="grid lg:grid-cols-5 gap-10 md:gap-16">
            <div className="lg:col-span-3" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative rounded-3xl overflow-hidden p-9 flex flex-col justify-between min-h-[360px] h-full" style={{ background: "#3b3f69" }}>
                <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full bg-[#ca1254]/15 blur-3xl pointer-events-none" />
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/70 text-xs font-semibold w-fit border border-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                  Annual cardiac arrests
                </span>
                <div className="relative z-10 mt-8 flex flex-col gap-4">
                  <p className="text-4xl md:text-3xl md:text-4xl font-bold text-white tracking-tight leading-none mb-2">
                    <span data-count="32000" data-suffix="+" data-prefix="">
                      0+
                    </span>
                  </p>
                  <p className="text-lg font-medium text-white/90 leading-snug">
                    Australians experience out-of-hospital cardiac arrest every year
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed max-w-md">
                    Over 32,000 cardiac arrests occur outside of hospitals annually  one of the highest rates in the developed world. Most happen without warning.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-8" style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group relative rounded-3xl bg-[#F9F9FC] border border-gray-100 p-8 md:p-9 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex-1 flex flex-col gap-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#3b3f69] rounded-t-3xl" />
                <div className="w-11 h-11 rounded-2xl bg-[#3b3f69]/10 flex items-center justify-center mb-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <p className="text-3xl font-semibold text-[#3b3f69] tracking-tight mb-1 relative z-10">
                  <span data-count="70" data-suffix="" data-prefix="~">
                    ~0
                  </span>
                </p>
                <p className="text-base font-semibold text-[#222544]">
                  Cardiac arrests every day
                </p>
                <p className="text-sm text-[#666] leading-relaxed">
                  One cardiac arrest every 21 minutes  across homes, workplaces, and public spaces nationwide.
                </p>
              </div>
              <div className="group relative rounded-3xl bg-[#F9F9FC] border border-gray-100 p-8 md:p-9 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex-1 flex flex-col gap-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ca1254] rounded-t-3xl" />
                <div className="w-11 h-11 rounded-2xl bg-[#ca1254]/10 flex items-center justify-center mb-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-alert w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" x2="12" y1="8" y2="12" />
                    <line x1="12" x2="12.01" y1="16" y2="16" />
                  </svg>
                </div>
                <p className="text-3xl font-semibold text-[#ca1254] tracking-tight mb-1 relative z-10">
                  <span data-count="10" data-suffix="%" data-prefix="">
                    0%
                  </span>
                </p>
                <p className="text-base font-semibold text-[#222544]">
                  Current survival rate
                </p>
                <p className="text-sm text-[#666] leading-relaxed">
                  Only 1 in 10 victims survive, because trained bystander help rarely reaches them in time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-20 overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute -right-40 top-0 w-[500px] h-[500px] rounded-full bg-[#ca1254]/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 bottom-0 w-[400px] h-[400px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-12 text-center z-10">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/15 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
              Why Every Second Counts
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
              Survival Drops Every Single Minute
            </h2>
            <p className="text-white/55 text-base max-w-xl mx-auto mb-14 leading-relaxed">
              Without CPR or defibrillation, chances of survival decrease by 710% for every minute that passes. The window to act is dangerously short.
            </p>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="relative max-w-3xl mx-auto mb-6">
              <div className="absolute top-[52px] left-[4%] right-[4%] h-px opacity-20 pointer-events-none" style={{ background: "linear-gradient(to right, #22c55e, #84cc16, #eab308, #f97316, #ef4444, #ca1254)" }} />
              <div className="relative flex justify-between items-start">
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    0 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#22c55e]/15 ring-2 ring-[#22c55e] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#22c55e]">
                      98%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    2 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#84cc16]/15 ring-2 ring-[#84cc16] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#84cc16]">
                      80%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    4 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#eab308]/15 ring-2 ring-[#eab308] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#eab308]">
                      60%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    6 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#f97316]/15 ring-2 ring-[#f97316] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#f97316]">
                      40%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    8 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#ef4444]/15 ring-2 ring-[#ef4444] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#ef4444]">
                      20%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <p className="text-white/50 text-[10px] md:text-xs font-semibold tracking-wide">
                    10 min
                  </p>
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#ca1254]/15 ring-2 ring-[#ca1254] flex items-center justify-center shadow-lg">
                    <span className="text-xs md:text-sm font-black text-[#ca1254]">
                      ~10%
                    </span>
                  </div>
                  <p className="text-white/30 text-[9px] md:text-[10px] font-medium">
                    survival
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="flex items-center justify-center gap-8 mb-12">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                <span className="text-white/50 text-xs font-medium">
                  CPR started immediately
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ca1254]" />
                <span className="text-white/50 text-xs font-medium">
                  No CPR given
                </span>
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="rounded-2xl bg-white/8 border border-white/12 px-8 md:px-9 py-7 md:py-8 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-5 text-left">
              <div className="w-12 h-12 rounded-xl bg-[#ca1254] flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-white" aria-hidden="true">
                  <path d="M12 6v6l4 2" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </div>
              <p className="text-white/80 text-sm leading-relaxed font-medium">
                {"When CPR "}
                <em>
                  and
                </em>
                {" an AED are used within"}
                {" "}
                <strong className="text-white">
                  35 minutes
                </strong>
                {" of collapse, survival rates can reach"}
                {" "}
                <strong className="text-[#ca1254]">
                  up to 70%
                </strong>
                , compared to just 10% today.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-[#F9F9FC]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="text-center mb-16">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-xs font-bold uppercase tracking-widest mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
                The Impact of CPR
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#222544] tracking-tight">
                What Trained Bystanders Can Achieve
              </h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 p-9 h-full flex flex-col gap-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#3b3f69] rounded-t-3xl" />
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69]/10 flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-6 h-6 text-[#3b3f69]" aria-hidden="true">
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-semibold text-[#3b3f69] tracking-tight leading-none">
                    2-3x
                  </span>
                </div>
                <p className="text-base font-semibold text-[#222544]">
                  Higher survival chances
                </p>
                <p className="text-sm text-[#666] leading-relaxed">
                  Immediate CPR from a bystander can double or even triple a person's chance of surviving cardiac arrest compared to waiting for paramedics alone.
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative bg-[#ca1254] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 p-9 h-full flex flex-col gap-4">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-6 h-6 text-white" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-semibold text-white tracking-tight leading-none">
                    <span data-count="70" data-suffix="%" data-prefix="">
                      0%
                    </span>
                  </span>
                </div>
                <p className="text-base font-semibold text-white">
                  Survival rate with early AED
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  When CPR is combined with defibrillation within 3-5 minutes of collapse, survival rates can climb to up to 70%.
                </p>
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 p-9 h-full flex flex-col gap-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ca1254] rounded-t-3xl" />
                <div className="w-12 h-12 rounded-2xl bg-[#ca1254]/10 flex items-center justify-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-[#ca1254]" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-semibold text-[#ca1254] tracking-tight leading-none">
                    7-10%
                  </span>
                </div>
                <p className="text-base font-semibold text-[#222544]">
                  Survival drop per minute
                </p>
                <p className="text-sm text-[#666] leading-relaxed">
                  For every minute that passes without CPR or defibrillation, the chance of survival falls by 7-10%. Fast action is essential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="text-center mb-16">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-xs font-bold uppercase tracking-widest mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                {"Bystander Response & Location"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#222544] tracking-tight">
                You Are the Most Likely First Responder
              </h2>
              <p className="text-[#666] mt-4 max-w-xl mx-auto leading-relaxed text-base">
                In most cardiac emergencies, ambulance services cannot arrive fast enough. A trained bystander on scene in the first critical minutes is the single greatest factor in improving survival.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="relative rounded-3xl overflow-hidden p-10 md:p-14 mb-6" style={{ background: "#3b3f69" }}>
              <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#ca1254]/12 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/[0.02] blur-2xl pointer-events-none" />
              <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
                <div>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/70 text-xs font-semibold border border-white/10 mb-7">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    Where cardiac arrests occur
                  </span>
                  <p className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-none mb-4">
                    <span data-count="80" data-suffix="%" data-prefix="">
                      0%
                    </span>
                  </p>
                  <p className="text-lg font-medium text-white mb-4">
                    of cardiac arrests occur at home
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed max-w-md">
                    This means the first responder isn’t usually a paramedic  it’s a family member, a partner, or a friend. Being trained in CPR could mean saving someone you love.
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4 bg-white/8 rounded-2xl p-6 border border-white/10 hover:bg-white/12 transition-colors duration-200">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 text-white" aria-hidden="true">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>
                    </div>
                    <p className="text-sm text-white/65 leading-relaxed">
                      <strong className="text-white font-bold">
                        Only 40%
                      </strong>
                      {" "}
                      of victims receive bystander CPR before the ambulance arrives
                    </p>
                  </div>
                  <div className="flex items-start gap-4 bg-white/8 rounded-2xl p-6 border border-white/10 hover:bg-white/12 transition-colors duration-200">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-5 h-5 text-white" aria-hidden="true">
                        <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                      </svg>
                    </div>
                    <p className="text-sm text-white/65 leading-relaxed">
                      <strong className="text-white font-bold">
                        4575%
                      </strong>
                      {" "}
                      bystander CPR rates vary across Australian states and territories
                    </p>
                  </div>
                  <div className="flex items-start gap-4 bg-white/8 rounded-2xl p-6 border border-white/10 hover:bg-white/12 transition-colors duration-200">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5 text-white" aria-hidden="true">
                        <path d="M12 6v6l4 2" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    </div>
                    <p className="text-sm text-white/65 leading-relaxed">
                      <strong className="text-white font-bold">
                        710%
                      </strong>
                      {" "}
                      survival drops per minute without CPR or defibrillation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="rounded-3xl bg-[#F9F9FC] border border-gray-100 px-9 py-7 md:px-10 md:py-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-alert w-6 h-6 text-[#ca1254] shrink-0 mt-1" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>
              <p className="text-sm text-[#444] leading-relaxed font-medium text-center sm:text-left">
                {"Across Australia, bystander CPR rates range from "}
                <strong className="text-[#222544]">
                  45% to 75%
                </strong>
                {" depending on location  meaning tens of thousands of cardiac arrest victims each year do not receive the help they need in time. "}
                <strong className="text-[#222544]">
                  Training more Australians closes this gap.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-[#F9F9FC]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-7">
              <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-xs font-bold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b3f69]" />
                  CPR Training in Australia
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#222544] leading-tight tracking-tight">
                  The Training Gap
                  <br />
                  <span className="text-[#ca1254]">
                    We Need to Close
                  </span>
                </h2>
                <p className="text-[#555] text-base leading-relaxed">
                  {"While more than half of Australians have done CPR training at some point, only a fraction are "}
                  <em>
                    currently
                  </em>
                  {" trained. CPR guidelines are updated regularly and skills fade fast without practice."}
                </p>
                <p className="text-[#555] text-base leading-relaxed">
                  Annual refresher training is strongly recommended  and is the single most effective way to ensure you're ready to act when it truly matters.
                </p>
                <div className="pt-8 md:pt-10">
                  <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive py-2 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 px-8 h-12 text-sm"} to="/book-training">
                    Get CPR Trained Today
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="space-y-10">
              <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-9">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#3b3f69]/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                          <path d="M12 7v14" />
                          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#222544]">
                          Have done CPR training
                        </p>
                        <p className="text-xs text-[#888]">
                          at some point in their lives
                        </p>
                      </div>
                    </div>
                    <span className="text-3xl font-black text-[#3b3f69]">
                      <span data-count="56" data-suffix="%" data-prefix="">
                        0%
                      </span>
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="h-3 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full bg-[#3b3f69] transition-all duration-1000 ease-out" data-bar="56" style={{ width: "0%" }} />
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-9">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#ca1254]" aria-hidden="true">
                          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#222544]">
                          Currently trained in CPR
                        </p>
                        <p className="text-xs text-[#888]">
                          completed training within the last year
                        </p>
                      </div>
                    </div>
                    <span className="text-3xl font-black text-[#ca1254]">
                      <span data-count="22" data-suffix="%" data-prefix="">
                        0%
                      </span>
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="h-3 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full bg-[#ca1254] transition-all duration-1000 ease-out" data-bar="22" style={{ width: "0%" }} />
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl bg-[#222544] border border-white/5 px-8 md:px-9 py-7 md:py-8 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#ca1254] flex items-center justify-center shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-alert w-5 h-5 text-white" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" x2="12" y1="8" y2="12" />
                      <line x1="12" x2="12.01" y1="16" y2="16" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed font-medium">
                    {"That means "}
                    <strong className="text-white">
                      78% of Australians
                    </strong>
                    {" are not currently equipped to respond confidently in a cardiac emergency."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-20 overflow-hidden" style={{ background: "#F5F5F5" }}>
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#ca1254]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-[#3b3f69]/3 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-12 z-10">
          <div className="text-center mb-14">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-xs font-bold uppercase tracking-widest border border-[#ca1254]/20 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                Why Training Matters
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-[44px] font-bold text-[#222544] leading-tight tracking-tight mb-5">
                Be the Person Who
                <br />
                <span className="text-[#ca1254]">
                  Makes the Difference
                </span>
              </h2>
              <p className="text-[#666] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                Learning CPR gives you the skills and confidence to act in those critical first minutes before emergency services arrive. The facts below show exactly why it matters.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group relative bg-white rounded-3xl border border-gray-100 p-7 flex flex-col items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300" style={{ background: "rgba(203,21,78,0.08)", border: "1px solid rgba(203,21,78,0.18)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-5 h-5" aria-hidden="true" style={{ color: "#ca1254" }}>
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <p className="text-2xl md:text-[2rem] font-bold tracking-tight leading-none" style={{ color: "#ca1254" }}>
                  32,000+
                </p>
                <p className="text-sm font-semibold text-[#222544] uppercase tracking-wide leading-snug">
                  Cardiac Arrests
                </p>
                <p className="text-[#666] text-sm leading-relaxed mt-1">
                  Australians experience cardiac arrest outside hospital each year.
                </p>
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "#ca1254" }} />
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group relative bg-white rounded-3xl border border-gray-100 p-7 flex flex-col items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300" style={{ background: "rgba(59,57,105,0.08)", border: "1px solid rgba(59,57,105,0.18)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-5 h-5" aria-hidden="true" style={{ color: "#3b3f69" }}>
                    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                  </svg>
                </div>
                <p className="text-2xl md:text-[2rem] font-bold tracking-tight leading-none" style={{ color: "#3b3f69" }}>
                  2–3×
                </p>
                <p className="text-sm font-semibold text-[#222544] uppercase tracking-wide leading-snug">
                  Survival Increase
                </p>
                <p className="text-[#666] text-sm leading-relaxed mt-1">
                  Immediate CPR can double or triple a victim’s chance of survival.
                </p>
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "#3b3f69" }} />
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group relative bg-white rounded-3xl border border-gray-100 p-7 flex flex-col items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300" style={{ background: "rgba(203,21,78,0.08)", border: "1px solid rgba(203,21,78,0.18)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5" aria-hidden="true" style={{ color: "#ca1254" }}>
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <p className="text-2xl md:text-[2rem] font-bold tracking-tight leading-none" style={{ color: "#ca1254" }}>
                  10%
                </p>
                <p className="text-sm font-semibold text-[#222544] uppercase tracking-wide leading-snug">
                  Per Minute Lost
                </p>
                <p className="text-[#666] text-sm leading-relaxed mt-1">
                  Every minute without CPR reduces survival by up to 10 percent.
                </p>
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "#ca1254" }} />
              </div>
            </div>
            <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
              <div className="group relative bg-white rounded-3xl border border-gray-100 p-7 flex flex-col items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300" style={{ background: "rgba(59,57,105,0.08)", border: "1px solid rgba(59,57,105,0.18)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-5 h-5" aria-hidden="true" style={{ color: "#3b3f69" }}>
                    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </svg>
                </div>
                <p className="text-2xl md:text-[2rem] font-bold tracking-tight leading-none" style={{ color: "#3b3f69" }}>
                  80%
                </p>
                <p className="text-sm font-semibold text-[#222544] uppercase tracking-wide leading-snug">
                  Happen at Home
                </p>
                <p className="text-[#666] text-sm leading-relaxed mt-1">
                  Most cardiac arrests occur at home. It could be someone you love.
                </p>
                <div className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "#3b3f69" }} />
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 border border-[#ca1254]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-alert w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" x2="12" y1="8" y2="12" />
                    <line x1="12" x2="12.01" y1="16" y2="16" />
                  </svg>
                </div>
                <p className="text-[#555] text-sm leading-relaxed font-medium">
                  Only 1 in 10 cardiac arrest victims survive — often because help didn’t arrive in time.
                </p>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#ca1254]/10 border border-[#ca1254]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open w-5 h-5 text-[#ca1254]" aria-hidden="true">
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                  </svg>
                </div>
                <p className="text-[#555] text-sm leading-relaxed font-medium">
                  Only 22% of Australians have current CPR training — the gap is critical.
                </p>
              </div>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="rounded-3xl bg-[#3b3f69] border border-[#3b3f69]/20 px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-white/80 text-base font-medium leading-relaxed max-w-xl text-center md:text-left">
                Don’t wait until it’s too late. Getting trained takes just a few hours — and it could save a life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive py-2 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 px-8 h-12 text-sm"} to="/services">
                  Explore Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 py-2 has-[>svg]:px-3 border-white/25 text-white bg-white/8 hover:bg-white/15 font-semibold rounded-full px-8 h-12 text-sm transition-all duration-300"} to="/book-training">
                  Book Team Training
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
