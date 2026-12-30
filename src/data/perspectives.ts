import type { Claim } from './types';

export const HISTORIOGRAPHY_CLAIMS: Claim[] = [
  {
    id: 'clm-01',
    topicTitle: '文化大革命爆发的根本动因：理想反修、路线分歧还是高层权力斗争？',
    disputeType: '解释争议',
    statement: '关于毛泽东为何在1966年发动席卷全国的文化大革命，不同研究路径对“意识形态防修理想”“经济建设路线分歧”“最高权力与接班人危机”三者权重存在显著解释差异。',
    context: '事实层面（1962年七千人大会裂痕、中苏论战、四清分歧与《五一六通知》）已高度确凿，争议集中于因果主次解释。',
    internalDiversityNote: '注意：中国大陆学者内部即有党史官方框架派与体制反思派之分；欧美学界亦有强调高层政治的麦克法夸尔派与强调社会结构矛盾的魏昂德、吴一庆派之别，绝不能将任何地区视作单一立场。',
    supportingEvidence: '《建国以来毛泽东文稿》、中苏《九评》、1965年《二十三条》证明反官僚防修理想与路线分歧均真实存在；1965年底倒罗、倒杨及警卫换防则体现高度精密的权力安全考量。',
    counterEvidence: '单一“纯粹权力阴谋论”难以解释为何早已手握绝对权威的毛泽东不采用简单党内撤职而要冒政权瘫痪风险发动亿万群众；单一“纯粹崇高反官僚理想论”则无法回避清洗老战友与制造巨大个人崇拜的铁证。',
    disputeStatus: 'contested',
    positions: [
      {
        category: '中国官方历史评价',
        proponent: '中共十一届六中全会《1981年历史决议》',
        researchTime: '1981年',
        coreThesis: '毛泽东对国内阶级斗争形势及党政状况作出严重脱离实际的错误估计，混淆是非敌我，加之权力过分集中与个人崇拜，错误发动文革并被林彪、江青反革命集团利用。',
        keyEvidence: '1962—1966年党内核心文献、八届十一中全会档案及1980年四千名高干讨论。',
        representativeWorks: '《关于建国以来党的若干历史问题的决议》（1981）',
        supportAndCritique: '彻底否定文革具有重大历史进步性；学界商榷指出其对制度性根源和基层群众动员机制剖析较略。',
        evidenceLimitations: '作为政治总结文件需兼顾政局稳定与历史连续性。',
        currentProgress: '至今为中国官方定性的基础总纲。',
        sourceIds: ['src-003']
      },
      {
        category: '中国大陆学术研究',
        proponent: '王年一、金春明、卜伟华、杨继绳（内部观点多元）',
        researchTime: '1988—2016年',
        coreThesis: '体制内党史学者侧重从“左”倾理论发展史与党内民主破坏剖析；独立史家杨继绳等则进一步从高度集权官僚体制的内在张力解释为何高层发动能迅速引发底层响应。',
        keyEvidence: '中央党史档案、《毛泽东年谱》、大量地方志与当事人访谈。',
        representativeWorks: '王年一《大动乱的年代》、卜伟华《“砸烂旧世界”》、杨继绳《天地翻覆》',
        supportAndCritique: '史料考订极为扎实，推动中文世界文革史研究从政治表态走向档案实证。',
        evidenceLimitations: '部分核心中央档案尚未全面对社会公开。',
        currentProgress: '呈现从高层政治史向地方社会史、微观口述史深入拓展的趋势。',
        sourceIds: ['src-033', 'src-035', 'src-036', 'src-037']
      },
      {
        category: '香港及台湾学术研究',
        proponent: '港中大中国研究服务中心学者、台湾当代史研究者等',
        researchTime: '1970年代—2020年代',
        coreThesis: '早期台湾研究多侧重高层“权力斗争模式”；1990年代后香港中文大学出版的十卷本《中华人民共和国史》与多部专著实现了两岸三地实证档案研究的高水平汇流。',
        keyEvidence: '大陆开放文献、香港馆藏海量文革红卫兵小报与跨地域口述档案。',
        representativeWorks: '《中华人民共和国史》第六、八卷（香港中文大学出版社）',
        supportAndCritique: '打破冷战意识形态隔膜，构建了极高质量的中文档案研究平台。',
        evidenceLimitations: '早期冷战文献因缺少一手内部档案存在推测成分，近年已被新档案修正。',
        currentProgress: '已全面转向严谨实证历史研究。',
        sourceIds: ['src-037', 'src-038', 'src-034']
      },
      {
        category: '欧美历史学者研究',
        proponent: 'Roderick MacFarquhar、Michael Schoenhals、Andrew G. Walder、Yiching Wu',
        researchTime: '1974—2019年',
        coreThesis: '麦克法夸尔强调1956—1966年大跃进灾难引发的高层信任裂痕与毛的革命晚年焦虑；吴一庆、魏昂德则聚焦1966年前的单位制、身份阶层与体制内矛盾如何赋予群众运动自身动能。',
        keyEvidence: '中共公开文献、外交解密档案、2,200余部地方志定量数据库与红卫兵传单。',
        representativeWorks: "The Origins of the Cultural Revolution; Mao's Last Revolution; Agents of Disorder; The Cultural Revolution at the Margins",
        supportAndCritique: '方法论极具启发，成功打通高层政治史与社会学定量实证研究。',
        evidenceLimitations: '部分外部模型需持续接受中国基层地方微观档案的检验。',
        currentProgress: '形成“高层政治—地方结构—普通人经验”三维整合范式。',
        sourceIds: ['src-026', 'src-027', 'src-028', 'src-030']
      },
      {
        category: '当事人回忆',
        proponent: '吴德、徐景贤、王力、陈伯达、李锐等',
        researchTime: '1980年代—2010年代',
        coreThesis: '亲历高层多强调毛泽东绝对权威的决定性作用与各派系在最高意志下的紧张博弈，细节丰富但往往带有各自立场辩护色彩。',
        keyEvidence: '会议亲历见闻、手稿笔记与狱后反思口述。',
        representativeWorks: '《十年风雨纪事》《十年一梦》《王力反思录》',
        supportAndCritique: '填补了官方正式公报背后大量生动决策细节，但绝不可单一采信，须多源交叉印证。',
        evidenceLimitations: '记忆误差与事后自我合理化倾向显著。',
        currentProgress: '正被史学界系统校勘并与年谱档案逐条互证。',
        sourceIds: ['src-066', 'src-067', 'src-068', 'src-070']
      },
      {
        category: '地方历史研究',
        proponent: '金大陆（上海）、何蜀（重庆）、唐少杰（清华）等',
        researchTime: '2000年代—2020年代',
        coreThesis: '反对用北京中南海单一视角覆盖全中国，揭示各地文革发动轨迹深受本地工业结构、军区关系与原有基层社会积怨的强烈塑形。',
        keyEvidence: '市县档案馆卷宗、地方志、本地群众报刊与长期田野访谈。',
        representativeWorks: '《非常与正常》《为毛主席而战》《一叶知秋》',
        supportAndCritique: '极大丰富了文革史的空间厚度，破除了脸谱化叙事。',
        evidenceLimitations: '不同省份地方档案开放程度极不均衡。',
        currentProgress: '成为当代文革史研究最具生命力的前沿方向。',
        sourceIds: ['src-041', 'src-042', 'src-091']
      }
    ],
    sourceIds: ['src-003', 'src-026', 'src-027', 'src-028', 'src-033']
  },
  {
    id: 'clm-02',
    topicTitle: '1971年“九一三事件”：林彪是否长期蓄谋政变并亲自指挥《“571工程”纪要》？',
    disputeType: '事实与解释交织',
    statement: '256号专机燃油耗尽迫降坠毁于温都尔汗是确凿事实，但围绕林彪本人对林立果“联合舰队”政变阴谋的知情程度、1970年庐山会议设国家主席真实动机及9月12日晚出走决策，学界存在鲜明争论。',
    context: '这是文革十年最具戏剧性也因直接当事人全部遇难而留下诸多档案空白的重大历史谜团。',
    internalDiversityNote: '即使在大陆党史与军史研究者内部，对于1970年庐山会议林彪真实意图及“一号命令”性质，近年研究也已大幅超越1971年当年的简单定性。',
    supportingEvidence: '中发〔1972〕4号文件、1981年特别法庭证词（林立果核心成员李伟信供词等）证实林立果小集团确曾策划极端行动。',
    counterEvidence: '吴法宪、邱会作、李作鹏回忆录及林立衡（林豆豆）当夜向警卫部队举报叶群林立果企图“挟持”林彪的记录，提示林彪本人可能长期病弱避政、对部分阴谋细节未必全面掌控。',
    disputeStatus: 'contested',
    positions: [
      {
        category: '中国官方历史评价',
        proponent: '1981年《最高人民法院特别法庭判决书》及官方党史',
        researchTime: '1980—2011年',
        coreThesis: '林彪集团在九大后急于抢班夺权，1970年庐山会议受挫后指使林立果秘密组织“联合舰队”起草《571工程纪要》策划谋害毛泽东，阴谋败露后仓皇叛逃摔死。',
        keyEvidence: '专案审查档案、李伟信等涉案人员供词及山海关机场飞行记录。',
        representativeWorks: '《最高人民法院特别法庭判决书》《中国共产党历史》第二卷',
        supportAndCritique: '确立了国家司法与官方史学的基本框架；部分军史学者对林彪本人直接指挥细节提出补充辨析。',
        evidenceLimitations: '核心三人（林彪、叶群、林立果）均已当场遇难，缺乏林彪本人亲笔手令铁证。',
        currentProgress: '官方定性保持稳定，同时对“一号命令”等具体细节已有更务实军史说明。',
        sourceIds: ['src-007', 'src-008', 'src-039']
      },
      {
        category: '中国大陆学术研究',
        proponent: '王年一、丁凯文、舒云等（观点差异显著）',
        researchTime: '1988—2015年',
        coreThesis: '王年一等审慎考证“一号命令”系防苏战备而非政变预演；部分独立军史研究者进一步指出林彪在1970年庐山会议意在反张春桥而非取代毛泽东，1971年系在毛南巡摊牌后陷入绝境被动出走。',
        keyEvidence: '《建国以来毛泽东文稿》、老将军口述、温都尔汗现场勘查报告。',
        representativeWorks: '王年一《大动乱的年代》、相关林彪事件档案考辨文集',
        supportAndCritique: '有力纠正了“导弹击落”等无稽阴谋论，使讨论回归严谨史料考据。',
        evidenceLimitations: '若干军委核心密档尚未解密。',
        currentProgress: '逐步形成区分“林彪本人政治博弈”与“林立果极端冒进”的分析框架。',
        sourceIds: ['src-036', 'src-071']
      },
      {
        category: '欧美历史学者研究',
        proponent: 'Frederick C. Teiwes & Warren Sun（泰维斯、孙万国）',
        researchTime: '1996年',
        coreThesis: '在《The Tragedy of Lin Biao》中提出“骑虎难下”论：林彪本人因长期病弱并无篡位野心，只是被动响应毛泽东需要登上接班人高位，庐山反张春桥触犯毛的逆鳞后被步步逼入死角。',
        keyEvidence: '系统交叉比对大陆党史文献、高干访谈与军方回忆。',
        representativeWorks: 'The Tragedy of Lin Biao: Riding the Tiger during the Cultural Revolution, 1966–1971',
        supportAndCritique: '在国际学界引发巨大反响，被视作林彪研究重要学术范式；批评者则认为其低估了林彪在1966—1968年主动打击罗瑞卿、贺龙的政治野心。',
        evidenceLimitations: '对北戴河9月12日晚室内具体对话仍依赖间接证言。',
        currentProgress: '与麦克法夸尔观点并列成为国际学界核心对照观点。',
        sourceIds: ['src-047', 'src-026']
      },
      {
        category: '当事人回忆',
        proponent: '吴法宪、邱会作、李作鹏及现场警卫与驻蒙使馆勘查人员',
        researchTime: '1990年代—2011年',
        coreThesis: '黄吴李邱回忆录普遍坚称对林立果政变计划不知情，认为自己系因庐山会议站队得罪张春桥与毛泽东而获罪；驻蒙使馆孙一先等则详实还原坠机现场系缺油迫降失火。',
        keyEvidence: '当事人亲笔回忆录与现场照片记录。',
        representativeWorks: '吴法宪《岁月艰难》、邱会作回忆录、孙一先《在大漠那边》',
        supportAndCritique: '坠机现场勘查极具铁证价值；军方高官的自我辩解则需与法庭卷宗严格对质。',
        evidenceLimitations: '当事人存在明显减轻自身罪责的心理动机。',
        currentProgress: '已广泛纳入海内外综合历史研究比对。',
        sourceIds: ['src-071']
      }
    ],
    sourceIds: ['src-007', 'src-008', 'src-047', 'src-071']
  },
  {
    id: 'clm-03',
    topicTitle: '文革大规模暴力的主要来源：造反派武斗还是国家政权主导的政治清剿？',
    disputeType: '事实与解释交织',
    statement: '传统大众印象常将文革暴力主要归咎于1966年红卫兵和1967年造反派武斗，但基于海量县志的实证社会学研究提出了颠覆性发现。',
    context: '直接关系到如何准确理解文革不同年份（1966 vs 1967 vs 1968—1969）暴力的组织主体与规模分布。',
    internalDiversityNote: '学者们并非否认1966年红八月和1967年热兵器武斗的残酷性，而是通过量化时间线揭示了“政权重建期暴力远超无政府动乱期”的深层结构特征。',
    supportingEvidence: '魏昂德对2,213部县志的统计与苏阳对广西、广东、道县的比较研究均显示：1968—1969年由新建革委会、军管会与武装民兵主导的“清理阶级队伍”与地方清剿占总死亡人数绝大多数。',
    counterEvidence: '部分大城市（如北京红八月、重庆1967年武斗）在特定局部时段内群众自发或派系武斗烈度极高，不可用全国平均趋势淡化城市红卫兵暴力责任。',
    disputeStatus: 'verified',
    positions: [
      {
        category: '欧美历史学者研究',
        proponent: 'Andrew G. Walder（魏昂德）、Yang Su（苏阳）',
        researchTime: '2011—2019年',
        coreThesis: '绝大多数非正常死亡并非发生在国家机器瘫痪的1967年，而是发生在1968—1969年革委会与军管当局重新掌控国家暴力工具并开展“清理阶级队伍”和农村清剿之际。',
        keyEvidence: '逾两千部中国公开出版县市地方志数据库计量统计与广西、道县处遗案例。',
        representativeWorks: 'Agents of Disorder (2019); Collective Killings in Rural China (2011)',
        supportAndCritique: '获得国际社会学与历史学界高度赞誉，彻底刷新了对文革暴力时空分布的认知。',
        evidenceLimitations: '依赖公开出版县志，部分未详载死亡数的县份需统计推断。',
        currentProgress: '成为当代文革暴力研究的主流实证共识。',
        sourceIds: ['src-028', 'src-045']
      },
      {
        category: '中国大陆学术研究',
        proponent: '王友琴、谭合成、杨继绳等',
        researchTime: '1994—2016年',
        coreThesis: '王友琴侧重从个体受难者与北京“红八月”校园暴力切入，揭示最高政治动员与警察放弃执法如何引爆群体暴力；谭合成与广西处遗研究则铁证基层干部与武装民兵是农村屠杀的核心组织者。',
        keyEvidence: '数百位具名受难者寻访档案、1984—1986年道县处遗调查档案。',
        representativeWorks: '《文革受难者》《血的神话》《天地翻覆》',
        supportAndCritique: '将冰冷的统计数字还原为一个个有名有姓的生命个体，兼具实证深度与人文关怀。',
        evidenceLimitations: '个体寻访受限于幸存者高龄化与部分单位档案不公开。',
        currentProgress: '与海外定量研究相互印证，共同拼出完整暴力图谱。',
        sourceIds: ['src-063', 'src-065', 'src-033']
      },
      {
        category: '地方历史研究',
        proponent: '各地地方志编纂委员会与1983—1987年处遗工作组',
        researchTime: '1983—2005年',
        coreThesis: '详实记录各省县极不均衡的暴力格局：广西、内蒙古、湖南零陵、重庆、北京大兴与上海、黑龙江等地在施暴主体与烈度上截然不同。',
        keyEvidence: '《广西通志》《道县志》《内蒙古自治区志》《重庆市志》。',
        representativeWorks: '全国各省区市官修地方志',
        supportAndCritique: '系所有跨区域比较研究最坚实的一手基石。',
        evidenceLimitations: '各省修志尺度不一，部分省志对敏感年份记载过于简略。',
        currentProgress: '仍是验证任何地方暴力论述的首选底本。',
        sourceIds: ['src-062', 'src-063', 'src-100']
      }
    ],
    sourceIds: ['src-028', 'src-045', 'src-062', 'src-063', 'src-065']
  },
  {
    id: 'clm-04',
    topicTitle: '文革十年国民经济的真实表现：濒临崩溃还是曲折增长？',
    disputeType: '事实与解释交织',
    statement: '如何客观评估1966—1976年的经济数据（既有剧烈滑坡与民生困顿，也有原油、化肥、三线铁路与平均预期寿命提升），是当代舆论与经济史学界最具争论的议题之一。',
    context: '极易陷入两种极端误区：一种认为十年“零生产、完全颗粒无收”，另一种则用个别重工指标或导弹卫星企图为文革动乱翻案。',
    internalDiversityNote: '严肃经济史学者无论海内外，均同时承认重工业/基础设施的局部扩张与整体低效率、民生停滞、巨大机会成本这一“结构性悖论”。',
    supportingEvidence: '国家统计局数据显示1967—1968与1976年负增长、职工工资微降、人均居住面积跌至3.6㎡、两亿余农村人口未脱温饱；同期原油、化肥、铁路里程和人均预期寿命确有显著增长。',
    counterEvidence: '用1970年高基建投资账面增速掩盖1967—1968年暴跌和“三个突破”失衡违背经济常识；同样忽视1972—1975年务实领导人（周恩来、邓小平、李先念）及广大职工拼死托底生产亦不符合历史实情。',
    disputeStatus: 'contested',
    positions: [
      {
        category: '中国官方历史评价',
        proponent: '《1981年历史决议》与国家统计局',
        researchTime: '1981—2010年',
        coreThesis: '文革使国民经济遭受巨大损失，但同时指出全党全国广大干部群众抵制极左干扰，粮食、工业、交通、科技和外交仍取得一定进展——“这些成就决不是文化大革命的成果，如果没有文化大革命，我们的事业会取得大得多的成就。”',
        keyEvidence: '《新中国六十年统计资料汇编》、历年财政与工农业产量年鉴。',
        representativeWorks: '《1981年历史决议》《新中国六十年统计资料汇编》',
        supportAndCritique: '准确区分了“动乱年代劳动者的建设成果”与“文革路线本身的破坏作用”。',
        evidenceLimitations: '1967—1969年基层原始统计缺口需注意。',
        currentProgress: '构成评估文革经济的基本理性共识。',
        sourceIds: ['src-003', 'src-024']
      },
      {
        category: '中国大陆学术研究',
        proponent: '董辅礽、武力、陈东林',
        researchTime: '1999—2010年',
        coreThesis: '指出国民经济呈现“两起两落”剧烈震荡与超高积累率（逾31%）挤压居民消费的严重失衡；三线建设虽奠定西部骨架却付出沉重效率代价。',
        keyEvidence: '国家计委档案、行业经济史与国民收入统计。',
        representativeWorks: '《中华人民共和国经济史》《三线建设：备战时期的西部开发》',
        supportAndCritique: '数据详实，清晰算清了建设与损耗两本账。',
        evidenceLimitations: '计划经济固定牌价难以精确折算真实市场福利损失。',
        currentProgress: '持续推进分省与分行业微观经济史核算。',
        sourceIds: ['src-043', 'src-054']
      },
      {
        category: '欧美历史学者研究',
        proponent: 'Barry Naughton（巴里·诺顿）、Frank Dikötter（冯客）',
        researchTime: '2007—2018年',
        coreThesis: '诺顿从国际比较视角指出中国在1966—1976年严重落后于东亚邻国，但同时建立的工业基础与“四三方案”为改革初期提供了一定物质起点；冯客则强调文革秩序松动意外催生了部分农村地下市场化与社队企业自发活力。',
        keyEvidence: '跨国经济增长对照数据、世界银行考察报告与基层农村档案。',
        representativeWorks: "The Chinese Economy; The Cultural Revolution: A People's History",
        supportAndCritique: '国际横向比较极具说服力；学界对冯客高估文革民间“自发市场化”占比存在较多商榷。',
        evidenceLimitations: '对地下黑市与自发包产规模难以进行全口径精准计量。',
        currentProgress: '形成“重工基建局部推进 + 民生消费与全要素生产率长期停滞”的学术共识。',
        sourceIds: ['src-055', 'src-029']
      }
    ],
    sourceIds: ['src-003', 'src-024', 'src-054', 'src-055', 'src-029']
  },
  {
    id: 'clm-05',
    topicTitle: '周恩来在文化大革命中的历史角色：忍辱负重护国本还是悲剧性政治顺从？',
    disputeType: '解释争议',
    statement: '几乎所有史料都同时证实周恩来在文革中的两面行动：一方面拼死维持国家行政、保护文物和部分老干部并打开中美外交，另一方面又在刘少奇等专案和政治表态上顺从毛泽东。史学界对这两面的历史权衡存在深层争议。',
    context: '这是中文世界情感张力最强、也最考验历史共情与批判理性平衡的人物研究课题。',
    internalDiversityNote: '国内外学者并非简单的“全盘歌颂”或“全盘否定”，而是围绕“在极端高度集权结构下，周恩来当时是否存在更佳可行选择”展开深刻的历史假设与道德伦理讨论。',
    supportingEvidence: '保护故宫、两弹一星、陈毅/宋庆龄等保护名单、四三方案、乒乓外交与尼克松访华均为确凿史实；在刘少奇专案审查报告上的严厉批语及部分迎合表态亦为档案所载。',
    counterEvidence: '忽略极端结构性约束而苛责周恩来为何不公开反毛，有失历史情境感；反之刻意抹去其在专案审查中的违心妥协，亦不符合客观信史原则。',
    disputeStatus: 'contested',
    positions: [
      {
        category: '中国官方历史评价',
        proponent: '《1981年历史决议》与中央文献研究室《周恩来年谱》',
        researchTime: '1981—1997年',
        coreThesis: '充分肯定周恩来顾全大局、任劳任怨，在极其困难的处境中勉力维系国家运转、减少损失并保护大批干部；同时坦承他在当时条件下也说了违心的话、做了违心的事。',
        keyEvidence: '中央档案馆周恩来逐日工作日志、电报批示与外事档案。',
        representativeWorks: '《周恩来年谱（1949—1976）》',
        supportAndCritique: '还原了周恩来每日工作十余小时苦撑国计民生的惊人辛劳，为公众广泛共鸣。',
        evidenceLimitations: '对高层专案签字等敏感细节着墨相对克制。',
        currentProgress: '作为研究周恩来晚年行程的最基础编年蓝本。',
        sourceIds: ['src-003', 'src-049']
      },
      {
        category: '香港及台湾学术研究',
        proponent: '高文谦等旅外前文献研究者',
        researchTime: '2003年',
        coreThesis: '在《晚年周恩来》中深刻剖析毛、周之间复杂的君臣式权力依附与猜忌，认为周恩来以“保持晚节、不与毛决裂”为最高政治底线，虽然保全了总理之位与国家机器，却也在道义上付出了参与部分冤案的沉重悲剧代价。',
        keyEvidence: '原中央文献研究室周恩来生平研究积累及公开党史文献对照。',
        representativeWorks: '高文谦：《晚年周恩来》（2003）',
        supportAndCritique: '打破脸谱化圣人叙事，引发海内外对周恩来悲剧人格的深度探讨；部分大陆党史专家则批评其个别心理揣测超出直接档案证据。',
        evidenceLimitations: '部分高层私下谈话缺少第三方原始录音档案佐证。',
        currentProgress: '与《周恩来年谱》构成海内外研读周恩来晚年的重要对照双文本。',
        sourceIds: ['src-049']
      },
      {
        category: '欧美历史学者研究',
        proponent: 'Roderick MacFarquhar、Frederick C. Teiwes & Warren Sun',
        researchTime: '2006—2007年',
        coreThesis: '从政治结构现实主义视角指出：一旦周恩来与毛泽东公开决裂（如同刘少奇或谭震林），将立刻被撤换并由张春桥或林彪集团全面接管国务院，国家崩溃程度必将远超实际，周的悲剧恰恰折射了无制衡体制下温和务实派的绝境。',
        keyEvidence: 'FRUS外交解密记录及1972—1976年政治局会议考证。',
        representativeWorks: "Mao's Last Revolution; The End of the Maoist Era",
        supportAndCritique: '在历史同情与结构批判之间取得了极高学术平衡。',
        evidenceLimitations: '结构决定论视野下对个体道德选择空间的估量存在不同见解。',
        currentProgress: '为国际主流学界普遍接受的平衡分析视角。',
        sourceIds: ['src-026', 'src-048']
      }
    ],
    sourceIds: ['src-003', 'src-026', 'src-048', 'src-049']
  },
  {
    id: 'clm-06',
    topicTitle: '文革与1978年改革开放的历史关联：彻底决裂还是意外催生条件？',
    disputeType: '解释争议',
    statement: '改革开放无疑在政治路线与意识形态上是对文革的彻底否定与拨乱反正，但学界也探讨文革造成的信仰幻灭、官僚体系松动与外交破冰是否在客观上构成了1978年历史转折的催化剂。',
    context: '必须严格区分“文革主观破坏灾难”与“灾难触底反弹激发出全民改革共识”之间的历史辩证关系。',
    internalDiversityNote: '没有任何严肃主流学者主张“没有文革就没有改革开放的功劳”，争论焦点在于灾难如何倒逼体制与社会心理转向。',
    supportingEvidence: '1978年老干部切身经历冤狱痛定思痛拥护法治、数百万下乡知青亲见农村极度贫困痛感必须改革、1971—1972年中美中日破冰打开外部大门，均构成了1978年转折的现实前提。',
    counterEvidence: '文革耽误了整整十年现代化建设与人才教育，使1978年的中国站在极低起点上；若1962—1965年务实调整路线未被打断，中国本无需付出百万生命与十年浩劫的惨烈代价即可迈向现代化。',
    disputeStatus: 'contested',
    positions: [
      {
        category: '中国官方历史评价',
        proponent: '《1981年历史决议》与邓小平改革论述',
        researchTime: '1981—1992年',
        coreThesis: '改革开放是对文革错误的彻底否定与拨乱反正；邓小平曾深刻指出，正是因为亲历了“文化大革命”这样一场大灾难，全党全国人民才痛定思痛，下定了不可逆转的改革开放决心。',
        keyEvidence: '《邓小平文选》、十一届三中全会公报与《1981年历史决议》。',
        representativeWorks: '《1981年历史决议》《邓小平年谱》',
        supportAndCritique: '准确界定了“反面教员倒逼觉醒”与“路线彻底决裂”的关系。',
        evidenceLimitations: '侧重高层与全党共识层面。',
        currentProgress: '至今为理解1978年历史转折的主流逻辑。',
        sourceIds: ['src-003', 'src-057', 'src-095']
      },
      {
        category: '欧美历史学者研究',
        proponent: 'Frank Dikötter（冯客）、Barry Naughton（巴里·诺顿）',
        researchTime: '2007—2016年',
        coreThesis: '冯客认为文革摧毁了僵化计划控制并引发民众对极左意识形态彻底幻灭，自下而上催生农村黑市与包产冲动；诺顿则强调真正决定改革成功的是1978年后自上而下的制度开放与渐进市场化设计，而非文革混乱本身。',
        keyEvidence: '农村基层档案与1978—1985年经济改革绩效数据。',
        representativeWorks: "The Cultural Revolution: A People's History; The Chinese Economy",
        supportAndCritique: '推动学界同时关注“自下而上社会求生动力”与“自上而下顶层拨乱反正”的双重力量。',
        evidenceLimitations: '过度强调文革“意外促成市场化”易产生被误读为淡化灾难的风险，学界对此保持高度警惕。',
        currentProgress: '主流共识明确反对任何将文革浪漫化为“改革功臣”的谬论。',
        sourceIds: ['src-029', 'src-055']
      }
    ],
    sourceIds: ['src-003', 'src-029', 'src-055', 'src-057', 'src-095']
  }
];
