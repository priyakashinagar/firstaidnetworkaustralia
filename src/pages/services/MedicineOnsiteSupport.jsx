import { Link } from 'react-router-dom';

export default function MedicineOnsiteSupport() {
  return (
    <main>
      <section className="relative min-h-[400px] flex items-center overflow-hidden" style={{ background: "#3b3f69" }}>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#ca1254]/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#3b3f69]/30 blur-3xl" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(59,57,105,0.85) 0%, rgba(30,28,61,0.75) 50%, rgba(203,21,78,0.4) 100%)" }} />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-12 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium backdrop-blur-sm border border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse w-4 h-4" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
                  </svg>
                  Clinical Excellence
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm font-medium border border-white/20">
                  Professional Care
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                {"Medicine & "}
                <br />
                <span className="text-[#ca1254]">
                  On-Site Support
                </span>
              </h1>
              <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                Comprehensive medical support for your organization. From medicine administration to complex clinical assessments, our registered health professionals provide peace of mind in high-risk environments.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold px-8 py-3 h-auto rounded-xl shadow-lg shadow-[#ca1254]/20"} to="/contact">
                  {"Request Support "}
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="flex-shrink-0 w-full lg:w-[420px]">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 aspect-[4/3]">
                <img alt="On-Site Medical Support" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/onsite.webp" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-[12px] left-[12px] image-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-4 h-4 text-[#ca1254]" aria-hidden="true">
                    <path d="M11 2v2" />
                    <path d="M5 2v2" />
                    <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                    <path d="M8 15a6 6 0 0 0 12 0v-3" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                  Qualified Professionals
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
              Our Competencies
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-4">
              Dedicated On-Site Care
            </h2>
            <p className="text-[#64648c] text-base mb-10 max-w-2xl">
              We deliver a comprehensive suite of medical services configured to your site requirements, mitigating risk and ensuring personnel wellbeing.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-medical w-5 h-5" aria-hidden="true">
                    <path d="M12 11v4" />
                    <path d="M14 13h-4" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M18 6v14" />
                    <path d="M6 6v14" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Medicine Administration
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Safe, compliant and professional administration of scheduled medicines and treatments on-site.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stethoscope w-5 h-5" aria-hidden="true">
                    <path d="M11 2v2" />
                    <path d="M5 2v2" />
                    <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                    <path d="M8 15a6 6 0 0 0 12 0v-3" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Clinical Assessments
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Ongoing health monitoring, vital signs checks and clinical risk assessments for your workforce.
                  </p>
                </div>
              </div>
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
                    Workplace Health Clinics
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Establishing and staffing temporary or permanent on-site medical clinics tailored to your operations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 p-7 rounded-2xl bg-[#F7F7FA] border border-[#E8E8F0] hover:border-[#3b3f69]/20 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-[#3b3f69] flex items-center justify-center text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-5 h-5" aria-hidden="true">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="M9 12h6" />
                    <path d="M12 9v6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1a1a2e] font-bold text-base mb-2">
                    Emergency Response
                  </h3>
                  <p className="text-[#64648c] text-sm leading-relaxed">
                    Immediate, dedicated medical response teams ready to handle trauma, medical crises or health emergencies.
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
                  Excellence in Care
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Why Trust Our Support Teams
                </h2>
                <p className="text-white/70 leading-relaxed mb-8">
                  Our medical teams bring years of clinical experience to your workplace. We bridge the gap between first aid and hospital-level care by providing registered professionals where you need them most.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      Staffed by experienced Registered Nurses and advanced clinical practitioners
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      Compliant with all state and federal health regulations
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      Seamless integration into your existing site safety protocols
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="text-white/80 text-sm leading-relaxed">
                      Equipped with industry-standard medical technology and supplies
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img alt="Clinical professionals" loading="eager" decoding="async" data-nimg="fill" className="object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} src="/images/hero-training.webp" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: "#ca1254" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 text-center">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Secure Professional Medical Support
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Discuss your site-specific requirements with our clinical management team and construct a robust medical support framework.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link data-slot="button" className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 bg-white text-[#ca1254] hover:bg-white/90 font-semibold px-8 py-3 h-auto rounded-xl shadow-lg"} to="/contact">
                {"Enquire Now "}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <a data-slot="button" className={"whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-3 inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 h-auto rounded-xl transition-colors duration-200"} href="tel:1300000000">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 mr-2" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                1300 000 000
              </a>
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
