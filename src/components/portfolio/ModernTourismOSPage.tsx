import React from 'react';
import { Helmet, Header, Footer, CallToAction, CmsText } from '../NYZH_Mocks';


export const ModernTourismOSPage: React.FC = () => {
  return <ModernTourismOSPageContent />;
};

const HERO_SCREENSHOTS = [
  { src: '/images/gaffer-screenshot.jpeg', alt: 'Destination Tourism Portal' },
  { src: '/images/hero-screenshot-dashboard.png', alt: 'Gaffer District Merchant Dashboard' },
  { src: '/images/hero-screenshot-map.png', alt: 'Gaffer District Discovery Map' },
  { src: '/images/hero-screenshot-layout.png', alt: 'Choose Section Layout Dialog' },
  { src: '/images/hero-screenshot-login.png', alt: 'Gaffer District Merchant Login' },
];

const ModernTourismOSPageContent: React.FC = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [prevActiveIndex, setPrevActiveIndex] = React.useState(-1);

  // Auto cycle
  React.useEffect(() => {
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

  React.useEffect(() => {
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
        <title>NYZH | Destination Tourism Case Study - Modern Tourism OS</title>
      </Helmet>

      <Header />

      <main className="scroll-smooth">

        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] pt-28 pb-24 px-6 overflow-hidden topo-bg" id="vision">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
              <div className="space-y-4">
                <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-[#1a4a46] opacity-60">
                  [Portfolio]
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] text-[#123734]">
                  <CmsText contentKey="caseStudy2.hero.title" fallback="Scaling Destination Tourism" />
                </h1>
                <p className="text-base text-slate-500 font-medium">
                  <CmsText contentKey="caseStudy2.hero.subtitle" fallback="A case study of our approach — applicable to any destination worldwide." />
                </p>
              </div>
              <div className="space-y-4 max-w-xl text-slate-600">
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  <CmsText
                    contentKey="caseStudy2.hero.intro.paragraph"
                    fallback="Redefining how tourist destination platforms reinvent themselves to ease the operational overhead of managing content and editorial, and drive increased local collaboration through a merchant portal that leverages Agentic Orchestration to provide:"
                    multiline
                  />
                </p>
                <ul className="space-y-3 pl-1 text-left">
                  <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                    <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">insights</span>
                    <span>
                      <strong>
                        <CmsText contentKey="caseStudy2.hero.intro.point1.bold" fallback="More real-time insights" />
                      </strong>
                      {' '}
                      <CmsText contentKey="caseStudy2.hero.intro.point1.text" fallback="across the entire tourism network." />
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                    <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">handshake</span>
                    <span>
                      <strong>
                        <CmsText contentKey="caseStudy2.hero.intro.point2.bold" fallback="Increased open innovation" />
                      </strong>
                      {', '}
                      <CmsText contentKey="caseStudy2.hero.intro.point2.text" fallback="creating more opportunities for businesses to synergise how they collaborate and serve promotions together." />
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                    <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">route</span>
                    <span>
                      <strong>
                        <CmsText contentKey="caseStudy2.hero.intro.point3.bold" fallback="More tailor-made itineraries" />
                      </strong>
                      {' '}
                      <CmsText contentKey="caseStudy2.hero.intro.point3.text" fallback="and trip planning driven by real-time content feeds." />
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
                    <CmsText contentKey="caseStudy2.hero.feature.innovation" fallback="Innovation" />
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-lg">bolt</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                    <CmsText contentKey="caseStudy2.hero.feature.sprints" fallback="Design Sprints" />
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-lg">psychology</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                    <CmsText contentKey="caseStudy2.hero.feature.ai" fallback="AI Transformation" />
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

          {/* Summary Cards integrated into the Hero */}
          <div className="grid md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-[#123734]/10 relative z-10">
            {/* Challenge Card */}
            <div className="bg-white/60 p-8 rounded-[28px] border border-[#123734]/10 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#123734]/20 transition-all duration-300 text-left">
              <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                <CmsText contentKey="caseStudy2.hero.challenge.title" fallback="The Challenge" />
              </span>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                <CmsText contentKey="caseStudy2.hero.challenge.body" fallback="Merchants do not use complex dashboards. Manual updates are neglected, visitor guides go stale, and teams waste hours chasing event PDFs. Time is lost to content maintenance and editorial chores. Without automation, participation drops." multiline />
              </p>
            </div>

            {/* Solution Card */}
            <div className="bg-white/60 p-8 rounded-[28px] border border-[#123734]/10 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#123734]/20 transition-all duration-300 text-left">
              <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                <CmsText contentKey="caseStudy2.hero.solution.title" fallback="The Solution" />
              </span>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                <CmsText contentKey="caseStudy2.hero.solution.body" fallback="We built a tourism interface powered by real-time data and automation. Using Agent as a Service, merchants run their own agents to send instant updates to the network. This same architecture leverages AI to manage editorials, process images, and track insights and reports." multiline />
              </p>
            </div>

            {/* Result Card */}
            <div className="bg-[#123734]/5 backdrop-blur-md p-8 rounded-[28px] border border-[#123734]/15 shadow-sm hover:shadow-md hover:border-[#123734]/25 transition-all duration-300 text-left">
              <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                <CmsText contentKey="caseStudy2.hero.result.title" fallback="The Result" />
              </span>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                <CmsText contentKey="caseStudy2.hero.result.body" fallback="Reduced manual administrative operations by 45% for the tourism board, achieved 100% merchant participation, and established a live destination feed visitors can trust." multiline />
              </p>
            </div>
          </div>

        </div>
      </section>

        {/* 3-COLUMN METRICS SECTION */}
        <section className="py-16 px-6 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Metric 1 */}
            <div className="metric-card bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-500 ease-out hover:translate-y-[-8px] hover:border-[#123734]/30 hover:shadow-[0_24px_48px_-15px_rgba(18,55,52,0.1)] group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#123734]/5 text-[#123734] flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[#123734] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">bolt</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#123734] transition-colors duration-300">
                  <CmsText contentKey="caseStudy2.metric1.title" fallback="Operational Overhead" />
                </h4>
              </div>
              <div className="mt-4">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="caseStudy2.metric1.value" fallback="-45%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="caseStudy2.metric1.description" fallback="Saved 30+ hours a week in content management and editorial writing. No more chasing event PDFs or manual typing." />
                </p>
              </div>
            </div>
            
            {/* Metric 2 */}
            <div className="metric-card bg-white/70 backdrop-blur-md p-8 rounded-[32px] border border-slate-200/60 shadow-sm flex flex-col justify-between transition-all duration-500 ease-out hover:translate-y-[-8px] hover:border-[#123734]/30 hover:shadow-[0_24px_48px_-15px_rgba(18,55,52,0.1)] group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#123734]/5 text-[#123734] flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[#123734] group-hover:text-white group-hover:scale-110 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">storefront</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#123734] transition-colors duration-300">
                  <CmsText contentKey="caseStudy2.metric2.title" fallback="Merchant Engagement" />
                </h4>
              </div>
              <div className="mt-4">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText key="val-2" contentKey="caseStudy2.metric2.value" fallback="+400%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="caseStudy2.metric2.description" fallback="Increase in active businesses, event submissions, and joint promotional campaigns." />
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
                  <CmsText contentKey="caseStudy2.metric3.title" fallback="Update Speed" />
                </h4>
              </div>
              <div className="mt-4">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="caseStudy2.metric3.value" fallback="< 5 min" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="caseStudy2.metric3.description" fallback="Time for a text update to go live. The network stays fresh without human delays." />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: CONTEXT & FRICTION */}
        <section className="py-32 px-6 bg-slate-50/50 border-b border-slate-100 relative overflow-hidden" id="initial-situation">
          <div className="absolute inset-0 topo-bg opacity-30 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 space-y-6 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                  <CmsText contentKey="caseStudy2.challenge.tag" fallback="Phase 01" />
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                  <CmsText contentKey="caseStudy2.challenge.heading" fallback="Initial Situation" />
                </h2>
                <div className="space-y-6 text-slate-600 leading-relaxed">
                  <p className="text-lg font-semibold text-[#123734]">
                    <CmsText
                      contentKey="caseStudy2.challenge.intro"
                      fallback="Destination marketing is fundamentally about community collaboration. However, keeping digital directories, maps, and newsletters fresh is a major operational drain. Standard portals fail because they expect busy merchants to log into complex databases."
                      multiline
                    />
                  </p>
                  
                  <div className="space-y-4 pt-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <CmsText contentKey="caseStudy2.challenge.subintro" fallback="Confronted with clear adoption and resource barriers:" />
                    </p>
                    <div className="grid gap-4">
                      {/* Point 1 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">edit_note</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="caseStudy2.challenge.point1.title" fallback="Dashboard Fatigue" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="caseStudy2.challenge.point1.body" fallback="Small business owners (artisans, restaurants, retailers) do not have the time or technical staff to manage another software portal." />
                          </p>
                        </div>
                      </div>
                      
                      {/* Point 2 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">groups</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="caseStudy2.challenge.point2.title" fallback="Administrative Burden" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="caseStudy2.challenge.point2.body" fallback="District staff spend up to 30 hours a week chasing event PDFs, manually formatting schedules, and writing newsletters." />
                          </p>
                        </div>
                      </div>

                      {/* Point 3 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">arrow_downward</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="caseStudy2.challenge.point3.title" fallback="Information Stale-out" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="caseStudy2.challenge.point3.body" fallback="Because updates are manual, events and merchant offers go stale quickly, leading to low visitor trust and reduced local footprint." />
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-12 h-1 bg-[#123734]/20 rounded-full"></div>
              </div>
              
              <div className="lg:col-span-7">
                <div className="rounded-[32px] overflow-hidden shadow-2xl border border-white/40 aspect-[4/3] relative">
                  <img alt="Destination Tourism Operations and Collaboration" className="w-full h-full object-cover grayscale contrast-[1.05] brightness-[0.95]" src="/images/working.jpeg" />
                  <div className="absolute inset-0 bg-[#123734]/35 mix-blend-color pointer-events-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#123734]/30 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: OUR APPROACH */}
        <section className="py-32 px-6 bg-slate-50 border-y border-slate-100" id="our-approach">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="caseStudy2.approach.tag" fallback="Phase 02" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#123734] tracking-tight">
                <CmsText contentKey="caseStudy2.approach.title" fallback="Our approach." />
              </h2>
              <p className="text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
                <CmsText 
                  contentKey="caseStudy2.approach.description" 
                  fallback="How we engaged with our client on this project to support their business needs, whilst future proofing their platform both internally and for clients." 
                  multiline
                />
              </p>
            </div>
            
            {/* 3-COLUMN DIAGRAM CONTAINER */}
            <div className="relative w-full max-w-6xl mx-auto py-10 mb-16">
              {/* Connecting line for desktop (hidden on mobile) */}
              <div className="absolute top-[165px] left-10 right-10 h-0.5 border-t border-dashed border-[#123734]/30 hidden md:block"></div>
              
              <div className="grid md:grid-cols-3 gap-12 relative z-10">
                {/* Step 1 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 bg-white p-8 rounded-[32px] border border-slate-200/50 shadow-sm transition-all duration-500 hover:translate-y-[-8px] hover:border-[#123734]/20 hover:shadow-md group">
                  <div className="w-16 h-16 rounded-2xl bg-[#123734] text-white flex items-center justify-center shadow-md relative group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-2xl">groups</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">1</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                      <CmsText contentKey="caseStudy2.process.step1.title" fallback="Learn & Understand" />
                    </h4>
                    <span className="inline-block text-[9px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-2.5 py-0.5 rounded-full">
                      <CmsText contentKey="caseStudy2.process.step1.subtitle" fallback="Initial Meeting" />
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="caseStudy2.process.step1.body" fallback="Collaborative sessions with destination stakeholders to pinpoint administrative friction and merchant data silos. Map agent architectures using an AI Canvas blueprint." />
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 bg-white p-8 rounded-[32px] border border-slate-200/50 shadow-sm transition-all duration-500 hover:translate-y-[-8px] hover:border-[#123734]/20 hover:shadow-md group">
                  <div className="w-16 h-16 rounded-2xl bg-[#123734] text-white flex items-center justify-center shadow-md relative group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-2xl">sprint</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">2</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                      <CmsText contentKey="caseStudy2.process.step2.title" fallback="Rapid Realisation" />
                    </h4>
                    <span className="inline-block text-[9px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-2.5 py-0.5 rounded-full">
                      <CmsText contentKey="caseStudy2.process.step2.subtitle" fallback="Sprint in a Day" />
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="caseStudy2.process.step2.body" fallback="Developing a fully-working prototype in a shared environment so your team and test audiences can validate outcomes and establish a concrete way forward." />
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 bg-white p-8 rounded-[32px] border border-slate-200/50 shadow-sm transition-all duration-500 hover:translate-y-[-8px] hover:border-[#123734]/20 hover:shadow-md group">
                  <div className="w-16 h-16 rounded-2xl bg-[#123734] text-white flex items-center justify-center shadow-md relative group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-2xl">dashboard_customize</span>
                    {/* Counter badge */}
                    <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">3</span>
                  </div>
                  <div className="space-y-3 px-4 md:px-0">
                    <h4 className="text-xl font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                      <CmsText contentKey="caseStudy2.process.step3.title" fallback="Productization & Hardening" />
                    </h4>
                    <span className="inline-block text-[9px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-2.5 py-0.5 rounded-full">
                      <CmsText contentKey="caseStudy2.process.step3.subtitle" fallback="Delivery in Design Sprints" />
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="caseStudy2.process.step3.body" fallback="Structured production rollouts. Phased deployment of merchant communication bridges, automated review analytics, and content engines, with complete ownership handover." />
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 3: SOLUTION AND IMPLEMENTATION */}
        <section className="py-32 px-6 bg-slate-50 relative overflow-hidden" id="solution-implementation">
          <div className="absolute inset-0 topo-bg opacity-40"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="caseStudy2.solution.tag" fallback="Phase 03" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                <CmsText contentKey="caseStudy2.solution.heading" fallback="Solution & Implementation" />
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                <CmsText contentKey="caseStudy2.solution.intro" fallback="NYZH initialized the Modern Tourism OS, introducing a secure, autonomous orchestration layer bridging merchants directly with regional public feeds." />
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="caseStudy2.solution.aaas.tag" fallback="Architecture" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="caseStudy2.solution.aaas.title" fallback="Agent as a Service (AaaS)" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="caseStudy2.solution.aaas.intro" fallback="Instead of forcing merchants onto complex interfaces, NYZH provisioned individual, conversational agents (Agent as a Service) for each storefront." />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText 
                          contentKey="caseStudy2.solution.aaas.point1" 
                          fallback="**Text & Audio Updates**: Merchants simply text photos of new menus, event flyers, or send quick voice notes directly to their dedicated phone number." 
                        />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText 
                          contentKey="caseStudy2.solution.aaas.point2" 
                          fallback="**Autonomous Parsing & Sync**: The merchant agent ingests the unstructured files, parses dates, pricing, and locations, formats the structured JSON, and updates the central database in real time." 
                        />
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="caseStudy2.solution.workforce.tag" fallback="Operations" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="caseStudy2.solution.workforce.title" fallback="Workforce & Content Automation" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="caseStudy2.solution.workforce.intro" fallback="A network of coordination agents was deployed to act as a digital workspace multiplier for the regional and district staff:" />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">edit</span>
                      <span>
                        <CmsText contentKey="caseStudy2.solution.workforce.point1" fallback="**Content Creation Engine**: Automatically crafts localized merchant bios, promotional taglines, event descriptions, and drafted newsletters using merchant updates." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">query_stats</span>
                      <span>
                        <CmsText contentKey="caseStudy2.solution.workforce.point2" fallback="**Automated Review & Analytics**: Compiles traffic metrics and generates customized weekly digests showing merchants how their exposure converted into digital interest." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">loop</span>
                      <span>
                        <CmsText contentKey="caseStudy2.solution.workforce.point3" fallback="**Impact Feedback Loops**: Suggests marketing tweaks autonomously (e.g. 'We detected high interest in wine tasting queries nearby. Would you like to publish a wine pairing event?')." />
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-8">
                {/* AaaS Architecture Diagram */}
                <div className="p-8 rounded-[32px] bg-white border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#123734]/5 via-transparent to-transparent opacity-50"></div>
                  <h4 className="text-xs font-black tracking-widest text-[#123734] uppercase opacity-60">
                    <CmsText contentKey="caseStudy2.solution.diagram.title" fallback="AaaS Orchestration Architecture" />
                  </h4>
                  
                  <div className="relative z-10 space-y-2">
                    {/* Layer 1: Tourism Agent Orchestration */}
                    <div className="relative z-10">
                      <div className="bg-white border-2 border-[#123734] rounded-2xl p-4 shadow-[4px_4px_0px_0px_#123734] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#123734]">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-[#123734] text-white flex items-center justify-center flex-shrink-0">
                            <span className="material-symbols-outlined text-xl">hub</span>
                          </div>
                          <div className="text-left">
                            <h5 className="text-xs font-black text-[#123734] uppercase tracking-wider">
                              <CmsText contentKey="caseStudy2.solution.diagram.orchestrator.title" fallback="Tourism Agent Orchestrator" />
                            </h5>
                            <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                              <CmsText contentKey="caseStudy2.solution.diagram.orchestrator.subtitle" fallback="Central orchestrating AI agent coordinating and supervising sub-agent activities." />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Connector lines (Top to Middle Grid) */}
                    <div className="flex justify-center -my-2 relative z-0">
                      <svg className="w-full h-8 max-w-[200px] text-[#123734]/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 100 24">
                        {/* Trunk */}
                        <line x1="50" y1="0" x2="50" y2="12" className="animate-dash-flow" />
                        {/* Horizontal branch */}
                        <line x1="25" y1="12" x2="75" y2="12" className="animate-dash-flow" />
                        {/* Left branch down */}
                        <line x1="25" y1="12" x2="25" y2="24" className="animate-dash-flow" />
                        {/* Right branch down */}
                        <line x1="75" y1="12" x2="75" y2="24" className="animate-dash-flow" />
                      </svg>
                    </div>

                    {/* Layer 2: Sub-Agent Cubes */}
                    <div className="grid grid-cols-2 gap-4 relative z-10">
                      {/* Cube 1: Local Merchants */}
                      <div className="bg-white border-2 border-[#123734] rounded-xl p-3.5 shadow-[4px_4px_0px_0px_#123734] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#123734] flex flex-col items-center text-center space-y-2 group">
                        <div className="w-9 h-9 rounded-lg bg-[#123734]/5 text-[#123734] flex items-center justify-center transition-colors group-hover:bg-[#123734] group-hover:text-white">
                          <span className="material-symbols-outlined text-lg">storefront</span>
                        </div>
                        <div>
                          <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube1.title" fallback="Local Merchants" />
                          </h5>
                          <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube1.subtitle" fallback="Offers, events & updates" />
                          </p>
                        </div>
                      </div>

                      {/* Cube 2: Museums & Galleries */}
                      <div className="bg-white border-2 border-[#123734] rounded-xl p-3.5 shadow-[4px_4px_0px_0px_#123734] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#123734] flex flex-col items-center text-center space-y-2 group">
                        <div className="w-9 h-9 rounded-lg bg-[#123734]/5 text-[#123734] flex items-center justify-center transition-colors group-hover:bg-[#123734] group-hover:text-white">
                          <span className="material-symbols-outlined text-lg">museum</span>
                        </div>
                        <div>
                          <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube2.title" fallback="Museums & Galleries" />
                          </h5>
                          <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube2.subtitle" fallback="Exhibits, hours & tickets" />
                          </p>
                        </div>
                      </div>

                      {/* Cube 3: Festival Organisation */}
                      <div className="bg-white border-2 border-[#123734] rounded-xl p-3.5 shadow-[4px_4px_0px_0px_#123734] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#123734] flex flex-col items-center text-center space-y-2 group">
                        <div className="w-9 h-9 rounded-lg bg-[#123734]/5 text-[#123734] flex items-center justify-center transition-colors group-hover:bg-[#123734] group-hover:text-white">
                          <span className="material-symbols-outlined text-lg">festival</span>
                        </div>
                        <div>
                          <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube3.title" fallback="Festival Organisation" />
                          </h5>
                          <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube3.subtitle" fallback="Schedules, maps & alerts" />
                          </p>
                        </div>
                      </div>

                      {/* Cube 4: Third Party Collaborators */}
                      <div className="bg-white border-2 border-[#123734] rounded-xl p-3.5 shadow-[4px_4px_0px_0px_#123734] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_#123734] flex flex-col items-center text-center space-y-2 group">
                        <div className="w-9 h-9 rounded-lg bg-[#123734]/5 text-[#123734] flex items-center justify-center transition-colors group-hover:bg-[#123734] group-hover:text-white">
                          <span className="material-symbols-outlined text-lg">handshake</span>
                        </div>
                        <div>
                          <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube4.title" fallback="Third Party" />
                          </h5>
                          <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
                            <CmsText contentKey="caseStudy2.solution.diagram.cube4.subtitle" fallback="Feeds, parking & transport" />
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Connector lines (Middle Grid to Bottom Data Lake) */}
                    <div className="flex justify-center -my-2 relative z-0">
                      <svg className="w-full h-8 max-w-[200px] text-[#123734]/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 100 24">
                        {/* Left branch down from left column */}
                        <line x1="25" y1="0" x2="25" y2="12" className="animate-dash-flow" />
                        {/* Right branch down from right column */}
                        <line x1="75" y1="0" x2="75" y2="12" className="animate-dash-flow" />
                        {/* Horizontal branch */}
                        <line x1="25" y1="12" x2="75" y2="12" className="animate-dash-flow" />
                        {/* Central trunk down */}
                        <line x1="50" y1="12" x2="50" y2="24" className="animate-dash-flow" />
                      </svg>
                    </div>

                    {/* Layer 3: Data Lake / Baby Lake */}
                    <div className="relative z-10">
                      <div className="bg-[#123734] text-white border-2 border-[#123734] rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(18,55,52,0.2)] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(18,55,52,0.3)]">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center flex-shrink-0">
                              <span className="material-symbols-outlined text-xl">database</span>
                            </div>
                            <div className="text-left">
                              <h5 className="text-xs font-black text-white uppercase tracking-wider">
                                <CmsText contentKey="caseStudy2.solution.diagram.lake.title" fallback="Data Lake" />
                              </h5>
                              <p className="text-[10px] text-white/70 font-medium mt-0.5">
                                <CmsText contentKey="caseStudy2.solution.diagram.lake.subtitle" fallback="Central repository for information, content, and dynamic feeds." />
                              </p>
                            </div>
                          </div>
                          <div className="flex-shrink-0">
                            <span className="inline-flex items-center gap-1.5 text-[8px] font-black bg-white/10 text-white px-2 py-0.5 rounded tracking-widest uppercase">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              <CmsText contentKey="caseStudy2.solution.diagram.active" fallback="Active" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>




        {/* SECTION 3: OUTCOMES & RESULTS & TESTIMONIAL */}
        <section className="py-32 px-6 bg-white border-t border-slate-100" id="outcomes-results">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Outcomes & Results */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <div>
                  <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                    <CmsText contentKey="caseStudy2.results.tag" fallback="Phase 04" />
                  </span>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734] mt-2">
                    <CmsText contentKey="caseStudy2.results.heading" fallback="Outcomes & Results" />
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium mt-4">
                    <CmsText 
                      contentKey="caseStudy2.results.intro" 
                      fallback="By substituting traditional dashboard fatigue with autonomous conversational agents, the regional network unlocked unprecedented merchant engagement and eliminated the administrative bottlenecks of manual content management."
                      multiline 
                    />
                  </p>
                </div>

                <div className="grid gap-6 text-left">
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="caseStudy2.results.point1.title" fallback="Operational Freedom" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="caseStudy2.results.point1.body" fallback="Regional and district administrators transitioned from content entry specialists to strategic coordinators, saving 45% of their operational bandwidth." />
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="caseStudy2.results.point2.title" fallback="Freshness-on-demand" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="caseStudy2.results.point2.body" fallback="A continuously updating directory with zero complex logins required. 100% of event entries are verified, parsed, and structured autonomously." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="caseStudy2.results.point3.title" fallback="Actionable Merchant Trust" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="caseStudy2.results.point3.body" fallback="Participating shopkeepers receive automated weekly digests outlining views and engagement metrics, incentivizing them to push more dynamic event details." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="caseStudy2.results.point4.title" fallback="Cross-Destination Collaboration" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="caseStudy2.results.point4.body" fallback="The agent platform is proving to be successful because not only does it reduce the friction between one destination office, but also between offices. With neighbouring destination sites now collaborating with their respective agentic architectures. Even wider collaboration, greater options and variability for locals and visitors to the region." />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Testimonial Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-[32px] border border-slate-200/60 shadow-xl p-8 relative overflow-hidden text-center isolate transform">
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#123734]/5 rounded-full blur-3xl"></div>
                  
                  <div className="flex flex-col items-center space-y-3 relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <CmsText contentKey="caseStudy2.testimonial.badge" fallback="Verified Case Study Outcome" />
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-[#123734] tracking-tight leading-snug max-w-xl">
                      <CmsText contentKey="caseStudy2.testimonial.quote" fallback="&quot;It has transformed our office, saving 45% of our operational bandwidth.&quot;" />
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 italic leading-relaxed pt-4 relative z-10">
                    <CmsText contentKey="caseStudy2.testimonial.body" fallback="“Before NYZH, our team spent a significant portion of our week chasing PDFs, copy-pasting event dates, and manually updating directories. Now, our merchants text their updates directly, and our platform stays fresh automatically. It has transformed our office, allowing us to focus on strategic community initiatives rather than data entry.”" />
                  </p>

                  <div className="flex items-center justify-center gap-4 pt-6 mt-6 border-t border-slate-100 relative z-10 text-left">
                    <img 
                      src="/images/coleen-bio.png" 
                      alt="Coleen Fabrizi Portrait" 
                      className="w-12 h-12 rounded-full object-cover shadow-sm border border-[#123734]/10" 
                    />
                    <div>
                      <h4 className="text-sm font-black text-[#123734] uppercase tracking-wider">
                        <CmsText contentKey="caseStudy2.testimonial.author" fallback="Coleen Fabrizi" />
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        <CmsText contentKey="caseStudy2.testimonial.role" fallback="Regional Director of Tourism & Commerce, Regional Destination Network" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION: ENABLER FRAMEWORK */}
        <section className="py-24 px-6 bg-[#123734] text-white relative overflow-hidden animate-fade-in" id="enabler-framework">
          <div className="absolute inset-0 topo-bg opacity-5 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Left Column: Copy & Description */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-emerald-400 uppercase">
                  <CmsText contentKey="caseStudy2.framework.tag" fallback="Evolution" />
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  <CmsText contentKey="caseStudy2.framework.title" fallback="Modern Agentic Tourism OS Framework" />
                </h2>
                <div className="space-y-4 text-slate-300 leading-relaxed font-medium">
                  <p className="text-lg font-semibold text-emerald-100">
                    <CmsText 
                      contentKey="caseStudy2.framework.description" 
                      fallback="A modern architecture that bridges the gap between local commerce and regional tourism, weaving every node of your community into a unified intelligence layer." 
                    />
                  </p>
                  <p className="text-sm text-slate-300/80 font-medium">
                    <CmsText 
                      contentKey="caseStudy2.framework.extendedDescription" 
                      fallback="Agents represent workflows that can be heavily assisted or fully automated. By reducing the manual efforts involved in content compiling, updates, and distribution, the overall vibrancy of the platform is radically enhanced." 
                    />
                  </p>
                </div>
                <div className="w-12 h-1 bg-emerald-500/30 rounded-full"></div>
              </div>
              
              {/* Right Column: Framework Image */}
              <div className="lg:col-span-7">
                <div className="bg-white/5 p-4 md:p-6 rounded-[32px] border border-white/10 backdrop-blur-md shadow-2xl group">
                  <img alt="Modern Tourism OS Architecture" className="w-full h-auto rounded-[24px] transition-all duration-700" src="/images/framework.png" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <CallToAction
          title={<CmsText contentKey="caseStudy2.cta.title" fallback="Get in Touch with our Architects" />}
          description={<CmsText contentKey="caseStudy2.cta.description" fallback="Step into the future of urban intelligence with our Digital Nervous System. Reserve your technical deep-dive today." />}
          buttonText={<CmsText contentKey="caseStudy2.cta.button" fallback="Request a Demo / Book a Deep Dive" />}
          mailSubject="Modern Tourism OS Inquiry"
        />
      </main>

      <Footer />
    </div>
  );
};
