import {icon} from './icons.js';
import {historyKey} from './records.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function laterPage(state,resources,card){
 const list=state.later.map(id=>resources.find(r=>r.id===id)).filter(Boolean);
 return `<header class="page-heading"><h1>稍后学习</h1></header><div class="resource-list">${list.length?list.map(r=>card(r)).join(''):'<div class="empty"><p>还没有稍后学习的内容。</p><a href="#courses" class="text-link">浏览课程 →</a></div>'}</div>`;
}
export function historyPage(state,resources,videos){
 const groups=new Map();
 for(const entry of state.history){
  const label=entry.at?new Date(entry.at).toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'}):'此前记录';
  if(!groups.has(label))groups.set(label,[]);groups.get(label).push(entry);
 }
 return `<header class="page-heading personal-heading"><h1>历史记录</h1>${state.history.length?'<button class="text-button" data-clear-history>清空历史</button>':''}</header>${!state.historyEnabled?'<p class="history-paused">历史记录已暂停。<a href="#settings">更改设置</a></p>':''}${groups.size?[...groups].map(([date,entries])=>`<section class="history-group"><h2>${date}</h2>${entries.map(h=>{
  const r=resources.find(r=>r.id===h.resourceId);if(!r)return '';
  const v=h.view==='watch'?videos.find(v=>v.resourceId===r.id&&(r.type!=='course'||v.lessonIndex===h.lesson)):null;
  const url=v?`#watch/${r.id}${r.type==='course'?`?lesson=${h.lesson}`:''}`:`#resource/${r.id}`;
  return `<article class="history-row"><span class="history-symbol">${icon(v?'play':r.type==='course'?'course':r.type==='talk'?'talk':r.type)}</span><div><h3><a href="${url}">${esc(v?.title||r.title)}</a></h3><p>${esc(v&&r.type==='course'?r.title:r.author)}${h.at?` · ${new Date(h.at).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})}`:''}</p></div><button class="remove-history" data-remove-history="${historyKey(h)}" aria-label="从历史记录移除 ${esc(v?.title||r.title)}">${icon('close')}</button></article>`;
 }).join('')}</section>`).join(''):'<div class="empty"><p>还没有浏览记录。</p><a href="#home" class="text-link">开始学习 →</a></div>'}`;
}
export function settingsPage(state,available){
 const bytes=new TextEncoder().encode(JSON.stringify(state)).length;
 return `<header class="page-heading"><h1>设置</h1></header><section class="settings-section"><h2>学习记录</h2><p>${available?'记录自动保存在当前浏览器，关闭网页后仍可继续。':'当前浏览器未能保存记录，请先导出备份。'}</p><dl class="record-summary"><div><dt>收藏</dt><dd>${state.saved.length}</dd></div><div><dt>稍后学习</dt><dd>${state.later.length}</dd></div><div><dt>笔记</dt><dd>${Object.values(state.notes).filter(Boolean).length}</dd></div><div><dt>记录大小</dt><dd>${(bytes/1024).toFixed(1)} KB</dd></div></dl></section><section class="settings-section"><h2>备份与恢复</h2><p>换设备或浏览器时，先导出 JSON，再到另一端导入。导入会合并记录，保留已有笔记。</p><div class="backup-actions"><button class="button" data-export>导出学习记录</button><label class="button light" for="import-records">导入记录</label><input id="import-records" type="file" accept="application/json,.json" hidden></div><p class="backup-date">上次导出：${state.lastExportedAt?new Date(state.lastExportedAt).toLocaleString('zh-CN'):'尚未导出'}</p><p>目前没有云端同步。清除浏览器数据会移除本地记录，无痕窗口关闭后也不会保留记录。本地开发网址与正式站的记录分别保存。</p></section><section class="settings-section"><h2>历史记录</h2><label class="history-switch"><input type="checkbox" id="history-enabled" ${state.historyEnabled?'checked':''}><span>记录浏览历史</span></label><p>仅记录在 aitube 打开的课程、文章与视频页面，不读取浏览器的其他历史，也不把打开视频视为已学完。</p></section>`;
}
