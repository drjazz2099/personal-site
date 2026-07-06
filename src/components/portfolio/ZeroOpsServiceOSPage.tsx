import React, { useEffect, useState } from 'react';
import { Helmet, Header, Footer, CmsText, useLanguage } from '../NYZH_Mocks';


export const ZeroOpsServiceOSPage: React.FC = () => {
  return <ZeroOpsServiceOSPageContent />;
};

const HERO_SCREENSHOTS = [
  { src: '/images/car-garage-workshop.png', alt: 'Agentic Workshop Status' },
  { src: '/images/car-garage-desk.png', alt: 'Busy Service Desk & Call Interruptions' },
  { src: '/images/car-garage-phone.png', alt: 'Managing Service Queue on Mobile' },
  { src: '/images/service-dashboard.png', alt: 'Service operations dashboard' },
];


const ZeroOpsServiceOSPageContent: React.FC = () => {
  const { dictionary } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prevActiveIndex, setPrevActiveIndex] = useState(-1);

  // Auto cycle
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [activeIndex, isTransitioning]);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev + 1) % HERO_SCREENSHOTS.length);
    setTimeout(() => {
      setIsTransitioning(false);
      setPrevActiveIndex(-1);
    }, 600);
  };

  const handleJump = (index: number) => {
    if (isTransitioning || index === activeIndex) return;
    setIsTransitioning(true);
    setPrevActiveIndex(activeIndex);
    setActiveIndex(index);
    setTimeout(() => {
      setIsTransitioning(false);
      setPrevActiveIndex(-1);
    }, 600);
  };

  const getCardClasses = (index: number) => {
    const base = "absolute inset-0 rounded-[32px] overflow-hidden border border-white/20 bg-white shadow-xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] transform origin-center cursor-pointer";
    
    if (index === prevActiveIndex) {
      return `${base} translate-x-[-120%] translate-y-[20px] -rotate-10 scale-90 opacity-0 z-40 pointer-events-none`;
    }

    const relIndex = (index - activeIndex + HERO_SCREENSHOTS.length) % HERO_SCREENSHOTS.length;

    if (relIndex === 0) {
      return `${base} translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 z-30 pointer-events-auto hover:translate-x-[-4px] hover:translate-y-[-4px] hover:scale-[1.02] hover:shadow-2xl`;
    } else if (relIndex === 1) {
      return `${base} translate-x-[24px] translate-y-[-24px] rotate-[1.5deg] scale-95 opacity-85 z-20 pointer-events-none blur-[1px]`;
    } else if (relIndex === 2) {
      return `${base} translate-x-[48px] translate-y-[-48px] rotate-[3deg] scale-90 opacity-55 z-10 pointer-events-none blur-[2px]`;
    } else {
      return `${base} translate-x-[72px] translate-y-[-72px] rotate-[4deg] scale-85 opacity-0 z-0 pointer-events-none blur-[4px]`;
    }
  };



  useEffect(() => {
    const previousPaddingTop = document.body.style.paddingTop;
    document.body.style.paddingTop = '0';

    return () => {
      document.body.style.paddingTop = previousPaddingTop;
    };
  }, []);

  return (
    <div className="bg-white text-[#1A1A1A] [font-family:Manrope,sans-serif] selection:bg-[#123734]/10 selection:text-[#123734]">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash-flow {
          stroke-dasharray: 6 4;
          animation: dash 1s linear infinite;
        }
      `}} />
      <Helmet>
        <title>NYZH | Zero-Ops Service OS</title>
      </Helmet>

      <Header />

      <main className="scroll-smooth">

        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] pt-28 pb-24 px-6 overflow-hidden topo-bg" id="vision">
          <div className="absolute inset-0 topo-bg opacity-30 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-[#1a4a46] opacity-60">
                    [Portfolio]
                  </span>
                  <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] text-[#123734]">
                    <CmsText contentKey="zeroOpsService.hero.title" fallback="Agentic Car Service Management" />
                  </h1>
                  <p className="text-base text-slate-500 font-medium">
                    <CmsText contentKey="zeroOpsService.hero.subtitle" fallback="An introduction to the Agentic Car Service Management system — streamlining bookings, dispatch, and parts procurement for automotive operations." />
                  </p>
                </div>
                <div className="space-y-4 max-w-xl text-slate-600">
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    <CmsText
                      contentKey="zeroOpsService.hero.intro.paragraph"
                      fallback="Redefining how service businesses reinvent themselves to ease the operational overhead of bookings, dispatch, and part procurement. Our Service OS leverages Agentic Orchestration to provide:"
                      multiline
                    />
                  </p>
                  <ul className="space-y-3 pl-1 text-left">
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">keyboard_voice</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsService.hero.intro.point1.bold" fallback="Automated Intake Transcriptions" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsService.hero.intro.point1.text" fallback="converting inbound customer calls and texts into structured service requests instantly." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">calendar_today</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsService.hero.intro.point2.bold" fallback="Smart Service Bay Allocation" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsService.hero.intro.point2.text" fallback="orchestrating booking calendars, diagnostic history, and technician slots autonomously." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">star</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsService.hero.intro.point3.bold" fallback="Loyal Client Prioritization" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsService.hero.intro.point3.text" fallback="identifying repeat high-value customers dynamically to book premium service slots first." />
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-slate-100 max-w-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-lg">auto_awesome</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                      <CmsText contentKey="zeroOpsService.hero.feature.innovation" fallback="Innovation" />
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-lg">bolt</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                      <CmsText contentKey="zeroOpsService.hero.feature.sprints" fallback="Design Sprints" />
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-lg">psychology</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                      <CmsText contentKey="zeroOpsService.hero.feature.ai" fallback="AI Transformation" />
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="relative w-full aspect-[16/10] pr-12 pt-12">
                <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#123734]/5 blur-[120px] rounded-full"></div>
                
                {/* Stack of Cards */}
                <div className="relative w-full h-full z-10" onClick={handleNext}>
                  {HERO_SCREENSHOTS.map((screenshot, idx) => (
                    <div key={idx} className={getCardClasses(idx)}>
                      <img alt={screenshot.alt} className="w-full h-full object-cover object-top" src={screenshot.src} />
                    </div>
                  ))}
                </div>

                {/* Stack Navigation Indicators */}
                <div className="flex justify-center gap-2 mt-6 relative z-20 pr-12">
                  {HERO_SCREENSHOTS.map((_, idx) => (
                    <button 
                      key={idx} 
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex ? 'w-6 bg-[#123734]' : 'w-2 bg-slate-300'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJump(idx);
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Summary Cards integrated into the Hero */}
          <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-[#123734]/10 relative z-10">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Challenge Card */}
              <div className="bg-white/60 p-8 rounded-[28px] border border-[#123734]/10 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#123734]/20 transition-all duration-300 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                  <CmsText contentKey="zeroOpsService.summary.challenge.label" fallback="The Challenge" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsService.summary.challenge.body" 
                    fallback="Garage staff fracture under constant disruption. Calls, schedules, and follow-ups pull mechanics away from the lifts. When customers call, the staff lacks context and history. Dealing with customers spontaneously leads to errors." 
                    multiline 
                  />
                </p>
              </div>

              {/* Solution Card */}
              <div className="bg-white/60 p-8 rounded-[28px] border border-[#123734]/10 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#123734]/20 transition-all duration-300 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                  <CmsText contentKey="zeroOpsService.summary.solution.label" fallback="The Solution" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsService.summary.solution.body" 
                    fallback="We built an agentic orchestration platform to do the heavy lifting. Custom models transcribe incoming calls, extract details, and act immediately. The system books appointments, schedules service bays, and answers inquiries automatically." 
                    multiline 
                  />
                </p>
              </div>

              {/* Result Card */}
              <div className="bg-[#123734]/5 backdrop-blur-md p-8 rounded-[28px] border border-[#123734]/15 shadow-sm hover:shadow-md hover:border-[#123734]/25 transition-all duration-300 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                  <CmsText contentKey="zeroOpsService.summary.result.label" fallback="The Outcome" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsService.summary.result.body" 
                    fallback="Context switching stops. Delegating schedules to AI saves hours every day. The platform prioritizes loyal customers automatically, ensuring high-value slots are filled. Mechanics spend their time servicing cars, driving revenue up." 
                    multiline 
                  />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3-COLUMN METRICS SECTION */}
        <section class="py-16 px-6 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Metric 1 */}
            <div className="metric-card bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-500 ease-out hover:translate-y-[-8px] hover:border-[#123734]/30 hover:shadow-[0_24px_48px_-15px_rgba(18,55,52,0.1)] group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#123734]/5 text-[#123734] flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[#123734] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">bolt</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#123734] transition-colors duration-300">
                  <CmsText contentKey="zeroOpsService.metrics.m1.label" fallback="Operational Overhead" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsService.metrics.m1.value" fallback="-80%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsService.metrics.m1.desc" fallback="Saved 35+ hours a week in menu management, catalog updates, and inventory synchronization." multiline />
                </p>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="metric-card bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-500 ease-out hover:translate-y-[-8px] hover:border-[#123734]/30 hover:shadow-[0_24px_48px_-15px_rgba(18,55,52,0.1)] group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#123734]/5 text-[#123734] flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[#123734] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">trending_up</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#123734] transition-colors duration-300">
                  <CmsText contentKey="zeroOpsService.metrics.m2.label" fallback="Sales Velocity" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsService.metrics.m2.value" fallback="+28%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsService.metrics.m2.desc" fallback="Increase in digital order volume through real-time availability and automated promotional matching." multiline />
                </p>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="metric-card bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-500 ease-out hover:translate-y-[-8px] hover:border-[#123734]/30 hover:shadow-[0_24px_48px_-15px_rgba(18,55,52,0.1)] group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#123734]/5 text-[#123734] flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[#123734] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">sync_alt</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#123734] transition-colors duration-300">
                  <CmsText contentKey="zeroOpsService.metrics.m3.label" fallback="Sync Speed" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsService.metrics.m3.value" fallback="< 2 min" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsService.metrics.m3.desc" fallback="Time from a text update to live sync across POS, web storefronts, and third-party delivery channels." multiline />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMBINED SECTION: INITIAL SITUATION & OPTIMISTIC VISION */}
        <section className="py-32 px-6 bg-white relative overflow-hidden" id="challenge-and-vision">
          <div className="max-w-7xl mx-auto relative z-10">
            
            {/* Playful hand-drawn looping arrow between columns on desktop */}
            <div className="absolute left-[46%] top-[240px] w-[8%] h-[50px] hidden lg:block pointer-events-none z-20">
              <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                {/* Hand-drawn style straight shaft (thick brush) */}
                <path 
                  d="M 5 25 L 90 25" 
                  fill="none" 
                  stroke="#ec8080" 
                  strokeWidth="10" 
                  strokeLinecap="round" 
                />
                {/* Hand-drawn style caret arrowhead (thick brush) */}
                <path 
                  d="M 68 8 L 90 25 L 68 42" 
                  fill="none" 
                  stroke="#ec8080" 
                  strokeWidth="10" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 relative">
              
              {/* LEFT COLUMN: INITIAL SITUATION */}
              <div className="space-y-8 text-left bg-white p-8 md:p-10 rounded-[32px] border border-slate-100 shadow-sm">
                <div>
                  <span className="text-xs font-black tracking-[0.2em] text-rose-600 uppercase">
                    <CmsText contentKey="zeroOpsService.comparison.challenge.tag" fallback="Phase 01" />
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#123734] mt-2">
                    <CmsText contentKey="zeroOpsService.comparison.challenge.title" fallback="Initial Situation" />
                  </h2>
                  <p className="text-sm text-slate-500 mt-4 leading-relaxed font-medium">
                    <CmsText contentKey="zeroOpsService.comparison.challenge.desc" fallback="Running a service garage requires focus. Yet, the steady ring of the phone disrupts the shop floor. Mechanics drop tools to answer calls, schedule bookings, and chase follow-ups." multiline />
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="grid gap-4">
                    {/* Point 1 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">phone_disabled</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p1.title" fallback="Constant Disruption" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p1.body" fallback="Staff drop physical work to handle calls. Every interruption breaks concentration and delays service delivery." />
                        </p>
                      </div>
                    </div>
                    
                    {/* Point 2 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">contact_page</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p2.title" fallback="Context Blindness" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p2.body" fallback="Spontaneous calls catch operators off guard. Without history or customer logs, staff makes promises they cannot keep." />
                        </p>
                      </div>
                    </div>

                    {/* Point 3 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">calendar_today</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p3.title" fallback="Scheduling Chaos" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.challenge.p3.body" fallback="Managing bay capacity manually leads to double-bookings. Loyal customers wait, and bays stay empty when they should be full." />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: OPTIMISTIC VISION */}
              <div className="space-y-8 text-left bg-white p-8 md:p-10 rounded-[32px] border border-slate-100 shadow-sm relative">
                <div>
                  <span className="text-xs font-black tracking-[0.2em] text-[#10b981] uppercase">
                    <CmsText contentKey="zeroOpsService.comparison.vision.tag" fallback="Future State" />
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#123734] mt-3 flex flex-wrap items-center gap-x-2">
                    <span className="relative inline-block mr-2">
                      <span className="line-through decoration-[#e27679] decoration-[3px]">
                        <CmsText contentKey="zeroOpsService.comparison.vision.title.prefix" fallback="Optimistic" />
                      </span>
                      <span className="absolute -top-[32px] left-[55%] -translate-x-1/2 rotate-[-6deg] font-['Caveat',cursive] text-4xl font-bold text-[#e27679] tracking-normal normal-case whitespace-nowrap">
                        <CmsText contentKey="zeroOpsService.comparison.vision.title.correction" fallback="Actual" />
                      </span>
                    </span>
                    <span>
                      <CmsText contentKey="zeroOpsService.comparison.vision.title" fallback="Vision" />
                    </span>
                  </h2>
                  <p className="text-sm text-slate-500 mt-4 leading-relaxed font-medium">
                    <CmsText contentKey="zeroOpsService.comparison.vision.desc" fallback="A workshop that runs entirely on pure intent. By transforming manual workflows into conversational agent interactions, the service garage shifts from computer screens to hands-free execution." multiline />
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="grid gap-4">
                    {/* Point 1 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">chat_bubble</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p1.title" fallback="Interfaceless & Handsfree" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p1.body" fallback="Working only with a prompt. Mechanics work on bays uninterrupted, logging details handsfree." />
                        </p>
                      </div>
                    </div>

                    {/* Point 2 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">track_changes</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p2.title" fallback="Zero-Interaction Precision" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p2.body" fallback="Aiming for near-perfect accuracy to automate operations and limit manual system interaction to near zero." />
                        </p>
                      </div>
                    </div>

                    {/* Point 3 */}
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 shadow-inner">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">trending_up</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p3.title" fallback="Reinvested Quality & Scale" />
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          <CmsText contentKey="zeroOpsService.comparison.vision.p3.body" fallback="Reinvest saved time in high-value customer care while the platform scales reception, invoicing, and finance." />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* OPERATIONAL WORKFLOW PIPELINE */}
        <section className="py-24 px-6 bg-white border-t border-slate-100" id="operational-workflow">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="zeroOpsService.diagram.phase" fallback="Phase 02" />
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#123734]">
                <CmsText contentKey="zeroOpsService.diagram.title" fallback="Orchestration Mapping" />
              </h2>
              <p className="text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                <CmsText contentKey="zeroOpsService.diagram.desc" fallback="How incoming communications are autonomously triaged and resolved inside the Agentic Car Service Management system." multiline />
              </p>
            </div>
            {/* Horizontal Pastel Pipeline Diagram Container */}
            <div className="flex items-center justify-center p-6 bg-slate-50/50 rounded-[40px] border border-slate-200/50 min-h-[460px] shadow-inner relative w-full overflow-x-auto">
              <svg viewBox="0 0 1240 380" className="w-full h-auto min-w-[1020px] max-w-7xl mx-auto overflow-visible select-none">
                <defs>
                  <filter id="card-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="1" dy="3" stdDeviation="3" floodOpacity="0.08" />
                  </filter>
                  <marker id="arrow-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#123734" />
                  </marker>
                </defs>

                {/* Left to Right Funnel flow background lines */}
                <path d="M 200 120 C 310 150, 310 180, 420 180" fill="none" stroke="#123734" strokeWidth="1" strokeDasharray="4,4" opacity="0.15" />
                <path d="M 200 240 C 310 210, 310 180, 420 180" fill="none" stroke="#123734" strokeWidth="1" strokeDasharray="4,4" opacity="0.15" />

                {/* --- CONNECTING TUNNEL 1 (NOISY DATA FLOW) --- */}
                {/* 3 wavy messy dashed lines showing raw unorganized info */}
                <path d="M 260 130 C 290 190, 310 80, 340 140" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="1.0" />
                <path d="M 260 180 C 295 110, 315 230, 340 180" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="2,4" opacity="1.0" />
                <path d="M 260 230 C 280 250, 315 150, 340 220" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" opacity="1.0" />

                {/* Floating "Unstructured Noise" label */}
                <g transform="translate(265, 115) rotate(-6)">
                  <rect x="0" y="0" width="70" height="24" fill="#fee2e2" stroke="#fca5a5" strokeWidth="0.75" rx="4" filter="url(#card-shadow)" />
                  <text x="35" y="15" textAnchor="middle" fill="#991b1b" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                    {dictionary['zeroOpsService.diagram.noise'] || "⚠️ Raw Noise"}
                  </text>
                </g>

                {/* --- CONNECTING TUNNEL 2 (FILTERED ACTIONS FLOW) --- */}
                {/* Straight clean arrows showing processed structured workflows */}
                <line x1="580" y1="160" x2="650" y2="160" stroke="#5aa791" strokeWidth="2.5" markerEnd="url(#arrow-head)" opacity="0.8" />
                <line x1="580" y1="210" x2="650" y2="210" stroke="#5aa791" strokeWidth="2.5" markerEnd="url(#arrow-head)" opacity="0.8" />

                {/* Floating "Structured Execution" label */}
                <g transform="translate(582, 115) rotate(4)">
                  <rect x="0" y="0" width="75" height="24" fill="#dcfce7" stroke="#bbf7d0" strokeWidth="0.75" rx="4" filter="url(#card-shadow)" />
                  <text x="37.5" y="15" textAnchor="middle" fill="#166534" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                    {dictionary['zeroOpsService.diagram.structured'] || "✅ Structured"}
                  </text>
                </g>

                {/* --- CONNECTING TUNNEL 3 (FEEDBACK LOOP / INSIGHTS FLOW) --- */}
                <line x1="900" y1="160" x2="970" y2="160" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrow-head)" opacity="0.8" />
                <line x1="900" y1="210" x2="970" y2="210" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrow-head)" opacity="0.8" />

                {/* Floating "Insights Feedback" label */}
                <g transform="translate(902, 115) rotate(-4)">
                  <rect x="0" y="0" width="75" height="24" fill="#fdf4ff" stroke="#f5d0fe" strokeWidth="0.75" rx="4" filter="url(#card-shadow)" />
                  <text x="37.5" y="15" textAnchor="middle" fill="#701a75" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                    {dictionary['zeroOpsService.diagram.insights'] || "📊 Insights"}
                  </text>
                </g>

                {/* ================= STAGE 1: INTAKE ================= */}
                <g transform="translate(20, 25)">
                  {/* Outer Card Container */}
                  <rect x="0" y="0" width="240" height="325" rx="28" fill="#f8fafc" stroke="#bfdbfe" strokeWidth="1.5" filter="url(#card-shadow)" />
                  
                  {/* Title Header */}
                  <text x="120" y="44" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="bold">
                    {dictionary['zeroOpsService.diagram.intake'] || "Intake & Communication"}
                  </text>
                  
                  <line x1="18" y1="68" x2="222" y2="68" stroke="#bfdbfe" strokeWidth="1" />

                  {/* Input Channels */}
                  <g transform="translate(18, 82)">
                    {/* Calls */}
                    <g transform="translate(0, 0)">
                      <rect x="0" y="0" width="64" height="42" rx="10" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1" />
                      <text x="32" y="21" textAnchor="middle" fontSize="13">📞</text>
                      <text x="32" y="33" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                        {dictionary['zeroOpsService.diagram.calls'] || "CALLS"}
                      </text>
                    </g>
                    {/* SMS */}
                    <g transform="translate(70, 0)">
                      <rect x="0" y="0" width="64" height="42" rx="10" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1" />
                      <text x="32" y="21" textAnchor="middle" fontSize="13">💬</text>
                      <text x="32" y="33" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                        {dictionary['zeroOpsService.diagram.sms'] || "SMS"}
                      </text>
                    </g>
                    {/* Emails */}
                    <g transform="translate(140, 0)">
                      <rect x="0" y="0" width="64" height="42" rx="10" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1" />
                      <text x="32" y="21" textAnchor="middle" fontSize="13">✉️</text>
                      <text x="32" y="33" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="bold" letterSpacing="0.05em">
                        {dictionary['zeroOpsService.diagram.emails'] || "EMAILS"}
                      </text>
                    </g>
                  </g>

                  {/* Areas of Focus */}
                  <g transform="translate(18, 148)">
                    <rect x="0" y="0" width="204" height="158" rx="18" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1" />
                    
                    <text x="14" y="22" fill="#3b82f6" fontSize="9" fontWeight="extrabold" letterSpacing="0.05em">
                      {dictionary['zeroOpsService.diagram.focusAreas'] || "FOCUS AREAS"}
                    </text>
                    
                    {/* Point 1: Transcribing models */}
                    <g transform="translate(14, 40)">
                      <circle cx="10" cy="14" r="10" fill="#eff6ff" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🎙️</text>
                      <text x="28" y="13" fill="#1e3a8a" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.transcribing'] || "Transcribing Models"}
                      </text>
                      <text x="28" y="25" fill="#60a5fa" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.speechToText'] || "Speech-to-text voice conversion"}
                      </text>
                    </g>

                    {/* Point 2: Sanitizing communication */}
                    <g transform="translate(14, 94)">
                      <circle cx="10" cy="14" r="10" fill="#eff6ff" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🧹</text>
                      <text x="28" y="13" fill="#1e3a8a" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.sanitizing'] || "Sanitizing Input"}
                      </text>
                      <text x="28" y="25" fill="#60a5fa" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.detailsFilter'] || "Background noise and details filter"}
                      </text>
                    </g>
                  </g>
                </g>

                {/* ================= STAGE 2: TRIAGE ================= */}
                <g transform="translate(340, 25)">
                  {/* Outer Card Container */}
                  <rect x="0" y="0" width="240" height="325" rx="28" fill="#faf8f5" stroke="#eadecc" strokeWidth="1.5" filter="url(#card-shadow)" />
                  
                  {/* Title Header */}
                  <text x="120" y="44" textAnchor="middle" fill="#7c5f35" fontSize="13" fontWeight="bold">
                    {dictionary['zeroOpsService.diagram.triage'] || "Intelligent Triage"}
                  </text>
                  
                  <line x1="18" y1="68" x2="222" y2="68" stroke="#eadecc" strokeWidth="1" />

                  {/* Classification Items */}
                  <g transform="translate(18, 80)">
                    {/* Badge 1: Appt Request */}
                    <g transform="translate(0, 0)">
                      <rect x="0" y="0" width="98" height="22" rx="6" fill="#ffffff" stroke="#eadecc" strokeWidth="0.75" />
                      <circle cx="8" cy="11" r="3" fill="#10b981" />
                      <text x="18" y="14" fill="#7c5f35" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.apptRequest'] || "APPT REQUEST"}
                      </text>
                    </g>
                    {/* Badge 2: Enquiry */}
                    <g transform="translate(106, 0)">
                      <rect x="0" y="0" width="98" height="22" rx="6" fill="#ffffff" stroke="#eadecc" strokeWidth="0.75" />
                      <circle cx="8" cy="11" r="3" fill="#f59e0b" />
                      <text x="18" y="14" fill="#7c5f35" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.generalEnquiry'] || "GENERAL ENQUIRY"}
                      </text>
                    </g>
                    {/* Badge 3: Follow-up */}
                    <g transform="translate(0, 28)">
                      <rect x="0" y="0" width="98" height="22" rx="6" fill="#ffffff" stroke="#eadecc" strokeWidth="0.75" />
                      <circle cx="8" cy="11" r="3" fill="#3b82f6" />
                      <text x="18" y="14" fill="#7c5f35" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.serviceFollowUp'] || "SERVICE FOLLOW-UP"}
                      </text>
                    </g>
                    {/* Badge 4: Spam */}
                    <g transform="translate(106, 28)" opacity="0.6">
                      <rect x="0" y="0" width="98" height="22" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.75" />
                      <circle cx="8" cy="11" r="3" fill="#94a3b8" />
                      <text x="18" y="14" fill="#64748b" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.spam'] || "NON-BIZ / SPAM"}
                      </text>
                    </g>
                  </g>

                  {/* Areas of Focus */}
                  <g transform="translate(18, 148)">
                    <rect x="0" y="0" width="204" height="158" rx="18" fill="#ffffff" stroke="#eadecc" strokeWidth="1" />
                    
                    <text x="14" y="22" fill="#7c5f35" fontSize="9" fontWeight="extrabold" letterSpacing="0.05em">
                      {dictionary['zeroOpsService.diagram.focusAreas'] || "FOCUS AREAS"}
                    </text>
                    
                    {/* Point 1: Noise reduction */}
                    <g transform="translate(14, 40)">
                      <circle cx="10" cy="14" r="10" fill="#f5f2eb" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🔍</text>
                      <text x="28" y="13" fill="#7c5f35" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.noiseReduction'] || "Noise Reduction"}
                      </text>
                      <text x="28" y="25" fill="#f59e0b" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.extractIntent'] || "Extracting core business intent"}
                      </text>
                    </g>

                    {/* Point 2: Mapping input to action */}
                    <g transform="translate(14, 94)">
                      <circle cx="10" cy="14" r="10" fill="#f5f2eb" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🗺️</text>
                      <text x="28" y="13" fill="#7c5f35" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.inputMapping'] || "Input-to-Action Mapping"}
                      </text>
                      <text x="28" y="25" fill="#f59e0b" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.routing'] || "Routing requests to downstream jobs"}
                      </text>
                    </g>
                  </g>
                </g>

                {/* ================= STAGE 3: EXECUTION ================= */}
                <g transform="translate(660, 25)">
                  {/* Outer Card Container */}
                  <rect x="0" y="0" width="240" height="325" rx="28" fill="#ffffff" stroke="#dbe5df" strokeWidth="1.5" filter="url(#card-shadow)" />
                  
                  {/* Title Header */}
                  <text x="120" y="44" textAnchor="middle" fill="#2d4a3e" fontSize="13" fontWeight="bold">
                    {dictionary['zeroOpsService.diagram.execution'] || "Autonomous Execution"}
                  </text>
                  
                  <line x1="18" y1="68" x2="222" y2="68" stroke="#dbe5df" strokeWidth="1" />

                  {/* Action Grid Mini Cards */}
                  <g transform="translate(18, 80)">
                    {/* Action 1: Book Appt */}
                    <g transform="translate(0, 0)">
                      <rect x="0" y="0" width="98" height="24" rx="6" fill="#ffffff" stroke="#dbe5df" strokeWidth="0.75" />
                      <text x="10" y="16" fontSize="10">📝</text>
                      <text x="24" y="15" fill="#2d4a3e" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.bookAppt'] || "BOOK APPT"}
                      </text>
                    </g>
                    {/* Action 2: Modify Appt */}
                    <g transform="translate(106, 0)">
                      <rect x="0" y="0" width="98" height="24" rx="6" fill="#ffffff" stroke="#dbe5df" strokeWidth="0.75" />
                      <text x="10" y="16" fontSize="10">📅</text>
                      <text x="24" y="15" fill="#2d4a3e" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.modifyAppt'] || "MODIFY APPT"}
                      </text>
                    </g>
                    {/* Action 3: Auto Schedule */}
                    <g transform="translate(0, 30)">
                      <rect x="0" y="0" width="98" height="24" rx="6" fill="#ffffff" stroke="#dbe5df" strokeWidth="0.75" />
                      <text x="10" y="16" fontSize="10">⚙️</text>
                      <text x="24" y="15" fill="#2d4a3e" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.autoSchedule'] || "AUTO SCHEDULE"}
                      </text>
                    </g>
                    {/* Action 4: Invoice Mgmt */}
                    <g transform="translate(106, 30)">
                      <rect x="0" y="0" width="98" height="24" rx="6" fill="#ffffff" stroke="#dbe5df" strokeWidth="0.75" />
                      <text x="10" y="16" fontSize="10">🧾</text>
                      <text x="24" y="15" fill="#2d4a3e" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.invoiceMgmt'] || "INVOICE MGMT"}
                      </text>
                    </g>
                  </g>

                  {/* Areas of Focus */}
                  <g transform="translate(18, 148)">
                    <rect x="0" y="0" width="204" height="158" rx="18" fill="#ffffff" stroke="#dbe5df" strokeWidth="1" />
                    
                    <text x="14" y="22" fill="#4a6b5d" fontSize="9" fontWeight="extrabold" letterSpacing="0.05em">
                      {dictionary['zeroOpsService.diagram.focusAreas'] || "FOCUS AREAS"}
                    </text>
                    
                    {/* Point 1: Fully automated appointments & scheduling */}
                    <g transform="translate(14, 40)">
                      <circle cx="10" cy="14" r="10" fill="#eaf1ec" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🤖</text>
                      <text x="28" y="13" fill="#2d4a3e" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.automatedWork'] || "Fully Automated Work"}
                      </text>
                      <text x="28" y="25" fill="#7da190" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.autopilot'] || "Autopilot appointments & scheduling"}
                      </text>
                    </g>

                    {/* Point 2: Escalation for human in loop */}
                    <g transform="translate(14, 94)">
                      <circle cx="10" cy="14" r="10" fill="#eaf1ec" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🤝</text>
                      <text x="28" y="13" fill="#2d4a3e" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.humanInLoop'] || "Human-in-the-Loop"}
                      </text>
                      <text x="28" y="25" fill="#7da190" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.escalations'] || "Smart escalations for manual oversight"}
                      </text>
                    </g>
                  </g>
                </g>

                {/* ================= STAGE 4: REPORTING & INSIGHTS ================= */}
                <g transform="translate(980, 25)">
                  {/* Outer Card Container */}
                  <rect x="0" y="0" width="240" height="325" rx="28" fill="#faf5ff" stroke="#e8d5f5" strokeWidth="1.5" filter="url(#card-shadow)" />
                  
                  {/* Title Header */}
                  <text x="120" y="44" textAnchor="middle" fill="#581c87" fontSize="13" fontWeight="bold">
                    {dictionary['zeroOpsService.diagram.reporting'] || "Reporting & Insights"}
                  </text>
                  
                  <line x1="18" y1="68" x2="222" y2="68" stroke="#e8d5f5" strokeWidth="1" />

                  {/* Highlights Grid */}
                  <g transform="translate(18, 80)">
                    {/* Item 1: Real-time Overviews */}
                    <g transform="translate(0, 0)">
                      <rect x="0" y="0" width="98" height="38" rx="6" fill="#ffffff" stroke="#e8d5f5" strokeWidth="0.75" />
                      <text x="8" y="18" fontSize="11">📈</text>
                      <text x="22" y="15" fill="#581c87" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.realTime'] || "REAL-TIME"}
                      </text>
                      <text x="22" y="27" fill="#a855f7" fontSize="7" fontWeight="semibold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.overviews'] || "OVERVIEWS"}
                      </text>
                    </g>
                    {/* Item 2: Garage Performance */}
                    <g transform="translate(106, 0)">
                      <rect x="0" y="0" width="98" height="38" rx="6" fill="#ffffff" stroke="#e8d5f5" strokeWidth="0.75" />
                      <text x="8" y="18" fontSize="11">🏆</text>
                      <text x="22" y="15" fill="#581c87" fontSize="8" fontWeight="bold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.performance'] || "PERFORMANCE"}
                      </text>
                      <text x="22" y="27" fill="#a855f7" fontSize="7" fontWeight="semibold" letterSpacing="0.02em">
                        {dictionary['zeroOpsService.diagram.revenue'] || "& REVENUE"}
                      </text>
                    </g>
                  </g>

                  {/* Areas of Focus */}
                  <g transform="translate(18, 148)">
                    <rect x="0" y="0" width="204" height="158" rx="18" fill="#ffffff" stroke="#e8d5f5" strokeWidth="1" />
                    
                    <text x="14" y="22" fill="#a855f7" fontSize="9" fontWeight="extrabold" letterSpacing="0.05em">
                      {dictionary['zeroOpsService.diagram.focusAreas'] || "FOCUS AREAS"}
                    </text>
                    
                    {/* Point 1: GenUI Dashboard */}
                    <g transform="translate(14, 40)">
                      <circle cx="10" cy="14" r="10" fill="#f3e8ff" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🖥️</text>
                      <text x="28" y="13" fill="#581c87" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.genui'] || "GenUI Dashboard"}
                      </text>
                      <text x="28" y="25" fill="#a855f7" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.snapshotReports'] || "User-prompted snapshot reports"}
                      </text>
                    </g>

                    {/* Point 2: Voice Summaries */}
                    <g transform="translate(14, 94)">
                      <circle cx="10" cy="14" r="10" fill="#f3e8ff" />
                      <text x="10" y="18" textAnchor="middle" fontSize="10">🔊</text>
                      <text x="28" y="13" fill="#581c87" fontSize="10" fontWeight="bold">
                        {dictionary['zeroOpsService.diagram.voiceSummaries'] || "Voice Summaries"}
                      </text>
                      <text x="28" y="25" fill="#a855f7" fontSize="8" fontWeight="medium">
                        {dictionary['zeroOpsService.diagram.listenHighlights'] || "Listen to highlights while driving"}
                      </text>
                    </g>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* SECTION 3: SOLUTION AND IMPLEMENTATION */}
        <section className="py-32 px-6 bg-slate-50 relative overflow-hidden" id="solution-implementation">
          <div className="absolute inset-0 topo-bg opacity-40"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="zeroOpsService.solution.phase" fallback="Phase 03" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                <CmsText contentKey="zeroOpsService.solution.title" fallback="Solution & Implementation" />
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                <CmsText contentKey="zeroOpsService.solution.desc" fallback="NYZH initialized the Agentic Car Service Management system, introducing a secure, autonomous orchestration layer bridging incoming customer calls directly with service bay bookings." multiline />
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Column 1: AaaS Architecture description */}
              <div className="space-y-8 text-left">
                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="zeroOpsService.solution.aaas.tag" fallback="Architecture" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="zeroOpsService.solution.aaas.title" fallback="Agentic Intake & Actions" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="zeroOpsService.solution.aaas.intro" fallback="Instead of forcing mechanics to drop tools and type booking details manually, NYZH provisioned voice transcribers and scheduling agents." />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText contentKey="zeroOpsService.solution.aaas.point1" fallback="Phone & Text Intake: Voice models transcribe incoming customer calls, extracting vehicle details, service needs, and client history." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText contentKey="zeroOpsService.solution.aaas.point2" fallback="Autonomous Action: The agent parses appointment requests, matches them with bay availability, and updates the scheduling ledger instantly." />
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="zeroOpsService.solution.ops.tag" fallback="Operations" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="zeroOpsService.solution.ops.title" fallback="Workforce & Bay Automation" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="zeroOpsService.solution.ops.intro" fallback="A network of coordination agents acts as a digital workspace multiplier for the service garage staff:" />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">edit</span>
                      <span>
                        <CmsText contentKey="zeroOpsService.solution.ops.point1" fallback="Priority Engine: Identifies loyal customers dynamically, prioritizing their vehicles for high-value slots and custom follow-up times." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">query_stats</span>
                      <span>
                        <CmsText contentKey="zeroOpsService.solution.ops.point2" fallback="Autonomous Task Allocator: Assigns service jobs to specific mechanic bays based on complexity, parts availability, and technician skill level." />
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Column 2: Framework Graphic */}
              <div className="space-y-8">
                <div className="rounded-[32px] overflow-hidden shadow-2xl border border-slate-200/80 bg-white p-4 md:p-8">
                  <img alt="Agentic Car Service Management Architecture" className="w-full h-auto rounded-2xl grayscale contrast-[1.05]" src="/images/whiteboard_ai_messy_fixed.png" />
                  <div className="mt-4 text-center">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      {dictionary['zeroOpsService.diagram.subsketch'] || "Conceptual System Flow Sketch"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: OUTCOMES & RESULTS & TESTIMONIAL */}
        <section className="py-32 px-6 bg-white border-t border-slate-100" id="outcomes-results">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Outcomes & Results */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <div>
                  <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                    <CmsText contentKey="zeroOpsService.outcomes.phase" fallback="Phase 04" />
                  </span>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734] mt-2">
                    <CmsText contentKey="zeroOpsService.outcomes.title" fallback="Outcomes & Results" />
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium mt-4">
                    <CmsText contentKey="zeroOpsService.outcomes.intro" fallback="By substituting traditional dashboard fatigue with autonomous conversational agents, the storefront unlocked unprecedented management freedom and eliminated the administrative bottlenecks of catalog updates." multiline />
                  </p>
                </div>
                
                <div className="grid gap-6 text-left">
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsService.outcomes.point1.title" fallback="Operational Freedom" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsService.outcomes.point1.body" fallback="Storefront managers transitioned from computer-bound admins back to active customer servers, saving 35+ hours weekly." />
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsService.outcomes.point2.title" fallback="Agentic Intake" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsService.outcomes.point2.body" fallback="The Service Hub transforms fragmented inquiries (WhatsApp, Voice, Email) into precise, actionable operational intelligence." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsService.outcomes.point3.title" fallback="Unified Service Management" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsService.outcomes.point3.body" fallback="Effortless control over appointments, staff allocation, and material resources across every channel in a single interface." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsService.outcomes.point4.title" fallback="Autonomous Triage" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsService.outcomes.point4.body" fallback="Goal-based synthesis through a high-reasoning intelligence engine diagnosing service requests before dispatch." />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Testimonial Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-[32px] border border-slate-200/60 shadow-xl p-8 relative overflow-hidden text-center isolate transform">
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#123734]/5 rounded-full blur-2xl"></div>
                  
                  <div className="flex flex-col items-center space-y-3 relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <CmsText contentKey="zeroOpsService.testimonial.badge" fallback="Verified Case Study Outcome" />
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-[#123734] tracking-tight leading-snug max-w-xl">
                      <CmsText contentKey="zeroOpsService.testimonial.quote" fallback="&quot;It has transformed our operations, saving 35 hours a week in scheduling and dispatch.&quot;" />
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 italic leading-relaxed pt-4 relative z-10">
                    <CmsText contentKey="zeroOpsService.testimonial.body" fallback="“Before NYZH, our staff spent hours juggling WhatsApp messages, updating dispatch boards, and chasing parts. Now, the system intakes inquiries autonomously, and our dispatch is instant. Service volume increased because our routing is finally intelligent.”" />
                  </p>

                  <div className="flex items-center justify-center gap-4 pt-6 mt-6 border-t border-slate-100 relative z-10 text-left">
                    <img 
                      src="/images/wille-bio.jpg" 
                      alt="William Carter Portrait" 
                      className="w-12 h-12 rounded-full object-cover shadow-sm border border-[#123734]/10" 
                    />
                    <div>
                      <h4 className="text-sm font-black text-[#123734] uppercase tracking-wider">
                        <CmsText contentKey="zeroOpsService.testimonial.author" fallback="William Carter" />
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        <CmsText contentKey="zeroOpsService.testimonial.role" fallback="Service Director" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: OUR PROCESS & CONSULTING CALLOUT */}
        <section className="py-32 px-6 bg-slate-50 border-t border-slate-100" id="our-approach">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="zeroOpsService.gtm.tag" fallback="Engagement Model" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#123734] tracking-tight">
                <CmsText contentKey="zeroOpsService.gtm.title" fallback="Our approach & GTM Strategy" />
              </h2>
              <p className="text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
                <CmsText contentKey="zeroOpsService.gtm.desc" fallback="How we engaged with our client on this project to support their business needs, whilst future proofing their platform both internally and for clients." multiline />
              </p>
            </div>
            
            {/* 4-COLUMN DIAGRAM CONTAINER */}
            <div className="relative w-full max-w-6xl mx-auto py-10 mb-16">
              {/* Connecting line for desktop (hidden on mobile) */}
              <div className="absolute top-[85px] left-10 right-10 h-0.5 border-t border-dashed border-[#123734]/30 hidden md:block"></div>
              
              <div className="grid md:grid-cols-4 gap-8 relative z-10 text-left">
                {/* Step 1 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-[#123734] text-white flex items-center justify-center shadow-lg shadow-[#123734]/20 relative">
                    <span className="material-symbols-outlined text-3xl">groups</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">1</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl xl:text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsService.gtm.step1.title" fallback="Technology Evaluation" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsService.gtm.step1.badge" fallback="Initial Meeting" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsService.gtm.step1.body" fallback="Evaluating the best voice-to-text solutions to manage transcribing." />
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-[#123734] text-white flex items-center justify-center shadow-lg shadow-[#123734]/20 relative">
                    <span className="material-symbols-outlined text-3xl">sprint</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">2</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl xl:text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsService.gtm.step2.title" fallback="AI Product Strategy" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsService.gtm.step2.badge" fallback="Design Thinking" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsService.gtm.step2.body" fallback="Creating a product roadmap with core functionality for MVP. Defining a set of functional requirements for impact and a roadmap for future product releases." />
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-[#123734] text-white flex items-center justify-center shadow-lg shadow-[#123734]/20 relative">
                    <span className="material-symbols-outlined text-3xl">settings_input_component</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">3</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl xl:text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsService.gtm.step3.title" fallback="Piloting" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsService.gtm.step3.badge" fallback="Structured Pilot" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsService.gtm.step3.body" fallback="Build and test in real work settings. Verify and evaluate impact and ROI. Measure compounding ROI of feature sets. Prepare for productization." />
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                  <div className="w-20 h-20 rounded-3xl bg-[#123734] text-white flex items-center justify-center shadow-lg shadow-[#123734]/20 relative">
                    <span className="material-symbols-outlined text-3xl">dashboard_customize</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">4</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl xl:text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsService.gtm.step4.title" fallback="Scale to Multi-Sites" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsService.gtm.step4.badge" fallback="Production Rollout" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsService.gtm.step4.body" fallback="Deploy for widespread trials to scale the solution. Measure efficiency gains, look for improvements, and reinvest savings into future features." />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};
