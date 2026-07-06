import React, { useEffect, useState } from 'react';
import { Helmet, Header, Footer, CmsText, useLanguage } from '../NYZH_Mocks';


export const ZeroOpsCommerceOSPage: React.FC = () => {
  return <ZeroOpsCommerceOSPageContent />;
};

const HERO_SCREENSHOTS = [
  { src: '/images/commerce-hero.jpg', alt: 'Zero-Ops eCommerce Hero' },
  { src: '/images/commerce-overview.jpeg', alt: 'Zero-Ops eCommerce Overview' },
  { src: '/images/commerce-dashboard.png', alt: 'eCommerce operations dashboard' },
  { src: '/images/agent-management.png', alt: 'Agent management interface' },
  { src: '/images/doc-generation.png', alt: 'Document generation dashboard' },
];

const GALLERY_SCREENSHOTS = [
  { src: '/images/commerce-dashboard.png', alt: 'Commerce Dashboard' },
  { src: '/images/agent-management.png', alt: 'Agent Management Interface' },
  { src: '/images/doc-generation.png', alt: 'Document Generation' },
];

const ZeroOpsCommerceOSPageContent: React.FC = () => {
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

  const [galleryActiveIndex, setGalleryActiveIndex] = useState(0);
  const [galleryIsTransitioning, setGalleryIsTransitioning] = useState(false);
  const [galleryPrevActiveIndex, setGalleryPrevActiveIndex] = useState(-1);

  // Gallery auto cycle
  useEffect(() => {
    const timer = setInterval(() => {
      handleGalleryNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [galleryActiveIndex, galleryIsTransitioning]);

  const handleGalleryNext = () => {
    if (galleryIsTransitioning) return;
    setGalleryIsTransitioning(true);
    setGalleryPrevActiveIndex(galleryActiveIndex);
    setGalleryActiveIndex((prev) => (prev + 1) % GALLERY_SCREENSHOTS.length);
    setTimeout(() => {
      setGalleryIsTransitioning(false);
      setGalleryPrevActiveIndex(-1);
    }, 600);
  };

  const handleGalleryJump = (index: number) => {
    if (galleryIsTransitioning || index === galleryActiveIndex) return;
    setGalleryIsTransitioning(true);
    setGalleryPrevActiveIndex(galleryActiveIndex);
    setGalleryActiveIndex(index);
    setTimeout(() => {
      setGalleryIsTransitioning(false);
      setGalleryPrevActiveIndex(-1);
    }, 600);
  };

  const getGalleryCardClasses = (index: number) => {
    const base = "absolute inset-0 rounded-[32px] overflow-hidden border border-white/20 bg-white shadow-xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] transform origin-center cursor-pointer";
    
    if (index === galleryPrevActiveIndex) {
      return `${base} translate-x-[-120%] translate-y-[20px] -rotate-10 scale-90 opacity-0 z-40 pointer-events-none`;
    }

    const relIndex = (index - galleryActiveIndex + GALLERY_SCREENSHOTS.length) % GALLERY_SCREENSHOTS.length;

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
        <title>NYZH | Zero-Ops eCommerce OS</title>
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
                    <CmsText contentKey="zeroOpsEcommerce.hero.title" fallback="Scaling eCommerce with zero-ops" />
                  </h1>

                </div>
                <div className="space-y-4 max-w-xl text-slate-600">
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    <CmsText
                      contentKey="zeroOpsEcommerce.hero.intro.paragraph"
                      fallback="Redefining how retail and hospitality platforms reinvent themselves to ease the operational overhead of catalog management, inventory sync, and campaign execution. Our eCommerce OS leverages Agentic Orchestration to provide:"
                      multiline
                    />
                  </p>
                  <ul className="space-y-3 pl-1 text-left">
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">sync_alt</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsEcommerce.hero.intro.point1.bold" fallback="Unified Brand Management" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsEcommerce.hero.intro.point1.text" fallback="across every global channel and marketplace in real time." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">chat_bubble</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsEcommerce.hero.intro.point2.bold" fallback="Conversational Catalog Ingestion" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsEcommerce.hero.intro.point2.text" fallback="allowing storefront managers to edit menus and list products via text and photos." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-500 text-sm leading-relaxed">
                      <span className="material-symbols-outlined text-[#123734] text-lg flex-shrink-0 mt-0.5">hub</span>
                      <span>
                        <strong>
                          <CmsText contentKey="zeroOpsEcommerce.hero.intro.point3.bold" fallback="Bottom-up Campaign Synergies" />
                        </strong>
                        {' '}
                        <CmsText contentKey="zeroOpsEcommerce.hero.intro.point3.text" fallback="auto-generating joint promotions based on localized foot traffic and events." />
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
                      <CmsText contentKey="zeroOpsEcommerce.hero.feature.innovation" fallback="Innovation" />
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-lg">bolt</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                      <CmsText contentKey="zeroOpsEcommerce.hero.feature.sprints" fallback="Design Sprints" />
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#123734]/10 text-[#123734] flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-lg">psychology</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap">
                      <CmsText contentKey="zeroOpsEcommerce.hero.feature.ai" fallback="AI Transformation" />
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
                  <CmsText contentKey="zeroOpsEcommerce.summary.challenge.label" fallback="The Challenge" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsEcommerce.summary.challenge.body" 
                    fallback="Many businesses operate under constant strain. They struggle to keep too many plates spinning at once. Marketing, inventory, customer care, and endless inquiries pull them in every direction." 
                    multiline 
                  />
                </p>
              </div>

              {/* Solution Card */}
              <div className="bg-white/60 p-8 rounded-[28px] border border-[#123734]/10 backdrop-blur-md shadow-sm hover:shadow-md hover:border-[#123734]/20 transition-all duration-300 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                  <CmsText contentKey="zeroOpsEcommerce.summary.solution.label" fallback="The Solution" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsEcommerce.summary.solution.body" 
                    fallback="An agentic orchestration platform that automates these workflows. It reduces the manual effort needed to run the business. At the same time, it speeds up response times to customers, suppliers, and financial reporting." 
                    multiline 
                  />
                </p>
              </div>

              {/* Result Card */}
              <div className="bg-[#123734]/5 backdrop-blur-md p-8 rounded-[28px] border border-[#123734]/15 shadow-sm hover:shadow-md hover:border-[#123734]/25 transition-all duration-300 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-3">
                  <CmsText contentKey="zeroOpsEcommerce.summary.result.label" fallback="The Outcome" />
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  <CmsText 
                    contentKey="zeroOpsEcommerce.summary.result.body" 
                    fallback="As operational friction falls, overheads decrease quickly. This frees up capacity for the team to focus on creative engagement and quality of service. Customer satisfaction and sales follow the same upward trend." 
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
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m1.label" fallback="Operational Overhead" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m1.value" fallback="-80%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m1.desc" fallback="Saved 35+ hours a week in menu management, catalog updates, and inventory synchronization." multiline />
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
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m2.label" fallback="Sales Velocity" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m2.value" fallback="+28%" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m2.desc" fallback="Increase in digital order volume through real-time availability and automated promotional matching." multiline />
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
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m3.label" fallback="Sync Speed" />
                </h4>
              </div>
              <div className="mt-4 text-left">
                <div className="text-5xl font-black text-[#123734] tracking-tight leading-none group-hover:scale-105 origin-left transition-transform duration-500">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m3.value" fallback="< 2 min" />
                </div>
                <p className="text-xs text-slate-500 mt-3 font-medium leading-relaxed">
                  <CmsText contentKey="zeroOpsEcommerce.metrics.m3.desc" fallback="Time from a text update to live sync across POS, web storefronts, and third-party delivery channels." multiline />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: INITIAL SITUATION (THE CHALLENGE) */}
        <section className="py-32 px-6 bg-slate-50/50 border-b border-slate-100 relative overflow-hidden" id="initial-situation">
          <div className="absolute inset-0 topo-bg opacity-30 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 space-y-6 text-left">
                <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">Phase 01</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                  <CmsText contentKey="zeroOpsEcommerce.initial.heading" fallback="Initial Situation" />
                </h2>
                <div className="space-y-6 text-slate-600 leading-relaxed">
                  <p className="text-lg font-semibold text-[#123734]">
                    <CmsText contentKey="zeroOpsEcommerce.initial.intro" fallback="eCommerce is essential, but it demands constant care. Keeping menus, inventory, marketing, and customer inquiries updated is an exhausting operational tax. Business owners spend their days keeping plates spinning. They have no headspace left to improve the business because they are buried in back-office software." multiline />
                  </p>
                  
                  <div className="space-y-4 pt-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <CmsText contentKey="zeroOpsEcommerce.challenge.subintro" fallback="Confronted with clear adoption and resource barriers:" />
                    </p>
                    <div className="grid gap-4">
                      {/* Point 1 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">desktop_access_disabled</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p1.title" fallback="Spinning Plates" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p1.desc" fallback="Operators spend evenings typing data into database fields. There is no time to think, only to react." multiline />
                          </p>
                        </div>
                      </div>
                      
                      {/* Point 2 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">sync_disabled</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p2.title" fallback="Administrative Duress" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p2.desc" fallback="Syncing stock levels, managing customer care, and answering queries manually drains the team's energy." multiline />
                          </p>
                        </div>
                      </div>

                      {/* Point 3 */}
                      <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/85">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0 shadow-inner">
                          <span className="material-symbols-outlined text-xl">money_off</span>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p3.title" fallback="No Room to Grow" />
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            <CmsText contentKey="zeroOpsEcommerce.initial.p3.desc" fallback="Without cognitive headspace, new ideas and improvements are shelved. The business stays static." multiline />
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
                  <img alt="eCommerce Operations and Collaboration" className="w-full h-full object-cover grayscale contrast-[1.05] brightness-[0.95]" src="/images/messy-office.jpg" />
                  <div className="absolute inset-0 bg-[#123734]/35 mix-blend-color pointer-events-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#123734]/30 to-transparent pointer-events-none"></div>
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
                <CmsText contentKey="zeroOpsEcommerce.gtm.phase" fallback="Phase 02" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#123734] tracking-tight">
                <CmsText contentKey="zeroOpsEcommerce.gtm.title" fallback="Our approach." />
              </h2>
              <p className="text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
                <CmsText contentKey="zeroOpsEcommerce.gtm.desc" fallback="How we engaged with our client on this project to support their business needs, whilst future proofing their platform both internally and for clients." />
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
                    <h4 className="text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step1.title" fallback="AI Strategy Workshops" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step1.badge" fallback="Initial Meeting" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step1.body" fallback="Collaborative sessions with storefront owners. We perform detailed value chain analysis to pinpoint operational friction. We create an impact-based strategic plan to deploy efficiency-driving agentic components." />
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
                    <h4 className="text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step2.title" fallback="UI/UX Design and Workflows" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step2.badge" fallback="Sprint in a Day" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step2.body" fallback="Designing clean interfaces and clear agentic workflows. We map user interactions and data triggers so your team knows exactly how the AI performs in practice." />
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
                    <h4 className="text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step3.title" fallback="Piloting Agentic Workflows" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step3.badge" fallback="Structured Pilot" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step3.body" fallback="Systematically deploying custom AI agents to manage specific storefront workflows. We launch pilots for inventory management, customer support, and sales inquiries." />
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
                    <h4 className="text-2xl font-bold text-slate-800">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step4.title" fallback="Productization & Hardening" />
                    </h4>
                    <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#123734] bg-[#123734]/5 px-3 py-1 rounded-full">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step4.badge" fallback="Production Rollout" />
                    </span>
                    <p className="text-sm text-slate-500 leading-relaxed pt-2">
                      <CmsText contentKey="zeroOpsEcommerce.gtm.step4.body" fallback="Transitioning successful pilots into hardened production systems. We scale the agent infrastructure, ensure robust security, and hand over complete ownership." />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE STREAM MAPPING & AI CANVAS */}
        <section className="py-32 px-6 bg-white border-b border-slate-100 relative overflow-hidden" id="value-stream">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-24 space-y-4">
              <span className="text-xs font-black tracking-[0.2em] text-[#123734] uppercase opacity-60">
                <CmsText contentKey="zeroOpsEcommerce.diagram.title" fallback="Value Chain Analysis" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                <CmsText contentKey="zeroOpsEcommerce.diagram.heading" fallback="Value Stream & AI Integration" />
              </h2>
              <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
                <CmsText contentKey="zeroOpsEcommerce.diagram.desc" fallback="Decomposing the eCommerce value chain. Traditionally, team headspace is consumed by keeping six operational plates spinning. An agentic core restores focus by automating these coordination loops." />
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-16 items-start">
              {/* Left Column: SVG Circle Diagram */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="mb-6 text-left">
                  <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-1">
                    <CmsText contentKey="zeroOpsEcommerce.diagram.label" fallback="Analysis" />
                  </span>
                  <h3 className="text-2xl font-bold text-[#123734] tracking-tight">
                    <CmsText contentKey="zeroOpsEcommerce.diagram.title2" fallback="Value Streams" />
                  </h3>
                </div>
                <div className="flex items-center justify-center p-4 bg-slate-50 rounded-[40px] border border-slate-200/50 min-h-[480px] shadow-inner relative w-full">
                  <svg viewBox="0 0 500 500" className="w-full h-auto max-w-[420px] mx-auto overflow-visible select-none">
                  {/* Post-it Notes defs shadow */}
                  <defs>
                    <filter id="postit-shadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.18" />
                    </filter>
                  </defs>

                  {/* Connecting line patterns representing data flow */}
                  <line x1="250" y1="250" x2="250" y2="80" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="250" y1="250" x2="397" y2="165" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="250" y1="250" x2="397" y2="335" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="250" y1="250" x2="250" y2="420" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="250" y1="250" x2="103" y2="335" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />
                  <line x1="250" y1="250" x2="103" y2="165" stroke="#123734" strokeWidth="2" strokeDasharray="4,4" opacity="0.5" />

                  {/* Outer Loop circle */}
                  <circle cx="250" cy="250" r="170" fill="none" stroke="#123734" strokeWidth="1.5" opacity="0.15" />

                  {/* Central Agentic Core */}
                  <circle cx="250" cy="250" r="64" fill="#123734" />
                  <circle cx="250" cy="250" r="56" fill="none" stroke="#5aa791" strokeWidth="1.5" opacity="0.8" />
                  <text x="250" y="238" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" letterSpacing="0.08em">{dictionary['zeroOpsEcommerce.diagram.center.title'] || "VALUE"}</text>
                  <text x="250" y="252" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" letterSpacing="0.08em">{dictionary['zeroOpsEcommerce.diagram.center.subtitle'] || "STREAM"}</text>
                  <text x="250" y="266" textAnchor="middle" fill="#5aa791" fontSize="8" fontWeight="black" letterSpacing="0.1em">{dictionary['zeroOpsEcommerce.diagram.center.tag'] || "MAPPING"}</text>

                  {/* Node 1: Marketing (12 o'clock) */}
                  <g transform="translate(250, 80)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" className="shadow-sm" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>campaign</text>
                    <text x="0" y="44" textAnchor="middle" fill="#123734" fontSize="11" fontWeight="bold">{dictionary['zeroOpsEcommerce.diagram.node1'] || "Marketing"}</text>
                  </g>

                  {/* Node 2: Sales (2 o'clock) */}
                  <g transform="translate(397, 165)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>sell</text>
                    <text x="36" y="4" textAnchor="start" fill="#123734" fontSize="11" fontWeight="bold">{dictionary['zeroOpsEcommerce.diagram.node2'] || "Sales"}</text>
                  </g>

                  {/* Node 3: Support (4 o'clock) */}
                  <g transform="translate(397, 335)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>support_agent</text>
                    <text x="36" y="4" textAnchor="start" fill="#123734" fontSize="11" fontWeight="bold">{dictionary['zeroOpsEcommerce.diagram.node3'] || "Support"}</text>
                  </g>

                  {/* Node 4: Inventory (6 o'clock) */}
                  <g transform="translate(250, 420)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>inventory_2</text>
                    <text x="0" y="-36" textAnchor="middle" fill="#123734" fontSize="11" fontWeight="bold">Inventory</text>
                  </g>

                  {/* Node 5: Supply Chain (8 o'clock) */}
                  <g transform="translate(103, 335)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>local_shipping</text>
                    <text x="-36" y="4" textAnchor="end" fill="#123734" fontSize="11" fontWeight="bold">Supply Chain</text>
                  </g>

                  {/* Node 6: Finance (10 o'clock) */}
                  <g transform="translate(103, 165)">
                    <circle cx="0" cy="0" r="26" fill="#ffffff" stroke="#123734" strokeWidth="2" />
                    <text x="0" y="6" textAnchor="middle" className="material-symbols-outlined" fontSize="20" fill="#123734" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>payments</text>
                    <text x="-36" y="4" textAnchor="end" fill="#123734" fontSize="11" fontWeight="bold">Finance</text>
                  </g>

                  {/* === Node-Attached Post-it Notes === */}

                  {/* Marketing (Top) Bunch */}
                  <g transform="translate(284, 52) rotate(-8)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>
                  <g transform="translate(294, 44) rotate(-12)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>
                  <g transform="translate(196, 68) rotate(6)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>
                  <g transform="translate(186, 76) rotate(15)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* Sales (Top-Right) Bunch */}
                  <g transform="translate(416, 130) rotate(12)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>
                  <g transform="translate(424, 142) rotate(-5)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* Support (Bottom-Right) Bunch */}
                  <g transform="translate(416, 300) rotate(-6)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>
                  <g transform="translate(426, 312) rotate(8)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* Inventory (Bottom) Bunch */}
                  <g transform="translate(280, 426) rotate(8)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>
                  <g transform="translate(292, 436) rotate(-4)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* Supply Chain (Bottom-Left) Bunch */}
                  <g transform="translate(64, 346) rotate(-10)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>
                  <g transform="translate(54, 356) rotate(6)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* Finance (Top-Left) Bunch */}
                  <g transform="translate(64, 130) rotate(5)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>
                  <g transform="translate(54, 120) rotate(-12)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* === Axis-Attached Post-it Notes === */}
                  
                  {/* Top vertical axis (Center -> Marketing) */}
                  <g transform="translate(236, 136) rotate(-6)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* Bottom vertical axis (Center -> Inventory) */}
                  <g transform="translate(254, 330) rotate(8)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* Top-Right diagonal axis (Center -> Sales) */}
                  <g transform="translate(315, 195) rotate(-10)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* Bottom-Left diagonal axis (Center -> Supply Chain) */}
                  <g transform="translate(162, 280) rotate(12)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* === Dotted Around / Free Floating === */}
                  
                  {/* Free-floating top right */}
                  <g transform="translate(360, 80) rotate(-5)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>

                  {/* Free-floating middle left */}
                  <g transform="translate(180, 210) rotate(14)">
                    <rect x="0" y="0" width="20" height="20" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="black">!</text>
                  </g>

                  {/* Free-floating lower right */}
                  <g transform="translate(300, 275) rotate(-15)">
                    <rect x="0" y="0" width="20" height="20" fill="#fef08a" stroke="#eab308" strokeWidth="0.5" filter="url(#postit-shadow)" rx="1" />
                    <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">💡</text>
                  </g>
                </svg>
              </div>
            </div>

              {/* Right Column: AI Canvas Panel */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="mb-6 text-left">
                  <span className="text-xs font-black tracking-[0.2em] text-[#5aa791] uppercase block mb-1">
                    <CmsText contentKey="zeroOpsEcommerce.canvas.label" fallback="Blueprint" />
                  </span>
                  <h3 className="text-2xl font-bold text-[#123734] tracking-tight">
                    <CmsText contentKey="zeroOpsEcommerce.canvas.heading" fallback="AI Canvas" />
                  </h3>
                </div>

                <div className="flex items-center justify-center p-4 bg-[#eef3f2] rounded-[40px] border border-[#123734]/15 min-h-[480px] shadow-sm relative w-full">
                  <div className="relative w-full aspect-square max-w-[420px] mx-auto overflow-hidden">
                  {/* Grid background lines */}
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(18,55,52,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,55,52,0.1) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                    }}
                  />



                  {/* Crosshair Axes */}
                  <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#123734]/20" />
                  <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#123734]/20" />

                  {/* Arrowheads for Axes */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[50%] border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-[#123734]/40" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[50%] border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-[#123734]/40" />
                  <div className="absolute left-0 top-1/2 -translate-x-[50%] -translate-y-1/2 border-t-[5px] border-t-transparent border-bottom-[5px] border-b-transparent border-right-[8px] border-r-[#123734]/40" />
                  <div className="absolute right-0 top-1/2 translate-x-[50%] -translate-y-1/2 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-[#123734]/40" />

                  {/* Axis labels */}
                  <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-widest text-[#123734]/50">{dictionary['zeroOpsEcommerce.canvas.ext'] || "External"}</span>
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-widest text-[#123734]/50">{dictionary['zeroOpsEcommerce.canvas.int'] || "Internal"}</span>
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-black uppercase tracking-widest text-[#123734]/50 origin-center -rotate-90 -translate-x-3">{dictionary['zeroOpsEcommerce.canvas.everyday'] || "Everyday"}</span>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-black uppercase tracking-widest text-[#123734]/50 origin-center rotate-90 translate-x-3">{dictionary['zeroOpsEcommerce.canvas.gamechanger'] || "Game Changing"}</span>

                  {/* Quadrant Titles (Corners) */}
                  <span className="absolute left-4 top-4 text-[9px] font-bold text-[#123734]/60">{dictionary['zeroOpsEcommerce.canvas.q1'] || "Customer Centric"}</span>
                  <span className="absolute right-4 top-4 text-right text-[9px] font-bold text-[#123734]/60">{dictionary['zeroOpsEcommerce.canvas.q2'] || "New Channels"}</span>
                  <span className="absolute left-4 bottom-4 text-[9px] font-bold text-[#123734]/60">{dictionary['zeroOpsEcommerce.canvas.q3'] || "Back Office"}</span>
                  <span className="absolute right-4 bottom-4 text-right text-[9px] font-bold text-[#123734]/60">{dictionary['zeroOpsEcommerce.canvas.q4'] || "Core Logistics"}</span>

                  {/* Center Node: AGENTIC OS */}
                  <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#5aa791]/30 bg-white shadow-md z-10">
                    <span className="text-[9px] font-black text-[#123734] uppercase tracking-wider text-center leading-none">
                      {dictionary['zeroOpsEcommerce.canvas.core'] ? (
                        dictionary['zeroOpsEcommerce.canvas.core']
                      ) : (
                        <>AGENTIC<br /><span className="text-[#5aa791]">OS</span></>
                      )}
                    </span>
                  </div>

                  {/* Node 1: Customer Chatbot (Top-Left: External, Everyday) */}
                  <div className="absolute top-[16%] left-[16%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">chat_bubble</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node1.title'] || "Chatbot"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node1.hover.title'] || "Customer Chatbot"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node1.hover.desc'] || "Takes instant orders and answers menu inquiries dynamically across messaging apps."}</p>
                    </div>
                  </div>

                  {/* Node 2: AI Flavour Picker (Top-Right: External, Game Changing) */}
                  <div className="absolute top-[16%] left-[64%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">restaurant_menu</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node2.title'] || "Flavour Picker"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node2.hover.title'] || "AI Flavour Picker"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node2.hover.desc'] || "Recommends personalized coffee blends and flavors based on customer mood."}</p>
                    </div>
                  </div>

                  {/* Node 3: Customer Support Email Responder (Top-Left: External, Everyday) */}
                  <div className="absolute top-[34%] left-[28%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">mail</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node3.title'] || "Email Agent"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node3.hover.title'] || "Email Responder"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node3.hover.desc'] || "Drafts and sends personalized responses to inbound customer support inquiries."}</p>
                    </div>
                  </div>

                  {/* Node 4: Social Media Agent (Top-Right: External, Game Changing) */}
                  <div className="absolute top-[34%] left-[74%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">share</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node4.title'] || "Social Agent"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node4.hover.title'] || "Social Media Agent"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node4.hover.desc'] || "Creates posts, coordinates promotional updates, and shares blackboard specials."}</p>
                    </div>
                  </div>

                  {/* Node 5: Admin Chat Interface (Bottom-Left: Internal, Everyday) */}
                  <div className="absolute bottom-[34%] left-[28%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">chat</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node5.title'] || "Admin Chat"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node5.hover.title'] || "Admin Chat Interface"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node5.hover.desc'] || "Enables managers to modify catalog items and menus through text messaging."}</p>
                    </div>
                  </div>

                  {/* Node 6: Call Transcriber and Task Allocator (Bottom-Left: Internal, Everyday) */}
                  <div className="absolute bottom-[16%] left-[16%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">settings_phone</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node6.title'] || "Transcriber"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node6.hover.title'] || "Call Transcriber"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node6.hover.desc'] || "Transcribes phone-in requests and automatically assigns tasks to staff."}</p>
                    </div>
                  </div>

                  {/* Node 7: Inventory Management (Bottom-Right: Internal, Game Changing) */}
                  <div className="absolute bottom-[34%] left-[64%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">inventory</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node7.title'] || "Inventory"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node7.hover.title'] || "Inventory Agent"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node7.hover.desc'] || "Synchronizes stock levels in real time and handles supplier replenishment alerts."}</p>
                    </div>
                  </div>

                  {/* Node 8: Finance & Reporting Agent (Bottom-Right: Internal, Game Changing) */}
                  <div className="absolute bottom-[16%] left-[74%] flex flex-col items-center group z-20">
                    <div className="w-9 h-9 rounded-full bg-[#123734] text-white flex items-center justify-center shadow-md hover:scale-110 hover:bg-[#5aa791] transition-all duration-300 cursor-pointer">
                      <span className="material-symbols-outlined text-sm">query_stats</span>
                    </div>
                    <span className="text-[8px] font-bold text-slate-700 uppercase tracking-wider mt-1 bg-white/95 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm pointer-events-none select-none text-center">
                      {dictionary['zeroOpsEcommerce.canvas.node8.title'] || "Finance"}
                    </span>
                    <div className="absolute bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-white border border-slate-200 rounded-xl shadow-xl z-30 pointer-events-none text-left">
                      <h5 className="text-[10px] font-bold text-[#123734] uppercase tracking-wider mb-1">{dictionary['zeroOpsEcommerce.canvas.node8.hover.title'] || "Finance Agent"}</h5>
                      <p className="text-[9px] text-slate-500 leading-normal font-medium">{dictionary['zeroOpsEcommerce.canvas.node8.hover.desc'] || "Compiles sales data, reconciles ledgers, and generates periodic financial reports."}</p>
                    </div>
                  </div>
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
                <CmsText contentKey="zeroOpsEcommerce.solution.phase" fallback="Phase 03" />
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734]">
                <CmsText contentKey="zeroOpsEcommerce.solution.heading" fallback="Solution & Implementation" />
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                <CmsText contentKey="zeroOpsEcommerce.solution.desc" fallback="NYZH initialized the Zero-Ops eCommerce OS, introducing a secure, autonomous orchestration layer bridging storefronts directly with digital consumer touchpoints." />
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Column 1: AaaS Architecture description */}
              <div className="space-y-8 text-left">
                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="zeroOpsEcommerce.solution.aaas.tag" fallback="Architecture" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="zeroOpsEcommerce.solution.aaas.title" fallback="Agentic Orchestration" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="zeroOpsEcommerce.solution.aaas.intro" fallback="Instead of forcing storefront managers onto complex inventory dashboards, NYZH provisioned conversational, dedicated catalog agents." />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText contentKey="zeroOpsEcommerce.solution.aaas.point1" fallback="**Text & Photo Intake**: Shop managers text blackboard specials or snap photos of invoices directly to their agent." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">check_circle</span>
                      <span>
                        <CmsText contentKey="zeroOpsEcommerce.solution.aaas.point2" fallback="**Autonomous Synthesis**: The agent parses names, descriptions, and pricing, formats the product details, and updates the POS and Shopify catalogs instantly." />
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-sm space-y-4">
                  <div className="inline-flex items-center gap-3 bg-[#123734]/10 text-[#123734] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    <CmsText contentKey="zeroOpsEcommerce.solution.ops.tag" fallback="Operations" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#123734]">
                    <CmsText contentKey="zeroOpsEcommerce.solution.ops.title" fallback="Workforce & Merchandising Automation" />
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    <CmsText contentKey="zeroOpsEcommerce.solution.ops.intro" fallback="A network of coordination agents was deployed to act as a digital workspace multiplier for the storefront staff:" />
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">edit</span>
                      <span>
                        <CmsText contentKey="zeroOpsEcommerce.solution.ops.point1" fallback="**Curation Engine**: Cures user-submitted pictures, runs image resolution checks, and writes marketing descriptions matching the brand voice." />
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="material-symbols-outlined text-[#123734] text-lg">query_stats</span>
                      <span>
                        <CmsText contentKey="zeroOpsEcommerce.solution.ops.point2" fallback="**Autonomous Campaign Orchestrator**: Generates joint promos with neighboring merchants based on event calendars and local foot traffic." />
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Column 2: Framework Graphic & Flippy Gallery */}
              <div className="space-y-8">
                <div className="rounded-[32px] overflow-hidden shadow-2xl border border-[#123734]/10 bg-white/5 backdrop-blur-md p-4 md:p-8">
                  <img alt={dictionary['zeroOpsEcommerce.diagram.subsketch'] || "Modern eCommerce OS Architecture"} className="w-full h-auto rounded-2xl" src="/images/commerce-architecture.jpeg" />
                </div>

                {/* Flippy Gallery */}
                <div className="space-y-4 pt-4 text-left">
                  <h4 className="text-xs font-black tracking-widest text-[#123734] uppercase opacity-60">
                    <CmsText contentKey="zeroOpsEcommerce.gallery.title" fallback="Storefront & Admin Interfaces" />
                  </h4>
                  
                  <div className="relative w-full aspect-[16/10] pr-12 pb-8">
                    <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#123734]/5 blur-[80px] rounded-full"></div>
                    
                    <div className="relative w-full h-full z-10" onClick={handleGalleryNext}>
                      {GALLERY_SCREENSHOTS.map((screenshot, idx) => (
                        <div key={idx} className={getGalleryCardClasses(idx)}>
                          <img alt={screenshot.alt} className="w-full h-full object-cover object-top" src={screenshot.src} />
                        </div>
                      ))}
                    </div>

                    {/* Stack Indicators */}
                    <div className="flex justify-center gap-2 mt-6 relative z-20 pr-12">
                      {GALLERY_SCREENSHOTS.map((_, idx) => (
                        <button 
                          key={idx} 
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === galleryActiveIndex ? 'w-6 bg-[#123734]' : 'w-2 bg-slate-300'
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleGalleryJump(idx);
                          }}
                        />
                      ))}
                    </div>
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
                    <CmsText contentKey="zeroOpsEcommerce.outcomes.phase" fallback="Phase 04" />
                  </span>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#123734] mt-2">
                    <CmsText contentKey="zeroOpsEcommerce.outcomes.title" fallback="Outcomes & Results" />
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium mt-4">
                    <CmsText contentKey="zeroOpsEcommerce.outcomes.intro" fallback="By substituting traditional dashboard fatigue with autonomous conversational agents, the storefront unlocked unprecedented management freedom and eliminated the administrative bottlenecks of catalog updates." />
                  </p>
                </div>
                
                <div className="grid gap-6 text-left">
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point1.title" fallback="Operational Freedom" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point1.body" fallback="Storefront managers transitioned from computer-bound admins back to active customer servers, saving 35+ hours weekly." />
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point2.title" fallback="Zero-Lag Freshness" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point2.body" fallback="Digital menu catalog that stays current without complex logins. 100% of event entries and stock counts are verified and parsed autonomously." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point3.title" fallback="Actionable Campaign Insights" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point3.body" fallback="AI agent tracks what offers convert best, delivering weekly automated growth summaries and optimization tips to storefront operators." />
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#123734]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#123734] group-hover:text-white transition-all duration-300 shadow-sm">
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#123734] transition-colors duration-300">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point4.title" fallback="Cross-Merchant Synergies" />
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        <CmsText contentKey="zeroOpsEcommerce.outcomes.point4.body" fallback="Connected directly to the local Tourism OS network. Our agent maps regional events and prompts local merchants for automated joint marketing campaigns." />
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
                      <CmsText contentKey="zeroOpsEcommerce.testimonial.badge" fallback="Verified Case Study Outcome" />
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-[#123734] tracking-tight leading-snug max-w-xl">
                      <CmsText contentKey="zeroOpsEcommerce.testimonial.quote" fallback='"It has transformed our shop, saving 35 hours a week in inventory and menu updates."' />
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 italic leading-relaxed pt-4 relative z-10">
                    <CmsText contentKey="zeroOpsEcommerce.testimonial.body" fallback="“Before NYZH, our team spent hours updating POS prices, editing web catalog pages, and manually posting specials. Now, we text a photo of our blackboard, and the menu goes live. Digital sales increased because our stock counts are finally accurate.”" />
                  </p>

                  <div className="flex items-center justify-center gap-4 pt-6 mt-6 border-t border-slate-100 relative z-10 text-left">
                    <div className="w-12 h-12 rounded-full bg-[#123734]/10 text-[#123734] flex items-center justify-center font-bold text-sm border border-[#123734]/10 flex-shrink-0">
                      MW
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#123734] uppercase tracking-wider">
                        <CmsText contentKey="zeroOpsEcommerce.testimonial.author" fallback="Marcus W." />
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        <CmsText contentKey="zeroOpsEcommerce.testimonial.role" fallback="Founder, Artisan Coffee Group" />
                      </p>
                    </div>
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
