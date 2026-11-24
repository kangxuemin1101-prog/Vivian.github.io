/**
 * Vivian 的个人网站数据。
 * 基于 OSWebsite（MIT）定制。所有内容均为真实经历与项目。
 */
export const SITE = {
  brand: '康雪敏',
  shortName: 'Vivian',
  role: '市场运营 · AI 应用实践者',
  tagline: '把工科的较真，和市场的敏感，装进同一个人。',
  subline: 'Engineer at heart, marketer by craft.',
  intro: '2026 年毕业于大连海洋大学建筑环境与能源应用工程，现居上海做市场运营。做过高校市场和酒店业务运营，带过 5 人研究项目；平时喜欢用 AI 工具做产品、写代码、搭应用，相信好工具应该让人更自由。',
  email: '',
  links: [
    { label: 'GitHub', url: 'https://github.com/kangxuemin1101-prog', icon: 'github' }
  ],
  highlights: [
    { label: '私域引流', value: '1000+' },
    { label: '新生覆盖率', value: '80%' },
    { label: '单场活动参与', value: '300+' }
  ],
  timeline: [
    { date: '2022 — 2026', title: '大连海洋大学 · 建筑环境与能源应用工程', copy: '本科，班长；国家励志奖学金、叶圣陶杯全国一等奖。' },
    { date: '2024 — 2025', title: '污泥能源化技术研究 · 项目负责人', copy: '带 5 人团队做 300+ 组数据实验，论文发表于《城乡建设》，获省级二等奖。' },
    { date: '2026.01 — 04', title: '雪山之巅 · 业务运营', copy: '酒店业务：每天处理 70+ 工单，每周约 5 家酒店产品上架。' },
    { date: '2026.06 — 现在', title: '高顿教育 · 市场运营', copy: '上海财经大学校园市场：内容运营引流私域 1000+，新生覆盖率 80%，单场活动 300+ 人。' }
  ],
  projects: [
    { id: 'contextflow', name: 'ContextFlow', kind: '开源工具', tag: 'AI × 应用', subtitle: 'Coze 上的 AI 陪伴应用', description: '用 Coze 做的 AI 应用实践：产品定位、提示词工程、NPC 交互、多轮对话、多模态语音、词汇记忆和游戏化。', symbol: '✳', tone: 'mint', link: 'https://github.com/kangxuemin1101-prog' },
    { id: 'sludge', name: '污泥能源化研究', kind: '商业实践', tag: 'Research', subtitle: '5 人团队的省级获奖项目', description: '污泥能源化技术研究项目负责人：300+ 组数据实验，Python 优化计算，论文发表于《城乡建设》，获省级二等奖。', symbol: '◎', tone: 'blue', link: 'https://github.com/kangxuemin1101-prog' },
    { id: 'campus', name: '高校市场运营', kind: '商业实践', tag: 'Marketing', subtitle: '上财校园市场从 0 到 1', description: '高顿教育上海财经大学校园市场：小红书 / 抖音 / 视频号内容运营，引流私域 1000+，新生覆盖率 80%，单场活动 300+ 人。', symbol: '◈', tone: 'violet', link: 'https://github.com/kangxuemin1101-prog' },
    { id: 'hotel-ops', name: '酒店业务运营', kind: '商业实践', tag: 'Operations', subtitle: '每天 70+ 工单的履约中枢', description: '雪山之巅酒店业务运营：供应商洽谈、每周约 5 家酒店产品上架、订单价格核对与履约跟进。', symbol: '◐', tone: 'orange', link: 'https://github.com/kangxuemin1101-prog' },
    { id: 'mountain-novel', name: '《山不留人》', kind: '创作', tag: 'Novel', subtitle: '现代奇幻 × 姐弟恋小说', description: '正在连载的现代奇幻小说：23 岁的职场人沈聿，与失忆的百年山神沈岑。供奉他的代价，是以记忆为香火。', symbol: '⛰', tone: 'gold', link: 'https://github.com/kangxuemin1101-prog' },
    { id: 'os-website', name: '我的个人网站', kind: '开源工具', tag: 'Open Source', subtitle: '能当电脑用的个人主页', description: '基于 OSWebsite 搭建的个人网站：访客可以打开窗口、浏览作品、记笔记、看任务板，像操作一台电脑一样探索我的世界。', symbol: '✳', tone: 'pink', link: 'https://github.com/kangxuemin1101-prog' }
  ],
  notesSeed: '# 欢迎来到我的小宇宙\n\n这是一个可以随手记的便签，只保存在你自己的浏览器里，不会发送到服务器。\n\n- [ ] 写下一个好点子\n- [ ] 做出第一个可用版本\n- [ ] 分享给世界',
  tasksSeed: [
    { id: 't1', title: '数据分析作品集：酒店运营分析', lane: 'todo' },
    { id: 't2', title: '雅思备考：听力口语每天开口', lane: 'doing' },
    { id: 't3', title: '个人网站上线', lane: 'done' }
  ]
};
export const THEMES = [
  { id:'nebula', name:'Nebula', cn:'深空星云', preview:'linear-gradient(135deg,#0a1829,#1a5276 46%,#7454aa)' },
  { id:'alpine', name:'Alpine', cn:'冰川晨光', preview:'linear-gradient(135deg,#b7eff0,#9db2e0 52%,#f3d4da)' },
  { id:'atelier', name:'Atelier', cn:'黑白艺廊', preview:'linear-gradient(135deg,#030303,#4a4a4a 50%,#a4a4a4)' },
  { id:'solstice', name:'Solstice', cn:'琥珀日落', preview:'linear-gradient(135deg,#301d29,#b75954 51%,#efb47b)' },
  { id:'circuit', name:'Circuit', cn:'赛博终端', preview:'linear-gradient(135deg,#010f16,#096754 50%,#94fbcd)' }
];
export const DEVICES = [
  {id:'mac', name:'macOS', short:'Mac', icon:'monitor', width:1120, height:700, type:'desktop'},
  {id:'windows', name:'Windows', short:'Win', icon:'monitor', width:1120, height:700, type:'desktop'},
  {id:'ipad', name:'iPadOS', short:'iPad', icon:'tablet', width:900, height:660, type:'tablet'},
  {id:'ios', name:'iOS', short:'iPhone', icon:'smartphone', width:390, height:820, type:'phone'},
  {id:'android', name:'Android', short:'Android', icon:'smartphone', width:390, height:820, type:'phone'}
];
export const APPS = [
 {id:'about',name:'关于我',english:'Identity',icon:'user',color:'sky',description:'故事与履历',inDock:true},
 {id:'projects',name:'项目展厅',english:'Projects',icon:'grid',color:'purple',description:'开源与产品',inDock:true},
 {id:'files',name:'文件管理',english:'Files',icon:'folder',color:'blue',description:'目录式浏览',inDock:true},
 {id:'gallery',name:'灵感画廊',english:'Gallery',icon:'image',color:'rose',description:'视觉作品集',inDock:true},
 {id:'notes',name:'灵感笔记',english:'Notes',icon:'note',color:'yellow',description:'本地自动保存',inDock:true},
 {id:'tasks',name:'任务看板',english:'Tasks',icon:'check',color:'mint',description:'拖动任务流转',inDock:true},
 {id:'terminal',name:'终端',english:'Terminal',icon:'terminal',color:'slate',description:'探索式命令行',inDock:true},
 {id:'browser',name:'网络导航',english:'Web',icon:'globe',color:'teal',description:'网站与链接',inDock:false},
 {id:'analytics',name:'数据实验室',english:'Analytics',icon:'chart',color:'orange',description:'真实工作数据',inDock:false},
 {id:'contact',name:'联系我',english:'Contact',icon:'mail',color:'indigo',description:'社交与合作',inDock:false},
 {id:'settings',name:'系统设置',english:'Settings',icon:'settings',color:'steel',description:'个性化外观',inDock:true}
];
