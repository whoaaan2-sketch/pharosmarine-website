import { tr, models, fields, modelValue, knowledge, catalogNotice, catalogSource, irSource } from './catalog-content';
import type { Locale, Chapter } from './i18n';
export type Answer = {text:string;chapter:Chapter;source:string;mode:'library'|'ai'};
const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/đ/g,'d').replace(/\s+/g,' ').trim();
export function answerQuestion(question:string,locale:Locale,previous=''):Answer {
 const q=normalize(question), prior=normalize(previous);
 const ids=(s:string)=>models.filter(m=>new RegExp('(^|[^0-9.])'+m.id.replace('.','[.,]')+'\\s*(?:k\\s*w|kw)(?![a-z])','i').test(s));
 let selected=ids(q);
 const pricing=/price|cost|usd|가격|얼마|견적|비용|gia |gia$|bao gia|chi phi/.test(q);
 const tech=/spec|power|rpm|weight|voltage|battery|torque|lead time|delivery|사양|제원|출력|전압|무게|토크|납기|배터리|thong so|cong suat|dien ap|trong luong|pin|thoi gian giao/.test(q);
 if(!selected.length&&(pricing||tech))selected=ids(prior);
 if(!selected.length&&/outboard|선외기|dong co gan ngoai/.test(q)&&!/hydrogen|수소|hydro/.test(q))selected=models.filter(m=>m.family==='electric');
 if(!selected.length&&/(rim drive|rim-driven|thruster|림구동|dan dong vanh)/.test(q)&&(pricing||tech))selected=models.filter(m=>m.family==='rim');
 if(!selected.length&&(pricing||/lineup|product|제품|모델|san pham/.test(q))&&!/warranty|contact|문의|보증|lien he/.test(q))selected=models;
 if(selected.length){
 const text=selected.map(m=>tr(locale,m.name)+' · '+tr(locale,m.status)+'\n'+(m.unit?'USD '+m.unit+(m.bulk?' | 100+: USD '+m.bulk:''):tr(locale,['프로젝트별 견적','Project quotation','Báo giá theo dự án']))+(selected.length<=2&&(!pricing||tech)?'\n'+fields.map((f,i)=>tr(locale,f)+': '+modelValue(locale,m.values[i])).join(' · ')+'\n'+tr(locale,m.detail):'')).join('\n\n');
 return {text:text+'\n\n'+tr(locale,catalogNotice),chapter:'products',source:tr(locale,catalogSource),mode:'library'};
 }
 const stop=new Set(['the','and','for','with','what','from','about','new','how','are','can','you','tai','qua','cua','cho','voi','tren','cac','mot','den','tu','va','ha','cau','hoi','thong','tin','cong','dong','trinh','du','an','khai','hien','thu','muc','phat','thiet','bi','ung','dung','noi','bo','day']);
 const match=(word:string)=>{if(/[가-힣]/.test(word))return word.length>=2&&q.includes(word);return word.length>=3&&!stop.has(word)&&q.split(/[^a-z0-9]+/).includes(word);};
 const scored=knowledge.map(k=>({k,score:[...new Set(normalize(k.tags+' '+tr(locale,k.title)).split(/\s+/))].filter(match).length})).sort((a,b)=>b.score-a.score);
 const top=scored[0]; if(top?.score){const k=top.k;return {text:tr(locale,k.body),chapter:k.chapter,source:tr(locale,k.source==='ir'?irSource:catalogSource),mode:'library'};}
 return {text:tr(locale,['제공된 회사 자료에서 확실한 답을 찾지 못했습니다. 제품 출력(예: 2 kW), 가격, 설치, 베트남 실증, 수소 기술 또는 연락처를 질문해 주세요. 개별 선박 상담은 담당자에게 문의해 주세요.','I could not find a reliable answer in the company materials. Try asking about a power class (e.g. 2 kW), prices, installation, Vietnam deployment, hydrogen technology or contact details. For vessel-specific advice, contact the team.','Tôi chưa tìm thấy câu trả lời đáng tin cậy trong tài liệu công ty. Hãy hỏi về công suất (ví dụ 2 kW), giá, lắp đặt, triển khai tại Việt Nam, công nghệ hydro hoặc liên hệ. Vui lòng liên hệ đội ngũ để được tư vấn theo tàu.']),chapter:'contact',source:'',mode:'library'};
}
export function companyContext(locale:Locale) {
 return [tr(locale,catalogNotice),...models.map(m=>[tr(locale,m.name),tr(locale,m.status),tr(locale,m.summary),...fields.map((f,i)=>tr(locale,f)+': '+modelValue(locale,m.values[i])),m.unit?'USD '+m.unit:'project quotation',m.bulk?'100+ USD '+m.bulk:'',tr(locale,m.detail)].join(' | ')), ...knowledge.map(k=>tr(locale,k.title)+': '+tr(locale,k.body))].join('\n');
}
