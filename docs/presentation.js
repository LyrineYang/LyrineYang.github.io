import {icon} from './icons.js';
import {posters} from './posters.js';
import {verifiedLessons} from './lessons.js';
import {articleImages} from './article-images.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const kindInfo={course:{label:'体系课程',icon:'course',tone:'course'},blog:{label:'文章',icon:'blog',tone:'blog'},paper:{label:'论文',icon:'paper',tone:'paper'},talk:{label:'访谈',icon:'talk',tone:'talk'}};
export function kindLabel(r){const k=kindInfo[r.type];return `<span class="resource-kind kind-${k.tone}">${icon(k.icon)}<strong>${k.label}</strong></span>`;}
export function contentMode(r){
 if(r.type==='course')return verifiedLessons[r.id]?`${verifiedLessons[r.id].length} 讲视频`:(r.lessons.some(l=>l.video)?'视频入口与资料':'讲义与练习');
 return r.type==='talk'?r.time:r.format||'';
}
const coverMap={'world-models':'world-models',attention:'attention'};
export function firstVideo(r){return r.type==='talk'?r.video:(verifiedLessons[r.id]||r.lessons||[]).find(l=>l.video)?.video;}
export function resourceCover(r){if(r.type==='blog')return articleImages[r.id]?.src||null;const v=firstVideo(r);if(v&&posters[v])return posters[v];const cover=coverMap[r.id]||(r.area==='数学基础'?'mathematics':r.area==='计算机进阶'?'systems':r.area==='计算机基础'?'programming':r.area==='AI'?'attention':null);return cover?`assets/covers/${cover}.svg`:null;}

export function playerPoster(r,l,{embeddable=true}={}){
 const source=posters[l.video]||resourceCover(r),videoURL=`https://www.youtube.com/watch?v=${l.video}`;
 const label=embeddable?'播放本讲':'在 YouTube 观看';
 const tag=embeddable?'button':'a';
 const attrs=embeddable?`type="button" data-play aria-label="播放 ${esc(l.title||r.title)}"`:`href="${videoURL}" target="_blank" rel="noopener noreferrer" aria-label="在 YouTube 观看 ${esc(l.title||r.title)}"`;
 return `<div id="player" class="player-shell has-poster"><${tag} class="video-poster" ${attrs}><img src="${source}" alt="" fetchpriority="high"><span class="poster-shade"></span><span class="poster-provider">${icon(r.type==='talk'?'talk':'course')} ${r.type==='talk'?'研究者访谈':'课程视频'}</span><span class="poster-play-icon">${icon('play')}</span><span class="poster-caption"><span>${label} ${!embeddable?icon('external'):''}</span><strong>${l.title||r.title}</strong></span></${tag}></div>`;
}
export function courseSourceCard(r,l){return `<div class="course-source-card"><div><h2>课程资料与练习</h2><a href="${esc(l.url||r.url)}" target="_blank" rel="noopener noreferrer" class="button">打开课程官网 ${icon('external')}</a></div></div>`;}
export function articleCover(r){
 const image=articleImages[r.id];
 if(image)return `<figure class="article-cover original-cover"><a class="article-image-link" href="${esc(image.source)}" target="_blank" rel="noopener noreferrer" aria-label="查看原图：${esc(image.alt)}"><img src="${esc(image.src)}" alt="${esc(image.alt)}"></a><figcaption><a href="${esc(image.pageURL)}" target="_blank" rel="noopener noreferrer">${esc(image.author)}</a>${image.license?` · <a href="${esc(image.licenseURL)}" target="_blank" rel="noopener noreferrer">${esc(image.license)}</a>`:''}</figcaption></figure>`;
 if(!coverMap[r.id])return '';
 return `<figure class="article-cover"><img src="assets/covers/${coverMap[r.id]}.svg" alt="${r.id==='world-models'?'感知、预测与行动的概念示意图':'注意力连接的主题示意图'}"></figure>`;
}
