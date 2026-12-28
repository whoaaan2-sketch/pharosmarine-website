'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import CatalogPanels from './catalog-panels';
import { Sidebar, MarineAssistant, WaterCursor } from './ocean-tools';
import { tr } from './catalog-content';
import { locales, chapters, languageNames, chapterNames, chapterSummaries, chapterPath, isChapter, translator, type Locale, type Chapter } from './i18n';

const baseProducts = [
  { id:'rim', en:'Rim-Driven Propulsion', name:'림구동 추진 시스템', image:'/images/rim.png', intro:'한 개의 림, 더 정교한 움직임.', description:'모터와 프로펠러를 외곽 림에 통합한 샤프트리스 구조. 기계적 연결 부품을 줄여 고신뢰 운항 환경을 위한 전기 추진을 제공합니다.', specs:[['추진 구조','샤프트리스 림구동'],['에너지 효율','7% 이상 개선*'],['적용 분야','특수선 · OEM · 레트로핏']], tag:'고효율 · 저소음'},
  { id:'electric', en:'Electric Outboard', name:'전기 선외기', image:'/images/electric.png', intro:'익숙한 선박, 새로운 동력.', description:'기존 내연기관 선외기의 클램프 마운트에 호환되는 드롭인 설계. 배터리와 제어 시스템을 결합해 소형 선박과 선단의 전동화를 지원합니다.', specs:[['설치 방식','기존 마운트 호환'],['설치 소요','약 4–6시간*'],['적용 분야','소형 어선 · 관광선 · 통근선']], tag:'드롭인 · 전동화'},
  { id:'hydrogen', en:'Hydrogen Outboard', name:'수소 선외기', image:'/images/hydrogen-full.png', intro:'더 먼 항해를 위한 새로운 에너지.', description:'연료전지가 지속 전력을 공급하고 배터리가 순간 출력을 보완하는 FC-PHEV 구조. 해수 열교환 기술로 장거리·특수 임무를 위한 추진 솔루션을 개발합니다.', specs:[['에너지 구조','연료전지 + 배터리'],['실해역 시험','25 kW*'],['개발 상태','시제품 검증 · 양산 준비']], tag:'FC-PHEV · 열관리'}
];
const baseMilestones = [
  {year:'2025', place:'베트남 · 껀터', title:'메콩강 수상교통의 전동화', text:'CASTA와 전기 추진기 적용 및 충전 인프라 구축을 위한 현지 협력. 2 kW급 선외기 100대 보급 실적이 후속 언론 보도에서 소개되었습니다.', status:'실증 및 보급', url:'https://ttud.com.vn/thong-tin/tin-tieng-anh/casta-collaborates-with-pharos-marine-inc-south-korea-to-develop-an-eco-friendly-inland-waterway-transportation-pilot-model-in-the-mekong-delta'},
  {year:'2026', place:'베트남 · 하롱베이', title:'친환경 관광선 모델 제안', text:'30 kW급 전기 추진 시스템과 태양광, 에너지 저장 및 충전 설비를 결합하는 관광선 전동화 모델을 제안했습니다.', status:'제안 및 협의', url:'https://busan.fnnews.com/news/202607221509179029'},
  {year:'2026', place:'베트남 · 잘라이성', title:'꾸이년 관광 수상교통 전환', text:'림구동 추진 기술과 육상 충전 인프라를 연계한 프로젝트를 제안하며 현지 정부와 협력 가능성을 모색하고 있습니다.', status:'제안 및 협의', url:'https://busan.fnnews.com/news/202607221509179029'}
];

function Photo({src,alt,className='',priority=false}:{src:string;alt:string;className?:string;priority?:boolean}) {
  return <Image src={src} alt={alt} width={src.includes("hydrogen-full") ? 1160 : 1600} height={src.includes("hydrogen-full") ? 1810 : src.includes("electric.png") ? 1131 : 900} priority={priority} className={className} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 900px"/>;
}

function ProductWaves() {
  return <div className="product-waves" aria-hidden="true"><span/><span/><span/></div>;
}

export default function MarineSite({locale,chapter}:{locale:Locale;chapter:Chapter}) {
  const t=translator(locale);
  const path=(destination:Chapter)=>chapterPath(locale,destination);
  const products=baseProducts.map(p=>({...p,en:t(p.en),name:t(p.name),intro:t(p.intro),description:t(p.description),tag:t(p.tag),specs:p.specs.map(([k,v])=>[t(k),t(v)])}));
  const milestones=baseMilestones.map(m=>({...m,place:t(m.place),title:t(m.title),text:t(m.text),status:t(m.status)}));
  const nav=chapters.filter(c=>c!=='home' && c!=='contact');
  const next=chapters[(chapters.indexOf(chapter)+1)%chapters.length];
  const [active,setActive] = useState(0);
  const [menu,setMenu] = useState(false);
  const [chatOpen,setChatOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stages = document.querySelectorAll<HTMLElement>('.hero-art, .product-image, .detail-photo');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= .28) entry.target.classList.add('wave-active');
        else if (!entry.isIntersecting) entry.target.classList.remove('wave-active');
      }
    }, { threshold: [0, .28, .55] });
    stages.forEach(stage => observer.observe(stage));
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const main = document.getElementById('home');
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const updateDepth = () => {
      const distance = Math.max(1, main.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / distance));
      main.style.setProperty('--bubble-depth', String(Math.max(0, Math.min(.86, progress * 1.15 - .07))));
      frame = 0;
    };
    const requestDepth = () => { if (!frame) frame = window.requestAnimationFrame(updateDepth); };
    updateDepth();
    window.addEventListener('scroll', requestDepth, { passive: true });
    window.addEventListener('resize', requestDepth);
    const items = Array.from(document.querySelectorAll<HTMLElement>('.stat, .section-heading, .product-card, .media-card, .process-step, .project-card, .about-grid > div, .contact h1, .contact > p, .contact > .flex, .footer-logo-wrap, .footer-grid, .chapter-preview-card, .chapter-navigation, .company-fact, .contact-card'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('ocean-revealed');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
    for (const item of items) {
      if (item.getBoundingClientRect().top > window.innerHeight - 24) {
        item.classList.add('ocean-reveal');
        observer.observe(item);
      }
    }
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', requestDepth);
      window.removeEventListener('resize', requestDepth);
      if (frame) window.cancelAnimationFrame(frame);
      items.forEach(item => item.classList.remove('ocean-reveal', 'ocean-revealed'));
      main.style.removeProperty('--bubble-depth');
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang=locale;
    if (window.location.pathname === '/' || window.location.pathname === '/ko') {
      const hash=window.location.hash.slice(1);
      if (isChapter(hash) && hash!=='home') window.location.replace(chapterPath(locale,hash));
    }
  }, [locale]);
  useEffect(() => {
    if(chapter!=='home') return;
    const main=document.getElementById('home');
    const hero=main?.querySelector<HTMLElement>('.hero');
    if(!main || !hero) return;
    const align=()=>main.style.setProperty('--hero-end',hero.offsetHeight+'px');
    align();
    const observer=new ResizeObserver(align);
    observer.observe(hero);
    return ()=>observer.disconnect();
  }, [chapter]);

  const product = products[active];
  return (
    <div className="locale-site" lang={locale}>
      <header className="site-header">
        <div className="shell header-inner flex items-center justify-between">
          <a href={path('home')} className="brand" aria-label={t('파로스마린 홈')}><Image src="/images/pharos-logo.png" alt={t('파로스마린 공식 로고')} width={1567} height={336} className="brand-logo" priority /></a>
          <nav className="desktop-nav flex items-center" aria-label={t('주 메뉴')}>{nav.map(c=><a href={path(c)} key={c} aria-current={chapter===c?'page':undefined}>{t(chapterNames[c])}</a>)}</nav>
          <div className="header-actions">
            <a href={path('contact')} className="button primary header-cta" aria-current={chapter==='contact'?'page':undefined}>{t('도입 문의')} <span aria-hidden="true">↗</span></a>
            <label className="language-picker"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18"/></svg><select aria-label={t('언어 선택')} value={locale} onChange={e=>window.location.assign(chapterPath(e.target.value as Locale,chapter))}>{locales.map(l=><option key={l} value={l} lang={l}>{languageNames[l]}</option>)}</select></label>
            <button className="mobile-toggle chapter-menu-toggle" onClick={()=>setMenu(!menu)} aria-label={t(menu?'메뉴 닫기':'메뉴 열기')} aria-expanded={menu}>{menu?'×':'☰'}</button>
          </div>
        </div>

      </header>

      <Sidebar locale={locale} chapter={chapter} open={menu} onClose={()=>setMenu(false)} onAsk={()=>setChatOpen(true)}/>
      <WaterCursor/>
      <MarineAssistant locale={locale} open={chatOpen} onOpen={()=>setChatOpen(true)} onClose={()=>setChatOpen(false)}/>
      <main id="home" data-chapter={chapter}>
        <div className="ocean-bubbles" aria-hidden="true">
          {[[3,18,15,-4,20],[8,30,21,-14,-26],[13,9,13,-7,26],[18,14,18,-11,-20],[24,7,15,-9,14],[32,12,22,-18,-26],[42,8,17,-9,20],[55,12,24,-5,-18],[65,11,19,-16,22],[74,16,18,-8,-20],[81,28,22,-15,26],[87,12,15,-10,-20],[93,20,18,-12,22],[97,34,23,-4,-26],[5,8,12,-11,15],[16,23,25,-19,24],[90,9,14,-5,-19],[96,12,17,-14,25],[80,6,16,-3,-15],[28,7,22,-13,22]].map(([x,size,duration,delay,drift],i)=><span className="ocean-bubble" key={i} style={{'--bubble-x':x+'%','--bubble-size':size+'px','--bubble-duration':duration+'s','--bubble-delay':delay+'s','--bubble-drift':drift+'px'} as CSSProperties}/>) }
        </div>

        {chapter!=='home'&&<nav className="shell chapter-breadcrumb" aria-label={t('현재 위치')}><a href={path('home')}>{t('홈')}</a><span aria-hidden="true">/</span><span aria-current="page">{t(chapterNames[chapter])}</span></nav>}
        {chapter==="home" && <>
<section className="hero">
          <div className="shell masthead">

            <div className="masthead-caption"><span>{t("MARINE PROPULSION")}</span><span>{t("ULSAN · KOREA")}</span></div>
          </div>
          <div className="shell hero-layout">
            <div className="hero-copy">
              <h1>{t("더 나은 바다를")}<br/>{t("움직입니다.")}</h1>
              <p className="hero-description">{t("기존 선박에 새로운 동력을.")}<br/>{t("림구동·전기·수소 기술로 지속가능한 항해를 설계합니다.")}</p>
              <div className="flex flex-wrap gap-3 hero-buttons"><a className="button primary" href={path("products")}>{t("제품 살펴보기")} <span>↗</span></a><a className="button outline" href={path("contact")}>{t("사업 제휴 문의")}</a></div>
            </div>
            <div className="hero-art"><ProductWaves/>
              <Photo src="/images/rim.png" alt={t("파로스마린 샤프트리스 림구동 전기 추진기")} className="hero-image" priority/>
              <div className="hero-art-caption"><span>{t("RIM-DRIVEN PROPULSION")}</span><span>{t("SHAFTLESS · ELECTRIC")}</span></div>
            </div>
          </div>
          <div className="shell stats-grid grid grid-cols-1 sm:grid-cols-3">
            <div className="stat"><strong>7<span>%↑</span></strong><p>{t("림구동 에너지 효율 개선*")}</p></div>
            <div className="stat"><strong>80<span>%↓</span></strong><p>{t("수중 방사소음 저감 · CFD 기준*")}</p></div>
            <div className="stat"><strong>4–6<span>{t("시간")}</span></strong><p>{t("전기 선외기 설치 예상 시간*")}</p></div>
          </div>
          <p className="shell fineprint">{t("* 공식 홈페이지 제시 기준이며, 실제 성능과 설치 조건은 선박별로 달라질 수 있습니다.")}</p>
        </section>
          <section className="shell chapter-directory">
            <div className="home-impact"><div><strong>100</strong><span>{tr(locale,["베트남 전기 선외기 보급","Electric outboards deployed in Vietnam","Động cơ điện triển khai tại Việt Nam"])}</span></div><div><strong>50,809</strong><span>{tr(locale,["현장 텔레메트리 샘플","Field telemetry samples","Mẫu dữ liệu thực địa"])}</span></div><div><strong>6</strong><span>{tr(locale,["2026 카탈로그 출력별 모델","Power classes in the 2026 catalogue","Mẫu công suất trong catalogue 2026"])}</span></div><a href={path("projects")}>{tr(locale,["실증 성과 자세히 보기","Explore field results","Xem kết quả thực tế"])} ↗</a></div>
            <div className="directory-heading"><h2>{t('파로스마린을 만나보세요.')}</h2><p>{t('추진 기술부터 글로벌 사업과 협력까지.')}</p></div>
            <div className="chapter-grid">{chapters.filter((c):c is Exclude<Chapter,'home'>=>c!=='home').map(c=><a className="chapter-preview-card" href={path(c)} key={c}><div><h3>{t(chapterNames[c])}</h3><p>{t(chapterSummaries[c])}</p></div><span className="chapter-arrow" aria-hidden="true">↗</span></a>)}</div>
          </section>
</>}
        {chapter==="products" && <section id="products" className="section shell">
          <div className="section-heading"><div><p className="eyebrow">{t("OUR TECHNOLOGY")}</p><h1>{t("세 가지 기술.")}<br/>{t("하나의 전환 기준.")}</h1></div><p>{t("운항 환경에 맞는 추진 솔루션을 선택하세요.")}<br/>{t("모든 제품에는 기존 선박을 활용하는 전환 철학이 담겨 있습니다.")}</p></div>
          <div className="product-grid grid grid-cols-1 md:grid-cols-3 gap-4" role="group" aria-label={t("추진 솔루션 선택")}>
            {products.map((p,i)=><button key={p.id} className={'product-card '+(active===i?'selected':'')} aria-pressed={active===i} onClick={()=>setActive(i)}><div className={"product-image"+(p.image.includes("hydrogen-full")?" hydrogen-portrait":p.image.includes("electric.png")?" electric-stage":" rim-stage")}><ProductWaves/><Photo src={p.image} alt={p.name+t(" 제품 렌더링")}/></div><div className="product-card-copy"><p className="small-label">{p.en}</p><h3>{p.name}</h3><span className="product-tag">{p.tag}</span><span className="open-indicator" aria-hidden="true">{active===i?'−':'+'}</span></div></button>)}
          </div>
          <div className="product-detail" aria-live="polite" key={product.id}>
            <div className={"detail-photo"+(product.image.includes("hydrogen-full")?" hydrogen-portrait":product.image.includes("electric.png")?" electric-stage":" rim-stage")}><ProductWaves/><Photo src={product.image} alt={product.name+t(" 상세 이미지")}/>{product.image.includes("hydrogen-full")&&<span className="prototype-note">{t("초기 프로토타입 디자인")}</span>}</div>
            <div className="detail-content"><p className="eyebrow">{product.en}</p><h3>{product.intro}</h3><p>{product.description}</p><dl className="specs">{product.specs.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><a href={path("contact")} className="text-link">{product.name}{t(" 도입 문의 ↗")}</a></div>
          </div>
        <a className="catalog-jump" href="#model-specs">{tr(locale,["6개 모델 상세 사양 및 가격 비교","Compare specifications and prices for all 6 models","So sánh thông số và giá của 6 mẫu"])} ↓</a><p className="fineprint product-fineprint">{t("* 공식 홈페이지 제시 기준이며, 실제 성능과 설치 조건은 선박별로 달라질 수 있습니다.")}</p></section>}
        {chapter==="technology" && <section id="technology" className="section tech-section">
          <div className="shell">
            <div className="section-heading"><div><p className="eyebrow">{t("ENGINEERED FOR THE SEA")}</p><h1>{t("해양 환경을 이해하는")}<br/>{t("자체 기술.")}</h1></div><p>{t("설계, 해석, 시제품, 현장 검증까지.")}<br/>{t("기술이 실제 운항으로 이어지도록.")}</p></div>
            <div className="tech-grid grid grid-cols-1 lg:grid-cols-2 gap-5">
              <article className="media-card"><div className="tech-image cfd-image"><Photo src="/images/cfd.png" alt={t("림구동 추진기와 기존 축구동 추진기의 CFD 와류 비교")}/></div><div className="media-card-copy"><p className="small-label">{t("IN-HOUSE CFD & BEMT")}</p><h3>{t("흐름까지 설계하다.")}</h3><p>{t("유동·압력·와류를 해석하고 형상 설계를 반복해 추진 효율과 저소음 특성을 개선합니다.")}</p></div></article>
              <article className="media-card"><div className="tech-image operation-image"><Photo src="/images/operation.jpg" alt={t("실제 수상 운항 중인 파로스마린 추진 시스템 적용 선박")}/></div><div className="media-card-copy"><p className="small-label">{t("FIELD VALIDATION")}</p><h3>{t("바다에서 검증하다.")}</h3><p>{t("기존 선체를 최대한 유지하는 레트로핏 방식을 적용하고 실제 운항 환경에서 시스템을 검증합니다.")}</p></div></article>
            </div>
            <div className="process"><h3>{t("설계부터 운항까지, 하나의 과정.")}</h3><div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{[['운용 환경 검토','대상 선박과 임무에 맞는 요구 사양을 분석합니다.'],['시스템 설계','추진 출력·에너지 용량 및 인터페이스를 결정합니다.'],['현장 설치','기존 선박에 추진 장치와 제어 시스템을 통합합니다.'],['검증 및 지원','시운전과 운용 인계, 후속 관리를 지원합니다.']].map(([title,description],i)=><div className="process-step" key={title}><span>{String(i+1).padStart(2,'0')}</span><h4>{t(title)}</h4><p>{t(description)}</p></div>)}</div></div>
          </div>
        </section>}
        {chapter==="projects" && <section id="projects" className="section shell"><div className="section-heading"><div><p className="eyebrow">{t("GLOBAL FIELD PROJECTS")}</p><h1>{t("세계의 물길에서")}<br/>{t("시작되는 전환.")}</h1></div><p>{t("현지 파트너와 함께 추진하는")}<br/>{t("친환경 수상 모빌리티 사업.")}</p></div><div className="project-grid grid grid-cols-1 md:grid-cols-3 gap-4">{milestones.map(m=><article className="project-card" key={m.place}><div className="project-top"><span>{m.year}</span><span>{m.status}</span></div><p className="small-label">{m.place}</p><h3>{m.title}</h3><p>{m.text}</p><a href={m.url} target="_blank" rel="noreferrer" className="text-link">{t("관련 자료 보기 ↗")}</a></article>)}</div></section>}
        {chapter==="about" && <section id="about" className="about-band"><div className="shell about-grid"><div><p className="eyebrow">{t("PHAROS MARINE · ULSAN, KOREA")}</p><h1>{t("새로운 선박이 아닌,")}<br/>{t("새로운 움직임.")}</h1></div><div><p>{t("파로스마린은 2021년 울산에서 설립된 해양 추진 기술 기업입니다. 운항 중인 선박의 전동화를 돕는 설계·시스템 통합·현장 설치 솔루션을 개발합니다.")}</p><div className="recognition"><a href="https://pier71.sg/startup/pharos-marine-inc/" target="_blank" rel="noreferrer">PIER71 · Singapore ↗</a><a href="https://kicdc.org/en/sub/program/summit.php" target="_blank" rel="noreferrer">KIC DC Tech Summit ↗</a></div></div></div><div className="shell company-facts"><div className="company-fact"><span>{t('설립')}</span><strong>2021</strong></div><div className="company-fact"><span>{t('본사 소재지')}</span><strong>{t('울산, 대한민국')}</strong></div><div className="company-fact"><span>{t('추진 기술')}</span><strong>{t('림구동 · 전기 · 수소')}</strong></div></div></section>}
        {chapter==="contact" && <section id="contact" className="contact section shell"><p className="eyebrow">{t("LET'S WORK TOGETHER")}</p><h1>{t("당신의 선박에")}<br/>{t("새로운 동력을.")}</h1><p>{t("선박 운영사, 조선소, 정부기관 및 기술 파트너와")}<br className="desktop-break"/>{t(" 추진 시스템 전환을 함께 협의합니다.")}</p><div className="flex justify-center flex-wrap gap-3"><a href={"mailto:contact@pharosmarine.kr?subject="+encodeURIComponent(t("Pharos Marine 제품 도입 문의"))} className="button primary">{t("이메일 문의하기 ↗")}</a><a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer" className="button outline">{t("공식 홈페이지 ↗")}</a></div><a className="contact-email" href="mailto:contact@pharosmarine.kr">contact@pharosmarine.kr</a><div className="contact-card"><span>{t('주식회사 파로스마린')}</span><p>{t('울산광역시 남구 정광로 8, 102호')}</p><p>{t('사업자등록번호 760-81-02318')}</p></div></section>}
        <CatalogPanels locale={locale} chapter={chapter}/>
        {chapter!=='home'&&<section className="shell chapter-navigation"><a href={path('home')}><span aria-hidden="true">←</span>{t('홈으로')}</a><a href={path(next)}><div><small>{t('다음 페이지')}</small><strong>{t(chapterNames[next])}</strong></div><span aria-hidden="true">↗</span></a></section>}
      </main>
      <footer><div className="shell footer-wordmark"><a href={path("home")} className="footer-logo-wrap" aria-label={t("파로스마린 홈")}><Image src="/images/pharos-logo.png" alt={t("파로스마린 공식 로고")} width={1567} height={336} className="footer-logo" /><Image src="/images/pharos-logo.png" alt="" aria-hidden="true" width={1567} height={336} className="footer-logo footer-logo--reverse" /></a></div><div className="shell footer-grid"><div><p>{t("주식회사 파로스마린")}<br/>{t("울산광역시 남구 정광로 8, 102호")}</p></div><div><p>{t("사업자등록번호 760-81-02318")}<br/>contact@pharosmarine.kr</p><p>{t("제품 이미지 및 사양 출처: ")}<a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">{t("공식 홈페이지")}</a></p></div><nav className="footer-nav" aria-label={t("전체 페이지")}>{chapters.map(c=><a key={c} href={path(c)} aria-current={chapter===c?"page":undefined}>{t(chapterNames[c])}</a>)}</nav><p className="footer-note">{t("© 2026 Pharos Marine. 제품 정보는 공식 자료 및 공개 보도를 바탕으로 정리했습니다.")}</p></div></footer>
    </div>
  );
}
