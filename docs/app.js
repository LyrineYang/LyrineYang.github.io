import {resources,paths} from './data.js';
import {verifiedLessons} from './lessons.js';
import {topicOrder,stageLabels,filterResources,decodeFilters,encodeFilters} from './catalog.js';
import {curriculum,allTopics,findTopic,topicPath,topicMatches} from './curriculum.js';
import {validateProfile,recommend} from './recommend.js';
import {tailorPage} from './tailor-ui.js';
import {icon} from './icons.js';
import {courseCovers,courseThumbnail} from './course-covers.js';
import {creatorImages} from './creator-images.js';
import {laterPage as renderLater,historyPage as renderHistory,settingsPage as renderSettings} from './personal-ui.js';
import {storageKey,personalKey,emptyRecords,restoreRecords,personalSnapshot,validateRecords,mergeRecords,mergeHistory,historyKey,addVisit} from './records.js';
import {kindInfo,kindLabel,contentMode,playerPoster,courseSourceCard,articleCover} from './presentation.js';
import {buildVideos,findCreator,creatorView,creatorAvatar,creatorList,videoCard,selectVideo,watchURL} from './videos.js';
for(const r of resources) if(verifiedLessons[r.id]) r.lessons=verifiedLessons[r.id];
const videos=buildVideos(resources);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=id=>resources.find(r=>r.id===id);
const types={course:'课程',blog:'博客',paper:'论文',talk:'访谈'};
let storageAvailable=true;
function readState(){try{const d=JSON.parse(localStorage.getItem(storageKey)||'null');let personal=null;try{personal=JSON.parse(localStorage.getItem(personalKey)||'null')}catch{}return restoreRecords(d,personal,resources)}catch{storageAvailable=false;return emptyRecords()}}
function editState(change){if(storageAvailable){const latest=readState();if(storageAvailable)state=latest;}change(state);return saveState();}
function trackVisit(id,view){editState(s=>{if(s.historyEnabled){s.last=id;if(!s.started.includes(id))s.started.push(id);Object.assign(s,addVisit(s,id,view,view==='watch'&&byId(id).type==='course'?activeLesson:null));}if(byId(id).type==='course')s.lessons[id]=activeLesson;});}
let state=readState();let filter={type:'all',topic:'全部',stage:'all',query:''};let activeView='home',activeResource=null,activeTab='guide',libraryFilter='all',activeCreator=null,creatorMode='videos',videoLayout='grid',activeLesson=0;let toastTimer;
function saveState(){try{state.personalRevision++;localStorage.setItem(storageKey,JSON.stringify(state));localStorage.setItem(personalKey,JSON.stringify(personalSnapshot(state)));storageAvailable=true;return true}catch{storageAvailable=false;toast('浏览器未能保存，请导出学习记录备份。');return false}}
function toast(message,undo){const el=$('#toast');el.textContent=message;if(undo){const b=document.createElement('button');b.textContent='撤销';b.addEventListener('click',()=>{undo();el.classList.remove('visible')},{once:true});el.append(b);}el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),undo?10000:3000)}
function external(url,label,cls=''){return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`}
function bookmark(saved){return `<svg viewBox="0 0 18 22" aria-hidden="true"><path d="M4 2h10v17l-5-3-5 3z" fill="${saved?'currentColor':'none'}" stroke="currentColor" stroke-width="1.2"/></svg>`}
function searchIcon(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>'}
function progress(r){const keys=r.type==='course'?r.lessons.map((_,i)=>`${r.id}:${i}`):[r.id];const done=keys.filter(k=>state.done.includes(k)).length;return {done,total:keys.length,percent:Math.round(done/keys.length*100)}}
function card(r,heading=3){
 const saved=state.saved.includes(r.id),p=progress(r);heading=[3,4].includes(heading)?heading:3;
 const coursePreview=r.type==='course'&&(isCourseView()||activeView==='ai'&&filter.type==='course');
 const cover=coursePreview?courseThumbnail(r):null;
 const media=cover?`<a class="course-preview ${cover.fit==='contain'?'contain':''}" href="#resource/${r.id}" tabindex="-1" aria-hidden="true"><img src="${cover.src}" alt="" loading="lazy"></a>`:'';
 return `<article class="resource-card resource-type-${r.type}${coursePreview?' course-preview-card':''}" data-resource-id="${r.id}">${media}<div class="resource-main"><div class="resource-eyeline">${kindLabel(r)}${['course','talk'].includes(r.type)?`<span class="content-mode">${contentMode(r)}</span>`:''}</div><h${heading}><a href="#resource/${r.id}">${r.title}</a></h${heading}><p>${r.description}</p><div class="card-meta"><span>${r.author}</span><span>${r.year}</span>${p.done?`<span>已完成 ${p.done}/${p.total}</span>`:''}${videos.some(v=>v.resourceId===r.id)?`<a href="${watchURL(selectVideo(videos,r.id,null,state.lessons[r.id]||0))}">${icon('play')} 视频</a>`:''}${laterButton(r.id,true)}</div></div><button class="save-card ${saved?'saved':''}" data-save="${r.id}" aria-label="${saved?'取消收藏':'收藏'} ${esc(r.title)}" aria-pressed="${saved}">${bookmark(saved)}</button></article>`;
}

function pathCard(p){return `<a class="path-card" href="#path/${p.id}"><span class="path-number">${p.number}</span><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><span class="path-arrow" aria-hidden="true">→</span></a>`;}


function sectionHead(index,title,desc='',link=''){return `<div class="section-head"><div><h2>${title}</h2>${desc?`<p>${desc}</p>`:''}</div>${link}</div>`;}


function home(){
 const plan=state.profile?recommend(state.profile):null;
 const sequence=(plan?plan.stages.flatMap(s=>s.ids):paths.find(p=>p.id==='first-code').stages.flatMap(s=>s.ids)).map(byId).filter(Boolean);
 const next=sequence.find(r=>progress(r).percent<100);
 const route=plan?'#tailor':'#path/first-code';
 const recent=state.history[0];
 const last=byId(state.last);
 const video=last&&recent?.resourceId===last.id&&recent.view==='watch'&&videos.find(v=>v.resourceId===last.id&&(v.type!=='course'||v.lessonIndex===recent.lesson));
 const current=last||next;
 const action=last?'继续学习':next?'开始学习':'查看学习路线';
 const destination=video?watchURL(video):current?`#resource/${current.id}`:route;
 const subjects={'数学基础':'线性代数 / 微积分','计算机基础':'Python / 终端 / 程序设计','计算机进阶':'数据结构 / 系统 / 网络','AI':'神经网络 / 模型 / 应用'};
 return `<header class="page-heading"><h1>计算机与 AI 自学</h1></header>
 <section class="home-start" aria-labelledby="home-action"><h2 id="home-action">${esc(video?.title||current?.title||'已完成当前路线')}</h2><div class="home-actions"><a class="button" href="${destination}">${action} ${icon('arrow')}</a><a class="text-link" href="#tailor">${plan?'调整路线':'定制路线'}</a></div></section>
 <section class="home-sequence"><div class="section-head"><h2>${plan?plan.title:'从编程开始'}</h2><a class="text-link" href="${route}">完整路线 ${icon('arrow')}</a></div><ol>${sequence.slice(0,3).map((r,i)=>{const p=progress(r);return `<li><a href="#resource/${r.id}"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${r.title}</h3><p>${r.author}</p></div><small>${p.done?`已完成 ${p.done}/${p.total}`:r.type==='course'?contentMode(r):types[r.type]}</small>${icon('arrow')}</a></li>`}).join('')}</ol></section>
 <section class="section"><div class="section-head"><h2>学习目录</h2><a href="#paths" class="text-link">全部路线 ${icon('arrow')}</a></div><div class="home-directory">${curriculum.map(s=>`<a href="${s.name==='AI'?'#ai':topicLink(s.name)}"><strong>${s.name}</strong><span>${subjects[s.name]}</span>${icon('arrow')}</a>`).join('')}</div></section>`;
}


const isVideoView=()=>activeView==='videos'||activeView==='creator'&&creatorMode==='videos';
const isCourseView=()=>activeView==='courses'||activeView==='creator'&&creatorMode==='courses';
const filterView=()=>isCourseView()?'courses':isVideoView()?'videos':activeView;
function baseResources(){if(isVideoView())return videos.filter(v=>!activeCreator||v.creatorId===activeCreator.id);if(activeCreator)return resources.filter(r=>r.type==='course'&&activeCreator.resources.includes(r.id));return resources.filter(r=>activeView==='courses'?r.type==='course':activeView==='ai'?r.area==='AI':r.type!=='course');}

function catalogControls(){
 const allowed=isCourseView()?[]:isVideoView()?(activeCreator?[]:['all','course','talk']):activeView==='ai'?['all','course','blog','paper','talk']:['all','blog','paper','talk'];
 const tabs=allowed.length?`<div class="tabs" role="group" aria-label="内容类型">${allowed.map(t=>`<button class="tab ${filter.type===t?'active':''}" data-type="${t}" aria-pressed="${filter.type===t}">${t==='all'?icon('layers'):icon(kindInfo[t].icon)}${t==='all'?'全部':types[t]}<span class="filter-count" data-count="${t}"></span></button>`).join('')}</div>`:'';
 const search=`<label class="search-box">${searchIcon()}<input id="search" type="search" aria-label="${isVideoView()?'搜索视频':'搜索课程或阅读内容'}" placeholder="${isVideoView()?'搜索视频、课程或创作者':'搜索课程、文章或作者'}" value="${esc(filter.query)}"></label>`;
 const facets=`<label class="select-label">方向<select id="topic-filter" aria-label="筛选主题"></select></label><label class="select-label">阶段<select id="stage-filter" aria-label="筛选学习阶段">${Object.entries(stageLabels).map(([k,v])=>`<option value="${k}" ${filter.stage===k?'selected':''}>${v}</option>`).join('')}</select></label><button class="text-button reset-filter" data-reset-filter>重置</button>`;
 return tabs+(isVideoView()?`<div class="video-search">${search}<details class="video-filter-panel"><summary>${icon('filter')} 筛选</summary><div class="video-facets">${facets}</div></details></div>`:`<div class="filter-toolbar">${search}${facets}</div>`);
}

function updateResults(){
 const base=baseResources(),topics=allTopics.filter(t=>(activeView!=='ai'||t.name==='AI'||t.ancestors.includes('AI'))&&(base.some(r=>topicMatches(r,t.name))||t.name===filter.topic));
 if(filter.topic!=='全部'&&!topics.some(t=>t.name===filter.topic))filter.topic=activeView==='ai'?'AI':'全部';
 const options=[...(activeView==='ai'?[]:[{name:'全部',depth:0}]),...topics];
 const option=t=>`<option value="${t.name}" ${filter.topic===t.name?'selected':''}>${t.name==='全部'?'全部方向':t.name}</option>`;
 const optionGroups=new Map();
 for(const t of options){const parent=t.name==='全部'?'':t.leaf?t.ancestors.at(-1)||'':t.name;
  if(!optionGroups.has(parent))optionGroups.set(parent,[]);optionGroups.get(parent).push(t);
 }
 const topicOptions=[...optionGroups].map(([parent,items])=>parent?`<optgroup label="${parent}">${items.map(option).join('')}</optgroup>`:items.map(option).join('')).join('');
 $('#topic-filter').innerHTML=topicOptions;
 $('#stage-filter').value=filter.stage;
 $('.video-filter-panel')?.classList.toggle('has-filters',filter.topic!=='全部'||filter.stage!=='all');
 const list=filterResources(base,filter),facet=filterResources(base,filter,{ignoreType:true});
 $$('[data-count]').forEach(el=>el.textContent=el.dataset.count==='all'?facet.length:facet.filter(r=>r.type===el.dataset.count).length);
 $$('[data-type]').forEach(el=>{el.classList.toggle('active',el.dataset.type===filter.type);el.setAttribute('aria-pressed',String(el.dataset.type===filter.type))});
 const refined=filter.query.trim()||!['全部','AI'].includes(filter.topic)||filter.stage!=='all'||(!isCourseView()&&filter.type!=='all');
 $('#results-meta').textContent=`${list.length} 项内容${!['全部','AI'].includes(filter.topic)?' · '+filter.topic:''}${filter.stage!=='all'?' · '+stageLabels[filter.stage]:''}${filter.query?' · 搜索“'+filter.query+'”':''}`;
 if(!list.length){$('#resource-grid').innerHTML='<div class="empty"><h2>没有匹配的内容</h2><p>可以放宽方向或学习阶段，或清除当前筛选。</p><button class="button light" data-reset-filter>清除筛选</button></div>';return;}
 if(isVideoView()){$('#results-meta').textContent=`${list.length} 个视频`;$('#resource-grid').className=`video-grid ${videoLayout==='list'?'video-list':''}`;$('#resource-grid').innerHTML=list.map(v=>videoCard(v,{done:state.done.includes(v.type==='course'?`${v.resourceId}:${v.lessonIndex}`:v.resourceId)})).join('');return;}
 const firstRead=['bitter-lesson','neural-intuition','zero','transformer','hf-llm','stable-diffusion','clip','world-models','xiaojun-saining'];
 const ranked=items=>items.slice().sort((a,b)=>{const rank=r=>firstRead.includes(r.id)?firstRead.indexOf(r.id):-1;return (rank(a)<0?99:rank(a))-(rank(b)<0?99:rank(b));});
 const rows=(items,limit,level=3)=>{const head=refined?items:items.slice(0,limit),rest=refined?[]:items.slice(limit);return head.map(r=>card(r,level)).join('')+(rest.length?`<details class="further-reading"><summary>查看其余 ${rest.length} 项</summary>${rest.map(r=>card(r,level)).join('')}</details>`:'');};
 if(isCourseView()){
  $('#resource-grid').innerHTML=curriculum.filter(s=>list.some(r=>r.area===s.name)).map(s=>`<section class="catalog-group"><div class="group-heading"><h2>${s.name}</h2></div>${topicOrder.filter(t=>list.some(r=>r.topic===t&&r.area===s.name)).map(t=>`<section class="topic-subsection"><h3>${topicPath(t).slice(1).join(' / ')}</h3>${list.filter(r=>r.topic===t).map(r=>card(r,4)).join('')}</section>`).join('')}</section>`).join('');
 }else if(activeView==='ai'){
  const selected=findTopic(filter.topic),roots=selected&&selected.name!=='AI'?[selected]:findTopic('AI').children;
  // Use primary subjects in the overview; related items stay in the selected subject and appear once.
  const shown=new Set(),belongs=(r,n)=>topicPath(r.topic).includes(n.name)||selected?.name!=='AI'&&topicMatches(r,n.name);
  const renderTopics=(nodes,level=2)=>nodes.map(n=>{const items=list.filter(r=>!shown.has(r.id)&&belongs(r,n));if(!items.length)return '';let body=n.children?renderTopics(n.children,level+1):'';const rest=items.filter(r=>!shown.has(r.id));rest.forEach(r=>shown.add(r.id));body+=rows(ranked(rest),2,level+1);return `<section class="${level===2?'catalog-group':'topic-subsection'}"><div class="${level===2?'group-heading':'topic-heading'}"><h${level}>${n.name}</h${level}></div>${body}</section>`}).join('');
  $('#resource-grid').innerHTML=renderTopics(roots);
 }else{
  const labels={blog:'博客与文章',paper:'论文',talk:'访谈'};
  $('#resource-grid').innerHTML=['blog','paper','talk'].filter(t=>list.some(r=>r.type===t)).map(t=>`<section class="catalog-group"><div class="group-heading"><h2>${labels[t]}</h2></div>${rows(ranked(list.filter(r=>r.type===t)),t==='blog'?4:3)}</section>`).join('');
 }
}

function catalogPage(){
 const title=activeView==='courses'?'课程目录':activeView==='ai'?'AI 学习':'阅读与访谈';
 return `<header class="page-heading"><h1>${title}</h1></header>${catalogControls()}<div id="results-meta" class="results-meta" role="status" aria-live="polite"></div><div id="resource-grid" class="resource-list"></div>`;
}

function videoViewSwitch(){return `<div class="view-switch" role="group" aria-label="视频显示方式">${['grid','list'].map(mode=>`<button data-video-layout="${mode}" aria-label="${mode==='grid'?'网格视图':'列表视图'}" aria-pressed="${videoLayout===mode}">${icon(mode==='grid'?'grid':'list')}</button>`).join('')}</div>`;}
function videosPage(){return `<header class="page-heading video-heading"><div><h1>视频</h1><a href="#creators" class="text-link">学校与创作者 ${icon('arrow')}</a></div>${videoViewSwitch()}</header>${catalogControls()}<div id="results-meta" class="results-meta" role="status" aria-live="polite"></div><div id="resource-grid" class="video-grid"></div>`;}
function creatorPage(){const c=activeCreator,courses=resources.filter(r=>c.resources.includes(r.id)&&r.type==='course').length,count=videos.filter(v=>v.creatorId===c.id).length;return `<header class="page-heading creator-heading"><a class="back-link" href="#creators">${icon('arrow')} 学校与创作者</a><div class="creator-identity">${creatorAvatar(c)}<h1>${c.name}</h1>${external(c.url,(c.kind==='creator'?'频道':'官网')+' '+icon('external'),'text-link')}</div></header><div class="creator-views"><nav aria-label="${c.name} 的内容">${[['courses','课程',courses],['videos','视频',count]].filter(([, ,n])=>n).map(([mode,label])=>`<a href="#creator/${c.id}?view=${mode}" ${creatorMode===mode?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${isVideoView()?videoViewSwitch():''}</div>${catalogControls()}<div id="results-meta" class="results-meta" role="status" aria-live="polite"></div><div id="resource-grid" class="${isVideoView()?'video-grid':'resource-list'}"></div>`;}
function creatorsPage(){return `<header class="page-heading"><h1>学校与创作者</h1></header>${creatorList(resources,videos)}`;}
function watchPage(id){
 const r=byId(id),v=selectVideo(videos,id,null,activeLesson);if(!r||!v)return notFound();
 activeResource=r;trackVisit(id,activeView==='watch'?'watch':'resource');
 const l=r.type==='course'?r.lessons[v.lessonIndex]:r,key=r.type==='course'?v.id:r.id;
 const queue=r.type==='course'?videos.filter(x=>x.resourceId===id):videos.filter(x=>x.type==='talk'&&x.resourceId!==id);
 return `<div class="watch-layout"><section class="watch-main">${playerPoster(r,l,{embeddable:v.embeddable})}<h1>${v.title}</h1><div class="watch-byline"><a href="#creator/${v.creatorId}">${v.creatorName}</a><a href="#resource/${r.id}">${r.type==='course'?'课程资料':'访谈导读'} ${icon('arrow')}</a></div><div class="watch-actions">${laterButton(r.id)}${external(`https://www.youtube.com/watch?v=${v.video}`,'YouTube '+icon('external'),'text-link')}<button class="text-button" data-save="${r.id}" aria-pressed="${state.saved.includes(r.id)}">${state.saved.includes(r.id)?'✓ 已收藏':'+ 收藏'}</button><button class="complete-button ${state.done.includes(key)?'done':''}" data-complete="${key}">${state.done.includes(key)?'✓ 已完成 · 撤销':r.type==='talk'?'标记已看完':verifiedLessons[r.id]?'标记本讲完成':'标记此入口完成'}</button></div><div class="learning-tabs" role="tablist" aria-label="学习信息">${detailTabs()}</div><div id="detail-content" class="tab-content" role="tabpanel" aria-labelledby="tab-${activeTab}">${tabContent(r)}</div></section><aside class="watch-queue" aria-label="${r.type==='course'?'课程章节':'更多访谈'}"><h2>${r.type==='course'?r.title:'更多访谈'}</h2>${queue.map(x=>videoCard(x,{queue:true,current:x.id===v.id,done:state.done.includes(x.type==='talk'?x.resourceId:x.id)})).join('')}</aside></div>`;
}

function pathsPage(){return `<header class="page-heading"><h1>学习路线</h1></header><div class="path-grid">${paths.map(pathCard).join('')}</div>`;}


function row(r){const p=progress(r);return `<a class="resource-row" href="#resource/${r.id}"><span class="route-resource-icon kind-${r.type}">${icon(kindInfo[r.type].icon)}</span><div class="row-body"><span class="row-type-label">${kindInfo[r.type].label}</span><h3>${r.title}</h3><small>${r.level} · ${r.author}</small></div><span class="row-action">${p.percent===100?'已完成 ✓':icon('arrow')}</span></a>`;}

function pathPage(id){const p=paths.find(x=>x.id===id);if(!p)return notFound();return `<article class="path-detail"><div class="breadcrumb"><a href="#home">学习</a><span>/</span>${p.name}</div><header class="page-heading"><h1>${p.name}</h1><p>${p.description}</p><div class="path-info"><span>${p.level}</span><span>${p.pace}</span></div></header>${p.stages.map((s,i)=>`<section class="stage"><div class="stage-heading"><span class="stage-num">${String(i+1).padStart(2,'0')}</span><div><h2>${s.name}</h2><p>${s.note}</p></div></div><div class="stage-list">${s.ids.filter(byId).map(id=>row(byId(id))).join('')}</div></section>`).join('')}</article>`;}


function coursePlayer(r){
 const n=activeLesson,l=r.lessons[n],p=progress(r),key=`${r.id}:${n}`;
 const canEmbed=l.video&&l.embeddable!==false;
 return `${l.video?playerPoster(r,l,{embeddable:canEmbed}):courseSourceCard(r,l)}<div class="course-navigation"><label for="lesson-select"><strong>${verifiedLessons[r.id]?'课程章节':'学习入口'}</strong><select id="lesson-select">${r.lessons.map((l,i)=>`<option value="${i}" ${i===n?'selected':''}>${String(i+1).padStart(2,'0')} · ${l.title}${state.done.includes(`${r.id}:${i}`)?' ✓':''}</option>`).join('')}</select></label><span class="completion-summary">已完成 ${p.done} / ${p.total}</span></div><div class="player-info"><div>${l.video&&l.embeddable===false?'<span class="playback-note">本讲需在 YouTube 原站观看</span>':external(l.video?`https://www.youtube.com/watch?v=${l.video}`:l.url,'查看原站 '+icon('external'))}</div><button class="complete-button ${state.done.includes(key)?'done':''}" data-complete="${key}">${state.done.includes(key)?'✓ 已完成 · 撤销':verifiedLessons[r.id]?'标记本讲完成':'标记此入口完成'}</button></div><div class="learning-tabs" role="tablist" aria-label="课程信息">${detailTabs()}</div><div id="detail-content" class="tab-content" role="tabpanel" aria-labelledby="tab-${activeTab}">${tabContent(r)}</div>`;
}

function detailTabs(){return [['guide','学习导读'],['materials','配套资料'],['notes','我的笔记'],['ai','AI 伴学']].map(([k,v])=>`<button id="tab-${k}" class="${activeTab===k?'active':''}" role="tab" aria-selected="${activeTab===k}" aria-controls="detail-content" data-detail-tab="${k}">${v}</button>`).join('')}
function prompt(r){return `我正在学习「${r.original}」。\n当前学习目标：${r.outcome}\n\n请做我的学习伙伴：\n1. 先问我一个问题，判断我对先修知识的理解。\n2. 我描述困惑后，用一个小例子给出提示，不直接替我完成练习。\n3. 让我用自己的话解释，再指出理解中的缺口。\n4. 若涉及论文或原文，请依据我粘贴的段落解释；没有原文时明确说明，别编造引用。\n\n我现在卡住的地方是：［在这里填写，并粘贴相关内容］`}
function tabContent(r){
 if(activeTab==='guide')return `<div class="guide-grid"><section class="guide-block"><h2>先修要求</h2><p>${r.prereq}</p></section><section class="guide-block"><h2>学习目标</h2><p>${r.outcome}</p></section><section class="guide-block"><h2>${r.type==='course'?'建议学习顺序':r.type==='talk'?'建议怎样看':'建议阅读顺序'}</h2><ol>${r.guide.map(x=>`<li>${x}</li>`).join('')}</ol></section></div><details class="task-box"><summary>自测：检查你是否理解</summary><p>${r.task}</p></details>`;
 if(activeTab==='materials'){
  const l=r.lessons?.[activeLesson];const lessonLinks=(l?.materials||[]).map(m=>[m.title,m.url]);
  const seen=new Set();const rows=links=>links.filter(([title,url])=>{if(seen.has(url))return false;seen.add(url);return true}).map(([title,url])=>external(url,`${esc(title)} <span>↗</span>`,'material-link')).join('');
  return `${lessonLinks.length?`<h2 class="materials-heading">当前章节资料</h2><div class="materials">${rows(lessonLinks)}</div>`:''}<h2 class="materials-heading">完整资源与来源</h2><div class="materials">${rows([...(r.links||[]),['内容原站',r.url],...(r.source?[['CS 自学指南中的介绍',r.source]]:[]),...(courseCovers[r.id]?[['课程封面来源 · '+courseCovers[r.id].author,courseCovers[r.id].pageURL],...(courseCovers[r.id].license?[[courseCovers[r.id].license,courseCovers[r.id].licenseURL]]:[])]:[])])}</div>${r.access?`<p class="note-help">资源开放情况：${r.access}</p>`:''}`;
 }
 if(activeTab==='notes')return `<label class="notes-label" for="notes">我的笔记</label><textarea id="notes" class="notes" placeholder="记下你的理解与疑问……">${esc(state.notes[r.id]||'')}</textarea><p id="note-status" class="note-status">${storageAvailable?'自动保存在当前浏览器。':'当前浏览器无法保存，请导出备份。'}</p>`;
 return `<p class="ai-intro">复制给你常用的 AI 助手。本站尚未连接模型。</p><pre id="ai-prompt" class="ai-prompt">${esc(prompt(r))}</pre><button class="button light" data-copy-prompt>复制学习提示词</button>`;
}


function reader(r){return `<p class="reading-abstract">${r.description}</p>${r.type==='talk'&&r.video?playerPoster(r,r):articleCover(r)}<div class="reader-actions">${external(r.url,r.type==='talk'?(r.video?'在 YouTube 观看':'打开访谈原站'):'阅读原文','button')}${r.type==='talk'?external((r.links||[]).find(x=>x[1].includes('xiaoyuzhoufm.com'))?.[1]||r.url,'原站与章节 '+icon('external'),'text-link'):''}<button class="complete-button ${state.done.includes(r.id)?'done':''}" data-complete="${r.id}">${state.done.includes(r.id)?'✓ 已完成 · 撤销':r.type==='talk'?'标记已看完':'标记已读完'}</button></div><div class="learning-tabs" role="tablist" aria-label="阅读信息">${detailTabs()}</div><div id="detail-content" class="tab-content" role="tabpanel" aria-labelledby="tab-${activeTab}">${tabContent(r)}</div>`;}

function resourcePage(id){const r=byId(id);if(!r)return notFound();activeResource=r;trackVisit(id,activeView==='watch'?'watch':'resource');return `<article class="detail"><div class="breadcrumb"><a href="#${r.type==='course'?'courses':'reading'}">${r.type==='course'?'课程目录':'阅读与访谈'}</a><span>/</span><span>${topicPath(r.topic).join(' / ')}</span></div><header class="detail-heading"><div class="detail-kindline">${kindLabel(r)}${['course','talk'].includes(r.type)?`<span>${contentMode(r)}</span>`:''}<span>${stageLabels[r.stage]}</span></div><h1>${r.title}</h1><p class="resource-byline">${r.author} · ${r.year} · ${r.time}</p><div class="detail-actions"><button class="text-button" data-save="${r.id}" aria-pressed="${state.saved.includes(r.id)}">${state.saved.includes(r.id)?'✓ 已收藏':'+ 收藏'}</button>${laterButton(r.id)}${r.type==='course'?'<button class="text-button" data-focus>专注模式 ⛶</button>':''}</div></header>${r.type==='course'?coursePlayer(r):reader(r)}<details class="related-resources"><summary>相关内容</summary><div class="resource-list">${r.related.filter(byId).slice(0,3).map(id=>card(byId(id))).join('')}</div></details></article>`;}


function library(){const selected=resources.filter(r=>{if(libraryFilter==='saved')return state.saved.includes(r.id);if(libraryFilter==='completed')return progress(r).percent===100;if(libraryFilter==='notes')return !!state.notes[r.id];return state.saved.includes(r.id)||state.later.includes(r.id)||state.started.includes(r.id)||!!state.notes[r.id]||progress(r).done>0});return `${state.profile?'<div class="library-plan"><a href="#tailor" class="text-link">查看我的学习路线 →</a></div>':''}<section class="page-heading"><h1>${({saved:'收藏',completed:'已完成',notes:'学习笔记'})[libraryFilter]||'我的学习'}</h1></section>${libraryFilter==='all'?`<div class="library-stats"><div><strong>${state.saved.length}</strong><span>已收藏</span></div><div><strong>${resources.filter(r=>progress(r).percent===100).length}</strong><span>已完成内容</span></div><div><strong>${Object.values(state.notes).filter(Boolean).length}</strong><span>篇学习笔记</span></div></div>`:''}<div class="library-tools"><label for="library-filter">查看 <select id="library-filter"><option value="all">全部学习内容</option><option value="saved">我的收藏</option><option value="completed">已完成</option><option value="notes">有笔记</option></select></label><button class="text-button" data-export>导出记录 ↓</button><label class="text-button" for="import-records" style="cursor:pointer">导入记录 ↑</label><input id="import-records" type="file" accept="application/json,.json" hidden><a href="#settings" class="text-link">备份与设置</a></div><div class="resource-list">${selected.length?selected.map(r=>card(r)).join(''):`<div class="empty"><h3>${libraryFilter==='all'?'还没有学习记录。':'这个分类里暂时没有内容。'}</h3><p>打开一门课开始学习，或点击书签收藏感兴趣的内容。</p><a href="#courses" class="button">查看课程 →</a></div>`}</div>`}
function about(){return `<article class="about"><h1>关于 aitube</h1><p>aitube 面向刚开始自学计算机与 AI 的人。我们更关心“下一步学什么、为什么学、怎样检验理解”，也希望让课程、博客和论文在一条路径上互相补充。</p><h2>内容从哪里来</h2><p>课程选题参考 ${external('https://csdiy.wiki/','CS 自学指南')}。它是独立的开源社区项目；aitube 不是其官方产品。课程、视频、文章与论文链接回原作者、大学或开放存档，相关版权和许可属于原作者。</p><p>每项内容的“配套资料”中保留来源。本站简介、路线、阅读范围和练习建议是独立编辑的导读，不代表课程官方教学安排。目前精选 ${resources.filter(r=>r.type==='course').length} 门课程、${resources.filter(r=>r.type==='blog').length} 篇博客、${resources.filter(r=>r.type==='paper').length} 篇论文与 ${resources.filter(r=>r.type==='talk').length} 期访谈，不是 CS 自学指南的完整镜像。</p><p>视频封面来自对应公开视频；没有视频封面的课程使用官网图片或真实网页截图，出处见配套资料。文章原图作者与许可见图片下方，界面图标由本站绘制。</p><details class="image-sources"><summary>学校与创作者图片来源</summary><ul>${Object.entries(creatorImages).map(([,image])=>`<li>${external(image.pageURL,image.author)}</li>`).join('')}</ul></details><h2>设计与参考</h2><p>受到 Karpathy 的 ${external('https://karpathy.bearblog.dev/hacker-tube/','HackerTube')} 启发：精选内容、减少干扰、把记录留在本地。视觉参考 ${external('https://www.pi.website/','Physical Intelligence')} 与 ${external('https://www.anthropic.com/','Anthropic')} 的克制排版，采用适合中文阅读的字体和间距。</p><h2>关于记录与 AI</h2><ul><li>收藏、完成状态与笔记只保存在当前浏览器；清除浏览器数据会移除记录。请定期导出 JSON 备份。</li><li>支持导出后在另一台设备导入；目前没有账户同步；跨设备请在设置中导出、导入备份。</li><li>课程进度由你手动标记，不会将点击或播放自动当作“学会”。</li><li>AI 伴学提供可复制的提示词，目前没有接入模型，不会发送你的笔记给 AI 服务。</li><li>初版 29 讲视频和新增公开资源的核对日期：2026-11-02。其余课程通过官方目录继续学习。视频加载受原站与访问网络影响。</li></ul><h2>开始，只需要一步</h2><p>如果你从未写过代码，可以从 ${'<a href="#resource/cs50p">CS50P</a>'} 开始。已有 Python 基础，可以走 ${'<a href="#path/understand-ai">从代码到理解 AI</a>'} 这条路径。</p></article>`}
function notFound(){return '<section class="empty" style="margin-top:50px"><h1>页面不存在。</h1><p>返回学习，继续找一个值得学习的问题。</p><a class="button" href="#home">返回学习</a></section>'}
function navigate(){
 if(storageAvailable)state=readState();
 const [route,query='']=location.hash.replace(/^#/,'').split('?');const [view,id]=route.split('/');
 activeView=view||'home';activeLesson=state.lessons[id]||0;activeResource=null;activeTab='guide';activeCreator=activeView==='creator'?findCreator(id):null;
 creatorMode=activeCreator?creatorView(activeCreator,new URLSearchParams(query).get('view'),resources):'videos';
 filter=decodeFilters(query,filterView());videoLayout=new URLSearchParams(query).get('layout')==='list'?'list':'grid';
 if(activeView==='watch'){const selected=selectVideo(videos,id,new URLSearchParams(query).get('lesson'),state.lessons[id]||0);if(selected?.type==='course')activeLesson=selected.lessonIndex;}
 document.body.classList.remove('focus-mode');
 let html;if(activeView==='home')html=home();else if(activeView==='tailor')html=tailorPage(state.profile,row,byId);else if(['courses','reading','ai'].includes(activeView))html=catalogPage();else if(activeView==='videos')html=videosPage();else if(activeView==='creator'&&activeCreator)html=creatorPage();else if(activeView==='creators')html=creatorsPage();else if(activeView==='watch')html=watchPage(id);else if(activeView==='paths')html=pathsPage();else if(activeView==='path')html=pathPage(id);else if(activeView==='resource')html=resourcePage(id);else if(activeView==='library'){libraryFilter=new URLSearchParams(query).get('filter')||'all';if(!['all','saved','completed','notes'].includes(libraryFilter))libraryFilter='all';html=library();}else if(activeView==='later')html=laterPage();else if(activeView==='history')html=historyPage();else if(activeView==='settings')html=settingsPage();else if(activeView==='about')html=about();else html=notFound();
 $('#main').innerHTML=guideShell(html);if($('#resource-grid'))updateResults();if($('#library-filter'))$('#library-filter').value=libraryFilter;updateHeader();document.title=activeResource?`${activeResource.title} · aitube`:'aitube · 计算机与 AI 自学';window.scrollTo({top:0,behavior:'instant'});
 const sidebar=$('.guide-sidebar'),branch=sidebar?.querySelector('[aria-current]')?.closest('.nav-branch');if(branch&&sidebar.offsetParent!==null)sidebar.scrollTop=Math.max(0,branch.offsetTop-sidebar.offsetTop-18);
}


function updateHeader(){$('#saved-count').textContent=state.saved.length;$$('[data-nav]').forEach(a=>{const match=a.dataset.nav===activeView||(['creator','creators','watch'].includes(activeView)&&a.dataset.nav===(activeView==='creator'&&creatorMode==='courses'?'courses':'videos'))||(['path','paths','tailor'].includes(activeView)&&a.dataset.nav==='home')||(activeView==='resource'&&a.dataset.nav===(activeResource?.area==='AI'?'ai':activeResource?.type==='course'?'courses':'reading'));if(match)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}


function laterButton(id,compact=false){const queued=state.later.includes(id);return `<button class="${compact?'later-inline':'text-button later-button'}" data-later="${id}" aria-pressed="${queued}" aria-label="${queued?'移出稍后学习':'稍后学习'} ${esc(byId(id).title)}" title="${queued?'移出稍后学习':'稍后学习'}">${icon(queued?'check':'clock')}${compact?'':queued?'已加入稍后学习':'稍后学习'}</button>`;}
function laterPage(){return renderLater(state,resources,card)}
function historyPage(){return renderHistory(state,resources,videos)}
function settingsPage(){return renderSettings(state,storageAvailable)}
function refreshPersonal(){const y=window.scrollY;let html;if(activeView==='library')html=library();else if(activeView==='later')html=laterPage();else if(activeView==='history')html=historyPage();else if(activeView==='settings')html=settingsPage();if(html!==undefined){$('.doc-content').innerHTML=html;if($('#library-filter'))$('#library-filter').value=libraryFilter;window.scrollTo(0,y)}}
function syncRecordButtons(){
 $$('[data-save]').forEach(btn=>{const id=btn.dataset.save,saved=state.saved.includes(id);btn.setAttribute('aria-pressed',String(saved));if(btn.classList.contains('save-card')){btn.innerHTML=bookmark(saved);btn.classList.toggle('saved',saved);btn.setAttribute('aria-label',`${saved?'取消收藏':'收藏'} ${byId(id).title}`)}else btn.textContent=saved?'✓ 已收藏':'+ 收藏'});
 $$('[data-later]').forEach(btn=>{const id=btn.dataset.later,queued=state.later.includes(id);btn.setAttribute('aria-pressed',String(queued));btn.setAttribute('aria-label',`${queued?'移出稍后学习':'稍后学习'} ${byId(id).title}`);btn.setAttribute('title',queued?'移出稍后学习':'稍后学习');btn.innerHTML=icon(queued?'check':'clock')+(btn.classList.contains('later-inline')?'':queued?'已加入稍后学习':'稍后学习')});
}
function toggleSaved(id){const ok=editState(s=>{s.saved=s.saved.includes(id)?s.saved.filter(x=>x!==id):[...s.saved,id]});if(ok)toast(state.saved.includes(id)?'已收藏':'已从收藏移除');updateHeader();syncRecordButtons();refreshPersonal();}
function toggleLater(id){const ok=editState(s=>{s.later=s.later.includes(id)?s.later.filter(x=>x!==id):[id,...s.later]});const queued=state.later.includes(id);if(ok)toast(queued?'已加入稍后学习':'已移出稍后学习',queued?undefined:()=>{editState(s=>{if(!s.later.includes(id))s.later.unshift(id)});syncRecordButtons();refreshPersonal()});syncRecordButtons();refreshPersonal();}
function removeHistory(key){let removed;editState(s=>{removed=s.history.filter(h=>historyKey(h)===key);s.history=s.history.filter(h=>historyKey(h)!==key)});refreshPersonal();toast('已移除这条记录',()=>{editState(s=>{s.history=mergeHistory(s.history,removed)});refreshPersonal()});}
function clearHistory(){let previous;editState(s=>{previous={history:s.history,started:s.started,last:s.last};s.history=[];s.started=[];s.last=null});refreshPersonal();toast('历史记录已清空',()=>{editState(s=>{s.history=mergeHistory(s.history,previous.history);s.started=[...new Set([...s.started,...previous.started])];s.last=s.last||previous.last});refreshPersonal()});}

function refreshDetail(){const y=window.scrollY;$('.doc-content').innerHTML=activeView==='watch'?watchPage(activeResource.id):resourcePage(activeResource.id);window.scrollTo(0,y);const btn=$('[data-focus]');if(btn)btn.textContent=document.body.classList.contains('focus-mode')?'退出专注 ⛶':'专注模式 ⛶';}

function exportRecords(){const at=new Date().toISOString();editState(s=>{s.lastExportedAt=at});const blob=new Blob([JSON.stringify({...state,exportedAt:at},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='aitube-records.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);refreshPersonal();toast('学习记录已导出')}

function topicLink(topic,view='courses'){return '#'+view+'?'+new URLSearchParams({topic}).toString();}

function sideNav(){
 const topic=activeResource?.topic||filter.topic;
 const link=(href,label,cls='',navTopic=null)=>`<a class="${cls}" href="${href}" ${navTopic?`data-topic="${navTopic}"`:''} ${navTopic?topic===navTopic?'aria-current="page"':'':location.hash===href||(href==='#home'&&!location.hash)?'aria-current="page"':''}>${label}</a>`;
 const node=(n,view)=>n.children?`<details class="nav-topic" data-topic-branch="${n.name}" ${topicPath(topic).includes(n.name)?'open':''}><summary>${link(topicLink(n.name,view),n.name,'',n.name)}</summary><div>${n.children.map(c=>node(c,view)).join('')}</div></details>`:link(topicLink(n.name,view),n.name,'',n.name);
 const contents=()=>`<section class="nav-group">${link('#home','学习')}${link('#tailor',state.profile?'我的学习路线':'定制学习路线')}${link('#paths','全部学习路线')}</section><section class="nav-group personal-nav">${link('#library?filter=saved',icon('bookmark')+'收藏')}${link('#later',icon('clock')+'稍后学习')}${link('#history',icon('history')+'历史记录')}${link('#settings',icon('settings')+'设置')}</section><div class="nav-section-label">课程章节</div>${curriculum.map(s=>`<details class="nav-branch" data-topic-branch="${s.name}" ${topicPath(topic).includes(s.name)||activeView==='ai'&&s.name==='AI'?'open':''}><summary>${s.name}</summary><div>${link(s.name==='AI'?'#ai':topicLink(s.name),'全部 '+s.name,'',s.name)}${s.children.map(n=>node(n,s.name==='AI'?'ai':'courses')).join('')}</div></details>`).join('')}<section class="nav-group"><h2>浏览</h2>${link('#videos','全部视频')}${link('#creators','学校与创作者')}</section><section class="nav-group nav-bottom"><h2>阅读与访谈</h2>${link('#reading?type=blog','博客与文章')}${link('#reading?type=paper','论文')}${link('#reading?type=talk','访谈')}</section>`;
 return `<details class="mobile-directory"><summary>学习目录</summary><div class="mobile-nav">${contents()}</div></details><aside class="guide-sidebar" aria-label="学习目录">${contents()}</aside>`;
}

function guideShell(html){return activeView==='watch'?`<div class="watch-shell doc-content">${html}</div>`:`<div class="guide-layout">${sideNav()}<div class="doc-content">${html}</div></div>`;}


function syncFilterURL(){const params=new URLSearchParams(encodeFilters(filter,filterView()));if(activeCreator)params.set('view',creatorMode);if(isVideoView()&&videoLayout==='list')params.set('layout','list');const query=params.toString(),route=activeCreator?`creator/${activeCreator.id}`:activeView;history.replaceState(null,'',`#${route}${query?'?'+query:''}`);$$('.guide-sidebar a,.mobile-nav a').forEach(a=>{if(a.dataset.topic?a.dataset.topic===filter.topic:a.getAttribute('href')===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});$$('[data-topic-branch]').forEach(d=>{if(topicPath(filter.topic).includes(d.dataset.topicBranch))d.open=true});}


document.addEventListener('click',async e=>{
 if(e.target.closest('.skip-link')){e.preventDefault();$('#main').focus();$('#main').scrollIntoView();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.videoLayout){videoLayout=b.dataset.videoLayout;$$('[data-video-layout]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.videoLayout===videoLayout)));updateResults();syncFilterURL();return;}
 if(b.hasAttribute('data-edit-profile')){const editor=$('#profile-editor');editor.open=true;editor.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b.dataset.save){toggleSaved(b.dataset.save);return}
 if(b.dataset.later){toggleLater(b.dataset.later);return}
 if(b.dataset.removeHistory){removeHistory(b.dataset.removeHistory);return}
 if(b.hasAttribute('data-clear-history')){clearHistory();return}
 if(b.dataset.type){filter.type=b.dataset.type;updateResults();syncFilterURL()}
 if(b.hasAttribute('data-reset-filter')){filter={type:isCourseView()?'course':'all',topic:activeView==='ai'?'AI':'全部',stage:'all',query:''};$('#search').value='';updateResults();syncFilterURL()}
 if(b.dataset.detailTab){activeTab=b.dataset.detailTab;$('.learning-tabs').innerHTML=detailTabs();$('#detail-content').innerHTML=tabContent(activeResource);$('#detail-content').setAttribute('aria-labelledby',`tab-${activeTab}`);$(`#tab-${activeTab}`).focus()}
 if(b.hasAttribute('data-play')){const r=activeResource,l=r.type==='talk'?r:r.lessons[activeLesson];if(l.video&&l.embeddable!==false)$('#player').innerHTML=`<iframe title="${esc(l.title)}" src="https://www.youtube-nocookie.com/embed/${l.video}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}
 if(b.dataset.lesson!==undefined){activeLesson=Number(b.dataset.lesson);editState(s=>{s.lessons[activeResource.id]=activeLesson});refreshDetail()}
 if(b.dataset.complete){const key=b.dataset.complete;const ok=editState(s=>{s.done=s.done.includes(key)?s.done.filter(x=>x!==key):[...s.done,key]});if(ok)toast(state.done.includes(key)?'已记录完成':'已撤销完成标记');refreshDetail()}
 if(b.hasAttribute('data-focus')){document.body.classList.toggle('focus-mode');b.textContent=document.body.classList.contains('focus-mode')?'退出专注 ⛶':'专注模式 ⛶'}
 if(b.hasAttribute('data-copy-prompt')){try{await navigator.clipboard.writeText(prompt(activeResource));toast('提示词已复制，粘贴给你常用的 AI 助手')}catch{toast('无法访问剪贴板，请选中上方提示词复制。')}}
 if(b.hasAttribute('data-export')||b.id==='export-data')exportRecords();
});
document.addEventListener('input',e=>{if(e.target.id==='search'){filter.query=e.target.value;updateResults();syncFilterURL()}if(e.target.id==='notes'&&activeResource){const value=e.target.value;const ok=editState(s=>{s.notes[activeResource.id]=value});$('#note-status').textContent=ok?'已自动保存到当前浏览器 ✓':'暂未保存，请导出学习记录。'}});
document.addEventListener('change',async e=>{
 if(e.target.id==='topic-filter'||e.target.id==='stage-filter'){filter[e.target.id==='topic-filter'?'topic':'stage']=e.target.value;updateResults();syncFilterURL()}
 if(e.target.id==='lesson-select'){activeLesson=Number(e.target.value);editState(s=>{s.lessons[activeResource.id]=activeLesson});refreshDetail()}
 if(e.target.id==='library-filter'){libraryFilter=e.target.value;history.replaceState(null,'',`#library${libraryFilter==='all'?'':'?filter='+libraryFilter}`);refreshPersonal()}
 if(e.target.id==='history-enabled'){const enabled=e.target.checked;const ok=editState(s=>{s.historyEnabled=enabled});if(ok)toast(enabled?'已开启历史记录':'已暂停历史记录')}
 if(e.target.id==='import-records'){
  const file=e.target.files[0];if(!file)return;if(file.size>10000000){toast('文件过大，请使用本站导出的记录文件。');return}
  try{const incoming=validateRecords(JSON.parse(await file.text()),resources);const ok=editState(s=>Object.assign(s,mergeRecords(s,incoming)));refreshPersonal();updateHeader();syncRecordButtons();if(ok)toast('记录已合并，已有笔记已保留')}catch{toast('无法导入，请选择本站导出的有效 JSON 记录。')}
 }
});
window.addEventListener('storage',e=>{if(e.key!==storageKey&&e.key!==personalKey&&e.key!==null)return;state=readState();updateHeader();syncRecordButtons();refreshPersonal();if($('#notes')&&document.activeElement!==$('#notes'))$('#notes').value=state.notes[activeResource.id]||'';});
document.addEventListener('keydown',e=>{const editing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);if(e.key==='/'&&!editing&&$('#search')){e.preventDefault();$('#search').focus()}if(e.key==='Escape'&&document.body.classList.contains('focus-mode')){document.body.classList.remove('focus-mode');$('[data-focus]').textContent='专注模式 ⛶'}if(e.target.getAttribute('role')==='tab'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const tabs=$$('.learning-tabs [role="tab"]'),idx=tabs.indexOf(e.target),next=(idx+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].click()}});
window.addEventListener('hashchange',()=>{navigate();$('#main').focus({preventScroll:true})});navigate();

document.addEventListener('submit',e=>{if(e.target.id!=='tailor-form')return;e.preventDefault();const data=new FormData(e.target);const profile=validateProfile({goal:data.get('goal'),skills:data.getAll('skills'),weekly:data.get('weekly'),style:data.get('style')});if(!profile)return;editState(s=>{s.profile=profile});$('#main').innerHTML=guideShell(tailorPage(state.profile,row,byId));$('#tailor-result').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});});
