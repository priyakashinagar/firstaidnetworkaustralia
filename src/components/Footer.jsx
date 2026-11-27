import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="text-white relative overflow-hidden" style={{ background: "#3b3f69" }}>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10 w-full px-6 pt-12 pb-10 lg:px-12 lg:pt-16 lg:pb-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3 flex flex-col items-start space-y-6 lg:pr-4">
            <Link className="inline-flex items-center gap-4 group" to="/">
              <div className="p-2 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
                <img alt="First Aid Network Australia" loading="lazy" width="56" height="56" decoding="async" data-nimg="1" className="w-14 h-14 group-hover:scale-105 transition-transform duration-300" style={{ color: "transparent" }} src="/assets/media/logo.3f41aeca.png" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white leading-tight tracking-tight">
                  First Aid Network
                </span>
                <span className="text-[11px] font-bold text-[#ca1254] tracking-[0.25em] mt-0.5">
                  AUSTRALIA
                </span>
              </div>
            </Link>
            <p className="text-[15px] text-white/70 leading-relaxed font-medium">
              Delivering high-quality health and safety training across workplaces, schools, and communities throughout Australia.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://www.instagram.com/firstaidnetworkaustralia?igsh=M3UxdWc2cWo3OGg=" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#ca1254] hover:border-[#ca1254] hover:text-white transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(202,18,84,0.4)] hover:-translate-y-1" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-4 h-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="https://vt.tiktok.com/ZSu3kFXt9/" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#ca1254] hover:border-[#ca1254] hover:text-white transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(202,18,84,0.4)] hover:-translate-y-1" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5v3a3 3 0 0 1-3 3z" />
                </svg>
              </a>
              <a href="https://www.youtube.com/@FirstAidNetworkAustralia" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#ca1254] hover:border-[#ca1254] hover:text-white transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(202,18,84,0.4)] hover:-translate-y-1" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube w-4 h-4" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-[0.15em] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
              {" Quick Links"}
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4">
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/about">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/services">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    Courses
                  </span>
                </Link>
              </li>
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/services">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    Services
                  </span>
                </Link>
              </li>
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/statistics">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    Statistics
                  </span>
                </Link>
              </li>
              <li>
                <Link className="group inline-flex items-center text-[15px] whitespace-nowrap text-white/70 hover:text-white transition-all duration-300" to="/contact">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-3.5 h-3.5 mr-2 opacity-0 -translate-x-2 text-[#ca1254] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 font-medium">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-[0.15em] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
              {" Contact"}
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:0296272659" className="group flex items-start gap-4 text-[15px] text-white/70 hover:text-white transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#ca1254]/20 group-hover:border-[#ca1254]/30 group-hover:text-[#ca1254] transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4" aria-hidden="true">
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      Phone
                    </span>
                    <span className="font-medium">
                      02 9627 2659
                    </span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:admin@firstaidnetworkaustralia.com.au" className="group flex items-start gap-4 text-[15px] text-white/70 hover:text-white transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#ca1254]/20 group-hover:border-[#ca1254]/30 group-hover:text-[#ca1254] transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-4 h-4" aria-hidden="true">
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      Email
                    </span>
                    <span className="font-medium break-all">
                      admin@
                      <wbr />
                      firstaidnetworkaustralia.com.au
                    </span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col w-full min-w-[280px]">
            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-[0.15em] flex items-center gap-2">
              Newsletter
            </h3>
            <p className="text-[14px] text-white/70 leading-relaxed font-medium mb-5">
              Get the latest training updates and safety tips.
            </p>
            <form className="relative w-full">
              <div className="flex flex-col gap-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#ca1254] rounded-xl blur-[10px] opacity-0 group-focus-within:opacity-30 transition-opacity duration-500" />
                  <input type="email" placeholder="Email address" required className="w-full pl-4 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/10 text-[14px] text-white placeholder:text-white/40 outline-none focus:bg-white/10 focus:border-white/30 transition-all duration-300 relative z-10" defaultValue="" />
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none z-20" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </div>
                <button type="submit" className="w-full bg-[#ca1254] hover:bg-[#b00f49] text-white font-bold text-[14px] py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(202,18,84,0.3)] hover:shadow-[0_8px_25px_rgba(202,18,84,0.4)] disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5">
                  Subscribe Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10 bg-black/10 backdrop-blur-sm">
        <div className="w-full px-6 py-5 lg:px-12 max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-[13px] text-white/50 font-medium">
              {"© "}
              2026
              {" First Aid Network Australia. All rights reserved."}
            </p>
            <p className="text-[13px] text-white/50 font-medium flex items-center gap-1.5 flex-wrap justify-center">
              Training delivered in partnership with
              <span className="inline-flex items-center gap-1 bg-white/5 px-2 py-1 rounded border border-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-plus w-3.5 h-3.5 text-[#ca1254]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="M9 12h6" />
                  <path d="M12 9v6" />
                </svg>
                <span className="text-white/80 font-bold">
                  Healthcorp RTO 91222
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
