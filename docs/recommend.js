export const goalOptions=[
 ['foundations','计算机基础','掌握工具与程序设计'],['core','计算机核心课程','数据结构、系统与网络'],['math','数学基础','线性代数与微积分'],
 ['language','语言模型','理解、使用与训练 LLM'],['generation','图像与视频生成','扩散模型与生成建模'],['embodied','具身智能','感知、行动与世界模型']
];
export const skillOptions=[
 ['python','能独立写 Python 小程序'],['tools','会用终端与 Git'],['abstraction','理解递归、抽象与程序组织'],['data','学过数据结构与基本算法'],['linear','理解矩阵、向量空间与投影'],['calculus','掌握求导、积分与偏导数'],['deep','训练过神经网络，熟悉 PyTorch']
];
export const timeOptions=[['light','每周 3–5 小时'],['regular','每周 6–10 小时'],['intensive','每周 10 小时以上']];
export const styleOptions=[['balanced','课程 + 练习'],['visual','先读图解，再看课程'],['project','先做小任务，再补概念']];
export function validateProfile(p){
 if(!p||!goalOptions.some(x=>x[0]===p.goal))return null;
 return {goal:p.goal,skills:[...new Set((Array.isArray(p.skills)?p.skills:[]).filter(s=>skillOptions.some(x=>x[0]===s)))],weekly:timeOptions.some(x=>x[0]===p.weekly)?p.weekly:'regular',style:styleOptions.some(x=>x[0]===p.style)?p.style:'balanced'};
}
export function recommend(input){
 const p=validateProfile(input);if(!p)return null;
 const knows=s=>p.skills.includes(s),stages=[],gaps=[];
 const add=(title,note,ids)=>{if(ids.length)stages.push({title,note,ids});};
 const need=(skill,label)=>{if(!knows(skill))gaps.push(label);return !knows(skill);};
 const ai=['language','generation','embodied'].includes(p.goal);
 if(p.goal!=='math'){
  const prep=[];if(need('python','Python 编程'))prep.push('cs50p');if(need('tools','终端与 Git'))prep.push('missing');
  add('准备：编程与工具','Python 入门作为主课；Shell 与 Git 穿插练习。',prep);
 }
 if(p.goal==='foundations'||p.goal==='core'){
  if(need('abstraction','程序抽象与递归'))add('程序设计','完成 CS61A 的 Lab 与项目，再进入数据结构。',['cs61a']);
  if(p.goal==='core'||knows('abstraction')){
   if(!knows('data'))add('数据结构','CS61B 侧重实现与项目，算法分析可以后续补充。',['cs61b']);
   if(p.goal==='core'){
    add('体系结构与系统','先跟 CS61C 学 C、机器指令与内存，再用 CSAPP 深入系统编程；重叠章节可按理解跳过。',['cs61c','csapp']);
    add('网络协议与实现','先确认 C++ 和系统编程基础，再做 CS144 的检查点。',['cs144']);
   }
  }
 }
 if(p.goal==='math'||ai){
  const math=[];if(need('linear','线性代数'))math.push('linear');if(need('calculus','微积分'))math.push('calculus','calculus-multi');
  add('数学基础',p.goal==='math'?'先选一门主修课，另一门留到下一阶段。':'微积分先完成求导基础，多变量内容在需要梯度与概率推导时补充；数学可与代码练习并行。',math);
 }
 if(ai){
  if(need('deep','神经网络与 PyTorch'))add('神经网络基础','完成 micrograd 和一个小模型训练，再进入方向课程。',p.style==='visual'?['neural-intuition','zero','backprop']:['zero','backprop']);
  add('阅读：方法与研究判断','The Bitter Lesson 提供方法选择的视角；把作者论点与具体任务中的证据分开。',['bitter-lesson']);
  if(p.goal==='language'){
   add('语言模型实践','图解建立结构直觉，Hugging Face 用于运行与微调模型。',['transformer','hf-llm']);
   add('从零实现语言模型','熟练使用 PyTorch 后再进 CS336；带着实现问题读 Transformer 论文。',['cs336','attention']);
  }else if(p.goal==='generation'){
   add('图像生成入门','从图解进入流匹配与扩散课程，先完成小规模实验。',['stable-diffusion','mit-diffusion']);
   add('论文与实现','先读 DDPM 的问题和流程，再比较 DiT 的模型结构。',['ddpm','dit']);
  }else{
   add('感知与决策','CLIP 帮助理解图文表示；CS285 用于补强化学习，课程与视觉课无需同时全修。',['clip','cs285']);
   add('动作与世界模型','先理解预测、控制与动作输出的区别，再选一个方法深入。',['world-models','openvla','pi0-intro']);
   add('访谈：研究问题与分歧','按导读中的章节选听，不把长访谈当作必修视频。',['xiaojun-saining','whynot-danfei']);
  }
 }
 const reviewOnly=!stages.length;
 if(reviewOnly){if(p.goal==='math')add('检验数学基础','你勾选了线代与微积分。先用两门课的习题检查薄弱点，再选择需要复习的章节。',['linear','calculus-multi']);else add('检验程序设计基础','你已勾选计算机基础。用 CS61A 的综合项目检查理解，完成后可转向计算机核心课程或 AI。',['cs61a']);}
 const seen=new Set();for(const s of stages)s.ids=s.ids.filter(id=>{if(seen.has(id))return false;seen.add(id);return true;});
 const weekly={light:['一次学习新内容（约 60–90 分钟）','两次练习或代码复现（各约 60 分钟）','暂不同时开启第二门主课'],regular:['两次学习新内容（各约 90 分钟）','两次练习、调试或读论文（各约 90 分钟）','周末用小任务检查理解，再决定是否推进'],intensive:['一门主课配合三到四次练习','完成当前作业后，再加一篇关联阅读','每周留出一次复盘与补先修知识的时间']}[p.weekly];
 return {profile:p,title:goalOptions.find(x=>x[0]===p.goal)[1],gaps,stages,weekly,
  first:stages[0].ids[0],summary:reviewOnly?(p.goal==='math'?'以习题检查为起点，按薄弱项复习。':'你已具备基础知识，以综合项目检查理解，再选择下一方向。'):gaps.length?`先补 ${gaps.slice(0,3).join('、')}${gaps.length>3?'等先修知识':''}，再进入目标方向。`:'从目标方向开始，已掌握的基础内容不重复列为必修。',
  styleNote:{balanced:'每学完一节就做对应练习；以能独立完成任务作为前进依据。',visual:'有配套图解时先读图解，随后回到课程与代码中验证。',project:'先尝试资源页的自测任务，记下卡住的概念，再学习相应章节。'}[p.style]};
}
