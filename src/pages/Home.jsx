import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        .hero-wrap { font-family: 'Plus Jakarta Sans', sans-serif; }
        .hero-wrap * { font-family: inherit; }

        /* ── Animations ── */
        @keyframes floatY {
          0%,100% { transform: translateY(0px);  }
          50%      { transform: translateY(-10px); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(22px); }
          to   { opacity:1; transform:translateY(0);    }
        }
        @keyframes fadeRight {
          from { opacity:0; transform:translateX(26px); }
          to   { opacity:1; transform:translateX(0);    }
        }
        @keyframes ping {
          75%,100% { transform:scale(2.2); opacity:0; }
        }
        @keyframes shimmerMove {
          0%   { transform:translateX(-100%); }
          100% { transform:translateX(100%);  }
        }

        .anim-float { animation: floatY ease-in-out infinite; }
        .anim-up    { animation: fadeUp   0.75s cubic-bezier(.16,1,.3,1) both; }
        .anim-right { animation: fadeRight 0.75s cubic-bezier(.16,1,.3,1) both; }

        .d1{ animation-delay:0.05s; } .d2{ animation-delay:0.15s; }
        .d3{ animation-delay:0.25s; } .d4{ animation-delay:0.35s; }
        .d5{ animation-delay:0.48s; }

        /* ── Ping dot ── */
        .ping-dot::after {
          content:''; position:absolute; inset:0; border-radius:9999px;
          background:#ca1254;
          animation: ping 1.5s cubic-bezier(0,0,.2,1) infinite;
        }

        /* ── Background noise texture ── */
        .hero-noise::before {
          content:''; position:absolute; inset:0; pointer-events:none; z-index:1;
          opacity:0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 180px 180px;
        }

        /* ── Dot grid ── */
        .dot-grid {
          background-image: transparent 1px, transparent 1px);
          background-size: 28px 28px;
        }

        /* ── Icon float pill ── */
        .icon-pill {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          transition: background 0.3s;
        }
        .icon-pill:hover { background: rgba(255,255,255,0.1); }

        /* ── Buttons ── */
        .btn-cta {
          position: relative; overflow: hidden;
          background: #ca1254;
          color: white; border: none; border-radius: 12px;
          padding: 15px 30px; font-size: 0.94rem; font-weight: 700;
          display: inline-flex; align-items: center; gap: 9px;
          cursor: pointer; letter-spacing: 0.02em; text-decoration: none;
          box-shadow: 0 6px 20px rgba(202,18,84,0.4), inset 0 1px 0 rgba(255,255,255,0.18);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .btn-cta::after {
          content:''; position:absolute; top:0; left:0; right:0; bottom:0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transform: translateX(-100%);
          transition: transform 0s;
        }
        .btn-cta:hover { transform:translateY(-2px); box-shadow: 0 12px 28px rgba(202,18,84,0.5), inset 0 1px 0 rgba(255,255,255,0.18); }
        .btn-cta:hover::after { transform:translateX(100%); transition:transform 0.55s ease; }

        .btn-ghost {
          background: rgba(255,255,255,0.06);
          color: white; border: 1.5px solid rgba(255,255,255,0.2);
          border-radius: 12px; padding: 14px 26px;
          font-size: 0.94rem; font-weight: 600;
          display: inline-flex; align-items: center; gap: 9px;
          cursor: pointer; backdrop-filter: blur(10px);
          transition: all 0.22s ease; text-decoration: none;
        }
        .btn-ghost:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.35);
          transform: translateY(-2px);
        }

        /* ── Stats glass row ── */
        .stats-glass {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(14px);
          border-radius: 16px;
          padding: 14px 12px;
          display: flex;
          gap: 0;
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }
        @media (min-width: 480px) {
          .stats-glass { padding: 18px 28px; }
          .stat-col { padding: 0 20px; }
          .stat-col:first-child { padding-left: 0; }
          .stat-col:last-child  { padding-right: 0; }
        }
        .stat-col {
          flex: 1;
          min-width: 0;
          position: relative;
          padding: 0 8px;
        }
        .stat-col:first-child { padding-left: 0; }
        .stat-col:last-child  { padding-right: 0; }
        .stat-col + .stat-col::before {
          content:'';
          position:absolute; left:0; top:10%; bottom:10%;
          width:1px;
          background: linear-gradient(180deg, transparent, rgba(255,255,255,0.18), transparent);
        }

        /* ── Image border glow ── */
        .img-frame {
          position: relative;
          border-radius: 24px;
          padding: 2px;
          background: linear-gradient(150deg, rgba(202,18,84,0.55) 0%, rgba(59,63,105,0.25) 50%, rgba(255,255,255,0.08) 100%);
        }
        .img-frame-inner {
          border-radius: 22px;
          overflow: visible;
          position: relative;
        }
        .img-glow-bg {
          position: absolute; inset: -30px; z-index: 0; pointer-events: none;
          background: transparent 0%, transparent 65%);
          filter: blur(20px);
        }

        /* ── Floating badge cards ── */
        .badge-white {
          background: #FFFFFF;
          color: #3b3f69;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 16px;
          padding: 0.5rem 1rem;
          display: flex;
          align-items: center;
          gap: 11px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
          min-width: 186px;
          transition: all 0.3s ease;
        }
        .badge-white:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }
        .badge-dark {
          background: #FFFFFF;
          color: #3b3f69;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 16px;
          padding: 0.5rem 1rem;
          display: flex;
          align-items: center;
          gap: 11px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
          min-width: 172px;
          transition: all 0.3s ease;
        }
        .badge-dark:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }
        .badge-icon-wrap {
          width: 40px; height: 40px; border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        /* ── Heading underline accent ── */
        .h-accent {
          display: block; width: 48px; height: 3px; border-radius: 99px;
          background: #ca1254;
          margin-bottom: 18px;
        }

        /* ── Inner image label ── */
        .img-label {
          background: rgba(20,18,50,0.75);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 7px 13px;
          display: inline-flex; align-items: center; gap: 7px;
        }
      `}</style>
      <section className="hero-wrap hero-noise relative overflow-hidden" style={{ minHeight: "calc(100vh - 70px)", background: "#3b3f69" }}>
        <div className="absolute top-[-60px] right-[-60px] w-[640px] h-[640px] rounded-full pointer-events-none" style={{ background: "transparent 0%, transparent 65%)", filter: "blur(8px)" }} />
        <div className="absolute bottom-[-80px] left-[-80px] w-[480px] h-[480px] rounded-full pointer-events-none" style={{ background: "transparent 0%, transparent 70%)", filter: "blur(8px)" }} />
        <div className="dot-grid absolute top-0 right-0 w-80 h-80 opacity-30 pointer-events-none" style={{ zIndex: "2" }} />
        <div className="absolute hidden lg:flex items-center justify-center w-11 h-11 icon-pill anim-float" style={{ top: "12%", left: "4%", zIndex: "2", animationDelay: "0s", animationDuration: "4.5s" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-7 h-7 text-white/20" aria-hidden="true">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          </svg>
        </div>
        <div className="absolute hidden lg:flex items-center justify-center w-11 h-11 icon-pill anim-float" style={{ top: "22%", right: "6%", zIndex: "2", animationDelay: "1s", animationDuration: "5s" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-6 h-6 text-white/20" aria-hidden="true">
            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
          </svg>
        </div>
        <div className="absolute hidden lg:flex items-center justify-center w-11 h-11 icon-pill anim-float" style={{ bottom: "22%", left: "2%", zIndex: "2", animationDelay: "2s", animationDuration: "5.5s" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cross w-5 h-5 text-white/20" aria-hidden="true">
            <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
          </svg>
        </div>
        <div className="absolute hidden lg:flex items-center justify-center w-11 h-11 icon-pill anim-float" style={{ top: "58%", right: "2%", zIndex: "2", animationDelay: "0.5s", animationDuration: "6s" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-6 h-6 text-white/20" aria-hidden="true">
            <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
          </svg>
        </div>
        <div className="absolute hidden lg:flex items-center justify-center w-11 h-11 icon-pill anim-float" style={{ bottom: "12%", right: "10%", zIndex: "2", animationDelay: "1.5s", animationDuration: "6.5s" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5 text-white/20" aria-hidden="true">
            <path d="M11 2v2" />
            <path d="M5 2v2" />
            <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
            <path d="M8 15a6 6 0 0 0 12 0v-3" />
            <circle cx="20" cy="10" r="2" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-[1240px] px-5 lg:px-10 pt-[28px] pb-[16px] md:pt-[36px] md:pb-[20px]" style={{ zIndex: "3" }}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            <div className="flex flex-col gap-6">
              <div className="anim-up d1">
                <span className="h-accent" />
                <h1 className="text-3xl md:text-4xl lg:text-4xl font-semibold text-white leading-[1.1] tracking-tight">
                  First Aid
                  {" "}
                  <span style={{ color: "#ca1254" }}>
                    Network
                  </span>
                </h1>
              </div>
              <div className="anim-up d2">
                <p className="text-[1rem] leading-[1.8] max-w-[490px]" style={{ color: "rgba(255,255,255,0.58)", fontWeight: "400" }}>
                  Practical, nationally recognised first aid training delivered by experienced healthcare professionals for workplaces, schools and communities.
                </p>
              </div>
              <div className="anim-up d3 flex flex-wrap gap-3 items-center">
                <Link className="btn-cta" to="/book-training">
                  {"Book Training "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="anim-up d4">
                <span className="national-badge ">
                  <img alt="Nationally Recognised Training" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="w-[22px] h-[22px] object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
                  <span className="text-[#3b3f69]">
                    Nationally Recognised Training Provider
                  </span>
                </span>
              </div>
              <div className="anim-up d5 stats-glass mt-2">
                <div className="stat-col">
                  <p className="text-[1.4rem] xs:text-[1.6rem] sm:text-[1.75rem] text-white leading-none tracking-tight" style={{ fontWeight: "900" }}>
                    80,000+
                  </p>
                  <p className="text-[0.6rem] sm:text-[0.72rem] mt-1.5 font-medium uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.09em" }}>
                    Trained Participants
                  </p>
                </div>
                <div className="stat-col">
                  <p className="text-[1.4rem] xs:text-[1.6rem] sm:text-[1.75rem] text-white leading-none tracking-tight" style={{ fontWeight: "900" }}>
                    500+
                  </p>
                  <p className="text-[0.6rem] sm:text-[0.72rem] mt-1.5 font-medium uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.09em" }}>
                    Organisations
                  </p>
                </div>
                <div className="stat-col">
                  <p className="text-[1.4rem] xs:text-[1.6rem] sm:text-[1.75rem] text-white leading-none tracking-tight" style={{ fontWeight: "900" }}>
                    100%
                  </p>
                  <p className="text-[0.6rem] sm:text-[0.72rem] mt-1.5 font-medium uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.09em" }}>
                    Satisfaction Rate
                  </p>
                </div>
              </div>
            </div>
            <div className="anim-right d3 relative flex justify-center lg:justify-end pb-8 pt-8 lg:pb-12 lg:pt-12">
              <div className="img-glow-bg" />
              <div className="img-frame w-full max-w-[620px]" style={{ position: "relative", zIndex: "1" }}>
                <div className="img-frame-inner">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <img alt="CPR training session with first aid instructor teaching students" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/hero%20aid.webp" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(34,37,68,0.65) 0%, rgba(34,37,68,0.1) 45%, transparent 100%)" }} />
                    <div className="absolute top-3 right-3 lg:top-4 lg:right-4 z-10">
                      <div style={{ background: "#F5F5F5", borderRadius: "14px", boxShadow: "0 10px 30px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04)" }} className="flex items-center gap-[6px] p-[6px_8px] lg:gap-[10px] lg:p-[10px_14px]">
                        <div className="badge-icon-wrap" style={{ background: "rgba(203,21,78,0.1)" }}>
                          <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="#ca1254" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[0.6rem] lg:text-[0.78rem]" style={{ fontWeight: "700", color: "#333", lineHeight: "1.3" }}>
                            Flexible Delivery
                          </p>
                          <p className="text-[0.5rem] lg:text-[0.64rem]" style={{ color: "#999", marginTop: "2px", fontWeight: "500" }}>
                            {"On-site & Online"}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3 lg:bottom-4 lg:left-4 z-10">
                      <div className="badge-white !p-[6px_10px] !gap-[6px] lg:!p-4 lg:!gap-3">
                        <div className="badge-icon-wrap" style={{ background: "rgba(203,21,78,0.1)" }}>
                          <svg className="w-3 h-3 lg:w-5 lg:h-5" fill="none" stroke="#ca1254" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[0.6rem] lg:text-[0.83rem]" style={{ fontWeight: "700", color: "#222544", lineHeight: "1.3" }}>
                            Accredited Training
                          </p>
                          <p className="text-[0.5rem] lg:text-[0.68rem]" style={{ color: "#aaa", marginTop: "2px", fontWeight: "500" }}>
                            RTO Certified Programs
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-px left-0 right-0 pointer-events-none" style={{ zIndex: "4" }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full" preserveAspectRatio="none">
            <path d="M0 40L48 36.7C96 33.3 192 26.7 288 26.7C384 26.7 480 33.3 576 40C672 46.7 768 53.3 864 50C960 46.7 1056 33.3 1152 30C1248 26.7 1344 33.3 1392 36.7L1440 40V80H0V40Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
        <div className="py-5 md:py-6">
          <div className="flex items-center gap-10 md:gap-14 will-change-transform" style={{ width: "max-content" }}>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  ASQA Regulated
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Quality Assured Training
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  In Partnership
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Healthcorp RTO 91222
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 select-none">
              <div className="w-10 h-10 rounded-lg bg-[#3b3f69]/[0.07] flex items-center justify-center flex-shrink-0">
                <img alt="NRT" loading="lazy" width="22" height="22" decoding="async" data-nimg="1" className="object-contain" style={{ color: "transparent" }} src="/images/nationally-recognised.svg" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-bold text-[#1a1a2e] whitespace-nowrap">
                  Nationally Recognised Training
                </span>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap mt-0.5">
                  Government Recognised Provider
                </span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 h-4 text-[#ca1254] flex-shrink-0 opacity-60" aria-hidden="true">
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 3 3L22 4" />
              </svg>
              <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0 ml-4" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white pt-10 pb-20 md:pt-12 md:pb-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12 lg:mb-16 transition-all duration-700 ease-out opacity-0 translate-y-10">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#1a1a2e] mb-5">
              Why Choose First Aid
              {" "}
              <span className="text-[#ca1254]">
                Training?
              </span>
            </h2>
            <p className="text-gray-500 text-[15px] md:text-[17px] max-w-[650px] mx-auto leading-relaxed">
              Discover the key benefits of investing in professional first aid training for yourself or your team.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
            <div className="bg-[#f9f9f9] rounded-2xl p-7 lg:p-8 flex flex-col transition-all duration-700 ease-out opacity-0 translate-y-10" style={{ transitionDelay: "100ms" }}>
              <div className="mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-[34px] h-[34px] text-[#ca1254]" aria-hidden="true">
                  <path d="M11 2v2" />
                  <path d="M5 2v2" />
                  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                  <path d="M8 15a6 6 0 0 0 12 0v-3" />
                  <circle cx="20" cy="10" r="2" />
                </svg>
              </div>
              <h3 className="text-[17px] lg:text-[18px] font-bold text-[#1a1a2e] mb-3 leading-snug tracking-tight lg:whitespace-nowrap">
                Be Prepared to Save Lives
              </h3>
              <p className="text-[15px] lg:text-[16px] text-gray-500 leading-relaxed font-medium">
                Gain the confidence and skills to respond quickly during emergencies such as cardiac arrest, choking, or injury.
              </p>
            </div>
            <div className="bg-[#f9f9f9] rounded-2xl p-7 lg:p-8 flex flex-col transition-all duration-700 ease-out opacity-0 translate-y-10" style={{ transitionDelay: "200ms" }}>
              <div className="mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hand-heart w-[34px] h-[34px] text-[#ca1254]" aria-hidden="true">
                  <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
                  <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
                  <path d="m2 15 6 6" />
                  <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
                </svg>
              </div>
              <h3 className="text-[17px] lg:text-[18px] font-bold text-[#1a1a2e] mb-3 leading-snug tracking-tight lg:whitespace-nowrap">
                Nationally Recognised Training
              </h3>
              <p className="text-[15px] lg:text-[16px] text-gray-500 leading-relaxed font-medium">
                Our courses are delivered in partnership with a certified RTO, ensuring compliance with Australian standards.
              </p>
            </div>
            <div className="bg-[#f9f9f9] rounded-2xl p-7 lg:p-8 flex flex-col transition-all duration-700 ease-out opacity-0 translate-y-10" style={{ transitionDelay: "300ms" }}>
              <div className="mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-[34px] h-[34px] text-[#ca1254]" aria-hidden="true">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
              </div>
              <h3 className="text-[17px] lg:text-[18px] font-bold text-[#1a1a2e] mb-3 leading-snug tracking-tight lg:whitespace-nowrap">
                Practical Hands-On Learning
              </h3>
              <p className="text-[15px] lg:text-[16px] text-gray-500 leading-relaxed font-medium">
                Learn through real-life scenarios with experienced trainers to build confidence in emergency situations.
              </p>
            </div>
          </div>
          <div className="bg-[#ca1254] rounded-2xl p-5 md:p-6 text-center transition-all duration-700 ease-out delay-400 opacity-0 translate-y-10">
            <p className="text-white text-[15px] md:text-[17px]">
              <span className="font-bold">
                This is life-saving training.
              </span>
              {" Be ready when it matters most."}
            </p>
          </div>
        </div>
      </section>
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
      <section className="relative py-12 md:py-16 bg-[#F5F5F5] overflow-hidden -mt-px">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "transparent 0%, transparent 50%), transparent 0%, transparent 50%)", animation: "subtleFloat 8s ease-in-out infinite" }} />
        <div className="relative mx-auto max-w-[1200px] px-5 lg:px-8">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-12 md:mb-14 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ca1254]/8 text-[#ca1254] text-xs font-bold uppercase tracking-widest mb-4 md:mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                The Importance of First Aid
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#3b3f69] mb-4 md:mb-5 tracking-tight leading-tight">
                The Importance of First Aid Training
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Learning CPR and first aid empowers individuals to take action during critical moments when every second counts.
              </p>
            </div>
          </div>
          <div className="reveal-section grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-14">
            <div className="bg-white rounded-3xl p-7 md:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_35px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center h-full">
              <div className="w-14 h-14 rounded-full bg-[#ca1254]/10 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart w-7 h-7 text-[#ca1254]" aria-hidden="true">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </div>
              <div className="mb-4">
                <p className="text-[1.75rem] md:text-[2rem] text-[#3b3f69] tracking-tight leading-none" style={{ fontWeight: "900" }}>
                  <span data-count="80000" data-suffix="+" data-prefix="">
                    0+
                  </span>
                </p>
              </div>
              <p className="text-base md:text-[15px] text-gray-600 leading-relaxed font-medium">
                Australians experience cardiac arrest outside hospital each year
              </p>
            </div>
            <div className="bg-white rounded-3xl p-7 md:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_35px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center h-full">
              <div className="w-14 h-14 rounded-full bg-[#ca1254]/10 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-7 h-7 text-[#ca1254]" aria-hidden="true">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
              </div>
              <div className="mb-4">
                <p className="text-[1.75rem] md:text-[2rem] text-[#3b3f69] tracking-tight leading-none" style={{ fontWeight: "900" }}>
                  <span data-count="100" data-suffix="%" data-prefix="">
                    0%
                  </span>
                </p>
              </div>
              <p className="text-base md:text-[15px] text-gray-600 leading-relaxed font-medium">
                Of cardiac arrests occur at home
              </p>
            </div>
            <div className="bg-white rounded-3xl p-7 md:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_35px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center h-full">
              <div className="w-14 h-14 rounded-full bg-[#ca1254]/10 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity w-7 h-7 text-[#ca1254]" aria-hidden="true">
                  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                </svg>
              </div>
              <div className="mb-4">
                <p className="text-[1.75rem] md:text-[2rem] text-[#3b3f69] tracking-tight leading-none" style={{ fontWeight: "900" }}>
                  <span data-count="100" data-suffix="%" data-prefix="">
                    0%
                  </span>
                </p>
              </div>
              <p className="text-base md:text-[15px] text-gray-600 leading-relaxed font-medium">
                Survival rate increase when early CPR and defibrillation are provided
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="flex justify-center mt-12 md:mt-16">
              <Link to="/statistics" className="inline-flex items-center gap-2 px-9 py-4 rounded-xl bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-1 shadow-md">
                View Statistics
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-5 h-5" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full relative overflow-hidden transition-all duration-700 opacity-0" style={{ background: "linear-gradient(135deg, #3b3f69 0%, #2d3154 50%, #1f2340 100%)" }}>
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#ca1254]/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#3b3f69]/30 blur-[100px] pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-[#ca1254] font-bold text-sm uppercase tracking-widest mb-4">
                First Aid Training Services
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.15] mb-5">
                Professional First Aid Training for
                {" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ca1254] to-[#e91e63]">
                  Real-Life Emergencies
                </span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed max-w-md">
                Hands-on first aid and CPR training designed to prepare individuals and organisations to respond effectively in emergency situations.
              </p>
              <div className="hidden lg:flex items-center gap-3 mt-8">
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300" aria-label="Previous slide">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-5 h-5" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300" aria-label="Next slide">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <div className="flex items-center gap-2 ml-4">
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-[#ca1254] w-8" aria-label="Go to slide 1" />
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-white/20 w-4 hover:bg-white/30" aria-label="Go to slide 2" />
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-white/20 w-4 hover:bg-white/30" aria-label="Go to slide 3" />
                </div>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-[420px] mx-auto" style={{ minHeight: "360px" }}>
                <div className="absolute inset-0 transition-all duration-600 ease-out" style={{ opacity: "1", transform: "translateX(0) scale(1)", pointerEvents: "auto", zIndex: "2" }}>
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
                    <div className="h-1.5 w-full" style={{ background: "linear-gradient(to right, #ca1254, #e91e63)" }} />
                    <div className="p-8 md:p-10">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#ca125415", border: "1.5px solid #ca125430" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-6 h-6" aria-hidden="true" style={{ color: "#ca1254" }}>
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                            <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#1a1a2e]">
                          CPR Training
                        </h3>
                      </div>
                      <p className="text-[15px] text-gray-500 leading-relaxed mb-6">
                        Learn life-saving CPR techniques and how to use an AED in emergencies.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          DRSABCD Action Plan
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          AED Usage
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          Emergency Response
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 transition-all duration-600 ease-out" style={{ opacity: "0", transform: "translateX(60px) scale(0.92)", pointerEvents: "none", zIndex: "1" }}>
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
                    <div className="h-1.5 w-full" style={{ background: "linear-gradient(to right, #3b3f69, #5c6090)" }} />
                    <div className="p-8 md:p-10">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#3b3f6915", border: "1.5px solid #3b3f6930" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-6 h-6" aria-hidden="true" style={{ color: "#3b3f69" }}>
                            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#1a1a2e]">
                          First Aid Certification
                        </h3>
                      </div>
                      <p className="text-[15px] text-gray-500 leading-relaxed mb-6">
                        Comprehensive training covering injuries, illnesses, and medical emergencies.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#3b3f6910", color: "#3b3f69", border: "1px solid #3b3f6920" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3b3f69" }} />
                          Wound Care
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#3b3f6910", color: "#3b3f69", border: "1px solid #3b3f6920" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3b3f69" }} />
                          Fractures
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#3b3f6910", color: "#3b3f69", border: "1px solid #3b3f6920" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3b3f69" }} />
                          {"Asthma & Anaphylaxis"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 transition-all duration-600 ease-out" style={{ opacity: "0", transform: "translateX(60px) scale(0.92)", pointerEvents: "none", zIndex: "1" }}>
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
                    <div className="h-1.5 w-full" style={{ background: "linear-gradient(to right, #ca1254, #e91e63)" }} />
                    <div className="p-8 md:p-10">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#ca125415", border: "1.5px solid #ca125430" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase w-6 h-6" aria-hidden="true" style={{ color: "#ca1254" }}>
                            <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            <rect width="20" height="14" x="2" y="6" rx="2" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#1a1a2e]">
                          Workplace Training
                        </h3>
                      </div>
                      <p className="text-[15px] text-gray-500 leading-relaxed mb-6">
                        Custom training programs for organisations and teams.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          On-site Training
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          Flexible Delivery
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium" style={{ background: "#ca125410", color: "#ca1254", border: "1px solid #ca125420" }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#ca1254" }} />
                          Compliance Ready
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:hidden absolute -bottom-14 left-0 right-0 flex items-center justify-center gap-3">
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70" aria-label="Previous slide">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-4 h-4" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <div className="flex items-center gap-2">
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-[#ca1254] w-6" aria-label="Go to slide 1" />
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-white/20 w-3" aria-label="Go to slide 2" />
                  <button className="h-1.5 rounded-full transition-all duration-500 bg-white/20 w-3" aria-label="Go to slide 3" />
                </div>
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70" aria-label="Next slide">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-4 h-4" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-[44px] md:py-[56px] bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "transparent 0%, transparent 40%), transparent 0%, transparent 40%)", animation: "subtleFloat 10s ease-in-out infinite" }} />
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8 relative z-10">
          <div className="reveal-section grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-transparent">
                <img alt="Event medical team providing first aid support at a community event" loading="eager" decoding="async" data-nimg="fill" className="object-contain lg:object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/event_medics.webp" />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-[#ca1254] text-white rounded-2xl p-5 shadow-xl hidden md:block">
                <p className="text-3xl font-bold">
                  24/7
                </p>
                <p className="text-sm font-medium text-white/80">
                  Event Support
                </p>
              </div>
              <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border-4 border-[#3b3f69]/10 hidden lg:block" />
            </div>
            <div className="space-y-7">
              <div className="max-w-3xl  mb-8 reveal-section">
                <span className="section-header-badge">
                  Event Medical Services
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#333333] leading-tight tracking-tight">
                  Event Medics and On-Site Medical Support
                </h2>
                <p className="mt-[12px] text-lg text-[#666666] leading-relaxed">
                  In addition to training, we provide qualified medics for events such as school carnivals, excursions, corporate functions, and community gatherings. Our event medics are equipped to handle on-site medical situations and ensure participant safety.
                </p>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[#666666] group-hover:text-[#333333] transition-colors">
                    School carnivals
                  </span>
                </li>
                <li className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[#666666] group-hover:text-[#333333] transition-colors">
                    Excursions
                  </span>
                </li>
                <li className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[#666666] group-hover:text-[#333333] transition-colors">
                    Corporate functions
                  </span>
                </li>
                <li className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[#666666] group-hover:text-[#333333] transition-colors">
                    Community gatherings
                  </span>
                </li>
                <li className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-3.5 h-3.5 text-[#ca1254] group-hover:text-white transition-colors duration-300" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[#666666] group-hover:text-[#333333] transition-colors">
                    Sports competitions
                  </span>
                </li>
              </ul>
              <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#ca1254]/90 text-white font-medium rounded-xl px-8 py-6 shadow-lg shadow-[#ca1254]/20 hover:shadow-xl transition-all duration-300"} to="/events">
                Book Event Medics
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
