import {validateProfile} from './recommend.js';
import {verifiedLessons} from './lessons.js';
export const storageKey='open-study-v1';
export const personalKey='aitube-personal-v1';
const personalFields=['later','history','historyEnabled','lastExportedAt','personalRevision'];
export const emptyRecords=()=>({version:1,saved:[],later:[],done:[],notes:{},last:null,lessons:{},started:[],profile:null,history:[],historyEnabled:true,lastExportedAt:null,personalRevision:0});
export function personalSnapshot(state){return {version:1,...Object.fromEntries(personalFields.map(k=>[k,state[k]]))};}
export function restoreRecords(main,personal,resources){
 const base=main||emptyRecords();
 // Older tabs only know the original fields. Their writes must not erase new personal features.
 const extra=personal?.version===1&&(personal.personalRevision||0)>(base.personalRevision||0)?Object.fromEntries(personalFields.filter(k=>Object.hasOwn(personal,k)).map(k=>[k,personal[k]])):{};
 return validateRecords({...base,...extra},resources);
}
const stamp=value=>typeof value==='string'&&Number.isFinite(Date.parse(value))?new Date(value).toISOString():null;
export const historyKey=h=>`${h.view}:${h.resourceId}:${h.view==='watch'?(h.lesson??0):''}`;
export function mergeHistory(...lists){
 const entries=new Map();
 for(const h of lists.flat()){const key=historyKey(h),old=entries.get(key);if(!old||(Date.parse(h.at)||0)>(Date.parse(old.at)||0))entries.set(key,h);}
 return [...entries.values()].sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0)).slice(0,200);
}
export function validateRecords(d,resources){
 if(!d||d.version!==1||!Array.isArray(d.saved)||!Array.isArray(d.done)||!d.notes||typeof d.notes!=='object'||Array.isArray(d.notes))throw Error('文件格式不正确');
 const byId=new Map(resources.map(r=>[r.id,r])),out=emptyRecords();
 const clean=a=>Array.isArray(a)?[...new Set(a.filter(id=>byId.has(id)))]:[];
 out.saved=clean(d.saved);out.later=clean(d.later);out.started=clean(d.started);
 const lessons=r=>verifiedLessons[r.id]||r.lessons||[];
 out.done=[...new Set(d.done.filter(k=>typeof k==='string'&&resources.some(r=>r.type==='course'?lessons(r).some((_,i)=>k===`${r.id}:${i}`):k===r.id)))];
 for(const r of resources){
  if(typeof d.notes[r.id]==='string')out.notes[r.id]=d.notes[r.id];
  const n=d.lessons?.[r.id];if(Number.isInteger(n)&&n>=0&&n<lessons(r).length)out.lessons[r.id]=n;
 }
 out.last=byId.has(d.last)?d.last:null;out.profile=validateProfile(d.profile);
 out.historyEnabled=d.historyEnabled!==false;out.lastExportedAt=stamp(d.lastExportedAt)||stamp(d.exportedAt);
 out.personalRevision=Number.isSafeInteger(d.personalRevision)&&d.personalRevision>=0?d.personalRevision:0;
 if(Array.isArray(d.history)){
  out.history=mergeHistory(d.history.flatMap(h=>{
   const r=byId.get(h?.resourceId);if(!r||!['watch','resource'].includes(h.view))return [];
   if(h.view==='watch'&&(r.type==='course'?!Number.isInteger(h.lesson)||!lessons(r)[h.lesson]?.video:r.type!=='talk'||!r.video))return [];
   return [{resourceId:r.id,view:h.view,lesson:h.view==='watch'&&r.type==='course'?h.lesson:null,at:stamp(h.at)}];
  }));
 }else{
  // Old exports have no dates. Preserve those entries without inventing timestamps.
  const previous=[...out.started].reverse();if(out.last&&!previous.includes(out.last))previous.unshift(out.last);
  if(out.last)previous.sort((a,b)=>a===out.last?-1:b===out.last?1:0);
  out.history=previous.map(resourceId=>({resourceId,view:'resource',lesson:null,at:null}));
 }
 return out;
}
export function addVisit(state,resourceId,view,lesson=null,at=new Date().toISOString()){
 if(!state.historyEnabled)return state;
 return {...state,history:mergeHistory([{resourceId,view,lesson,at}],state.history)};
}
const separator='\n\n—— 导入的笔记 ——\n';
export function mergeRecords(current,incoming){
 const out={...current};for(const key of ['saved','later','done','started'])out[key]=[...new Set([...current[key],...incoming[key]])];
 out.notes={...current.notes};
 for(const [id,note] of Object.entries(incoming.notes))if(note){
  const blocks=[...new Set([...(out.notes[id]?out.notes[id].split(separator):[]),...note.split(separator)])];out.notes[id]=blocks.join(separator);
 }
 out.lessons={...incoming.lessons,...current.lessons};out.last=current.last||incoming.last;out.profile=current.profile||incoming.profile;
 out.history=mergeHistory(current.history,incoming.history);
 out.historyEnabled=current.historyEnabled&&incoming.historyEnabled;
 out.lastExportedAt=[current.lastExportedAt,incoming.lastExportedAt].filter(Boolean).sort().at(-1)||null;
 return out;
}
