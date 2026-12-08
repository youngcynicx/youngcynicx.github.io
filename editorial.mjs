export const editorial = {
 zh: {
  cvLink:'下载中文简历（PDF）', focusLine:'具身智能 Agent · AI for Science · 科研自动化', backgroundIntro:'从工业机器人到能源材料，再到双臂湿实验自动化，我持续把实验经验转化为可运行、可验证的工具。', workflow:'项目工作流示意', figureNote:'项目插图为工作流示意，已实现功能见各项目仓库。', shareAlt:'赵宇｜具身智能 Agent、AI for Science 与科研自动化',
  nav:['项目','论文','经历','联系'],
  eyebrow:'RESEARCH PORTFOLIO',
  name:'赵宇 <span>Yu Zhao</span>',
  statement:'为真实实验构建智能体。',
  intro:'以南京工业大学的电池研究为基础，我构建实验室智能体和机器人工作流，致力于让实验中的判断、记录与操作可追溯、可验证。',
  cta:'看代表论文', projectCta:'看实机演示',
  affiliation:'南京工业大学 · 硕士研究生', visit:'新加坡国立大学 · 访问研究生（2025–26）',
  portraitAlt:'赵宇站在露天石墙前的肖像', portraitCaption:'赵宇 / YU ZHAO',
  researchLabel:'02 / PUBLICATIONS', researchTitle:'代表论文',
  researchIntro:'从锌基电池中的界面与电解液问题出发，用材料表征、电化学与全电池实验检验分子设计。',
  esmTitle:'用溴络合剂分子结构设计高能量密度锌–溴液流电池',
  esmSummary:'比较不同烷基链长的吡咯烷鎓溴盐，通过物性、电化学和全电池测试，把络合剂分子结构、溴管理和液流电池性能联系起来。',
  esmCredit:'论文图文摘要 · 作者供图，已清理杂点', otherPapers:'其他代表论文',
  demoTitle:'ChemClaw v0.1 · 双臂实机演示',
  demoSummary:'并排展示工作台和双臂实机的湿实验流程，包括移液、库存更新和试剂消耗记录。',
  demoLink:'打开视频（MP4）',
  harness: {
   label: '具身智能体 04',
   title: 'ChemClaw Harness',
   subtitle: '从实验需求到可执行的湿实验仿真。',
   overview: 'ChemClaw Harness 在双臂湿实验原型的基础上，构建了面向智能体的运行时。接入模型后，研究者可以用自然语言描述实验需求。系统会根据已登记的实验协议、试剂库存、设备能力和工位约束校验请求。',
   execution: '系统随后编译实验协议，安排实验任务，规划工位布局和机械臂运动。验证通过后在 MuJoCo 中执行仿真，并导出全景与俯视视频、带时间戳的执行证据和实验记录。',
   features: [
    '自然语言 → 实验请求',
    '实验协议 / 工位布局 / 运动规划',
    '仿真 → 执行审计 → 证据包'
   ],
   figure: 'chemclaw-harness-flow-zh.svg',
   figureAlt: '五个阶段。1. 用自然语言提出实验需求。2. 智能体运行时解析需求，核对可用能力。3. ChemClaw Harness 编译协议、调度任务、规划工位与运动。4. MuJoCo 执行仿真，同步追踪状态并记录审计数据。5. 导出全景与俯视视频、报告和带时间戳的证据。',
   links: [
    ['查看项目展示', 'https://youngcynicx.github.io/ChemClaw-Showcase/zh/'],
    ['查看系统架构', 'https://youngcynicx.github.io/ChemClaw-Showcase/zh/platform/#architecture'],
    ['观看仿真回放', 'https://youngcynicx.github.io/ChemClaw-Showcase/zh/evidence/CAM-AA4C4CCE39AC4AD3/#run-detail-viewer']
   ]
  },
  aboutLabel:'02 / RESEARCH INTERESTS', projectsLabel:'01 / SELECTED PROJECTS',
  papersGroup:'展开论文机制图 · AEM / JMCA / Joule', projectsGroup:'AI for Science · GitHub 工作流', expand:'打开大图',
  journeyLabel:'03 / BACKGROUND', awardLabel:'SELECTED HONORS', awardTitle:'奖项与荣誉',
  awards:[
   ['2026','研究生国家奖学金（3/105）'],
   ['2025','第十届江苏省科协青年会员（化学化工领域）创新创业大赛一等奖'],
   ['2025','南京工业大学研究生学业特等奖学金'],
   ['2025','材料科学发展大会优秀墙报奖（先进结构及功能复合材料高峰论坛）'],
   ['2024','南京工业大学研究生新生一等奖学金'],
   ['—','第十届“科创江苏”创新创业大赛新材料领域决赛三等奖'],
   ['2023','江苏省大学生足球比赛冠军（团队）']
  ]
 },
 en: {
  cvLink:'Download CV (PDF)', focusLine:'Embodied Agents · AI for Science · Lab Automation', backgroundIntro:'From industrial robotics and energy materials to dual-arm wet-lab automation, I turn experimental experience into tools that can be run and tested.', workflow:'Workflow illustration', figureNote:'Project figures illustrate workflows; see repositories for implemented scope.', shareAlt:'Yu Zhao | Embodied Agents, AI for Science, and Lab Automation',
  nav:['Projects','Publications','Background','Contact'],
  eyebrow:'RESEARCH PORTFOLIO',
  name:'Yu Zhao',
  statement:'Building agents for real experiments.',
  intro:'I build agents and robotic workflows that make lab decisions, records, and operations traceable and verifiable, grounded in hands-on battery research at Nanjing Tech.',
  cta:'Selected publications', projectCta:'Watch the robot demo',
  affiliation:'Graduate researcher · Nanjing Tech University', visit:'Visiting Research Student · National University of Singapore (2025–26)',
  portraitAlt:'Yu Zhao standing by a stone wall outdoors', portraitCaption:'YU ZHAO / PORTRAIT',
  researchLabel:'02 / PUBLICATIONS', researchTitle:'Publications',
  researchIntro:'My work connects molecular design with materials characterization, electrochemistry, and full-cell tests in zinc-based batteries.',
  esmTitle:'Molecular design for high-energy zinc–bromine flow batteries',
  esmSummary:'We compared pyrrolidinium bromide complexing agents with different alkyl chain lengths and used physical-property measurements, electrochemistry, and full-cell tests to connect molecular structure with bromine management and battery performance.',
  esmCredit:'Graphical abstract · supplied by co-author Yu Zhao; cleaned for display', otherPapers:'Other selected publications',
  demoTitle:'ChemClaw v0.1 · Dual-arm robot demo',
  demoSummary:'A side-by-side view of the ChemClaw workbench and dual-arm robot during liquid transfer, inventory updates, and reagent consumption logging.',
  demoLink:'Open video (MP4)',
  harness: {
   label: 'EMBODIED AGENTS 04',
   title: 'ChemClaw Harness',
   subtitle: 'From an experiment request to an executable wet-lab simulation.',
   overview: 'ChemClaw Harness extends the dual-arm wet-lab prototype into an agent-facing runtime. With a model connected, researchers can describe an experiment in natural language. The harness checks the request against registered protocols, inventory, device capabilities, and workspace constraints.',
   execution: 'It plans the protocol, workspace layout, and robot motions, validates the campaign, and runs it in MuJoCo. Each run produces clean simulation videos, timestamped evidence, and experiment records.',
   features: [
    'Natural language → experiment request',
    'Protocol / workspace / motion planning',
    'Simulation → audit → evidence package'
   ],
   figure: 'chemclaw-harness-flow.svg',
   figureAlt: 'Five stages. 1. Experiment Request, a natural-language task. 2. Agent Runtime parses requirements and checks capabilities. 3. ChemClaw Harness compiles the protocol and plans the schedule, workspace, and motions. 4. Simulation Execution runs MuJoCo with state tracking and an execution audit. 5. Artifacts include overview and overhead videos, a report, and timestamped evidence.',
   links: [
    ['Open Showcase', 'https://youngcynicx.github.io/ChemClaw-Showcase/en/'],
    ['Read Architecture', 'https://youngcynicx.github.io/ChemClaw-Showcase/en/platform/#architecture'],
    ['Watch Demo', 'https://youngcynicx.github.io/ChemClaw-Showcase/en/evidence/CAM-AA4C4CCE39AC4AD3/#run-detail-viewer']
   ]
  },
  aboutLabel:'02 / RESEARCH INTERESTS', projectsLabel:'01 / SELECTED PROJECTS',
  papersGroup:'Figures from the papers · AEM / JMCA / Joule', projectsGroup:'AI for Science · GitHub workflows', expand:'Open full-size figure',
  journeyLabel:'03 / BACKGROUND', awardLabel:'SELECTED HONORS', awardTitle:'Awards & honors',
  awards:[
   ['2026','National Scholarship for Graduate Students (3/105)'],
   ['2025','First Prize, 10th Jiangsu Association for Science and Technology Youth Members Innovation and Entrepreneurship Competition (Chemistry and Chemical Engineering)'],
   ['2025','Special Prize Graduate Academic Scholarship, Nanjing Tech University'],
   ['2025','Outstanding Poster Award, Materials Science Development Conference (Forum on Advanced Structural and Functional Composites)'],
   ['2024','First-Class Incoming Graduate Scholarship, Nanjing Tech University'],
   ['—','Third Prize, New Materials Final, 10th “Ke Chuang Jiangsu” Innovation and Entrepreneurship Competition'],
   ['2023','Jiangsu University Football Competition champion (team)']
  ]
 }
}
