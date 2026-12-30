import type { EconomyTheme, EconomyYearRecord } from './types';

// 数据严格依据中华人民共和国国家统计局《新中国六十年统计资料汇编》（中国统计出版社，2010年）
// 及历年《中国统计年鉴》可比口径公开历史序列；注明1967—1969年基层统计机构遭撤销导致原始统计存在估算修补。
export const ECONOMY_SERIES: EconomyYearRecord[] = [
  { year: 1952, periodTag: '1950s参考', gdpGrowthPct: null, grainMillionTons: 163.92, steelMillionTons: 1.35, fiscalRevenueBillionYuan: 17.39, note: '国民经济恢复完成基准年，一五计划前夕。' },
  { year: 1957, periodTag: '1950s参考', gdpGrowthPct: 5.1, grainMillionTons: 195.05, steelMillionTons: 5.35, fiscalRevenueBillionYuan: 30.32, note: '“一五”计划超额完成，重工业奠基。' },
  { year: 1962, periodTag: '1960s初调整', gdpGrowthPct: -5.6, grainMillionTons: 160.00, steelMillionTons: 6.67, fiscalRevenueBillionYuan: 31.36, note: '三年困难时期尾声，实行八字方针大调整。' },
  { year: 1965, periodTag: '1960s初调整', gdpGrowthPct: 17.0, grainMillionTons: 194.53, steelMillionTons: 12.23, fiscalRevenueBillionYuan: 47.33, note: '经济调整胜利完成，国民经济全面恢复（文革前夜基准）。' },
  { year: 1966, periodTag: '文革时期', gdpGrowthPct: 10.7, grainMillionTons: 214.00, steelMillionTons: 15.32, fiscalRevenueBillionYuan: 55.87, note: '上半年延续调整惯性，下半年动乱尚未完全冲击工业全年产出。' },
  { year: 1967, periodTag: '文革时期', gdpGrowthPct: -5.7, grainMillionTons: 217.82, steelMillionTons: 10.29, fiscalRevenueBillionYuan: 41.94, note: '全国夺权、武斗与铁路中断致钢产量暴跌三分之一，GDP深度负增长。' },
  { year: 1968, periodTag: '文革时期', gdpGrowthPct: -4.1, grainMillionTons: 209.06, steelMillionTons: 9.04, fiscalRevenueBillionYuan: 36.13, note: '武斗与清队持续冲击，钢产量跌回1958年水平，国家财政收入较1966年萎缩逾三成。' },
  { year: 1969, periodTag: '文革时期', gdpGrowthPct: 16.9, grainMillionTons: 210.97, steelMillionTons: 13.33, fiscalRevenueBillionYuan: 52.68, note: '革委会与军管恢复基本秩序，在连续两年低谷基数上出现恢复性反弹。' },
  { year: 1970, periodTag: '文革时期', gdpGrowthPct: 19.3, grainMillionTons: 239.96, steelMillionTons: 17.79, fiscalRevenueBillionYuan: 66.29, note: '三线建设战备投资暴增与“五小工业”扩张推动高账面增速，引发“三个突破”失衡。' },
  { year: 1971, periodTag: '文革时期', gdpGrowthPct: 7.0, grainMillionTons: 250.14, steelMillionTons: 21.32, fiscalRevenueBillionYuan: 74.47, note: '基建过热延续，粮钢产量创当时新高，但高积累严重挤压居民消费与住房。' },
  { year: 1972, periodTag: '文革时期', gdpGrowthPct: 3.8, grainMillionTons: 240.48, steelMillionTons: 23.38, fiscalRevenueBillionYuan: 76.66, note: '周恩来压缩基建纠偏“三个突破”，自然灾害致粮食略减；同年启动“四三方案”。' },
  { year: 1973, periodTag: '文革时期', gdpGrowthPct: 7.9, grainMillionTons: 264.94, steelMillionTons: 25.22, fiscalRevenueBillionYuan: 80.97, note: '经济整顿见效，粮钢与财政收入稳步回升。' },
  { year: 1974, periodTag: '文革时期', gdpGrowthPct: 2.3, grainMillionTons: 275.27, steelMillionTons: 21.12, fiscalRevenueBillionYuan: 78.31, note: '“批林批孔”再次扰乱铁路与工矿，钢产量猛跌410万吨，财政出现下滑。' },
  { year: 1975, periodTag: '文革时期', gdpGrowthPct: 8.7, grainMillionTons: 284.52, steelMillionTons: 23.90, fiscalRevenueBillionYuan: 81.56, note: '邓小平全面整顿打通铁路与工业，国民经济迅速强劲复苏。' },
  { year: 1976, periodTag: '文革时期', gdpGrowthPct: -1.6, grainMillionTons: 286.31, steelMillionTons: 20.46, fiscalRevenueBillionYuan: 77.66, note: '反击右倾翻案风叠加唐山特大地震，经济再陷负增长，财政与钢产量大幅下挫。' },
  { year: 1978, periodTag: '改革开放初', gdpGrowthPct: 11.7, grainMillionTons: 304.77, steelMillionTons: 31.78, fiscalRevenueBillionYuan: 113.23, note: '拨乱反正与恢复秩序推动经济恢复，十一届三中全会开启改革开放。' },
  { year: 1980, periodTag: '改革开放初', gdpGrowthPct: 7.8, grainMillionTons: 320.56, steelMillionTons: 37.12, fiscalRevenueBillionYuan: 115.99, note: '家庭联产承包责任制初见成效，消费品与轻工业加速补齐。' }
];

export const ECONOMY_THEMES: EconomyTheme[] = [
  {
    id: 'eco-01',
    title: '经济增长与“两起两落”波动曲线',
    summary: '文革十年并非单纯直线崩溃，而是在政治动乱冲击与务实干将托底拉锯中呈现剧烈“两起两落”波动与严重结构失衡。',
    analysis: '据国家统计局可比口径核算，1967—1968年因夺权武斗连续深度负增长（-5.7%、-4.1%）；1969—1973年在军管、三线战备投入与周恩来调整下回升；1974年受“批林批孔”拖累滑至2.3%；1975年邓小平整顿反弹至8.7%；1976年批邓与唐山地震再跌至-1.6%。同期日本与东亚“四小龙”正经历两位数高速起飞，中国痛失关键现代化赶超窗口。',
    statisticalCaveat: '1967—1969年国家统计局一度被撤销合并，原始基层数据残缺；现行GDP序列为1980年代后按SNA核算体系依据物质产品平衡表（MPS）回溯估算所得。',
    sourceIds: ['src-024', 'src-054', 'src-055']
  },
  {
    id: 'eco-02',
    title: '工业生产与高积累低效率重工业化',
    summary: '石油、化肥、三线军工与“五小工业”账面产值扩张，但投资回报率、产品质量与企业管理严重恶化。',
    analysis: '文革期间大庆、胜利、大港油田推动原油产量从1965年1,131万吨猛增至1976年8,716万吨，成为当时中国财政与外汇最核心支柱。但整体工业管理规章被当作“管卡压”废除，每百元积累新增国民收入由“一五”时期的32元骤降至“四五”时期的16元，大量国企亏损严重。',
    statisticalCaveat: '计划经济工业产值按不变价格“总产值”重复计算中间品，且不扣减库存积压废品，故账面工业增速显著高估实际有效财富创造。',
    sourceIds: ['src-024', 'src-054', 'src-055']
  },
  {
    id: 'eco-03',
    title: '农业生产与人均口粮长期停滞',
    summary: '全国粮食总产量在化肥、水利与良种推进下缓慢上升，但因同期人口激增逾两亿，人均粮食占有量十年几无实质改善。',
    analysis: '全国粮食总产由1965年1.945亿吨增至1976年2.863亿吨（年均增约3.6%），得益于冬修农田水利、化肥增施与杂交稻等良种推广；然而全国总人口同期由7.25亿暴增至9.37亿，1976年全国人均粮食仅306公斤（勉强持平1957年水平），且棉油糖长期紧缺，农村仍有逾两亿人口处于贫困温饱线以下。',
    statisticalCaveat: '历史农业统计存在部分县社为迎合“学大寨”达标而虚报高产的局部水分，1978年后国家统计局对部分省份历史数据作了复核订正。',
    sourceIds: ['src-024', 'src-054']
  },
  {
    id: 'eco-04',
    title: '国家财政与国民收入损失估量',
    summary: '1967—1968年与1974—1976年财政两度受创，国家建设资金因停产、武斗和盲目三线建设蒙受巨额损失。',
    analysis: '1967—1968年国家财政收入骤降约200亿元，1974—1976年再现连续赤字。前国务院副总理李先念在1977年底全国计划会议上曾内部估算文革十年国民收入损失约5,000亿元（约相当于建国三十年全部基本建设投资总额的八成），该数字后被多部党史与经济史专著引述作为宏观机会成本量级参考。',
    statisticalCaveat: '“5,000亿元损失”系高层综合估算口径（包含停产直接损失、低效投资浪费与潜在增长机会成本），非精确会计审计明细账。',
    sourceIds: ['src-054', 'src-039']
  },
  {
    id: 'eco-05',
    title: '居民收入、物价与物资供应',
    summary: '高积累低消费模式下物价行政冻结，城镇平均工资微降、住房极度拥挤，全面依赖票证配给维持基本温饱。',
    analysis: '全民所有制职工年均货币工资从1965年652元降至1976年605元，奖金与计件被当作“物质刺激”取消；全社会零售物价指数名义涨幅微乎其微，但实际表现为排长队、限量凭票供应与轻工日用品（肥皂、火柴、布匹、家具）普遍短缺。',
    statisticalCaveat: '冻结牌价掩盖了隐性短缺成本，不能将低名义通胀率等同于居民生活富裕。',
    sourceIds: ['src-024', 'src-105', 'src-054']
  },
  {
    id: 'eco-06',
    title: '计划经济体制与行政性放权乱象',
    summary: '1970年“四五”期间仓促把2,600余家中央直属大企业下放地方，引发“一放就乱、一收就死”的严重体制震荡。',
    analysis: '在缺乏市场价格信号与企业独立法人约束条件下，文革式地方分权导致各省盲目追求“独立工业体系”，大办高耗能低质量“五小工业”，造成能源与原材料大面积紧缺及职工人数、工资、商品粮“三个突破”。',
    statisticalCaveat: '可参考董辅礽主编《中华人民共和国经济史》对1970—1972年行政放权的详细档案剖析。',
    sourceIds: ['src-054', 'src-055']
  },
  {
    id: 'eco-07',
    title: '人民公社体制与农村生产力束缚',
    summary: '“三级所有、队为基础”与大寨平均主义工分制压抑了农民劳动主动性，而部分偏远地区私下探索的社队企业与包产到组埋下改革微芽。',
    analysis: '“割资本主义尾巴”压制自留地与农贸集市，使农民长期困于单一粮食种植；但与此同时，1970年代初在江南苏南与部分城市郊区，为服务农业机械化兴起的社队小工厂（后演变为乡镇企业）悄然积累了工业经验。',
    statisticalCaveat: '农村各地差异显著，苏南珠三角社队企业发展程度远非中西部贫困公社可比。',
    sourceIds: ['src-054', 'src-055', 'src-029']
  },
  {
    id: 'eco-08',
    title: '对外贸易与“四三方案”引进突破',
    summary: '从1967—1970年的极度封闭低谷，借助1971—1972年外交破冰与大庆原油出口，实现了“四三方案”成套西方现代工业引进。',
    analysis: '1966—1970年全国进出口总额徘徊在40—46亿美元低位；1972年后伴随中美解冻与中日建交，进出口总额跃升至1975年的147.5亿美元，并投入逾43亿美元引进26套大型化肥、化纤、石化与武钢一米七轧机设备，为1970年代末缓解穿衣吃饭难题发挥了关键作用。',
    statisticalCaveat: '受1973—1974年全球石油危机与西方通胀影响，美元名义贸易额增速高于实物量增速。',
    sourceIds: ['src-024', 'src-055', 'src-038']
  },
  {
    id: 'eco-09',
    title: '交通运输与铁路建设',
    summary: '铁路在大串联与派系武斗中屡陷堵塞，却又在铁道兵艰苦奋战下建成成昆、贵昆、湘黔、襄渝等西部大动脉。',
    analysis: '1966—1976年全国铁路营业里程由约3.64万公里增至约4.63万公里，打通了西南大三线交通瓶颈；但运输管理屡遭派性冲击，1974年徐州郑州大堵塞与1975年万里铁腕整顿生动体现了政治干预对现代交通网的直接破坏力。',
    statisticalCaveat: '铁路里程与货运量统计见于《新中国六十年统计资料汇编》交通专章。',
    sourceIds: ['src-024', 'src-043', 'src-060']
  },
  {
    id: 'eco-10',
    title: '三线建设与国防工业',
    summary: '以备战为核心在中西部十三个省区投入逾两千亿元，建成完整战略后方与重工骨架，但效率与民生机会成本极为高昂。',
    analysis: '详见专题研究《三线建设与战备体制》。客观评估需同时看到攀枝花、二汽、航天核基地及西部铁路的长远战略价值，以及选址偏僻、长期亏损与挤压城镇民生的沉重代价。',
    statisticalCaveat: '三线投资占比统计源自国家计委与陈东林《三线建设》档案整理。',
    sourceIds: ['src-043', 'src-055']
  },
  {
    id: 'eco-11',
    title: '科技发展、医疗卫生与教育体系的经济长期影响',
    summary: '国防尖端与个别应用突破难以抵消十年大学停招、基础科研停摆与人才断代对中国长期人力资本的沉重透支。',
    analysis: '氢弹、卫星、核潜艇、青蒿素、杂交水稻与农村赤脚医生防疫是特定隔离保护或群众动员下的宝贵成果；但正规高等教育停摆十年、企业总工程师制度被废与知识分子遭打压，使中国与欧美日的技术代差在1966—1976年间显著拉大，直到1978年改革开放引入外资技术与恢复高考才开始艰难追赶。',
    statisticalCaveat: '国际比较可见巴里·诺顿《The Chinese Economy》与世界银行1983年首份中国经济考察报告。',
    sourceIds: ['src-055', 'src-088', 'src-089', 'src-090']
  }
];
