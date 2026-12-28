'use client';
import { useState } from 'react';
import { type Chapter, type Locale, chapterPath } from './i18n';
import { tr, models, fields, modelValue, catalogSource, irSource, catalogNotice, knowledge } from './catalog-content';
export default function CatalogPanels({locale,chapter}:{locale:Locale;chapter:Chapter}) {
 const [filter,setFilter]=useState<'all'|'rim'|'electric'>('all');
 if(chapter==='products') return <section className="shell catalog-enrichment" id="model-specs">
 <div className="catalog-heading"><div><p className="catalog-kicker">2026 PRODUCT PORTFOLIO</p><h2>{tr(locale,['출력별 제품 라인업','Explore every power class','Khám phá từng mức công suất'])}</h2></div><p>{tr(locale,['림구동 7.5–75 kW · 전기 선외기 1–3 kW. 선박과 운항 환경에 맞는 모델을 비교하세요.','Rim drive 7.5–75 kW · Outboards 1–3 kW. Compare models for your vessel and duty cycle.','Dẫn động vành 7.5–75 kW · Động cơ gắn ngoài 1–3 kW. So sánh theo tàu và điều kiện vận hành.'])}</p></div>
 <div className="catalog-filter" aria-label={tr(locale,['제품군 필터','Filter by product family','Lọc theo dòng sản phẩm'])}>{(['all','rim','electric'] as const).map(f=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{tr(locale,f==='all'?['전체','All models','Tất cả']:f==='rim'?['림구동 추진기','Rim drive','Dẫn động vành']:['전기 선외기','Electric outboard','Động cơ gắn ngoài'])}</button>)}</div>
 <div className="catalog-grid">{models.filter(m=>filter==='all'||m.family===filter).map(m=><article className="catalog-model" key={m.id} id={'model-'+m.id.replace('.','-')}>
 <div className="catalog-model-top"><span className="catalog-model-power">{m.id}<small> kW</small></span><span className="catalog-status">{tr(locale,m.status)}</span></div><h3>{tr(locale,m.name)}</h3><p>{tr(locale,m.summary)}</p>
 <dl>{fields.map((label,i)=><div key={i}><dt>{tr(locale,label)}</dt><dd>{modelValue(locale,m.values[i])}</dd></div>)}</dl>
 <p className="catalog-model-detail">{tr(locale,m.detail)}</p>
 <div className="catalog-price">{m.unit?<><span>{tr(locale,['2026 참고가 / 대','2026 indicative / unit','Giá tham khảo / chiếc'])}</span><strong>USD ${m.unit}</strong>{m.bulk&&<small>100+ · USD ${m.bulk} / {tr(locale,['대','unit','chiếc'])}</small>}</>:<strong>{tr(locale,['프로젝트 견적','Project quotation','Báo giá theo dự án'])}</strong>}</div>
 <a href={chapterPath(locale,'contact')} className="catalog-link">{tr(locale,['정식 견적 문의','Request a quotation','Yêu cầu báo giá'])} ↗</a></article>)}</div>
 <p className="catalog-note">{tr(locale,catalogNotice)}<br/>{tr(locale,catalogSource)} · {tr(locale,irSource)}</p></section>;
 const items=knowledge.filter(k=>k.chapter===chapter);
 if(!items.length)return null;
 return <section className="shell catalog-enrichment dark-catalog" id="more-information"><div className="catalog-heading"><div><p className="catalog-kicker">PHAROS MARINE · 2026</p><h2>{tr(locale,chapter==='technology'?['기술을 더 깊이','A closer look at the technology','Tìm hiểu sâu hơn về công nghệ']:chapter==='projects'?['실증 성과와 다음 단계','Field results and next steps','Kết quả thực tế và bước tiếp theo']:chapter==='about'?['설계부터 현장까지','From engineering to field operations','Từ kỹ thuật đến thực địa']:['문의부터 인도까지','From inquiry to delivery','Từ yêu cầu đến giao hàng'])}</h2></div></div>
 {chapter==='projects'&&<div className="impact-grid">{[['100',tr(locale,['선외기 보급','Outboards deployed','Động cơ đã triển khai'])],['50,809',tr(locale,['텔레메트리 샘플','Telemetry samples','Mẫu dữ liệu'])],['~83%',tr(locale,['실증 조건 대당 감축률','Per-unit reduction in demonstration','Giảm phát thải mỗi chiếc khi thử nghiệm'])]].map(([value,label])=><div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div>}
 <div className="knowledge-grid">{items.map(k=><article key={k.tags}><h3>{tr(locale,k.title)}</h3><p>{tr(locale,k.body)}</p><small>{tr(locale,k.source==='ir'?irSource:catalogSource)}</small></article>)}</div></section>;
}
