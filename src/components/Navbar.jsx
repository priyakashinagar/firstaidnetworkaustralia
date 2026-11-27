import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from './Icons';

const logo = '/assets/media/logo.3f41aeca.png';

const courses = [
  { name: 'HLTAID009 Provide CPR', href: '/services/cpr-training' },
  { name: 'HLTAID011 Provide First Aid', href: '/services/provide-first-aid' },
  { name: 'HLTAID012 First Aid in Education & Care', href: '/services/first-aid-education-care' },
  { name: 'Anaphylaxis & Asthma Management', href: '/services/anaphylaxis-asthma-training' },
  { name: 'RAMOAP Training for NSW Teachers', href: '/services/ramoap-training' },
];

const services = [
  { name: 'Drug and Alcohol Testing', href: '/services/drug-alcohol-testing' },
  { name: 'Event Medical Services', href: '/services/event-medics' },
  { name: 'First Aid Medic and Onsite Support', href: '/services/medicine-onsite-support' },
  { name: 'Custom and Tailored Training', href: '/services/custom-training' },
];

const navItems = [
  { name: 'Home', href: '/', type: 'link' },
  { name: 'Courses', href: '/courses', type: 'courses' },
  { name: 'Services', href: '/services', type: 'services' },
  { name: 'Statistics', href: '/statistics', type: 'link' },
  { name: 'About Us', href: '/about', type: 'link' },
  { name: 'Contact', href: '/contact', type: 'link' },
];

const bookBtn =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*=\'size-\'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] py-2 has-[>svg]:px-3 bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold';

function CoursesDropdown({ onNavigate }) {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 animate-slide-down">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-white/40 p-5 w-[640px] max-w-[90vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
          {courses.map(({ name, href }) => (
            <Link
              key={name}
              to={href}
              onClick={onNavigate}
              className="block px-3 py-2.5 rounded-xl text-sm text-[#333333] hover:bg-[#3b3f69]/5 hover:text-[#3b3f69] transition-all duration-200 font-semibold leading-relaxed"
            >
              {name}
            </Link>
          ))}
        </div>
        <div className="mt-3 mb-3 border-t border-gray-200/60" />
        <div className="px-3 pb-1">
          <p className="text-[11px] text-gray-500 tracking-wider uppercase font-semibold mb-1 opacity-80">
            In partnership with Healthcorp RTO 91222
          </p>
          <Link to="/services/community-clinical-awareness" onClick={onNavigate} className="block py-2 rounded-xl group">
            <div className="text-sm text-[#333333] group-hover:text-[#3b3f69] transition-colors font-semibold leading-relaxed">
              Community Clinical Awareness
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ServicesDropdown({ onNavigate }) {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 animate-slide-down">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-white/40 p-3 w-[460px]">
        <div className="grid grid-cols-2 gap-2">
          {services.map(({ name, href }) => (
            <Link
              key={name}
              to={href}
              onClick={onNavigate}
              className="block px-4 py-3 rounded-xl text-sm text-[#333333] hover:bg-[#3b3f69]/5 hover:text-[#3b3f69] transition-all duration-200 font-semibold leading-relaxed"
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileCourses({ closeMenu }) {
  return (
    <div className="ml-4 space-y-1 animate-slide-down">
      {courses.map((c) => (
        <Link
          key={c.name}
          to={c.href}
          onClick={closeMenu}
          className="block rounded-lg px-4 py-2.5 text-sm text-[#666666] hover:bg-[#F5F5F5] hover:text-[#3b3f69] transition-colors"
        >
          {c.name}
        </Link>
      ))}
      <div className="my-2 border-t border-gray-200/60 mx-4" />
      <div className="px-4 py-1">
        <p className="text-[10px] text-gray-500 tracking-wider uppercase font-semibold mb-1 opacity-80">
          In partnership with Healthcorp RTO 91222
        </p>
        <Link to="/services/community-clinical-awareness" onClick={closeMenu} className="block py-2 rounded-lg group">
          <div className="text-sm text-[#666666] group-hover:text-[#3b3f69] transition-colors">Community Clinical Awareness</div>
        </Link>
      </div>
    </div>
  );
}

function MobileServices({ closeMenu }) {
  return (
    <div className="ml-4 space-y-1 animate-slide-down">
      {services.map((s) => (
        <Link
          key={s.name}
          to={s.href}
          onClick={closeMenu}
          className="block rounded-lg px-4 py-2.5 text-sm text-[#666666] hover:bg-[#F5F5F5] hover:text-[#3b3f69] transition-colors"
        >
          {s.name}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileGroup, setMobileGroup] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100' : 'bg-white/70 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <nav ref={navRef} className="flex h-20 w-full items-center justify-between px-6 lg:px-10">
          <div className="flex shrink-0">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="First Aid Network Australia"
                width={250}
                height={70}
                className="h-[55px] lg:h-[70px] w-auto object-contain transition-transform hover:scale-105 duration-300"
              />
              <span className="font-bold text-sm hidden sm:flex items-center gap-1 sm:text-base lg:text-lg leading-tight tracking-tight whitespace-nowrap">
                <span className="text-[#3b3f69]">First Aid</span>
                <span className="text-[#ca1254]">Network</span>
              </span>
            </Link>
          </div>

          <div className="flex lg:hidden shrink-0 items-center gap-2">
            <a
              href="tel:0296272659"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 text-xs sm:px-3 sm:h-9 sm:text-sm rounded-full border border-[#ca1254] text-[#ca1254] font-semibold hover:bg-[#ca1254]/5 transition-all duration-200 whitespace-nowrap"
              aria-label="Call us"
            >
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              Call Now
            </a>
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-full p-2.5 text-[#333333] hover:bg-[#3b3f69]/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" />
            </button>
          </div>

          <div className="hidden lg:flex lg:gap-x-2">
            {navItems.map((item) => {
              const isDropdown = item.type === 'courses' || item.type === 'services';
              const isOpen = openDropdown === item.name;
              return (
                <div key={item.name} className="relative">
                  {isDropdown ? (
                    <button
                      onClick={() => setOpenDropdown((cur) => (cur === item.name ? null : item.name))}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                        isOpen ? 'text-[#3b3f69] bg-[#3b3f69]/5' : 'text-[#333333] hover:text-[#3b3f69] hover:bg-[#3b3f69]/5'
                      }`}
                    >
                      {item.name}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 text-[#333333] hover:text-[#3b3f69] hover:bg-[#3b3f69]/5"
                    >
                      {item.name}
                    </Link>
                  )}
                  {item.type === 'courses' && isOpen && <CoursesDropdown onNavigate={() => setOpenDropdown(null)} />}
                  {item.type === 'services' && isOpen && <ServicesDropdown onNavigate={() => setOpenDropdown(null)} />}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:flex shrink-0 items-center gap-3">
            <a
              href="tel:0296272659"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-[#ca1254] text-[#ca1254] text-sm font-semibold hover:bg-[#ca1254]/5 transition-all duration-200"
              aria-label="Call us"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <Link
              data-slot="button"
              to="/book-training"
              className={`${bookBtn} rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 px-6 h-10 text-sm`}
            >
              Book Training
            </Link>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm" onClick={closeMobile} />
          <div className="fixed inset-y-0 right-0 z-[70] w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-200 animate-slide-in">
            <div className="flex items-center justify-between">
              <Link to="/" className="-m-1.5 p-1.5" onClick={closeMobile}>
                <img src={logo} alt="First Aid Network Australia" width={220} height={50} className="h-[50px] w-auto" />
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-lg p-2.5 text-[#333333] hover:bg-[#F5F5F5] transition-colors"
                onClick={closeMobile}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-8 flow-root">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const isDropdown = item.type === 'courses' || item.type === 'services';
                  return (
                    <div key={item.name}>
                      {isDropdown ? (
                        <>
                          <button
                            onClick={() => setMobileGroup(mobileGroup === item.name ? null : item.name)}
                            className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-[#333333] hover:bg-[#F5F5F5] transition-colors"
                          >
                            {item.name}
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileGroup === item.name ? 'rotate-180' : ''}`} />
                          </button>
                          {mobileGroup === item.name &&
                            (item.type === 'courses' ? <MobileCourses closeMenu={closeMobile} /> : <MobileServices closeMenu={closeMobile} />)}
                        </>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={closeMobile}
                          className="block rounded-lg px-4 py-3 text-base font-medium text-[#333333] hover:bg-[#F5F5F5] hover:text-[#3b3f69] transition-colors"
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <Link
                  data-slot="button"
                  to="/book-training"
                  onClick={closeMobile}
                  className={`${bookBtn} h-9 px-4 w-full rounded-full py-6 text-base`}
                >
                  Book Training
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
