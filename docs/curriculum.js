// Learning topics, not mutually exclusive scientific disciplines.
export const curriculum = [
 {name:'数学基础',description:'线性代数、高等数学与离散数学，按需要补齐。',children:[{name:'线性代数'},{name:'高等数学'},{name:'离散数学'}]},
 {name:'计算机基础',description:'工具、编程与程序设计。',children:[{name:'编程入门'},{name:'工具与环境'},{name:'程序设计'}]},
 {name:'计算机进阶',description:'数据结构、体系结构、系统与网络。',children:[{name:'数据结构与算法'},{name:'计算机组成'},{name:'计算机系统'},{name:'计算机网络'}]},
 {name:'AI',description:'人工智能、机器学习与深度学习，再进入生成模型和应用。',children:[{name:'人工智能入门'},{name:'机器学习'},{name:'深度学习'},{name:'深度生成模型',children:[{name:'大语言模型'},{name:'图像与视频生成'}]},{name:'视觉与多模态'},{name:'强化学习'},{name:'具身智能'},{name:'机器学习系统'},{name:'AI 应用',children:[{name:'智能体与工具'},{name:'模型评估'}]},{name:'可解释性'}]}
];
export function flatten(nodes=curriculum,depth=0,ancestors=[]){return nodes.flatMap(n=>[{name:n.name,depth,ancestors,leaf:!n.children},...(n.children?flatten(n.children,depth+1,[...ancestors,n.name]):[])]);}
export const allTopics=[...flatten(),{name:'学习方法',depth:0,ancestors:[],leaf:true}];
export const topicOrder=allTopics.filter(n=>n.leaf).map(n=>n.name);
export function findTopic(name,nodes=curriculum){for(const n of nodes){if(n.name===name)return n;const child=n.children&&findTopic(name,n.children);if(child)return child;}return null;}
export function topicPath(topic){topic=canonicalTopic(topic);const node=allTopics.find(n=>n.name===topic);return node?[...node.ancestors,node.name]:[topic];}
export function topicMatches(resource,topic){topic=canonicalTopic(topic);return topic==='全部'||[resource.topic,...(resource.topics||[])].some(t=>topicPath(t).includes(topic));}
export function areaFor(topic){return topicPath(topic)[0];}
export function canonicalTopic(topic){return ({'生成模型':'图像与视频生成','生成式 AI':'深度生成模型','AI 基础':'深度学习','AI 系统工程':'机器学习系统','计算机视觉':'视觉与多模态','机器人':'具身智能','AI 与机器学习':'AI'})[topic]||topic;}
const topicsById={
 linear:'线性代数',calculus:'高等数学','calculus-multi':'高等数学',
 cs50p:'编程入门',missing:'工具与环境',cs61a:'程序设计',
 cs61b:'数据结构与算法',algorithms:'数据结构与算法',cs61c:'计算机组成',nand:'计算机组成',csapp:'计算机系统',cs144:'计算机网络',
 cs50ai:'人工智能入门','bitter-lesson':'人工智能入门',cs229:'机器学习',zero:'深度学习',backprop:'深度学习',recipe:'深度学习',lstm:'深度学习','neural-intuition':'深度学习',fsdl:'机器学习系统',
 transformer:'大语言模型',gpt2:'大语言模型',attention:'大语言模型',cs336:'大语言模型','hf-llm':'大语言模型','llm-agents':'智能体与工具',
 'mit-diffusion':'图像与视频生成','stable-diffusion':'图像与视频生成','diffusion-explained':'图像与视频生成',ddpm:'图像与视频生成',dit:'图像与视频生成',
 cs231n:'视觉与多模态',resnet:'视觉与多模态',alexnet:'视觉与多模态',clip:'视觉与多模态',
 cs285:'强化学习','whynot-jiayi':'强化学习','whynot-danfei':'具身智能',openvla:'具身智能','pi0-intro':'具身智能','xiaojun-saining':'具身智能','world-models':'具身智能',readpaper:'学习方法'
};
const starter=new Set(['cs50p','missing','linear','calculus','nand','readpaper','bitter-lesson','neural-intuition']);
const foundation=new Set(['cs61a','cs61b','cs61c','calculus-multi','algorithms','csapp','zero','cs50ai','backprop','recipe','transformer','gpt2','lstm','hf-llm','stable-diffusion','neural-intuition']);
export function organiseResources(resources){for(const r of resources){
 r.topic=topicsById[r.id]||canonicalTopic(r.topic);r.area=areaFor(r.topic);
 r.stage=starter.has(r.id)?'starter':foundation.has(r.id)?'foundation':r.stage||'advanced';
 r.topics=(r.topics||[]).map(canonicalTopic);r.keywords=[...new Set([...(r.keywords||[]),...(r.area==='AI'?['AI','人工智能']:[])])];
 r.format ||= r.type==='course'?'公开课程':r.type==='blog'?'技术解读':r.type==='paper'?'研究论文':'研究者访谈';
 r.related ||= [];r.lessons ||= [];r.links ||= [];
 }
}
