import type { LearningStage } from './types';

export const LEARNING_STAGES: LearningStage[] = [
  {
    stage: 1,
    title: '第一阶段：建立1949—1966年历史背景认知',
    subtitle: '理解文革为何不是“天外飞来”，梳理建国后十七年的制度与路线伏笔',
    objectives: [
      '掌握1949年后政治体制建立、土改阶级成分划分与全面计划经济改造如何重塑社会结构。',
      '理解反右运动、大跃进、三年困难时期、庐山会议与七千人大会如何一步步撕裂最高层互信。',
      '辨析中苏论战、“继续革命”理论、四清《二十三条》与《海瑞罢官》批判之间的递进因果链。'
    ],
    requiredRoutes: [
      { label: '模块一：历史背景与起源（20专题）', path: '/background' },
      { label: '背景专题：七千人大会与高层裂痕', path: '/background/bg-11' },
      { label: '背景专题：《海瑞罢官》批判与《二月提纲》', path: '/background/bg-18' }
    ],
    relatedEventIds: ['evt-001', 'evt-002'],
    relatedPersonIds: ['per-001', 'per-002', 'per-013', 'per-042'],
    sourceIds: ['src-027', 'src-039', 'src-097', 'src-099'],
    recommendedBooks: [
      'Roderick MacFarquhar, The Origins of the Cultural Revolution (Vols. 1–3)',
      '中共中央党史研究室：《中国共产党历史》第二卷（1949—1978）',
      '张素华：《变局：七千人大会始末》'
    ],
    researchPrompt: '试从“制度缺乏纠错机制”“1959—1962年大跃进后遗症”与“中苏防修焦虑”三个角度，用自己的语言写下1966年文革爆发的深层背景笔记。'
  },
  {
    stage: 2,
    title: '第二阶段：掌握1966—1976年十年完整时间线',
    subtitle: '建立清晰的编年骨架，区分“狂飙动乱期”“军管清队期”“九一三转折期”与“晚年博弈期”',
    objectives: [
      '能够准确划分文革十年的四大阶段：1966—1968（发动、夺权与武斗）、1968—1971（革委会、清队、九大与林彪事件）、1972—1974（外交破冰、批林批孔）、1975—1976（全面整顿、四五运动与终结）。',
      '学会利用时间线筛选器按年份、地区与事件类型交叉追踪历史演变。'
    ],
    requiredRoutes: [
      { label: '模块二：1966—1976完整交互时间线', path: '/timeline' },
      { label: '概念词典：核心政治术语速查', path: '/glossary' }
    ],
    relatedEventIds: ['evt-001', 'evt-007', 'evt-016', 'evt-028', 'evt-047', 'evt-062', 'evt-080', 'evt-099'],
    relatedPersonIds: ['per-001', 'per-003', 'per-004', 'per-005'],
    sourceIds: ['src-026', 'src-032', 'src-035'],
    recommendedBooks: [
      '席宣、金春明：《“文化大革命”简史》',
      "Roderick MacFarquhar & Michael Schoenhals, Mao's Last Revolution"
    ],
    researchPrompt: '挑选1966、1968、1971、1975、1976五个年份，各记录一件你认为最具转折意义的事件并比较它们在时间线上的因果衔接。'
  },
  {
    stage: 3,
    title: '第三阶段：透视核心历史人物与时代关系网',
    subtitle: '避免脸谱化标签，在具体历史年份坐标中理解84位人物的抉择与命运',
    objectives: [
      '系统了解最高决策层、中央文革派、军方集团、老帅与务实干部、红卫兵五大领袖、知识界大师与民间思想先驱八类人物群像。',
      '学会使用关系图谱按年份筛选，理解同一对人物在不同年份（如毛与林1966—1970 vs 1970—1971）关系的剧烈反转。'
    ],
    requiredRoutes: [
      { label: '模块三：84位历史人物数据库', path: '/people' },
      { label: '模块十四：带时间坐标的历史关系图谱', path: '/graph' }
    ],
    relatedEventIds: ['evt-006', 'evt-022', 'evt-043', 'evt-062', 'evt-099'],
    relatedPersonIds: ['per-001', 'per-002', 'per-003', 'per-004', 'per-005', 'per-006', 'per-017', 'per-035', 'per-036'],
    sourceIds: ['src-049', 'src-056', 'src-057', 'src-059'],
    recommendedBooks: [
      '中共中央文献研究室：《毛泽东年谱》《周恩来年谱》《邓小平年谱》',
      '王友琴：《文革受难者》'
    ],
    researchPrompt: '对比一位高层人物（如周恩来或叶剑英）与一位底层思想先驱（如遇罗克或张志新）在极端政治环境中的不同处境与道德选择。'
  },
  {
    stage: 4,
    title: '第四阶段：深读重大事件多章节专题研究',
    subtitle: '走出几百字百科梗概，深入《五一六通知》、一月风暴、七二〇事件、清队、九一三与四五运动机理',
    objectives: [
      '精读至少5篇以上深度专题长文，把握事件从酝酿、发酵、失控到转折的完整链条。',
      '理解为什么“政权初建期（1968—1969清队）”的非正常死亡反超“武斗动乱期（1967）”。'
    ],
    requiredRoutes: [
      { label: '模块四：30个重大事件深度专题库', path: '/topics' },
      { label: '专题：清理阶级队伍（1968—1969）', path: '/topics/top-14' },
      { label: '专题：九一三事件与林彪集团覆灭', path: '/topics/top-19' }
    ],
    relatedEventIds: ['evt-016', 'evt-028', 'evt-038', 'evt-062', 'evt-091'],
    relatedPersonIds: ['per-001', 'per-004', 'per-007', 'per-049'],
    sourceIds: ['src-028', 'src-036', 'src-037', 'src-038'],
    recommendedBooks: [
      '卜伟华：《“砸烂旧世界”：文化大革命的动乱与浩劫（1966—1968）》',
      '史云、李丹慧：《难以继续的“继续革命”（1972—1976）》',
      'Andrew G. Walder, Agents of Disorder'
    ],
    researchPrompt: '在个人工作台使用“事件对照”功能，比较1967年“上海一月风暴”与1976年“天安门四五运动”在群众参与动机与历史结果上的根本差异。'
  },
  {
    stage: 5,
    title: '第五阶段：下沉地方历史、政治迫害案件与普通人生活史',
    subtitle: '打破“北京中心视角”，看见31个省区市的悬殊差异与亿万普通人的柴米油盐和苦难',
    objectives: [
      '通过全国历史地图对比上海、重庆、广西、内蒙古、湖南、云南、北京等地的不同地方政治生态。',
      '学习严谨的受难统计口径辨析方法，警惕未经核实的夸张数字，尊重历史受害者。',
      '体验16类普通人群体的生活史与“十年生活史”历史重构场景。'
    ],
    requiredRoutes: [
      { label: '模块五：全国31省市历史事件地图', path: '/map' },
      { label: '模块六：政治迫害与历史案件档案库', path: '/cases' },
      { label: '模块七：普通人的生活史与十年生活模式', path: '/daily-life' }
    ],
    relatedEventIds: ['evt-012', 'evt-032', 'evt-033', 'evt-040', 'evt-041', 'evt-045'],
    relatedPersonIds: ['per-038', 'per-039', 'per-068', 'per-069'],
    sourceIds: ['src-042', 'src-045', 'src-061', 'src-062', 'src-063'],
    recommendedBooks: [
      '金大陆：《非常与正常：上海“文革”时期的社会生活》',
      'Yang Su, Collective Killings in Rural China during the Cultural Revolution',
      '季羡林：《牛棚杂忆》 / 杨绛：《干校六记》'
    ],
    researchPrompt: '任选两个省份（如上海与广西，或黑龙江与重庆），对比它们在1967—1969年暴力烈度、派系格局与普通人日常生活上的显著差异。'
  },
  {
    stage: 6,
    title: '第六阶段：辨析经济、文化、教育、科技与军事外交的多维现实',
    subtitle: '学会用数据与档案打破非黑即白的简单标签，理解“破坏”与“艰难维持”并存的复杂十年',
    objectives: [
      '读懂1966—1976年国家统计局真实经济曲线（两起两落、高积累低消费与三线建设）。',
      '辨析样板戏、破四旧、文物抢救、高考停考、工农兵学员与赤脚医生的复杂功过。',
      '理解1969年中苏珍宝岛危机如何促成1971—1972年中美破冰、重返联合国与中日建交。'
    ],
    requiredRoutes: [
      { label: '模块八：经济与工业发展数据图谱', path: '/economy' },
      { label: '模块九：文化、艺术与教育专题', path: '/culture' },
      { label: '模块十：军队与外交时间线', path: '/military-diplomacy' }
    ],
    relatedEventIds: ['evt-027', 'evt-046', 'evt-053', 'evt-056', 'evt-064', 'evt-068', 'evt-069', 'evt-070'],
    relatedPersonIds: ['per-003', 'per-063', 'per-064', 'per-081', 'per-082'],
    sourceIds: ['src-024', 'src-043', 'src-052', 'src-055', 'src-086', 'src-089', 'src-090'],
    recommendedBooks: [
      '董辅礽主编：《中华人民共和国经济史》',
      'Barry Naughton, The Chinese Economy',
      '沈志华主编：《中苏关系史纲》'
    ],
    researchPrompt: '结合“两弹一星成功与赵九章、姚桐斌遇难并存”及“三线建设的战略布局与民生挤压”，阐述为什么历史研究必须拒绝用个别成就掩盖整体灾难。'
  },
  {
    stage: 7,
    title: '第七阶段：研读原始史料与建立史料批判意识',
    subtitle: '区分一手官方公文、报刊宣传、当事人回忆录、地方志与学术专著的不同可信度',
    objectives: [
      '熟悉《五一六通知》《十六条》《九大报告》《571纪要》《上海公报》《1981年历史决议》等核心文献的基本背景。',
      '掌握史料批判基本方法：识别报刊宣传夸张、回忆录自我辩护与不同统计口径的差异。',
      '尝试在原始史料馆中录入或整理自己阅读的合法书目笔记与标签。'
    ],
    requiredRoutes: [
      { label: '模块十一：105条原始史料与参考书目库', path: '/sources' },
      { label: '模块十五：历史影像与文献视觉档案', path: '/gallery' }
    ],
    relatedEventIds: ['evt-001', 'evt-007', 'evt-067', 'evt-105'],
    relatedPersonIds: ['per-057', 'per-058', 'per-026'],
    sourceIds: ['src-001', 'src-002', 'src-003', 'src-066', 'src-067', 'src-068'],
    recommendedBooks: [
      '《建国以来毛泽东文稿》（第十一至十三册）',
      '吴德口述：《十年风雨纪事》与徐景贤：《十年一梦》（对照阅读）'
    ],
    researchPrompt: '对比《陈再道回忆录》与《王力反思录》在武汉“七二〇事件”上的表述立场，写下你的史料辨伪心得。'
  },
  {
    stage: 8,
    title: '第八阶段：比较国内外多元史学观点与前沿争论',
    subtitle: '区分“事实争议”与“解释争议”，拒绝未经证实的阴谋论，培养独立史学判断力',
    objectives: [
      '系统比对官方历史评价、中国大陆学术研究、港台研究、欧美学界、当事人回忆与地方史六大维度的核心论点与内部多样性。',
      '针对文革动因、林彪事件、暴力分布、经济评价与周恩来角色五大议题，学会同时检视支持证据与证据局限。'
    ],
    requiredRoutes: [
      { label: '模块十二：国内外研究观点对照系统', path: '/perspectives' }
    ],
    relatedEventIds: ['evt-055', 'evt-062', 'evt-080'],
    relatedPersonIds: ['per-001', 'per-003', 'per-004'],
    sourceIds: ['src-026', 'src-028', 'src-029', 'src-030', 'src-033', 'src-047'],
    recommendedBooks: [
      '杨继绳：《天地翻覆：中国文化大革命历史》',
      'Yiching Wu, The Cultural Revolution at the Margins',
      'Frederick C. Teiwes & Warren Sun, The Tragedy of Lin Biao'
    ],
    researchPrompt: '就“文化大革命爆发的根本动因”或“九一三事件解释”任选一题，梳理至少三种不同史学解释的共同事实基线与核心分歧点。'
  },
  {
    stage: 9,
    title: '第九阶段：追踪1976年之后的历史影响与制度反思',
    subtitle: '看清拨乱反正、平反冤案、改革开放如何重塑现代中国，分析十三个领域的长期历史遗产',
    objectives: [
      '梳理1976年10月粉碎“四人帮”至1981年《历史决议》五年间的关键转折。',
      '学会严格区分文化大革命对政治、法治、经济、教育、社会信任与家庭结构的“直接影响”“间接影响”与“存在争议的因果解释”。'
    ],
    requiredRoutes: [
      { label: '模块十七：1976年后的历史影响与长期反思', path: '/aftermath' },
      { label: '专题：1981年历史决议', path: '/topics/top-28' }
    ],
    relatedEventIds: ['evt-099', 'evt-100', 'evt-101', 'evt-102', 'evt-103', 'evt-104', 'evt-105'],
    relatedPersonIds: ['per-005', 'per-054', 'per-018', 'per-020', 'per-067'],
    sourceIds: ['src-003', 'src-074', 'src-095', 'src-096', 'src-102'],
    recommendedBooks: [
      '巴金：《随想录》',
      '韦君宜：《思痛录》',
      '程中原、夏杏珍：《历史转折的前奏》'
    ],
    researchPrompt: '结合1982年宪法增写“公民人格尊严不受侵犯”与废除领导职务终身制等制度变迁，总结十年文革留给现代中国法治建设的最核心教训。'
  },
  {
    stage: 10,
    title: '第十阶段：整合个人研究工作台，形成独立历史研究报告',
    subtitle: '从被动阅读迈向主动治史，汇总收藏、笔记、史料摘录与事件对照，导出完整研究报告',
    objectives: [
      '在个人研究工作台中按专题整理收藏夹、人物事件笔记与参考文献清单。',
      '运用“历史事件对照”工具完成至少一组跨年份或跨地区比较分析。',
      '导出个人 Markdown 研究报告与 JSON 数据备份，完成本阶段系统学习闭环。'
    ],
    requiredRoutes: [
      { label: '模块十九：个人研究工作台与报告导出', path: '/workbench' },
      { label: '模块十八：全站中文全文检索', path: '/search' }
    ],
    relatedEventIds: ['evt-001', 'evt-062', 'evt-105'],
    relatedPersonIds: ['per-001', 'per-005', 'per-067'],
    sourceIds: ['src-003', 'src-026', 'src-033'],
    recommendedBooks: [
      '根据你选定的细分研究课题（如地方史、教育史、经济史或知青史），在模块十一参考书目库中导出定制研读书单。'
    ],
    researchPrompt: '拟定一个你最关注的具体微观或中观研究题目（例如“1968—1977年某省教育与知青命运研究”），汇总前九阶段笔记，在工作台导出你的个人历史研究报告！'
  }
];
