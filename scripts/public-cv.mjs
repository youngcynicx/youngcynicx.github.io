import { writeFile } from 'node:fs/promises';
import { profile } from '../content.mjs';
import { editorial } from '../editorial.mjs';
const root=process.argv[2] || '/tmp';
const data={
 zh:{
  lang:'zh-CN', name:'赵宇', labels:['实习与工程项目','教育经历','代表论文与专利','奖项与荣誉','核心能力'],
  projects:[
   ['武汉大学机器人学院 · 科研实习','2026','参与 ChemClaw 双臂系统实机集成，联调取放样品瓶、开合盖与移液。归档 9 次实机运行，其中 7 次完成全流程，保留逐步日志和中止记录。规划 MuJoCo 双臂场景与顶视视觉，用于样品架摆放和运动验证。'],
   ['ChemClaw · 实验室智能体工作台','2026 至今','将手写笔记 OCR 与原始证据、样品历史关联，供工作台和 Agent 读取同一记录。6 张合成笔记形成 72 条事件，在 10 个任务节点核对两端记录一致。另为 ChemClaw-Lab 构建 150 条独立库存评测用例。'],
   ['Auto-DFT / Auto-Modeling','2026','封装 ORCA 计算和结合能分析；使用 CadQuery 构建参数化 CAD，支持几何校验与 STEP/STL 导出。'],
   ['锌溴液流电池研发','研究项目','搭建泵送、密封及电化学测试平台；代表配方实现 225 次循环，库仑效率 97.5%，能量效率 86%。'],
  ],
  education:[['南京工业大学 · 材料与化工硕士','2024.09 – 2027.06（预计）'],['新加坡国立大学 · 访问研究生（植入式柔性薄膜电池与水凝胶）','2025.08 – 2026.02'],['南京工业大学 · 新能源材料与器件学士','2022.09 – 2024.06'],['南京信息职业技术学院 · 工业机器人技术专科','2019.09 – 2022.06']],
  papers:['锌溴液流电池溴络合剂结构优化 · 共同第一作者','锌碘电池正极碳载体筛选','水系电池材料评价','锌金属电池混合电解液','熔融锌调控氧空位与水系锌碘电池'],
  patent:'授权专利 ZL202511113163.5 · 含铅废水处理',
  skills:'双臂任务编排与实机联调 · Agent 工具调用与执行追溯 · Python、SQLite、HTTP API、Git · ORCA、CadQuery',
 },
 en:{
  lang:'en', name:'Yu Zhao', labels:['Engineering & research experience','Education','Selected publications & patent','Selected honors','Skills'],
  projects:[
   ['School of Robotics, Wuhan University · Research Intern','2026','Contributed to ChemClaw dual-arm integration for vial handling, capping, and pipetting. Archived nine physical runs, seven of which completed the full workflow, retaining step logs and abort records. Planned a MuJoCo scene and overhead vision for rack placement and motion verification.'],
   ['ChemClaw · Laboratory agent workbench','2026–present','Linked handwritten notebook OCR to source evidence and sample histories for the workbench and agent readers. Six synthetic notebook images yielded 72 events; the two views were checked for consistency at ten task boundaries. Also built a separate 150-case inventory benchmark for ChemClaw-Lab.'],
   ['Auto-DFT / Auto-Modeling','2026','Automated ORCA calculations and binding-energy analysis; built parametric CAD with CadQuery, geometry validation and STEP/STL export.'],
   ['Zinc–bromine flow battery research','Research project','Built a pumping, sealing, and electrochemical test platform. A representative formulation ran for 225 cycles with 97.5% coulombic efficiency and 86% energy efficiency.'],
  ],
  education:[['Nanjing Tech University · MSc, Materials Nanjing Tech University · MSc, Materials and Chemical Engineering Chemical Engineering','Sep 2024 – Jun 2027 (expected)'],['National University of Singapore · Visiting Research Student','Aug 2025 – Feb 2026'],['Nanjing Tech University · BEng, New Energy Materials & Devices','Sep 2022 – Jun 2024'],['Nanjing Vocational College of IT · Diploma, Industrial Robotics','Sep 2019 – Jun 2022']],
  papers:['Complexing-agent design for zinc–bromine flow batteries · Co-first author','Carbon-host screening for Zn–I₂ cathodes','Material evaluation in aqueous batteries','Hybrid electrolytes for zinc metal batteries','Molten-zinc engineering of oxygen vacancies'],
  patent:'Granted patent ZL202511113163.5 · Treatment of lead-containing wastewater',
  skills:'Dual-arm integration · Agent tooling and traceability · Python, SQLite, HTTP APIs, Git · ORCA, CadQuery',
 }
};
for(const [k,c] of Object.entries(data)){
 const a=editorial[k];
 const heading=(i)=>`<h2>${c.labels[i]}</h2>`;
 const honors=[0,1,2,3,4,5].map(i=>a.awards[i]).map(([year,label])=>`<li>${year==='—'?'':year+' · '}${label}</li>`).join('');
 const html=`<!doctype html><html lang="${c.lang}"><meta charset="utf-8"><title>${c.name} | CV</title><style>
 @page{size:A4;margin:13mm 15mm}*{box-sizing:border-box}body{margin:0;color:#142822;font:10.75pt/1.38 "Noto Sans CJK SC","DejaVu Sans",sans-serif}h1,h2,h3,p,ul{margin:0}header{border-bottom:2px solid #235b47;padding-bottom:9px}h1{font:700 31pt/1.15 "Noto Sans CJK SC","DejaVu Sans",sans-serif;letter-spacing:0}html[lang=en] body{font:10.1pt/1.32 "DejaVu Sans","Noto Sans CJK SC",sans-serif}html[lang=en] h2{margin-top:9px}html[lang=en] h1{font-family:Georgia,"DejaVu Serif",serif}.subtitle{margin:4px 0;font-weight:700;color:#235b47}.links{font-size:9pt}a{color:#235b47;text-underline-offset:2px}h2{color:#235b47;border-bottom:1px solid #a8b7ab;font-size:11pt;margin:12px 0 4px;padding-bottom:2px}.item{display:flex;justify-content:space-between;gap:12px;align-items:baseline}h3{font-size:10.6pt}.date{white-space:nowrap;font-size:8.6pt;color:#4d6257}.project{margin-bottom:5px}.project p{margin-top:1px}.compact{list-style:none;padding:0}.compact li{margin:1px 0}.compact a:first-child{font-weight:600}
 </style><header><h1>${c.name}</h1><p class="subtitle">${a.focusLine}</p><p class="links"><a href="mailto:${profile.email}">${profile.email}</a> · <a href="${profile.origin}/${k==='en'?'en/':''}">youngcynicx.github.io</a> · <a href="${profile.github}">GitHub / youngcynicx</a></p></header>
 ${heading(0)}${c.projects.map(([name,date,body])=>`<div class="project"><div class="item"><h3>${name}</h3><span class="date">${date}</span></div><p>${body}</p></div>`).join('')}
 ${heading(1)}${c.education.map(([name,date])=>`<div class="item"><span>${name}</span><span class="date">${date}</span></div>`).join('')}
 ${heading(2)}<ul class="compact">${profile.publications.map((p,i)=>`<li><a href="https://doi.org/${p.doi}">${p.journal}</a> (${p.year}) · ${c.papers[i]}</li>`).join('')}<li><a href="https://patents.google.com/patent/CN120589851B/">${c.patent}</a></li></ul>
 ${heading(3)}<ul class="compact">${honors}</ul>${heading(4)}<p>${c.skills}</p></html>`;
 await writeFile(`${root}/yu-zhao-cv-${k}.html`,html);
}
