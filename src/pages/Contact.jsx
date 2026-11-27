export default function Contact() {
  return (
    <main>
      <div className="flex flex-col lg:flex-row min-h-[90vh]">
        <div className="lg:w-1/2 bg-[#3b3f69] text-white px-6 pt-4 pb-20 lg:pt-8 lg:pb-24 lg:px-24 xl:pt-10 xl:pb-32 xl:px-32 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#ca1254]/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-lg mx-auto lg:mx-0 w-full lg:ml-auto">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-semibold mb-8 border border-white/5">
              <span className="w-2 h-2 rounded-full bg-[#ca1254]" />
              Get in Touch
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-semibold text-white leading-tight tracking-tight mb-4">
              Let's discuss your training needs.
            </h1>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-12 font-medium">
              Whether you need to book training, ask a question, or request a quote, our team is ready to help.
            </p>
            <div className="space-y-10">
              <div className="flex items-start gap-6 group stagger-item" style={{ animationDelay: "0ms" }}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] group-hover:scale-110 transition-all duration-500 border border-white/10 icon-bounce">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-6 h-6 text-white" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/40 uppercase tracking-widest mb-1">
                    Phone
                  </p>
                  <p className="text-2xl font-bold text-white mb-1 tracking-tight">
                    02 9627 2659
                  </p>
                  <p className="text-base text-white/60 font-medium">
                    Monday to Friday, 8am - 6pm AEST
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6 group stagger-item" style={{ animationDelay: "100ms" }}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] group-hover:scale-110 transition-all duration-500 border border-white/10 icon-bounce">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-6 h-6 text-white" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/40 uppercase tracking-widest mb-1">
                    Email
                  </p>
                  <p className="text-2xl font-bold text-white mb-1 tracking-tight">
                    admin@firstaidnetworkaustralia.com.au
                  </p>
                  <p className="text-base text-white/60 font-medium">
                    We'll respond within 24 hours
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6 group stagger-item" style={{ animationDelay: "200ms" }}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ca1254] group-hover:scale-110 transition-all duration-500 border border-white/10 icon-bounce">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-6 h-6 text-white" aria-hidden="true">
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/40 uppercase tracking-widest mb-1">
                    Training Hours
                  </p>
                  <p className="text-2xl font-bold text-white mb-1 tracking-tight">
                    7 Days a Week
                  </p>
                  <p className="text-base text-white/60 font-medium">
                    Weekdays, weekends and evenings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 bg-[#FAFAFA] px-6 py-20 lg:p-16 xl:p-24 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "transparent", backgroundSize: "32px 32px" }} />
          <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-[#ca1254]/[0.04] blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-[#3b3f69]/[0.04] blur-3xl pointer-events-none" />
          <div className="max-w-xl mx-auto lg:mx-0 w-full lg:mr-auto relative z-10">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-1 rounded-full bg-[#ca1254]" />
                <span className="text-sm font-bold text-[#ca1254] uppercase tracking-widest">
                  Enquire Now
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#333333] mb-3 tracking-tight">
                Request Consultation
              </h2>
              <p className="text-base text-[#666666] font-medium leading-relaxed">
                Fill out the form and we'll get back to you within 24 hours.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100/80">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <input id="fullName" placeholder="Full Name *" required className="w-full bg-transparent border-b border-gray-200 py-3 placeholder:text-[#999999] text-[#333333] font-medium focus:outline-none focus:border-[#ca1254] transition-colors rounded-none" name="fullName" />
                  </div>
                  <div>
                    <input id="organisation" placeholder="Organisation" className="w-full bg-transparent border-b border-gray-200 py-3 placeholder:text-[#999999] text-[#333333] font-medium focus:outline-none focus:border-[#ca1254] transition-colors rounded-none" name="organisation" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <input id="email" type="email" placeholder="Email Address *" required className="w-full bg-transparent border-b border-gray-200 py-3 placeholder:text-[#999999] text-[#333333] font-medium focus:outline-none focus:border-[#ca1254] transition-colors rounded-none" name="email" />
                  </div>
                  <div>
                    <input id="phone" type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-gray-200 py-3 placeholder:text-[#999999] text-[#333333] font-medium focus:outline-none focus:border-[#ca1254] transition-colors rounded-none" name="phone" />
                  </div>
                </div>
                <div>
                  <textarea id="message" name="message" placeholder="Tell us about your training requirements... *" rows="4" required className="w-full bg-transparent border-b border-gray-200 py-3 placeholder:text-[#999999] text-[#333333] font-medium focus:outline-none focus:border-[#ca1254] transition-colors rounded-none resize-none" />
                </div>
                <button type="submit" className="group inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full bg-[#ca1254] text-white font-semibold text-base hover:bg-[#a50f42] transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-4">
                  Submit Request
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </form>
            </div>
            <div className="mt-8 bg-white rounded-3xl p-7 border border-gray-100/80 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#3b3f69] flex items-center justify-center shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square w-5 h-5 text-white" aria-hidden="true">
                    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[#333333] text-base">
                  What to Include
                </h4>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#ca1254]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#555555] font-medium">
                    Type of training required
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#ca1254]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#555555] font-medium">
                    Estimated number of participants
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#ca1254]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#ca1254]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#555555] font-medium">
                    Preferred dates and location
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-2 py-4 px-3 bg-white rounded-2xl border border-gray-100/80 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M12 6v6l4 2" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="text-xs font-semibold text-[#555555] text-center">
                  24hr Response
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 py-4 px-3 bg-white rounded-2xl border border-gray-100/80 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
                <span className="text-xs font-semibold text-[#555555] text-center">
                  {"Secure & Private"}
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 py-4 px-3 bg-white rounded-2xl border border-gray-100/80 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square w-5 h-5 text-[#3b3f69]" aria-hidden="true">
                  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                </svg>
                <span className="text-xs font-semibold text-[#555555] text-center">
                  Free Quote
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3b3f69]/8 text-[#3b3f69] text-sm font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ca1254]" />
                FAQs
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#333333] leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-[#666666] leading-relaxed max-w-xl mx-auto">
                Find answers to common questions about our training and services.
              </p>
            </div>
          </div>
          <div style={{ opacity: "0", transform: "translateY(22px)", transition: "opacity 0.6s ease-out, transform 0.6s ease-out" }}>
            <div data-slot="accordion" className="w-full space-y-3" data-orientation="vertical">
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "0ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_4qinpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_qinpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    How do I book a training course?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_4qinpfdb_" hidden role="region" aria-labelledby="radix-_R_qinpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    You can book training by filling out the contact form below, calling us on 02 9627 2659, or emailing admin@firstaidnetworkaustralia.com.au. We'll discuss your requirements and arrange a suitable date and location.
                  </div>
                </div>
              </div>
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "80ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_5ainpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_1ainpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    Do you offer on-site training?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_5ainpfdb_" hidden role="region" aria-labelledby="radix-_R_1ainpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    Yes! We deliver training at your workplace, school, or organisation anywhere in Australia. On-site training is convenient for your team and can be scheduled to suit your operational requirements.
                  </div>
                </div>
              </div>
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "160ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_5qinpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_1qinpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    How many participants can attend each session?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_5qinpfdb_" hidden role="region" aria-labelledby="radix-_R_1qinpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    Most of our courses accommodate up to 20 participants per session. For larger groups, we can run multiple sessions or arrange additional trainers.
                  </div>
                </div>
              </div>
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "240ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_6ainpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_2ainpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    Are your qualifications nationally recognised?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_6ainpfdb_" hidden role="region" aria-labelledby="radix-_R_2ainpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    Yes, all our training is delivered in partnership with Healthcorp RTO and results in nationally recognised qualifications that meet Australian standards.
                  </div>
                </div>
              </div>
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "320ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_6qinpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_2qinpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    How long are qualifications valid?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_6qinpfdb_" hidden role="region" aria-labelledby="radix-_R_2qinpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    First aid qualifications (HLTAID011, HLTAID012) are valid for 3 years. CPR qualifications (HLTAID009) are valid for 12 months. We recommend annual CPR refresher training.
                  </div>
                </div>
              </div>
              <div data-state="closed" data-orientation="vertical" data-slot="accordion-item" className="last:border-b-0 border border-gray-100 rounded-2xl px-6 bg-white shadow-sm data-[state=open]:shadow-md transition-shadow stagger-item card-shimmer" style={{ animationDelay: "400ms" }}>
                <h3 data-orientation="vertical" data-state="closed" className="flex">
                  <button type="button" aria-controls="radix-_R_7ainpfdb_" aria-expanded="false" data-state="closed" data-orientation="vertical" id="radix-_R_3ainpfdb_" data-slot="accordion-trigger" className={"focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 text-left font-semibold text-[#333333] hover:text-[#3b3f69] py-5 text-base [&[data-state=open]>svg]:rotate-180 cursor-pointer"} data-radix-collection-item="">
                    Can you provide event medical services for my event?
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div data-state="closed" id="radix-_R_7ainpfdb_" hidden role="region" aria-labelledby="radix-_R_3ainpfdb_" data-orientation="vertical" data-slot="accordion-content" className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm" style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" }}>
                  <div className="pt-0 pb-4 text-[#666666] leading-relaxed pb-5">
                    Absolutely! We provide professional event medical coverage for events of all sizes. Contact us with your event details and we'll provide a tailored quote.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
