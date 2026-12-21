const DIMENSIONS=['拖延认知感知','拖延情绪感知','拖延行为感知','拖延环境诱因感知'];
const OPTIONS=['非常不符合','比较不符合','不确定','比较符合','非常符合'];
const GUIDE='请根据自己当下的实际感受和学习体验，逐题选择最符合自身情况的选项。共60题，所有题目都需作答；答案没有对错，请独立、如实填写。结果仅用于了解自己的学业拖延感知，不作为诊断或鉴定依据。';
const BANDS=[
 {max:106,label:'相对较低',detail:'你的总分处于本组样本的较低区间，说明你对多数拖延描述的认同程度相对较低。',advice:'保持现有的学习节奏，并留意哪些任务仍容易被推迟。'},
 {max:155,label:'中等偏低',detail:'你的总分位于本组样本第25至第50百分位区间。部分拖延体验可能已经出现。',advice:'挑选一项最常推迟的任务，提前写下具体的开始时间和第一步。'},
 {max:210,label:'中等偏高',detail:'你的总分位于本组样本第50至第75百分位区间，拖延体验相对更明显。',advice:'把任务拆成可在15分钟内开始的小步骤，并为学习安排固定时段。'},
 {max:300,label:'相对较高',detail:'你的总分高于本组样本第75百分位界值，拖延体验在本样本中相对较强。',advice:'先处理最紧迫的一项任务，减少手机等干扰；若持续影响学习与情绪，可向学校心理咨询或辅导资源求助。'}
];
function calculate(answers){
 if(!Array.isArray(answers)||answers.length!==60||answers.some(v=>!Number.isInteger(v)||v<1||v>5))throw new Error('请完成全部60题');
 const dimensions=DIMENSIONS.map((name,i)=>({name,score:answers.slice(i*15,(i+1)*15).reduce((a,b)=>a+b,0),max:75}));
 const total=dimensions.reduce((a,d)=>a+d.score,0);
 const band=BANDS.find(b=>total<=b.max);
 const z=(total-162.60)/64.04;
 return {total,average:(total/60).toFixed(2),dimensions,band,z:z.toFixed(2),t:(50+10*z).toFixed(2)};
}
module.exports={DIMENSIONS,OPTIONS,GUIDE,BANDS,calculate};
