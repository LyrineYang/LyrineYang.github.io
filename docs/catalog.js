import {allTopics,topicOrder,topicMatches,canonicalTopic} from './curriculum.js';
export {topicOrder};
export const stageLabels={all:'所有阶段',starter:'初学入门',foundation:'已有基础',advanced:'专题进阶'};
export function normalise(text){return String(text??'').normalize('NFKC').toLowerCase().replace(/[\s·：:—-]+/g,'');}
export function matchesResource(r,filter,{ignoreType=false}={}){
 const query=String(filter.query||'').trim().split(/\s+/).filter(Boolean).map(normalise);
 const fields=[r.id,r.title,r.original,r.author,r.topic,r.description,r.format,...(r.keywords||[]),...(r.topics||[])].map(normalise);
 return (ignoreType||filter.type==='all'||filter.type===r.type)&&topicMatches(r,filter.topic)
  &&(filter.stage==='all'||filter.stage===r.stage)&&query.every(word=>fields.some(field=>field.includes(word)));
}
export function filterResources(resources,filter,options){return resources.filter(r=>matchesResource(r,filter,options));}
export function decodeFilters(search,view){
 const p=new URLSearchParams(search),types=view==='courses'?['course']:view==='videos'?['all','course','talk']:view==='ai'?['all','course','blog','paper','talk']:['all','blog','paper','talk'];
 const type=types.includes(p.get('type'))?p.get('type'):(view==='courses'?'course':'all');
 const requested=canonicalTopic(p.get('topic'));const fallback=view==='ai'?'AI':'全部';
 const topic=allTopics.some(n=>n.name===requested&&(view!=='ai'||n.name==='AI'||n.ancestors.includes('AI')))?requested:fallback;
 return {type,topic,stage:Object.hasOwn(stageLabels,p.get('stage'))?p.get('stage'):'all',query:(p.get('q')||'').slice(0,200)};
}
export function encodeFilters(filter,view){const p=new URLSearchParams();
 if(filter.type!=='all'&&view!=='courses')p.set('type',filter.type);
 if(filter.topic!=='全部'&&!(view==='ai'&&filter.topic==='AI'))p.set('topic',filter.topic);
 if(filter.stage!=='all')p.set('stage',filter.stage);if(filter.query)p.set('q',filter.query);return p.toString();
}
