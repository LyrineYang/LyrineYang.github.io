import {verifiedLessons} from './lessons.js';
import {posters} from './posters.js';
import {icon} from './icons.js';
import {creatorImages} from './creator-images.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const creators=[
 {id:'stanford',kind:'school',name:'Stanford',url:'https://www.stanford.edu/',resources:['cs144','cs229','cs231n','cs336','cs224n']},
 {id:'mit',kind:'school',name:'MIT',url:'https://ocw.mit.edu/',resources:['linear','calculus','calculus-multi','algorithms','missing','mit-diffusion','mit-discrete','mit-software','mit-os','mit-robotics']},
 {id:'berkeley',kind:'school',name:'UC Berkeley',url:'https://www.berkeley.edu/',resources:['cs61a','cs61b','cs61c','cs285','cs188']},
 {id:'harvard',kind:'school',name:'Harvard',url:'https://cs50.harvard.edu/',resources:['cs50p','cs50ai']},
 {id:'cmu',kind:'school',name:'Carnegie Mellon',url:'https://www.cmu.edu/',resources:['csapp','cmu-database','cmu-dlsys']},
 {id:'karpathy',kind:'creator',name:'Andrej Karpathy',url:'https://www.youtube.com/@AndrejKarpathy',resources:['zero']},
 {id:'whynottv',kind:'creator',name:'WhynotTV',url:'https://www.youtube.com/@whynottv1999',resources:['whynot-danfei','whynot-jiayi']},
 {id:'xiaojun',kind:'creator',name:'张小珺',url:'https://www.youtube.com/@xiaojunpodcast',resources:['xiaojun-saining']},
 {id:'hugging-face',kind:'team',name:'Hugging Face',url:'https://huggingface.co/learn',resources:['hf-llm','hf-agents']},
 {id:'nand2tetris',kind:'team',name:'Nand2Tetris',url:'https://www.nand2tetris.org/',resources:['nand']},
 {id:'fsdl',kind:'team',name:'Full Stack Deep Learning',url:'https://fullstackdeeplearning.com/',resources:['fsdl']}
];
const creatorAliases={'cs50':'harvard','missing-semester':'mit','mit-diffusion':'mit','stanford-cs336':'stanford','sergey-levine':'berkeley'};
export function findCreator(id){return creators.find(c=>c.id===(creatorAliases[id]||id))||null;}
export function creatorFor(resourceId){return creators.find(c=>c.resources.includes(resourceId));}
export function creatorView(c,requested,resources){
 const items=resources.filter(r=>c.resources.includes(r.id)),hasCourse=items.some(r=>r.type==='course');
 const hasVideo=items.some(r=>r.type==='talk'?r.video:(verifiedLessons[r.id]||r.lessons||[]).some(l=>l.video));
 if(requested==='videos'&&hasVideo)return 'videos';
 return hasCourse&&(requested==='courses'||c.kind!=='creator'||!hasVideo)?'courses':'videos';
}
export function creatorAvatar(c){const image=creatorImages[c.id];return `<span class="creator-avatar ${c.kind==='creator'?'portrait':'logo'}"><img src="${image.src}" alt="" width="48" height="48"></span>`;}
function durationLabel(text){return text.split(' · ')[0];}
export function buildVideos(resources){
 const entries=resources.flatMap(r=>{
  const creator=creatorFor(r.id);if(!creator)return [];
  const lessons=r.type==='talk'?[r]:verifiedLessons[r.id]||r.lessons;
  return lessons.flatMap((l,index)=>l.video?[{...r,id:`${r.id}:${index}`,resourceId:r.id,resourceTitle:r.title,title:r.type==='talk'?r.title:l.title,video:l.video,lessonIndex:index,creatorId:creator.id,creatorName:creator.name,poster:posters[l.video],embeddable:l.embeddable!==false,keywords:[...(r.keywords||[]),r.title],duration:r.type==='talk'?durationLabel(r.time):''}]:[]);
 });
 // Show the first entry of each source before subsequent chapters.
 return entries.sort((a,b)=>a.lessonIndex-b.lessonIndex);
}
export function selectVideo(entries,resourceId,requested,previous=0){
 const available=entries.filter(v=>v.resourceId===resourceId);
 const index=requested!==null&&/^\d+$/.test(String(requested))?Number(requested):previous;
 return available.find(v=>v.lessonIndex===index)||available[0]||null;
}
export function watchURL(v){return `#watch/${v.resourceId}${v.type==='course'?`?lesson=${v.lessonIndex}`:''}`;}
export function videoCard(v,{done=false,queue=false,current=false}={}){
 return `<article class="video-card${queue?' queue-card':''}${current?' current':''}" data-video-id="${v.id}"><a href="${watchURL(v)}" class="video-thumb" tabindex="-1" aria-hidden="true"><img src="${v.poster}" alt="" loading="lazy">${v.duration?`<span>${v.duration}</span>`:''}${done?'<i>✓</i>':''}</a><div class="video-copy"><h3><a href="${watchURL(v)}" ${current?'aria-current="true"':''}>${esc(v.title)}</a></h3>${!queue?`<a class="video-creator" href="#creator/${v.creatorId}">${esc(v.creatorName)}</a><p>${v.type==='course'?esc(v.resourceTitle):'访谈'}${v.type==='course'&&!verifiedLessons[v.resourceId]?' · 精选入口':''}</p>`:''}</div></article>`;
}
export function creatorList(resources,entries){return [['school','学校'],['creator','创作者'],['team','机构与课程团队']].map(([kind,label])=>`<section class="creator-group"><h2>${label}</h2><div class="creator-list">${creators.filter(c=>c.kind===kind).map(c=>{const courses=resources.filter(r=>c.resources.includes(r.id)&&r.type==='course').length,videos=entries.filter(v=>v.creatorId===c.id).length;return `<a href="#creator/${c.id}">${creatorAvatar(c)}<div><strong>${esc(c.name)}</strong><span>${[courses?`${courses} 门课程`:'',videos?`${videos} 个视频`:''].filter(Boolean).join(' · ')}</span></div>${icon('arrow')}</a>`}).join('')}</div></section>`).join('');}
