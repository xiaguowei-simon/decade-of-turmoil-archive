import type { Person } from './types';

export const PEOPLE_CORE: Person[] = [
  {
    id: 'per-001',
    name: '毛泽东',
    birthYear: 1893,
    deathYear: 1976,
    identity: '中国共产党中央委员会主席、中央军委主席、文化大革命的发动者与最高决策者',
    category: 'top-leadership',
    roles: ['中共中央主席（1945—1976）', '中央军委主席（1954—1976）', '中华人民共和国主席（1954—1959）'],
    summary: '中华人民共和国主要缔造者，出于防止“修正主义”与官僚蜕变的深层焦虑，于1966年亲自发动并主导长达十年的文化大革命，直至1976年9月9日逝世。',
    preCrBio: '领导中共取得新民主主义革命胜利并建立中华人民共和国；1956年后逐步转向激进社会改造，经历反右、大跃进、三年困难时期及中苏分裂，在1962年七千人大会与1964年四清运动后与一线领导层产生根本分歧。',
    duringCrBio: '亲自审定《五一六通知》《十六条》，撰写《炮打司令部》，八次接见红卫兵；在1967年支持夺权后又因武斗失控实施军管收缩；1970—1971年与接班人林彪决裂；1972年后主导中美破冰外交，但在内政上反复摇摆于依赖周恩来、邓小平治国与防范否定文革之间，1975年底发动反击右倾翻案风并最终选定华国锋接班。',
    keyEventIds: ['evt-001', 'evt-006', 'evt-008', 'evt-047', 'evt-055', 'evt-062', 'evt-068', 'evt-097'],
    politicalStanceChanges: '1966—1967年力主“天下大乱”、冲击党政科层；1968年后转向工宣队与军管重建秩序；1971年九一三后健康与信心重挫，外交转向高度务实“联美抗苏”，内政则坚决捍卫文革“七分成绩、三分错误”评价底线。',
    relations: [
      { targetId: 'per-002', targetName: '刘少奇', relationType: 'conflict', period: '1962—1969', startYear: 1962, endYear: 1969, description: '由长期革命搭档与原定接班人演变为路线决裂，1966年发动文革将其彻底打倒。', evidenceType: 'fact', sourceIds: ['src-015', 'src-026'] },
      { targetId: 'per-004', targetName: '林彪', relationType: 'alliance', period: '1966—1970', startYear: 1966, endYear: 1970, description: '文革前中期倚重其军权与个人崇拜造势，九大确立为法定接班人。', evidenceType: 'fact', sourceIds: ['src-005', 'src-026'] },
      { targetId: 'per-004', targetName: '林彪', relationType: 'conflict', period: '1970—1971', startYear: 1970, endYear: 1971, description: '1970年庐山会议后互信彻底崩塌，最终酿成九一三事件。', evidenceType: 'fact', sourceIds: ['src-047', 'src-026'] },
      { targetId: 'per-003', targetName: '周恩来', relationType: 'hierarchy', period: '1966—1976', startYear: 1966, endYear: 1976, description: '既高度依赖周恩来维系国家运转与外交突破，又在1972—1974年对其“右倾”多次敲打批判。', evidenceType: 'fact', sourceIds: ['src-049', 'src-038'] },
      { targetId: 'per-006', targetName: '江青', relationType: 'kinship', period: '1938—1976', startYear: 1938, endYear: 1976, description: '夫妻关系；文革中倚重其充当先锋，晚年屡次批评其结成“四人帮”并拒绝交权予她。', evidenceType: 'fact', sourceIds: ['src-026', 'src-056'] }
    ],
    persecutionExperience: '作为最高领导人未受政治迫害，但晚年受九一三事件重创并饱受渐冻症与心肺疾病折磨。',
    subsequentFate: '1976年9月9日在北京逝世，终年82岁；遗体安放于天安门广场毛主席纪念堂。',
    evaluations: [
      { perspective: '中国官方《1981年历史决议》', content: '认定毛泽东是伟大的马克思主义者和无产阶级革命家，功绩是第一位的、错误是第二位的，同时明确指出其对文化大革命这场严重灾难负有主要领导责任。', sourceId: 'src-003' },
      { perspective: '国际学术界（麦克法夸尔等）', content: '普遍剖析其反官僚乌托邦理想与极端个人集权之间的内在悲剧，指出其在缺乏制度制衡的体制下把个人忧虑转化为全国性大动乱。', sourceId: 'src-026' }
    ],
    sourceIds: ['src-003', 'src-025', 'src-026', 'src-056'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-002',
    name: '刘少奇',
    birthYear: 1898,
    deathYear: 1969,
    identity: '中华人民共和国主席、中共中央副主席（1956—1966），文革最大冤案受害者',
    category: 'top-leadership',
    roles: ['中华人民共和国主席（1959—1968）', '中共中央副主席（1956—1966）'],
    summary: '中共长期排名第二的领导人与原定接班人，因大跃进后务实调整与四清分歧在文革中被打成“叛徒、内奸、工贼”，1969年含冤病逝于开封，1980年彻底平反。',
    preCrBio: '长期领导白区工作与党务建设，中共七大确立“毛泽东思想”的主要推手；1959年接任国家主席，1962年七千人大会后主导经济调整恢复生产，1964年主持四清“桃园经验”与毛泽东产生严重路线分歧。',
    duringCrBio: '1966年6—7月派工作组维持首都秩序，遭毛泽东《炮打司令部》公开批判；八届十一中全会后降为常委第八位；1967年夏在中南海内遭残酷批斗隔离，1968年八届十二中全会遭非法永远开除出党，1969年10月重病押赴河南开封，11月12日含冤病逝。',
    keyEventIds: ['evt-004', 'evt-006', 'evt-024', 'evt-025', 'evt-044', 'evt-052', 'evt-103'],
    politicalStanceChanges: '1966年6月试图以常规党务工作组规范运动，八届十一中全会后主动承担责任作检讨，但面对无理构陷坚持以宪法捍卫国家主席尊严。',
    relations: [
      { targetId: 'per-001', targetName: '毛泽东', relationType: 'conflict', period: '1962—1969', startYear: 1962, endYear: 1969, description: '围绕经济调整、四清方向及文革工作组发生不可调和的政治决裂。', evidenceType: 'fact', sourceIds: ['src-015', 'src-027'] },
      { targetId: 'per-005', targetName: '邓小平', relationType: 'cooperation', period: '1956—1966', startYear: 1956, endYear: 1966, description: '长期共同主持中央一线日常党政工作，文革初期并称“刘邓司令部”遭到批判。', evidenceType: 'fact', sourceIds: ['src-027', 'src-039'] }
    ],
    persecutionExperience: '未经全国人大法定程序即被剥夺国家主席职务，在中南海及开封遭非法隔离、批斗、延误救治致死，以化名“刘卫黄”秘密火化；大批亲属与干部受株连迫害。',
    subsequentFate: '1980年2月中共十一届五中全会彻底平反，恢复其党和国家主要领导人名誉。',
    evaluations: [
      { perspective: '中共十一届五中全会平反决议', content: '彻底推翻专案组强加的一切罪名，肯定其为伟大的马克思主义者和党和国家卓越领导人。', sourceId: 'src-017' },
      { perspective: '历史学界综合研究', content: '既高度同情其惨烈冤屈与肯定1962年纠偏贡献，也客观指出其在1958年大跃进初期与1964年四清中亦曾推行过“左”倾做法，悲剧根源于缺乏宪政法治保障的体制本身。', sourceId: 'src-027' }
    ],
    sourceIds: ['src-016', 'src-017', 'src-026', 'src-027'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-003',
    name: '周恩来',
    birthYear: 1898,
    deathYear: 1976,
    identity: '中华人民共和国国务院总理（1949—1976）、中共中央副主席',
    category: 'top-leadership',
    roles: ['国务院总理（1949—1976）', '中共中央副主席'],
    summary: '在长达十年的极度动荡中勉力维持国家行政运转、经济命脉、重点科技工程与外交破冰的总理，于1976年1月逝世，直接触发天安门四五运动。',
    preCrBio: '中共核心建国元勋，1949年起任政务院及国务院总理，主导外交和平共处五项原则与国民经济建设，1956年主持“反冒进”，1961—1965年协助恢复经济与两弹一星。',
    duringCrBio: '在文革全程日夜操劳，保护了故宫等重点文物、氢弹卫星工程及部分老干部和科学家，处理各省派系谈判，于1971—1972年主导中美破冰与中日建交并主持1972年批极左纠偏；但在极高政治压力下亦在刘少奇专案、部分批斗表态上被迫违心顺从，1972年确诊膀胱癌后在“批林批孔”重压下坚持工作至1976年1月8日病逝。',
    keyEventIds: ['evt-028', 'evt-030', 'evt-061', 'evt-068', 'evt-070', 'evt-071', 'evt-079', 'evt-087'],
    politicalStanceChanges: '始终以维护国家不至彻底崩溃与追随毛泽东最高权威为底线，在务实稳局与政治表态之间艰难走钢丝。',
    relations: [
      { targetId: 'per-001', targetName: '毛泽东', relationType: 'hierarchy', period: '1966—1976', startYear: 1966, endYear: 1976, description: '长期谨守政治服从并全力执行国家与外交重任，晚年仍遭政治局批右倾压力。', evidenceType: 'fact', sourceIds: ['src-049', 'src-038'] },
      { targetId: 'per-005', targetName: '邓小平', relationType: 'cooperation', period: '1973—1975', startYear: 1973, endYear: 1975, description: '病重期间全力支持邓小平接手国务院与中央日常整顿工作。', evidenceType: 'fact', sourceIds: ['src-057', 'src-049'] },
      { targetId: 'per-006', targetName: '江青', relationType: 'conflict', period: '1972—1976', startYear: 1972, endYear: 1976, description: '在批极左、批林批孔及四届人大组阁问题上与“四人帮”展开激烈隐蔽较量。', evidenceType: 'fact', sourceIds: ['src-038', 'src-048'] }
    ],
    persecutionExperience: '虽未被打倒，但1973年底至1974年在身患癌症期间遭政治局围攻批判和“批林批孔”影射攻击，手术与治疗日程一度受政治审批延误。',
    subsequentFate: '1976年1月8日病逝，终年78岁，赢得亿万民众发自肺腑的十里长街送别与清明节天安门悼念。',
    evaluations: [
      { perspective: '《1981年历史决议》与大众记忆', content: '高度评价其“顾全大局，任劳任怨，为继续进行党和国家的正常工作，为尽量减少文化大革命所造成的损失，为保护大批的党内外干部，作了坚持不懈的努力”。', sourceId: 'src-003' },
      { perspective: '独立学术反思（如高文谦、麦克法夸尔等）', content: '在肯定其苦撑危局功绩的同时，客观指出其在刘少奇专案签字等问题上未能突破体制服从底线的历史悲剧与局限。', sourceId: 'src-049' }
    ],
    sourceIds: ['src-003', 'src-038', 'src-049', 'src-086'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-004',
    name: '林彪',
    birthYear: 1907,
    deathYear: 1971,
    identity: '中华人民共和国元帅、中共中央唯一副主席（1966—1971）、九大党章法定接班人',
    category: 'top-leadership',
    roles: ['中共中央副主席（1958—1971）', '国防部长（1959—1971）', '中央军委副主席'],
    summary: '解放战争卓越军事统帅，1959年庐山会议后掌军权并大力推动毛泽东个人崇拜；文革中跃升为法定接班人，1970年庐山会议后与毛彻底失和，1971年9月13日乘专机出走坠毁于蒙古温都尔汗。',
    preCrBio: '井冈山与长征名将，抗战平型关指挥官，解放战争率东北野战军（四野）纵横东北至华南，1955年授元帅衔；1959年接替彭德怀主持军委工作，推行“活学活用毛主席著作”与《毛主席语录》编印。',
    duringCrBio: '1966年5月发表“政变经”讲话，八届十一中全会升任唯一副主席；1969年九大被写入党章为接班人；1970年庐山会议围绕“设国家主席”与“天才论”抨击张春桥引发毛泽东强烈反击；1971年9月13日携妻叶群、子林立果在山海关强行乘256号三叉戟北飞，燃油耗尽坠毁于蒙古温都尔汗。',
    keyEventIds: ['evt-007', 'evt-008', 'evt-047', 'evt-051', 'evt-055', 'evt-062'],
    politicalStanceChanges: '文革前中期充当狂热推动领袖崇拜与倒刘主力；九大后倾向稳定政局、排斥文革文人派，与张春桥集团交恶并最终与毛泽东全面决裂。',
    relations: [
      { targetId: 'per-001', targetName: '毛泽东', relationType: 'conflict', period: '1970—1971', startYear: 1970, endYear: 1971, description: '由最亲密战友急转为生死决裂，九一三事件重创文革合法性。', evidenceType: 'fact', sourceIds: ['src-026', 'src-047'] },
      { targetId: 'per-022', targetName: '黄永胜', relationType: 'alliance', period: '1968—1971', startYear: 1968, endYear: 1971, description: '四野老部下，杨余傅事件后出任总参谋长掌军委办事组。', evidenceType: 'fact', sourceIds: ['src-071'] }
    ],
    persecutionExperience: '1970年庐山会议后陷入严密政治孤立与“批陈整风”步步紧逼。',
    subsequentFate: '1971年9月13日坠机身亡，终年63岁；1973年中共十大永远开除其党籍，1981年特别法庭判决认定为反革命集团主犯。',
    evaluations: [
      { perspective: '中国官方定论与军史研究', content: '肯定其民主革命时期的卓越军事战功，彻底否定其文革期间煽动个人崇拜、迫害老帅及“九一三”叛逃罪行。', sourceId: 'src-008' },
      { perspective: '海外档案学界（泰维斯、孙万国等）', content: '认为林彪晚年体弱避政，与毛决裂主要源于1970年反张春桥引发猜忌与接班人制度的结构陷阱，其对林立果政变计划的直接参与程度学界仍存争议。', sourceId: 'src-047' }
    ],
    sourceIds: ['src-005', 'src-007', 'src-047', 'src-071'],
    verificationStatus: 'contested'
  },
  {
    id: 'per-005',
    name: '邓小平',
    birthYear: 1904,
    deathYear: 1997,
    identity: '中共中央总书记（1956—1966）、国务院副总理、1975年全面整顿主持者与改革开放总设计师',
    category: 'top-leadership',
    roles: ['中共中央总书记（1956—1966）', '中共中央副主席、国务院第一副总理（1975）', '中央军委主席（1981—1989）'],
    summary: '文革期间两落两起：1966年作为“党内第二号走资派”被打倒下放江西；1973年复出并于1975年力行全面整顿；1976年四五事件后再遭罢免；1977年复出恢复高考并开启改革开放。',
    preCrBio: '红七军与二野政委、淮海战役总前委书记；1956年任中共中央总书记协助刘少奇主持一线党务，1957年任反右领导小组组长，1962年后支持经济调整并率团参加中苏论战。',
    duringCrBio: '1966年底被打倒并于1969年10月疏散至江西南昌新建县拖拉机修配厂劳动三年多（长子邓朴方遭迫害致残）；1973年3月复出任副总理，1975年主持全面整顿使铁路工业迅速回暖；因拒绝为文革作“七三开”肯定决议遭批邓，1976年4月7日被撤销一切职务保留党籍。',
    keyEventIds: ['evt-004', 'evt-006', 'evt-072', 'evt-073', 'evt-079', 'evt-080', 'evt-092', 'evt-101', 'evt-102'],
    politicalStanceChanges: '文革前曾紧跟中央一线执行多项政治运动；历经自身下放与国家十年浩劫的惨痛教训，在1975年整顿和1978年改革开放中彻底告别“阶级斗争为纲”。',
    relations: [
      { targetId: 'per-003', targetName: '周恩来', relationType: 'cooperation', period: '1973—1975', startYear: 1973, endYear: 1975, description: '紧密合作推进四个现代化与1975年全面整顿。', evidenceType: 'fact', sourceIds: ['src-057'] },
      { targetId: 'per-006', targetName: '江青', relationType: 'conflict', period: '1974—1976', startYear: 1974, endYear: 1976, description: '在全面整顿、文艺政策与接班路线上正面激烈交锋。', evidenceType: 'fact', sourceIds: ['src-057', 'src-060'] }
    ],
    persecutionExperience: '1967年中南海内遭批斗，1969—1973年下放江西劳动监管，长子邓朴方致高位截瘫，胞弟邓蜀平受迫害自尽。',
    subsequentFate: '1977年7月第三次复出，主持恢复高考、推动十一届三中全会改革开放和1981年《历史决议》，1997年2月19日逝世，享年92岁。',
    evaluations: [
      { perspective: '国内外主流历史学界', content: '公认其1975年整顿、1977年恢复高考及1978年后推动中国彻底告别文革路线、走向改革开放具有决定性历史意义；同时也客观记录其1957年反右期间的领导角色。', sourceId: 'src-057' }
    ],
    sourceIds: ['src-057', 'src-060', 'src-095', 'src-101'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-006',
    name: '江青',
    birthYear: 1914,
    deathYear: 1991,
    identity: '毛泽东夫人、中央文革小组第一副组长、中共九大与十大政治局委员、“四人帮”核心成员',
    category: 'central-crg',
    roles: ['中央文革小组第一副组长（1966—1969）', '中共中央政治局委员（1969—1976）'],
    summary: '原名李云鹤，早期上海戏剧电影演员，1938年在延安与毛泽东结婚；文革爆发后迅速掌握意识形态、文艺样板戏与中央文革核心实权，深度介入多起高层迫害，1976年10月6日被捕。',
    preCrBio: '1930年代以蓝苹艺名在上海演话剧电影，1937年赴延安，1938年与毛泽东结婚；建国后长期休养，1963年起介入京剧现代戏改革，1965年秘密协助组织批判《海瑞罢官》并主持《部队文艺工作座谈会纪要》。',
    duringCrBio: '在中央文革中借毛泽东权威频频点名打倒大批党政军与文艺界元老（包括刘少奇、王光美、陶铸、贺龙、彭德怀及众多旧上海文艺知情者）；提出“文攻武卫”口号；主导“八个样板戏”；九一三后联合张春桥、姚文元、王洪文发动批林批孔与批邓，但因专横跋扈屡遭毛泽东晚年批评；1976年10月6日在中南海春藕斋被隔离审查。',
    keyEventIds: ['evt-002', 'evt-025', 'evt-029', 'evt-058', 'evt-077', 'evt-099', 'evt-104'],
    politicalStanceChanges: '自始至终代表文革最激进的意识形态清洗路线，并在毛泽东晚年极力争夺最高领导权。',
    relations: [
      { targetId: 'per-007', targetName: '张春桥', relationType: 'alliance', period: '1965—1976', startYear: 1965, endYear: 1976, description: '长期政治结盟构成“四人帮”核心轴心。', evidenceType: 'fact', sourceIds: ['src-026', 'src-067'] },
      { targetId: 'per-002', targetName: '刘少奇', relationType: 'conflict', period: '1966—1969', startYear: 1966, endYear: 1969, description: '直接操纵刘少奇、王光美专案并策动残酷批斗。', evidenceType: 'fact', sourceIds: ['src-008', 'src-017'] }
    ],
    persecutionExperience: '1976年10月被隔离审查，1981年经公开审判依法定罪。',
    subsequentFate: '1981年1月被最高人民法院特别法庭判处死刑缓期二年执行，1983年减为无期徒刑，1991年5月14日在保外就医住地自杀身亡，终年77岁。',
    evaluations: [
      { perspective: '司法判决与史学共识', content: '特别法庭判决认定其系反革命集团主犯，对制造大量高层及文艺界冤案负有直接刑事责任；同时史学界指出其政治能量本质上高度依附于毛泽东的最高权威，毛逝世不足一月即彻底崩塌。', sourceId: 'src-008' }
    ],
    sourceIds: ['src-008', 'src-026', 'src-052', 'src-067'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-007',
    name: '张春桥',
    birthYear: 1917,
    deathYear: 2005,
    identity: '中央文革小组副组长、上海市革委会主任、中共十大政治局常委、国务院副总理、“四人帮”核心智囊',
    category: 'central-crg',
    roles: ['上海市革委会主任（1967—1976）', '中共中央政治局常委（1973—1976）', '国务院副总理兼总政治部主任（1975—1976）'],
    summary: '极左政治理论家与实权操盘手，策划上海《海瑞罢官》批判、安亭事件与“一月风暴”，长期控制上海基地，在1976年10月6日怀仁堂行动中被捕，审判中全程沉默。',
    preCrBio: '1930年代在上海左翼文坛活动，后赴晋察冀根据地从事新闻宣传；1958年因发表《破除资产阶级法权思想》获毛泽东赏识，历任上海市委宣传部长、书记处书记。',
    duringCrBio: '深度参与发动文革；1966年11月在安亭擅签协议扶植王洪文，1967年初主导“一月风暴”与上海人民公社并改称市革委会；1969年起草九大报告与林彪集团激烈交锋；1970年庐山会议遭军方猛轰但获毛力保；1973年升任政治局常委，1975年发表《论对资产阶级的全面专政》；1976年10月6日被捕。',
    keyEventIds: ['evt-014', 'evt-016', 'evt-017', 'evt-055', 'evt-075', 'evt-088', 'evt-099', 'evt-104'],
    politicalStanceChanges: '始终坚持极端“全面专政”与限制“资产阶级法权”教条，在上海经营出文革期间最严密有序也最受控制的极左样板体制。',
    relations: [
      { targetId: 'per-008', targetName: '王洪文', relationType: 'hierarchy', period: '1966—1976', startYear: 1966, endYear: 1976, description: '一手提拔王洪文并借助其工人造反派力量掌控上海。', evidenceType: 'fact', sourceIds: ['src-067'] },
      { targetId: 'per-004', targetName: '林彪', relationType: 'conflict', period: '1969—1971', startYear: 1969, endYear: 1971, description: '围绕九大报告与庐山会议爆发剧烈权力冲突。', evidenceType: 'fact', sourceIds: ['src-026', 'src-047'] }
    ],
    persecutionExperience: '1976年10月隔离审查并接受公开审判。',
    subsequentFate: '1981年判处死刑缓期二年执行，1983年减为无期徒刑，1997年减为18年徒刑，1998年保外就医，2005年4月21日病逝于江苏江阴，终年88岁。',
    evaluations: [
      { perspective: '史学研究（徐景贤回忆与麦克法夸尔等）', content: '公认其系“四人帮”中头脑最冷静、最具理论教条深度与组织手段的核心操盘手，对上海及全国极左路线负有重大罪责。', sourceId: 'src-067' }
    ],
    sourceIds: ['src-008', 'src-026', 'src-067'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-008',
    name: '王洪文',
    birthYear: 1935,
    deathYear: 1992,
    identity: '上海国棉十七厂保卫科干事出身、中共十大副主席、“四人帮”成员',
    category: 'central-crg',
    roles: ['上海工总司司令', '上海市革委会副主任', '中共中央副主席（1973—1976）'],
    summary: '文革期间火箭式提拔的典型代表：由普通工厂保卫干事崛起为上海造反派头目，1973年38岁即跃升党中央第二把手兼接班考察对象，因缺乏治国能力与拉帮结派失信于毛，1976年被捕。',
    preCrBio: '吉林长春农家出身，曾参加志愿军入朝作战，复员后分配至上海第十七棉纺织厂任保全工、保卫科干事。',
    duringCrBio: '1966年11月领头成立“工总司”发动安亭事件与一月风暴，迅速成为张春桥最得力的上海工人造反派搭档；1972年9月被毛泽东调入北京重点培养，1973年十大破格当选中共中央副主席；但1974年长沙告周恩来、邓小平状遭毛严斥并失宠，1976年毛逝世后擅设中南海值班室，10月6日在怀仁堂被捕。',
    keyEventIds: ['evt-014', 'evt-016', 'evt-075', 'evt-099', 'evt-104'],
    politicalStanceChanges: '从基层造反派迅速步入最高权力核心，但始终深度依附张春桥、江青路线，缺乏独立治国视野。',
    relations: [
      { targetId: 'per-007', targetName: '张春桥', relationType: 'alliance', period: '1966—1976', startYear: 1966, endYear: 1976, description: '上海起家的核心政治搭档。', evidenceType: 'fact', sourceIds: ['src-067'] }
    ],
    persecutionExperience: '1976年10月隔离审查，1981年依法判刑。',
    subsequentFate: '1981年1月被判处无期徒刑，1992年8月3日因肝病逝世于北京医院，终年56岁。',
    evaluations: [
      { perspective: '党史与国际研究', content: '其火箭式升迁与迅速失势集中折射出文革时期破坏正常干部选拔制度、凭单人意志指定接班人的制度荒诞。', sourceId: 'src-038' }
    ],
    sourceIds: ['src-006', 'src-008', 'src-067'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-009',
    name: '姚文元',
    birthYear: 1931,
    deathYear: 2005,
    identity: '文革核心舆论喉舌、中央文革小组成员、中共九大与十大政治局委员、“四人帮”成员',
    category: 'central-crg',
    roles: ['中央文革小组成员', '中共中央政治局委员（1969—1976）', '主管全国宣传舆论'],
    summary: '以发表《评新编历史剧〈海瑞罢官〉》点燃文革导火索，整个十年长期掌控《人民日报》《红旗》杂志与新华社舆论机器，1976年被捕判刑20年。',
    preCrBio: '上海作家姚蓬子之子，1950年代在上海以敏锐尖刻的政治文艺批判文章闻名（反右期间即撰文批判巴金、丁玲等人）。',
    duringCrBio: '1965年11月在江青、张春桥组织下发表批《海瑞罢官》长文；1966年入选中央文革小组，随后撰写《评“三家村”》《评陶铸的两本书》《工人阶级必须领导一切》《论林彪反党集团的社会基础》等重磅文章，1970—1976年直接控制全国报刊广播舆论，1976年10月6日在怀仁堂被捕。',
    keyEventIds: ['evt-001', 'evt-016', 'evt-071', 'evt-083', 'evt-096', 'evt-099', 'evt-104'],
    politicalStanceChanges: '一贯以极端政治上纲上线充当文革意识形态大批判总操盘手。',
    relations: [
      { targetId: 'per-007', targetName: '张春桥', relationType: 'alliance', period: '1965—1976', startYear: 1965, endYear: 1976, description: '长期合作把持上海与中央意识形态宣传机器。', evidenceType: 'fact', sourceIds: ['src-067'] }
    ],
    persecutionExperience: '1976年10月隔离审查并公开受审。',
    subsequentFate: '1981年被判处有期徒刑20年，1996年10月刑满释放，晚年隐居湖州与上海，2005年12月23日病逝，终年74岁。',
    evaluations: [
      { perspective: '新闻史与党史研究', content: '其操控“两报一刊”制造了无数政治文字狱与舆论构陷，是文革“大批判”极端话语体系的典型缔造者。', sourceId: 'src-008' }
    ],
    sourceIds: ['src-008', 'src-022', 'src-067', 'src-104'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-010',
    name: '陈伯达',
    birthYear: 1904,
    deathYear: 1989,
    identity: '毛泽东长期政治秘书、中央文革小组组长、中共九大政治局常委',
    category: 'central-crg',
    roles: ['《红旗》杂志总编辑', '中央文革小组组长（1966—1969）', '中共中央政治局常委（1966—1970）'],
    summary: '曾任毛泽东秘书近三十年，文革初期出任中央文革小组组长并主持《五一六通知》与《横扫一切牛鬼蛇神》起草；1970年庐山会议因附和林彪“天才论”抨击张春桥而率先倒台。',
    preCrBio: '1937年在延安起长期任毛泽东政治秘书与中共重要理论起草人，1958年起任《红旗》总编辑。',
    duringCrBio: '1966年5月出任中央文革小组组长，6月率队进驻《人民日报》炮制《横扫一切牛鬼蛇神》，主持起草《十六条》并在八届十一中全会跃升政治局常委；后期在中央文革内部渐被江青、张春桥边缘化，遂转而靠拢林彪；1970年庐山会议整理“称天才”语录遭毛泽东《我的一点意见》猛批，随即隔离审查并关押秦城监狱。',
    keyEventIds: ['evt-001', 'evt-002', 'evt-003', 'evt-047', 'evt-055', 'evt-104'],
    politicalStanceChanges: '文革前三年极力推进激进清洗，九大起草报告时主张转向“发展生产”与张春桥决裂，1970年站队林彪旋即倒台。',
    relations: [
      { targetId: 'per-001', targetName: '毛泽东', relationType: 'hierarchy', period: '1937—1970', startYear: 1937, endYear: 1970, description: '长期首席理论秘书，1970年庐山会议遭彻底抛弃。', evidenceType: 'fact', sourceIds: ['src-070'] },
      { targetId: 'per-007', targetName: '张春桥', relationType: 'conflict', period: '1969—1970', startYear: 1969, endYear: 1970, description: '九大报告起草与庐山会议公开交恶。', evidenceType: 'fact', sourceIds: ['src-070'] }
    ],
    persecutionExperience: '1970年10月起隔离审查、关押秦城监狱，1981年公开审判。',
    subsequentFate: '1981年判刑18年，不久保外就医，1988年刑满，1989年9月20日在北京病逝，终年85岁。',
    evaluations: [
      { perspective: '党史与口述史研究', content: '对文革初期理论煽动、冀东大冤案及打倒大批老干部负有严重责任，晚年口述虽力图淡化个人罪责但仍提供了重要内部线索。', sourceId: 'src-070' }
    ],
    sourceIds: ['src-001', 'src-008', 'src-023', 'src-070'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-011',
    name: '康生',
    birthYear: 1898,
    deathYear: 1975,
    identity: '中央文革小组顾问、中央组织宣传组组长、中共十大副主席',
    category: 'central-crg',
    roles: ['中央文革小组顾问（1966—1969）', '中共中央政治局常委（1966—1975）', '中共中央副主席（1973—1975）'],
    summary: '长期掌控党内情报、审干与专案系统的资深政治人物，文革期间深度介入制造刘少奇案、六十一人叛徒集团案、“内人党”冤案及大批中委陷害名单，1975年病死，1980年被开除党籍。',
    preCrBio: '早年在上海与莫斯科从事地下与保卫工作，延安整风期间主持“抢救失足者运动”大搞逼供信；1950年代后期重返高层参与中苏论战，以极左意识形态嗅觉见长。',
    duringCrBio: '1966年积极推动聂元梓大字报与《五一六通知》；任中央文革顾问并实际总管中央专案审查工作，1968年亲自圈定八届中央委员中大批“叛徒、特务”黑名单，直接推动内蒙古“新内人党”挖肃冤案；1970年后因重病长期休养但仍在十大当选副主席，1975年12月16日病逝。',
    keyEventIds: ['evt-001', 'evt-002', 'evt-003', 'evt-041', 'evt-044'],
    politicalStanceChanges: '一贯擅长借“反特、肃反”开展极端党内清洗，在毛与江青面前极力迎合极左路线。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'alliance', period: '1966—1975', startYear: 1966, endYear: 1975, description: '早在延安即支持毛江婚姻，文革中紧密结盟操纵中央专案组。', evidenceType: 'fact', sourceIds: ['src-026', 'src-061'] }
    ],
    persecutionExperience: '生前未受迫害，死后经彻底复查追究政治罪责。',
    subsequentFate: '1975年12月16日病逝；1980年10月中共中央决定开除其党籍并撤销悼词，将其骨灰迁出八宝山革命公墓，在特别法庭起诉书中被列为主犯之一（因已死亡不再追究刑事责任）。',
    evaluations: [
      { perspective: '中共中央1980年审查决定与学界共识', content: '公认其系文革期间制造冤假错案数量最多、手段最为阴险残酷的专案体制总操盘手之一。', sourceId: 'src-061' }
    ],
    sourceIds: ['src-008', 'src-026', 'src-061'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-012',
    name: '谢富治',
    birthYear: 1909,
    deathYear: 1972,
    identity: '国务院副总理兼公安部长、北京市革委会首任主任',
    category: 'central-crg',
    roles: ['国务院副总理兼公安部长（1959—1972）', '北京市革命委员会主任（1967—1972）', '中共九大政治局委员'],
    summary: '文革初期积极迎合中央文革，主导起草《公安六条》、纵容“红八月”暴力并鼓吹“砸烂公检法”，任北京市革委会主任，1972年病死，1980年被开除党籍。',
    preCrBio: '红四方面军与二野名将，1955年授上将衔，曾任云南省委书记，1959年接替罗瑞卿出任公安部长。',
    duringCrBio: '1966年8月在北京市公安局会议上公然指示公安干警不要阻拦红卫兵打死“坏人”，客观上放纵了北京红八月惨案；1967年初主持起草《公安六条》并高喊“砸烂公检法”，同年4月出任北京市革委会主任，7月同王力赴武汉引发七二〇事件；1972年3月26日因胃癌病逝。',
    keyEventIds: ['evt-010', 'evt-018', 'evt-028', 'evt-038'],
    politicalStanceChanges: '由资深军队政法将领迅速转向彻底迎合极左路线并亲手摧毁自己掌管的公安法制体系。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'alliance', period: '1966—1972', startYear: 1966, endYear: 1972, description: '紧密配合中央文革控制首都政法与专案体系。', evidenceType: 'fact', sourceIds: ['src-026', 'src-066'] }
    ],
    persecutionExperience: '生前未受迫害，死后查实严重违法罪行。',
    subsequentFate: '1972年3月病逝；1980年10月中共中央决定开除其党籍并撤销悼词，特别法庭起诉书列为主犯之一（因已死亡不予起诉）。',
    evaluations: [
      { perspective: '党史与法制史研究', content: '对“红八月”公安失职、《公安六条》及“砸烂公检法”负有不可推卸的直接领导责任。', sourceId: 'src-012' }
    ],
    sourceIds: ['src-008', 'src-012', 'src-064', 'src-066'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-013',
    name: '彭德怀',
    birthYear: 1898,
    deathYear: 1974,
    identity: '中华人民共和国元帅、原国防部长、三线建设副总指挥',
    category: 'military',
    roles: ['国防部长（1954—1959）', '西南三线建设委员会第三副主任（1965—1966）'],
    summary: '1959年庐山会议因直言大跃进弊端遭罢官；1965年赴四川任三线副总指挥，1966年底被北京红卫兵强行劫回京关押批斗八年，1974年含冤逝世，1978年彻底平反。',
    preCrBio: '平江起义领导人、八路军副总指挥、抗美援朝志愿军司令员兼政委，1955年授元帅衔；1959年庐山会议因写信反映浮夸风与农村饥荒被打成“右倾机会主义反党集团”头目，软禁北京吴家花园六年。',
    duringCrBio: '1965年秋毛泽东派其赴西南参加三线建设；1966年12月下旬在江青、戚本禹策动下被北航红旗、地质东方红强行从成都押回北京关押，此后遭百余场残酷批斗，多根肋骨被打断，在狱中写下《彭德怀自述》仍坚持实事求是，1974年11月29日因直肠癌逝世于北京301医院。',
    keyEventIds: ['evt-015', 'evt-078', 'evt-102'],
    politicalStanceChanges: '毕生秉持刚直不阿、为民请命品格，面对八年非人折磨始终拒绝伪造诬陷刘少奇等人的口供。',
    relations: [
      { targetId: 'per-001', targetName: '毛泽东', relationType: 'conflict', period: '1959—1974', startYear: 1959, endYear: 1974, description: '1959年庐山意见书引发彻底决裂，1965年批《海瑞罢官》再被翻旧账。', evidenceType: 'fact', sourceIds: ['src-083', 'src-027'] }
    ],
    persecutionExperience: '长达八年非法监禁、逾百次暴力批斗致重伤，病危期间无人陪护，死后化名“王川”火化。',
    subsequentFate: '1978年12月十一届三中全会彻底平反，邓小平在人民大会堂追悼会上致悼词高度评价其一生。',
    evaluations: [
      { perspective: '官方平反结论与历史共识', content: '被公认为中共党史上敢于为民直言、宁折不弯的悲剧英雄与杰出军事统帅。', sourceId: 'src-083' }
    ],
    sourceIds: ['src-083', 'src-027', 'src-095'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-014',
    name: '贺龙',
    birthYear: 1896,
    deathYear: 1969,
    identity: '中华人民共和国元帅、国务院副总理兼国家体委主任、中央军委副主席',
    category: 'military',
    roles: ['国务院副总理（1954—1967）', '中央军委副主席（1960—1967）'],
    summary: '南昌起义总指挥，文革初期遭林彪、康生诬陷发动所谓“二月兵变”，遭残酷隔离迫害并停水停药，1969年6月9日含冤病逝，1974年恢复名誉、1982年彻底平反。',
    preCrBio: '1927年领导南昌起义，历任红二方面军总指挥、八路军120师师长、西南军区司令员；1955年授元帅衔，长期主持军委日常工作与国家体育事业。',
    duringCrBio: '1966年秋林彪、康生等人无中生有炮制所谓“贺龙阴谋搞二月兵变”谣言，1967年初周恩来曾将其临时庇护于中南海西花厅，但不久在高压下被迫移交军方专案组隔离看管于北京西山；专案组对其严重糖尿病不仅停药断食甚至克扣饮水，1969年6月9日送往301医院输注葡萄糖后数小时含冤离世。',
    keyEventIds: ['evt-022', 'evt-103'],
    politicalStanceChanges: '文革爆发初期坚决抵制乱军做法，惨遭林彪集团视作军内最大障碍而必欲除之。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'conflict', period: '1966—1969', startYear: 1966, endYear: 1969, description: '林彪及其军内亲信直接主导制造贺龙“二月兵变”冤案。', evidenceType: 'fact', sourceIds: ['src-008', 'src-036'] }
    ],
    persecutionExperience: '莫须有“二月兵变”诬陷、长期虐待断水断药，1969年6月惨死于医院，死后化名“王玉”火化。',
    subsequentFate: '1974年9月中共中央发出恢复名誉通知（周恩来1975年6月抱病出席其骨灰安放仪式并连鞠七躬致歉），1982年10月中央发出彻底平反决定。',
    evaluations: [
      { perspective: '党史与军史定论', content: '贺龙案是林彪、康生集团蓄意罗织罪名迫害开国元勋的最典型恶性冤案之一。', sourceId: 'src-039' }
    ],
    sourceIds: ['src-008', 'src-036', 'src-039'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-015',
    name: '罗瑞卿',
    birthYear: 1906,
    deathYear: 1978,
    identity: '中国人民解放军大将、原公安部长、国务院副总理兼总参谋长',
    category: 'military',
    roles: ['首任公安部长（1949—1959）', '解放军总参谋长（1959—1965）'],
    summary: '1965年12月上海会议上率先遭林彪指控“反对突出政治、搞大比武夺军权”而被打倒，成为“彭罗陆杨”核心目标之一，1966年跳楼致残仍屡遭装在箩筐里批斗，1977年复出。',
    preCrBio: '长期负责保卫与公安工作，1955年授大将衔，1959年任总参谋长并推行全军军事“大比武”，因与林彪“突出政治”分歧及代行军委事务招致林彪深度忌恨。',
    duringCrBio: '1965年12月上海会议遭突然袭击撤职，成为文革发动前军内清洗第一刀；1966年3月18日在北京京西宾馆隔离批判期间愤而跳楼自杀未遂致左腿粉碎性骨折；文革期间屡被红卫兵装入大箩筐抬到万人大会批斗，直至1973年底解除监禁。',
    keyEventIds: ['evt-001', 'evt-102'],
    politicalStanceChanges: '一贯重视军队正规化军事训练，文革前夕成为林彪与毛泽东联手清理军内潜在不稳因素的首要对象。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'conflict', period: '1964—1966', startYear: 1964, endYear: 1966, description: '围绕军事训练与“突出政治”及军委职权产生尖锐冲突，遭林彪诬陷打倒。', evidenceType: 'fact', sourceIds: ['src-026', 'src-036'] }
    ],
    persecutionExperience: '1965年底遭突然隔离，1966年跳楼重伤截肢致残，仍被抬筐批斗并长期监禁近八年。',
    subsequentFate: '1975年复出工作，1977年出任中央军委秘书长协助邓小平整顿军队，1978年8月3日赴联邦德国治疗腿伤时突发心肌梗死逝世，终年72岁。',
    evaluations: [
      { perspective: '军史与党史定论', content: '1965年底倒罗是文化大革命全面爆发前的关键军事序幕，1980年官方彻底推翻原“彭罗陆杨反党集团”错案。', sourceId: 'src-036' }
    ],
    sourceIds: ['src-001', 'src-026', 'src-036'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-016',
    name: '陶铸',
    birthYear: 1908,
    deathYear: 1969,
    identity: '原中共中央中南局第一书记、中宣部长、八届十一中全会排名第四的政治局常委',
    category: 'senior-cadre',
    roles: ['国务院副总理（1965—1967）', '中共中央政治局常委、中宣部长（1966年8月—1967年1月）'],
    summary: '1966年夏临危调京接掌中宣部并跃居党内第四号人物，因力图保护大批老干部和科学家而触怒江青、陈伯达，仅半年即被打成“中国最大的保皇派”，1969年含冤病逝于安徽合肥。',
    preCrBio: '长期主政广东与中南局，以务实干练与敢言著称，1966年5月调京接替陆定一任中宣部长兼中央书记处常务书记。',
    duringCrBio: '1966年8月八届十一中全会跃升政治局常委排名第四（仅次于毛、林、周）；但他在担任中央文革小组顾问期间多次保护老干部和陈毅、王任重等人，并在审发新闻照片时将邓小平头像移补至陈毅身上以维持一线班子体面，遭江青、陈伯达猛烈发难，1967年1月4日突然被公开点名打倒；1969年10月身患胆囊癌被强行疏散至安徽合肥，11月30日含冤离世。',
    keyEventIds: ['evt-007', 'evt-015', 'evt-025', 'evt-102'],
    politicalStanceChanges: '曾试图在支持毛泽东发动文革与保护党政基本骨干之间寻求平衡，但在激进风暴中迅速粉身碎骨。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'conflict', period: '1966—1967', startYear: 1966, endYear: 1967, description: '因抵制中央文革无限打击老干部与宣传口极左化，迅速遭到江青、陈伯达联手打倒。', evidenceType: 'fact', sourceIds: ['src-026', 'src-037'] }
    ],
    persecutionExperience: '1967年起软禁中南海屡遭批斗，1969年胆囊癌晚期被单独押送合肥，临终前未能见妻子曾志与女儿陶斯亮最后一面。',
    subsequentFate: '1978年12月十一届三中全会彻底平反，恢复党和国家卓越领导人名誉。',
    evaluations: [
      { perspective: '党史共识', content: '其短短数月内从政治局第四号人物骤然被打倒的戏剧性命运，成为文革高层政治毫无安全底线的突出写照。', sourceId: 'src-037' }
    ],
    sourceIds: ['src-026', 'src-037', 'src-095'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-017',
    name: '叶剑英',
    birthYear: 1897,
    deathYear: 1986,
    identity: '中华人民共和国元帅、中共中央副主席、中央军委副主席、粉碎“四人帮”核心策划者',
    category: 'military',
    roles: ['中央军委副主席兼秘书长', '国防部长（1975—1978）', '全国人大常委会委员长（1978—1983）'],
    summary: '在怀仁堂抗争（“二月逆流”）中拍案怒斥乱党乱军；九一三事件后重新主持军委工作；1976年10月与华国锋、汪东兴联手一举粉碎“四人帮”，为结束文革立下决定性历史功勋。',
    preCrBio: '黄埔军校教官、参与广州起义、长征途中传递重要情报、长期任八路军与解放军参谋长，1955年授元帅衔。',
    duringCrBio: '1967年2月在怀仁堂会议上拍案震伤右手斥责中央文革；1969年参与“四老帅战略研判”提出打开中美关系构想，同年战备疏散湖南；1971年九一三后受毛重托主持军委日常工作；1975年全力支持邓小平整顿军队；1976年2月虽遭“休养”靠边站，但在毛逝世后迅速与华国锋、汪东兴密商，10月6日晚坐镇怀仁堂完成粉碎“四人帮”历史壮举。',
    keyEventIds: ['evt-022', 'evt-050', 'evt-063', 'evt-098', 'evt-099', 'evt-102'],
    politicalStanceChanges: '始终以国家稳定、军队完整与党内元老底线为核心原则，善于隐忍蓄势并在历史决断关头果敢出手。',
    relations: [
      { targetId: 'per-020', targetName: '华国锋', relationType: 'alliance', period: '1976—1978', startYear: 1976, endYear: 1978, description: '1976年9—10月结成核心政治军事同盟，和平解决“四人帮”问题。', evidenceType: 'fact', sourceIds: ['src-059', 'src-066'] },
      { targetId: 'per-005', targetName: '邓小平', relationType: 'cooperation', period: '1975—1982', startYear: 1975, endYear: 1982, description: '1975年合作整顿军队，1976年暗中保护邓小平安全，1977年力推邓小平复出。', evidenceType: 'fact', sourceIds: ['src-059', 'src-057'] }
    ],
    persecutionExperience: '1967年因“二月逆流”受批判靠边站，1969—1970年被疏散湖南长沙与湘潭，多名亲属子女被关押审查。',
    subsequentFate: '粉碎“四人帮”后推动邓小平复出与改革开放，1978年当选全国人大常委会委员长，1986年10月22日逝世，享年89岁。',
    evaluations: [
      { perspective: '党史与海内外史学界一致评价', content: '被公认为在1976年最危急关头以最小代价挽救国家、终结十年浩劫的定海神针式人物。', sourceId: 'src-059' }
    ],
    sourceIds: ['src-059', 'src-036', 'src-038', 'src-066'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-018',
    name: '陈云',
    birthYear: 1905,
    deathYear: 1995,
    identity: '中共中央副主席（1956—1966；1978—1987）、中国社会主义经济建设主要奠基人之一',
    category: 'senior-cadre',
    roles: ['国务院副总理（1954—1975）', '中共中央纪律检查委员会第一书记（1978—1987）'],
    summary: '以务实稳健经济思想著称，1962年因直言财政危机与支持调整遭冷落；文革期间被剥夺实权下放江西蹲点；1978年中央工作会议上率先突破禁区，有力推动平反冤假错案与拨乱反正。',
    preCrBio: '工人运动出身的党内资深经济专家，1949—1950年主导稳定上海物价，1956年反冒进并在中共八大提出“三个主体、三个补充”，1962年西楼会议主持经济调整。',
    duringCrBio: '1966年八届十一中全会虽勉强留任常委末尾但旋即靠边站；1969年10月被疏散至江西南昌化工石油机械厂“蹲点”近三年；1972年返京后协助周恩来研究外贸与“四三方案”引进西方设备，并主张利用国际资本市场。',
    keyEventIds: ['evt-051', 'evt-069', 'evt-102', 'evt-103', 'evt-105'],
    politicalStanceChanges: '一贯坚持“不唯上、不唯书、只唯实”，对大跃进与文革极左狂热始终保持高度理性疏离。',
    relations: [
      { targetId: 'per-005', targetName: '邓小平', relationType: 'cooperation', period: '1978—1987', startYear: 1978, endYear: 1987, description: '共同主导十一届三中全会拨乱反正、平反冤案及经济调整。', evidenceType: 'fact', sourceIds: ['src-058'] }
    ],
    persecutionExperience: '文革期间被斥为“老右倾机会主义分子”，撤出政治局并疏散江西近三年，处境相对老帅略为平静但完全失去决策权。',
    subsequentFate: '1978年11月中央工作会议率先提出平反天安门事件、彭德怀案、六十一人案与审查康生问题；十一届三中全会重新当选党中央副主席兼中纪委第一书记，1995年4月10日逝世，享年89岁。',
    evaluations: [
      { perspective: '当代中国史学界', content: '高度评价其在1962年救灾调整与1978年中央工作会议打破“两个凡是”僵局上的关键历史勇气。', sourceId: 'src-058' }
    ],
    sourceIds: ['src-058', 'src-095', 'src-054'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-019',
    name: '李先念',
    birthYear: 1909,
    deathYear: 1992,
    identity: '国务院副总理（1954—1980）、中共中央政治局委员、中华人民共和国主席（1983—1988）',
    category: 'senior-cadre',
    roles: ['国务院副总理兼财政部长', '中共中央副主席（1977—1982）', '中华人民共和国主席（1983—1988）'],
    summary: '文革期间极少数自始至终留在国务院一线协助周恩来维系财政、外贸、粮食与物资命脉的老资格副总理，并在1976年9月充当华国锋与叶剑英秘密联络的关键桥梁。',
    preCrBio: '红四方面军名将与新四军第五师师长，建国后主政湖北，1954年起长期担任国务院副总理兼财政部长。',
    duringCrBio: '1967年因“二月逆流”遭到批斗，但在毛泽东“还要李先念管经济”的保护下留任国务院协助周恩来苦撑国家财政、粮食调运与对外援助；1972—1974年力推“四三方案”引进西方成套设备；1976年9月11日受华国锋密托赴西山秘密拜访叶剑英，直接打通华、叶联手粉碎“四人帮”的关键通道。',
    keyEventIds: ['evt-022', 'evt-069', 'evt-098', 'evt-099'],
    politicalStanceChanges: '坚守务实财经底线，在极左动荡中努力保障国家基本财税与城乡物资供应不断链。',
    relations: [
      { targetId: 'per-003', targetName: '周恩来', relationType: 'cooperation', period: '1966—1976', startYear: 1966, endYear: 1976, description: '国务院财贸战线最得力的长期助手。', evidenceType: 'fact', sourceIds: ['src-049', 'src-054'] },
      { targetId: 'per-017', targetName: '叶剑英', relationType: 'alliance', period: '1976—1976', startYear: 1976, endYear: 1976, description: '毛逝世后亲赴西山联络叶剑英共商解决“四人帮”。', evidenceType: 'fact', sourceIds: ['src-059', 'src-066'] }
    ],
    persecutionExperience: '1967年因“二月逆流”多次遭造反派冲击与批判。',
    subsequentFate: '粉碎“四人帮”后历任党中央副主席、国家主席与全国政协主席，1992年6月21日逝世，享年82岁。',
    evaluations: [
      { perspective: '经济史与党史研究', content: '肯定其在动乱年代维系国家财政金融底线及1976年历史转折中的重要桥梁作用。', sourceId: 'src-038' }
    ],
    sourceIds: ['src-038', 'src-054', 'src-059'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-020',
    name: '华国锋',
    birthYear: 1921,
    deathYear: 2008,
    identity: '中共中央主席、国务院总理、中央军委主席（1976—1981），粉碎“四人帮”第一决策人',
    category: 'top-leadership',
    roles: ['湖南省委第一书记', '公安部长、国务院副总理（1975）', '中共中央主席、国务院总理、中央军委主席（1976—1980/1981）'],
    summary: '毛泽东晚年亲选的过渡接班人；1976年4月出任党中央第一副主席兼总理，毛逝世后不足一月即果断联合叶剑英、汪东兴一举粉碎“四人帮”，为结束文革立下首功。',
    preCrBio: '山西交城出身的抗日干部，1949年南下长期在湖南湘潭（毛泽东故乡）及湖南省委任职，以忠厚务实、重视农田水利建设著称。',
    duringCrBio: '1971年初调京进入国务院业务组，九一三事件后参与林彪专案审查，1973年入政治局，1975年任副总理兼公安部长；1976年周恩来逝世后获毛破格提名为代总理，4月“四七决议”升任党中央第一副主席兼总理并获毛手书“你办事，我放心”；唐山大地震亲赴灾区深得民心；1976年10月6日晚主导怀仁堂行动抓捕“四人帮”。',
    keyEventIds: ['evt-088', 'evt-092', 'evt-093', 'evt-095', 'evt-098', 'evt-099', 'evt-105'],
    politicalStanceChanges: '1976年果断终结文革动乱，但1977—1978年因坚持“两个凡是”在拨乱反正和真理标准讨论中逐渐处于被动，1980—1981年和平辞去最高党政军职务。',
    relations: [
      { targetId: 'per-017', targetName: '叶剑英', relationType: 'alliance', period: '1976—1978', startYear: 1976, endYear: 1978, description: '共同决策实施1976年10月6日粉碎“四人帮”。', evidenceType: 'fact', sourceIds: ['src-059', 'src-066'] },
      { targetId: 'per-005', targetName: '邓小平', relationType: 'conflict', period: '1977—1980', startYear: 1977, endYear: 1980, description: '围绕“两个凡是”、平反力度与改革开放路线逐步出现领导权更替。', evidenceType: 'fact', sourceIds: ['src-057', 'src-096'] }
    ],
    persecutionExperience: '1967年曾在湖南一度受造反派冲击，后平稳过关。',
    subsequentFate: '1980—1981年和平退位，此后仍长期当选中央委员直至2002年中共十六大，2008年8月20日在北京病逝，享年87岁。',
    evaluations: [
      { perspective: '近年党史客观重估（韩钢、官方2008年讣告）', content: '充分肯定其在粉碎“四人帮”中起到的不可替代决定性作用、推动经济恢复与对外开放考察的历史功绩，同时客观指出“两个凡是”和洋跃进的思想局限。', sourceId: 'src-038' }
    ],
    sourceIds: ['src-038', 'src-059', 'src-066', 'src-094'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-021',
    name: '杨成武',
    birthYear: 1914,
    deathYear: 2004,
    identity: '中国人民解放军开国上将、代总参谋长（1966—1968）',
    category: 'military',
    roles: ['代总参谋长（1966—1968）', '福州军区司令员（1977—1983）', '全国政协副主席'],
    summary: '文革初期临危代理总参谋长并负责毛泽东1967年夏南巡安全与传话清洗王力关锋，却在1968年3月突发“杨余傅事件”遭撤职关押六年多，1974年获毛亲自平反。',
    preCrBio: '长征飞夺泸定桥、抗战击毙阿部规秀的著名战将，1955年授上将衔，1965年底罗瑞卿倒台后接任代总参谋长。',
    duringCrBio: '1966—1967年处于毛泽东、林彪与江青之间的微妙夹缝，1967年8月替毛向周恩来传达处理王力、关锋指示；1968年3月因傅崇碧赴钓鱼台查档案触怒江青及军内权力平衡，突发“杨余傅事件”被扣押软禁直至1974年复出。',
    keyEventIds: ['evt-031', 'evt-036'],
    politicalStanceChanges: '文革初期积极忠实执行毛林指示，遭冤屈关押后彻底认清极左权斗残酷。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'conflict', period: '1968—1976', startYear: 1968, endYear: 1976, description: '1968年遭江青与林彪联手以“杨余傅事件”打倒。', evidenceType: 'fact', sourceIds: ['src-036'] }
    ],
    persecutionExperience: '1968年3月至1974年被隔离关押六年，长女杨易受迫害致死，多名亲属遭牵连。',
    subsequentFate: '1974年7月毛泽东承认“杨余傅事件搞错了”，随即复出任副总参谋长、福州军区司令员及全国政协副主席，2004年2月14日逝世，享年89岁。',
    evaluations: [
      { perspective: '军史研究', content: '杨余傅事件深刻揭示了文革中期中央文革与军委高层之间变幻莫测的权力交易。', sourceId: 'src-036' }
    ],
    sourceIds: ['src-026', 'src-036', 'src-071'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-022',
    name: '黄永胜',
    birthYear: 1910,
    deathYear: 1983,
    identity: '中国人民解放军开国上将、总参谋长、军委办事组组长（1968—1971）',
    category: 'military',
    roles: ['广州军区司令员（1955—1968）', '解放军总参谋长、中共九大政治局委员（1968—1971）'],
    summary: '林彪四野旧部，“杨余傅事件”后出任总参谋长并掌军委办事组；1970年庐山会议站队林彪，1971年九一三事件后被隔离审查，1981年被判刑18年。',
    preCrBio: '参加秋收起义，长征与抗战、解放战争时期长期在林彪麾下任纵队及兵团司令，1955年授上将衔，主政广州军区十余年。',
    duringCrBio: '1968年3月调京接任总参谋长兼军委办事组组长，1969年九大进入政治局，并经手下发“林副主席一号命令”；1970年庐山会议后在批陈整风中屡遭毛泽东点名批评；1971年9月24日与吴法宪、李作鹏、邱会作一同被隔离审查。',
    keyEventIds: ['evt-036', 'evt-051', 'evt-055', 'evt-063', 'evt-104'],
    politicalStanceChanges: '高度依附林彪军内派系，与叶群联系密切，在军委办事组期间参与打击老帅与部分军内迫害。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'hierarchy', period: '1968—1971', startYear: 1968, endYear: 1971, description: '林彪军委办事组首席干将。', evidenceType: 'fact', sourceIds: ['src-008', 'src-071'] }
    ],
    persecutionExperience: '1971年9月起隔离审查，1981年依法公开审判。',
    subsequentFate: '1981年1月被判处有期徒刑18年，同年保外就医安置青岛，1983年4月26日病逝，终年72岁。',
    evaluations: [
      { perspective: '司法判决与军史研究', content: '特别法庭认定其参与林彪集团迫害老干部与军内阴谋活动；其晚年家属回忆及部分军史研究指出其对林立果政变细节并不知情，但对文革军内冤案确有严重责任。', sourceId: 'src-008' }
    ],
    sourceIds: ['src-008', 'src-036', 'src-071'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-023',
    name: '吴法宪',
    birthYear: 1915,
    deathYear: 2004,
    identity: '中国人民解放军开国中将、空军司令员（1965—1971）、中共九大政治局委员',
    category: 'military',
    roles: ['空军司令员（1965—1971）', '副总参谋长兼军委办事组副组长（1968—1971）'],
    summary: '林彪核心亲信之一，将空军指挥调动大权违规授予林立果（“一切调动、一切指挥”），1970年庐山会议猛轰张春桥，1971年九一三后被隔离审查，晚年留有详实回忆录《岁月艰难》。',
    preCrBio: '红军时期长征干将，四野纵队及兵团政委，1955年授中将衔，1965年接替病逝的刘亚楼任空军司令员。',
    duringCrBio: '1968年协助拿下余立金后全面掌控空军，1969年将年仅24岁的林立果提拔为空军司令部办公室副主任兼作战部副部长并口头授权其在空军“可以指挥一切、调动一切”，客观上为林立果组建“联合舰队”与九一三盗用专机提供了便利；1970年庐山会议积极鼓吹“天才论”遭毛泽东严斥，1971年9月24日被捕。',
    keyEventIds: ['evt-036', 'evt-055', 'evt-062', 'evt-063', 'evt-104'],
    politicalStanceChanges: '文革中高度忠诚林彪与叶群，1981年审判中认罪态度较为诚恳。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'hierarchy', period: '1966—1971', startYear: 1966, endYear: 1971, description: '长期追随林彪并向林立果违规放权。', evidenceType: 'fact', sourceIds: ['src-008', 'src-071'] }
    ],
    persecutionExperience: '1971年9月起隔离审查并接受公开审判。',
    subsequentFate: '1981年判刑17年，同年保外就医安置山东济南，晚年撰写两卷本回忆录《岁月艰难》，2004年10月17日病逝，终年89岁。',
    evaluations: [
      { perspective: '司法与史学评估', content: '违规向林立果交出空军指挥权构成重大渎职与政治罪责，其晚年回忆录为研究九大、庐山会议与九一三提供了重要军方口述参照。', sourceId: 'src-071' }
    ],
    sourceIds: ['src-008', 'src-071', 'src-047'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-024',
    name: '李作鹏',
    birthYear: 1914,
    deathYear: 2009,
    identity: '中国人民解放军开国中将、海军第一政治委员（1967—1971）、中共九大政治局委员',
    category: 'military',
    roles: ['海军第一政治委员（1967—1971）', '副总参谋长兼军委办事组成员'],
    summary: '林彪集团核心将领之一，九一三夜处理周恩来关于山海关机场256号专机放飞指示时篡改传达口径，1971年9月24日被隔离审查，1981年判刑17年。',
    preCrBio: '抗战及解放战争时期四野著名参谋长与纵队司令（抗战中毒气伤致右眼失明常戴墨镜），1955年授中将衔。',
    duringCrBio: '文革初期打倒海军政委苏振华后出任海军第一政委；1970年庐山会议附和林彪反张春桥；1971年9月12日晚周恩来指示山海关海军机场256号专机必须由“周恩来、黄永胜、吴法宪、李作鹏四个人一起下命令才能起飞”，李作鹏向机场传达时改为“四个首长其中一个指示放飞才放飞”，客观上成为特别法庭定罪的核心事实之一。',
    keyEventIds: ['evt-055', 'evt-062', 'evt-063', 'evt-104'],
    politicalStanceChanges: '文革期间深陷军内派系与林彪集团利益捆绑。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'hierarchy', period: '1966—1971', startYear: 1966, endYear: 1971, description: '军委办事组四核心将领之一。', evidenceType: 'fact', sourceIds: ['src-008', 'src-071'] }
    ],
    persecutionExperience: '1971年9月隔离审查并接受公开审判。',
    subsequentFate: '1981年判刑17年，不久保外就医安置山西太原，2009年1月3日病逝于北京，终年94岁。',
    evaluations: [
      { perspective: '司法判决与军史辨析', content: '特别法庭认定其擅改周恩来禁飞指令并参与迫害海军干部；其晚年回忆则辩称当晚对林彪外逃不知情，学界常将双方档案文本并列比对。', sourceId: 'src-008' }
    ],
    sourceIds: ['src-008', 'src-071', 'src-047'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-025',
    name: '邱会作',
    birthYear: 1914,
    deathYear: 2002,
    identity: '中国人民解放军开国中将、总后勤部部长（1959—1971）、中共九大政治局委员',
    category: 'military',
    roles: ['解放军总后勤部部长（1959—1971）', '副总参谋长兼军委办事组成员'],
    summary: '文革初期险被总后造反派打倒，获林彪叶群亲自保下后彻底倒向林彪集团并在总后大搞清查迫害，1971年九一三后被审查判刑16年，晚年留有丰富口述回忆。',
    preCrBio: '长征红军总供给部干部、四野后勤与纵队政委，1955年授中将衔，1959年起主管全军后勤与援越物资保障。',
    duringCrBio: '1967年初遭总后造反派残酷批斗，经林彪、叶群强力营救复职并兼副总长；此后感恩效忠林彪集团，在总后清查中制造多起冤案，1970年庐山会议附和反张春桥，1971年9月24日被捕。',
    keyEventIds: ['evt-055', 'evt-063', 'evt-104'],
    politicalStanceChanges: '因文革初期险遭批斗致死被林彪所救，由此陷入对林彪集团的深度人身依附。',
    relations: [
      { targetId: 'per-004', targetName: '林彪', relationType: 'hierarchy', period: '1967—1971', startYear: 1967, endYear: 1971, description: '获林彪营救后成为军委办事组四核心成员。', evidenceType: 'fact', sourceIds: ['src-071'] }
    ],
    persecutionExperience: '1967年曾遭造反派酷刑批斗；1971年9月起隔离审查并公开受审。',
    subsequentFate: '1981年判刑16年，保外就医安置陕西西安，2002年7月18日病逝于北京，终年88岁。',
    evaluations: [
      { perspective: '司法与史学评估', content: '对其在总后大搞逼供信迫害干部罪行依法追责；其晚年《邱会作回忆录》与父子对话录成为研究文革高层内幕的重要参照口述之一。', sourceId: 'src-071' }
    ],
    sourceIds: ['src-008', 'src-071'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-026',
    name: '王力',
    birthYear: 1922,
    deathYear: 1996,
    identity: '中央文革小组成员、中联部副部长、原中央文革宣传组组长（1966—1967）',
    category: 'central-crg',
    roles: ['中央文革小组成员（1966—1967）', '中央宣传组组长'],
    summary: '参与起草《九评》《五一六通知》《十六条》，1967年7月在武汉引发“七二〇事件”被揪斗，返京受英雄般欢迎后发表“八七讲话”冲击外交部，仅三周后即遭毛泽东抛出关押秦城十五年。',
    preCrBio: '抗战及解放战争时期在山东从事宣传工作，建国后任中联部处长、副部长，参与钓鱼台“九评”起草。',
    duringCrBio: '1966年5月进入中央文革小组，一度权倾一时；1967年7月20日在武汉东湖宾馆遭“百万雄师”与部分官兵揪斗负伤，返京后煽动“揪军内一小撮”并在8月7日对胡仁奎、姚登山等外交部造反派发表夺权讲话，引发火烧英国代办处风波；1967年8月30日遭隔离审查，关押秦城监狱至1982年免予起诉释放。',
    keyEventIds: ['evt-002', 'evt-028', 'evt-030', 'evt-031'],
    politicalStanceChanges: '1966—1967年夏充当最激进笔杆子与运动推手，1967年8月底沦为极左失控的政治替罪羊。',
    relations: [
      { targetId: 'per-027', targetName: '关锋', relationType: 'alliance', period: '1966—1967', startYear: 1966, endYear: 1967, description: '同属中央文革激进核心，合称“王关戚”并同日倒台。', evidenceType: 'fact', sourceIds: ['src-068'] },
      { targetId: 'per-049', targetName: '陈再道', relationType: 'conflict', period: '1967—1967', startYear: 1967, endYear: 1967, description: '武汉七二〇事件正面冲突双方。', evidenceType: 'fact', sourceIds: ['src-068', 'src-069'] }
    ],
    persecutionExperience: '1967年8月底起未审关押秦城监狱达15年（至1982年免予起诉释放）。',
    subsequentFate: '1982年释放，晚年撰写《王力反思录》，1996年10月21日在北京病逝，终年74岁。',
    evaluations: [
      { perspective: '史学界评价', content: '其从文革炙手可热的秀才到十五年阶下囚的急剧浮沉，生动折射出文革激进笔杆子的工具命运。', sourceId: 'src-068' }
    ],
    sourceIds: ['src-068', 'src-026', 'src-037'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-027',
    name: '关锋',
    birthYear: 1919,
    deathYear: 2005,
    identity: '原《红旗》杂志副总编辑、中央文革小组成员（1966—1967）',
    category: 'central-crg',
    roles: ['中央文革小组成员（1966—1967）', '全军文革小组副组长'],
    summary: '哲学史研究者出身的文革笔杆子，1967年夏积极推动《红旗》八一社论“揪军内一小撮”，同年8月30日与王力一同被隔离审查关押秦城十五年。',
    preCrBio: '山东庆云人，建国后任山东政治研究室干部、后调《红旗》杂志社，曾发表多篇先秦哲学（庄子、孔子）研究论文。',
    duringCrBio: '1966年入选中央文革小组，兼任全军文革副组长，深度参与批判“三家村”、推动“反击二月逆流”及1967年8月鼓吹“揪军内一小撮”；1967年8月30日与王力一同被毛泽东抛弃隔离审查。',
    keyEventIds: ['evt-002', 'evt-031', 'evt-108'],
    politicalStanceChanges: '1966—1967年积极投身极左理论鼓吹，1982年获释后淡出政治回归先秦哲学研究。',
    relations: [
      { targetId: 'per-026', targetName: '王力', relationType: 'alliance', period: '1966—1967', startYear: 1966, endYear: 1967, description: '中央文革核心撰稿搭档，同日被隔离审查。', evidenceType: 'fact', sourceIds: ['src-068'] }
    ],
    persecutionExperience: '1967年8月底起被长期隔离关押至1982年免予起诉释放。',
    subsequentFate: '1982年释放，晚年以“古棣”等笔名出版多部老子、孙子与先秦哲学注译著作，2005年6月病逝，终年86岁。',
    evaluations: [
      { perspective: '党史研究', content: '与王力、戚本禹共同构成1966—1967年文革最狂飙阶段的激进笔杆子群体。', sourceId: 'src-037' }
    ],
    sourceIds: ['src-026', 'src-037', 'src-068'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-028',
    name: '戚本禹',
    birthYear: 1931,
    deathYear: 2016,
    identity: '中央文革小组成员、中共中央办公厅代主任（1966—1968）',
    category: 'central-crg',
    roles: ['中央文革小组成员', '中共中央办公厅秘书局副局长、代主任'],
    summary: '以发表《评李秀成自述》和影射刘少奇的《爱国主义还是卖国主义？》闻名，鼓动红卫兵曲阜讨孔、揪彭德怀与中南海揪刘，1968年1月被隔离关押，1983年被判刑18年。',
    preCrBio: '1950年起进入中共中央办公厅秘书室工作，1963年因批李秀成文章受毛泽东注意，1965年发表《为革命而研究历史》。',
    duringCrBio: '1966年入选中央文革小组并主管高校红卫兵联络与历史文艺批判；1966年底策动谭厚兰曲阜砸孔庙及劫持彭德怀回京；1967年4月发表《爱国主义还是卖国主义？》掀起全国批刘狂潮，同期点名封杀遇罗克《出身论》并参与中南海“揪刘火线”；1968年1月因被指卷入极左派活动遭毛泽东与江青抛弃，关押秦城监狱。',
    keyEventIds: ['evt-002', 'evt-015', 'evt-023', 'evt-024', 'evt-025', 'evt-031'],
    politicalStanceChanges: '文革前两年极度激进张扬，1968年1月迅速失势入狱，晚年仍未对其文革立场作彻底反省。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'hierarchy', period: '1966—1968', startYear: 1966, endYear: 1968, description: '早期充当江青联络红卫兵与打击对手的干将，1968年初被江青彻底切割抛弃。', evidenceType: 'fact', sourceIds: ['src-026', 'src-037'] }
    ],
    persecutionExperience: '1968年1月起关押秦城监狱，1983年北京市中级人民法院判处有期徒刑18年（折抵刑期至1986年释放）。',
    subsequentFate: '1986年刑满释放后在上海图书馆等处整理资料，2016年4月20日在上海病逝，终年84岁。',
    evaluations: [
      { perspective: '史学界评价', content: '对煽动曲阜文物破坏、劫持彭德怀、封杀遇罗克及批斗刘少奇负有明确直接责任；其晚年香港出版的回忆录立场偏颇，使用时须严格结合档案核对。', sourceId: 'src-037' }
    ],
    sourceIds: ['src-026', 'src-037', 'src-078'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-029',
    name: '宋彬彬',
    birthYear: 1947,
    deathYear: 2024,
    identity: '原北京师范大学附属女子中学红卫兵代表、地质学者',
    category: 'red-guard-rebel',
    roles: ['北师大女附中高三学生（1966）', '“八一八”天安门城楼献袖章学生代表'],
    summary: '中共元老宋任穷之女，1966年8月18日在天安门城楼为毛泽东佩戴红卫兵袖章，因官媒报道“要武嘛”成为“红八月”最著名符号；晚年公开澄清历史细节并就校内暴力悲剧诚恳道歉。',
    preCrBio: '1947年生，在北师大女附中就读高中，系老红卫兵兴起时期的高干子弟学生群体成员。',
    duringCrBio: '1966年8月5日北师大女附中发生副校长卞仲耘被学生殴打致死悲剧（宋彬彬时为该校革筹成员，事后参与送医并主张制止校内打人）；8月18日在天安门城楼为毛泽东戴上红卫兵袖章，毛问其名后说“要武嘛”，随后《光明日报》等以“宋要武”大加宣传；1968年随知青大潮赴内蒙古锡林郭勒插队，后作为工农兵学员入长春地质学院。',
    keyEventIds: ['evt-008', 'evt-009', 'evt-010'],
    politicalStanceChanges: '1966年后逐渐疏离激进政治，1980年赴美留学获麻省理工学院地球化学博士学位；晚年深入反思文革暴力，于2014年1月公开向母校受难师长道歉。',
    relations: [
      { targetId: 'per-083', targetName: '卞仲耘', relationType: 'organization', period: '1966—1966', startYear: 1966, endYear: 1966, description: '师生关系；宋彬彬晚年公开致歉未能阻止校内暴力保护好卞校长。', evidenceType: 'fact', sourceIds: ['src-065', 'src-081'] }
    ],
    persecutionExperience: '1968年因父亲宋任穷被打倒亦受牵连下乡插队。',
    subsequentFate: '2014年公开道歉引发海内外关于红卫兵一代历史责任与集体反思的广泛讨论；2024年9月16日在美国纽约病逝，终年77岁。',
    evaluations: [
      { perspective: '历史反思界评价', content: '多数观察者肯定其晚年敢于直面历史、公开致歉的勇气，同时指出对于卞仲耘遇害直接行凶者的历史真相至今仍未完全水落石出。', sourceId: 'src-065' }
    ],
    sourceIds: ['src-037', 'src-040', 'src-065', 'src-081'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-030',
    name: '蒯大富',
    birthYear: 1945,
    deathYear: null,
    identity: '清华大学工程化学系学生、“北京高校五大领袖”之一、清华井冈山兵团总负责人',
    category: 'red-guard-rebel',
    roles: ['清华大学井冈山兵团总勤务员（1966—1968）', '北京市革委会常委'],
    summary: '1966年6月因公开炮轰清华大学工作组并被工作组打成“反革命”而闻名全国，工作组撤出后跃升为全中国最具知名度的造反派学生领袖；1968年卷入清华百日大武斗并抗拒工宣队，最终获刑17年。',
    preCrBio: '江苏滨海农家子弟，1963年考入清华大学工程化学系。',
    duringCrBio: '1966年6月贴出质疑清华工作组的大字报遭关押批斗并绝食抗议；7月底工作组撤出后获中央文革平反并迅速成为“三司”核心领袖，策划并实施了1966年底“打倒刘少奇”大游行与1967年4月“智擒王光美”三十万人批斗大会；1968年4—7月在清华领导“团派”与“四一四派”爆发惨烈百日武斗，7月27日团派武装抵抗进驻工宣队致5名工人死亡，次日遭毛泽东严厉斥责，彻底失势并被分配宁夏铝厂监督劳动，1970年隔离审查。',
    keyEventIds: ['evt-004', 'evt-009', 'evt-039', 'evt-043'],
    politicalStanceChanges: '从反工作组抗争学生演变为狂热卷入高层倒刘与校园流血武斗的造反派首领，出狱后反思自己曾“充当政治棋子”。',
    relations: [
      { targetId: 'per-006', targetName: '江青', relationType: 'hierarchy', period: '1966—1968', startYear: 1966, endYear: 1968, description: '受中央文革扶持充当倒刘急先锋，1968年7月被彻底抛弃。', evidenceType: 'fact', sourceIds: ['src-041', 'src-044'] }
    ],
    persecutionExperience: '1966年6—7月曾遭清华工作组关押批判；1970年起受审查，1978年正式逮捕，1983年以反革命宣传煽动罪、杀人罪、诬告陷害罪判处有期徒刑17年（1987年刑满释放）。',
    subsequentFate: '1987年出狱后曾赴山东蓬莱、深圳等地经商办厂，晚年多次接受历史学者唐少杰等访谈。',
    evaluations: [
      { perspective: '校园文革史研究（唐少杰、魏昂德）', content: '其戏剧性的崛起与覆灭集中呈现了造反派学生如何被最高政治动员利用又因派系失控而被彻底清扫的历史宿命。', sourceId: 'src-041' }
    ],
    sourceIds: ['src-041', 'src-044', 'src-082'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-031',
    name: '聂元梓',
    birthYear: 1921,
    deathYear: 2019,
    identity: '北京大学哲学系党总支书记、“全国第一张马列主义大字报”第一署名者、北京高校五大领袖之一',
    category: 'red-guard-rebel',
    roles: ['北京大学文化革命委员会主任（1966—1968）', '北京市革委会副主任'],
    summary: '1966年5月25日在康生派员联络下贴出攻击北大校党委与北京市委的大字报，经毛泽东批示广播震动全国，开启校园造反风暴；后深陷北大派系武斗并迫害大批著名学者，1983年被判刑17年。',
    preCrBio: '河南滑县人，1938年入党，曾在延安学习并在哈尔滨任职，1963年调任北京大学哲学系党总支书记。',
    duringCrBio: '1966年5月25日与宋一平等七人在北大饭厅贴出大字报，6月1日经中央人民广播电台广播后一举成名；执掌“新北大公社”期间迫害北大校长陆平及翦伯赞、季羡林等大批知名教授；1968年与北大多数派系“井冈山兵团”爆发武斗，7月28日受毛泽东严斥后下台，1969年九大任候补中委不久即被下放江西鲤鱼洲农场劳动审查。',
    keyEventIds: ['evt-003', 'evt-006', 'evt-043'],
    politicalStanceChanges: '借“第一张大字报”骤登权力巅峰，最终因校园武斗与政治清洗失势入狱。',
    relations: [
      { targetId: 'per-011', targetName: '康生', relationType: 'hierarchy', period: '1966—1968', startYear: 1966, endYear: 1968, description: '贴大字报前与康生妻子曹轶欧有密切幕后联络。', evidenceType: 'fact', sourceIds: ['src-037', 'src-082'] },
      { targetId: 'per-068', targetName: '季羡林', relationType: 'conflict', period: '1966—1968', startYear: 1966, endYear: 1968, description: '季羡林在《牛棚杂忆》中痛述新北大公社对学者群体的残酷迫害。', evidenceType: 'fact', sourceIds: ['src-072'] }
    ],
    persecutionExperience: '1971年起受隔离审查，1978年被捕，1983年判处有期徒刑17年（1984年保外就医，1986年假释）。',
    subsequentFate: '晚年在北京生活，2005年在香港出版《聂元梓回忆录》，2019年8月28日逝世，终年98岁。',
    evaluations: [
      { perspective: '学术界综合评价', content: '其大字报成为点燃全国文革熊熊大火的引信，对北大及全国知识界遭受的惨重迫害负有重要责任。', sourceId: 'src-037' }
    ],
    sourceIds: ['src-037', 'src-072', 'src-082'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-032',
    name: '谭厚兰',
    birthYear: 1937,
    deathYear: 1982,
    identity: '北京师范大学政教系调干生、“北京高校五大领袖”之一',
    category: 'red-guard-rebel',
    roles: ['北师大井冈山公社负责人（1966—1968）', '北京市革委会常委'],
    summary: '1966年11月在戚本禹鼓动下率队赴山东曲阜“讨孔”，组织砸毁孔庙、孔府、孔林大批珍贵文物古迹；1968年后失势受审查，1982年因宫颈癌保外就医病逝。',
    preCrBio: '湖南望城人，曾任小学教师与县团委干部，1965年作为调干生考入北京师范大学政教系。',
    duringCrBio: '1966年夏率学生反工作组成立“北师大井冈山公社”；同年11月响应中央文革号召率二百余人赴山东曲阜召开“彻底捣毁孔家店”大会，历时近一月砸毁大量古代石碑、塑像并掘开孔林墓葬；1968年7月受毛泽东批评后下放北京军区农场劳动，1970年隔离审查，1978年正式逮捕。',
    keyEventIds: ['evt-011', 'evt-015', 'evt-043'],
    politicalStanceChanges: '文革初期狂热充当“破四旧”激进急先锋，狱中认罪态度较为痛切。',
    relations: [
      { targetId: 'per-028', targetName: '戚本禹', relationType: 'hierarchy', period: '1966—1967', startYear: 1966, endYear: 1967, description: '赴曲阜“讨孔”得到戚本禹直接鼓动与电报支持。', evidenceType: 'fact', sourceIds: ['src-093', 'src-037'] }
    ],
    persecutionExperience: '1970年起受审查，1978年逮捕，1982年6月因患宫颈癌晚期经北京市检察院决定免予起诉并释放治病。',
    subsequentFate: '1982年11月在湖南老家病逝，终年45岁。',
    evaluations: [
      { perspective: '文物保护史与党史评价', content: '曲阜“讨孔”成为“破四旧”破坏中华千年历史文化遗产最令人痛心的标志性恶例之一。', sourceId: 'src-093' }
    ],
    sourceIds: ['src-037', 'src-093', 'src-082'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-033',
    name: '王大宾',
    birthYear: 1941,
    deathYear: 2019,
    identity: '北京地质学院学生、“北京高校五大领袖”之一、“地派”核心代表',
    category: 'red-guard-rebel',
    roles: ['北京地质学院东方红公社负责人（1966—1968）', '北京市革委会常委'],
    summary: '领导北京地质学院“东方红公社”，组织“地派”与“天派”对立，参与劫持彭德怀回京及批斗薄一波等老干部，1983年判刑9年，出狱后在四川经商治学。',
    preCrBio: '四川凉山会理县农家出身，1961年考入北京地质学院探工专业。',
    duringCrBio: '1966年夏反地质部工作组成立“地质东方红”；同年冬配合北航红旗赴成都劫持彭德怀返京；1967年成为北京高校“地派”主要头目，与蒯大富、韩爱晶的“天派”展开激烈派斗；1968年7月遭毛泽东斥责后分配成都探矿机械厂，1971年起受隔离审查。',
    keyEventIds: ['evt-009', 'evt-015', 'evt-043'],
    politicalStanceChanges: '出狱后对其文革参与劫持老帅和派斗行为多次表达悔意。',
    relations: [
      { targetId: 'per-034', targetName: '韩爱晶', relationType: 'conflict', period: '1967—1968', startYear: 1967, endYear: 1968, description: '北京高校“地派”与“天派”长期对立的代表人物。', evidenceType: 'fact', sourceIds: ['src-044'] }
    ],
    persecutionExperience: '1978年正式被捕，1983年判处有期徒刑9年（因羁押折抵不久释放）。',
    subsequentFate: '出狱后在成都从事金刚石制品研发与企业管理，2019年6月26日在四川病逝，终年78岁。',
    evaluations: [
      { perspective: '文革红卫兵史研究', content: '其从普通农家大学生卷入首都政治风暴的经历，是观察高校“天派”“地派”分裂格局的典型样本。', sourceId: 'src-044' }
    ],
    sourceIds: ['src-044', 'src-082', 'src-083'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-034',
    name: '韩爱晶',
    birthYear: 1945,
    deathYear: null,
    identity: '北京航空学院学生、“北京高校五大领袖”之一、“天派”代表',
    category: 'red-guard-rebel',
    roles: ['北京航空学院红旗战斗队总勤务员（1966—1968）', '北京市革委会常委'],
    summary: '1966年秋率学生静坐国防科委门前28昼夜一举成名，随后直接参与劫持并带头暴力殴打彭德怀元帅，并私设牢房迫害校内师生，1983年被判刑15年。',
    preCrBio: '江苏涟水人，1964年考入北京航空学院。',
    duringCrBio: '1966年8月底率“北航红旗”在国防科委门前静坐28天获中央文革支持；1966年底组织人马从成都绑架彭德怀回京，并在1967年7月批斗彭德怀时公然动手殴打70岁老帅致其多根肋骨骨折；在校内私设监狱制造多起严重迫害事件；1968年7月受毛泽东训斥后失势，1969年分配湖南株洲航空厂，1971年起隔离审查。',
    keyEventIds: ['evt-009', 'evt-015', 'evt-043'],
    politicalStanceChanges: '文革前两年极端迷信权力与暴力批斗，晚年对殴打彭德怀等罪行公开悔过。',
    relations: [
      { targetId: 'per-013', targetName: '彭德怀', relationType: 'conflict', period: '1966—1967', startYear: 1966, endYear: 1967, description: '带头劫持并在批斗会上暴力殴打彭德怀致重伤。', evidenceType: 'fact', sourceIds: ['src-083'] }
    ],
    persecutionExperience: '1975年转劳动改造，1979年正式逮捕，1983年判处有期徒刑15年（1986年刑满释放）。',
    subsequentFate: '出狱后先后在湖南、广东深圳国企及民企工作直至退休。',
    evaluations: [
      { perspective: '司法与历史评价', content: '其带头殴打开国元帅彭德怀的行为成为红卫兵暴力突破人性底线的极端例证。', sourceId: 'src-083' }
    ],
    sourceIds: ['src-044', 'src-082', 'src-083'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-035',
    name: '遇罗克',
    birthYear: 1942,
    deathYear: 1970,
    identity: '北京人民机器厂青年徒工、《出身论》作者、文革民间思想先驱',
    category: 'dissident-victim',
    roles: ['北京人民机器厂学徒工', '《中学文革报》核心撰稿人'],
    summary: '在血统论肆虐的1966—1967年挺身撰写长文《出身论》，系统反对家庭出身歧视、捍卫公民平等权利，于1970年“一打三反”中遭错杀，1979年获彻底平反。',
    preCrBio: '父母均为知识分子并于1957年被打成右派，致使品学兼优的遇罗克两次高考成绩优异却因家庭出身被拒之大学门外，被迫进厂做学徒工。',
    duringCrBio: '1966年下半年起以极高理论素养起草《出身论》，1967年1月18日刊发于《中学文革报》第1期，瞬间传遍大江南北，鼓舞无数出身“黑五类”青年；1967年4月遭戚本禹点名定性为“大毒草”；1968年1月5日被捕入狱，狱中拒绝妥协，1970年3月5日在北京工人体育场公审后被处决，年仅27岁。',
    keyEventIds: ['evt-009', 'evt-023', 'evt-054', 'evt-103'],
    politicalStanceChanges: '始终坚持理性、平等与人道主义信念，以独立思考直面血统论与极左专制。',
    relations: [
      { targetId: 'per-028', targetName: '戚本禹', relationType: 'conflict', period: '1967—1967', startYear: 1967, endYear: 1967, description: '戚本禹公开表态封杀《出身论》，直接导致遇罗克遭抓捕。', evidenceType: 'fact', sourceIds: ['src-078'] }
    ],
    persecutionExperience: '1968年1月被捕，遭受两年关押审讯，1970年3月5日被以“现行反革命罪”枪决。',
    subsequentFate: '1979年11月21日北京市中级人民法院宣告遇罗克无罪、彻底平反，1980年《光明日报》发表长文纪念其思想勇气。',
    evaluations: [
      { perspective: '国内外思想史与公民史评价', content: '被公认为文革黑暗年代最早发出公民平等呐喊的思想英雄，其《出身论》具有超越时代的人权与宪政启蒙价值。', sourceId: 'src-078' }
    ],
    sourceIds: ['src-030', 'src-078', 'src-040'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-036',
    name: '张志新',
    birthYear: 1930,
    deathYear: 1975,
    identity: '中共辽宁省委宣传部干事、坚持真理的革命烈士',
    category: 'dissident-victim',
    roles: ['中共辽宁省委宣传部文艺处干事'],
    summary: '在文革极左高压下公开发表质疑个人崇拜、反对迫害彭德怀与刘少奇、批判林彪江青路线的清醒见解，入狱六年拒绝屈服，1975年4月4日惨遭割喉枪决，1979年获平反并追认烈士。',
    preCrBio: '天津人，中国人民大学俄语系毕业，1955年入党，1962年起任中共辽宁省委宣传部干事，热爱小提琴与文艺工作。',
    duringCrBio: '1968—1969年在盘锦五七干校接受审查期间，坦诚表达对文革路线、林彪崇拜及冤假错案的强烈怀疑；1969年9月以“现行反革命罪”被捕，判处无期徒刑，在狱中饱受非人酷刑与精神折磨仍坚持独立信念；1975年2月经辽宁省委常委会改判死刑，4月4日临刑前被强行割断气管后在沈阳大洼刑场枪决，年仅45岁。',
    keyEventIds: ['evt-018', 'evt-082', 'evt-103'],
    politicalStanceChanges: '作为一名真诚的青年共产党员，通过独立阅读经典与观察现实，完成了对个人崇拜与极左路线的彻底反思。',
    relations: [],
    persecutionExperience: '六年残酷监禁、强迫离婚、精神摧残直至临刑割喉枪决，骇人听闻。',
    subsequentFate: '1979年3月31日中共辽宁省委为其彻底平反并追认革命烈士；同年6月《光明日报》发表《一份血写的报告》，全国震动，极大加速中国社会主义法制重建。',
    evaluations: [
      { perspective: '官方与社会共识', content: '被誉为“中华民族的优秀女儿、坚持真理的光辉榜样”，其惨案直接唤起全社会对保障言论权利与废止野蛮刑讯的强烈呼吁。', sourceId: 'src-079' }
    ],
    sourceIds: ['src-079', 'src-038'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-037',
    name: '吴晗',
    birthYear: 1909,
    deathYear: 1969,
    identity: '著名明史学家、北京市副市长、《海瑞罢官》作者',
    category: 'intellectual-cultural',
    roles: ['清华大学历史系教授', '北京市副市长（1949—1966）', '中国民主同盟副主席'],
    summary: '应1959年春学习海瑞号召创作京剧《海瑞罢官》，却在1965年11月遭姚文元长文罗织“为彭德怀翻案”罪名，成为点燃文化大革命的第一个牺牲品，1969年10月含冤死于狱中。',
    preCrBio: '著名明史专家，《朱元璋传》作者，抗战期间积极投身西南联大民主运动，1949年后任北京市副市长主管文教卫生，兼与邓拓、廖沫沙合写杂文《三家村札记》。',
    duringCrBio: '1965年11月《海瑞罢官》遭公开政治围攻，1966年5月又与邓拓、廖沫沙被打成“三家村反党集团”；文革爆发后屡遭残酷批斗毒打，1968年3月被关押入狱，1969年10月11日含冤死于狱中（具体伤情与临终待遇惨不忍睹）；其夫人袁震早在同年3月亦受迫害离世，养女吴小彦数年后亦含冤自尽。',
    keyEventIds: ['evt-001', 'evt-103'],
    politicalStanceChanges: '一贯拥护新政权与严谨治史，无辜卷入最高层政治博弈。',
    relations: [
      { targetId: 'per-009', targetName: '姚文元', relationType: 'conflict', period: '1965—1966', startYear: 1965, endYear: 1966, description: '姚文元奉命撰写批判文章将吴晗推入政治深渊。', evidenceType: 'fact', sourceIds: ['src-022'] },
      { targetId: 'per-042', targetName: '彭真', relationType: 'hierarchy', period: '1949—1966', startYear: 1949, endYear: 1966, description: '作为北京市副市长长期在彭真领导下工作，批判吴晗实为剑指彭真北京市委。', evidenceType: 'fact', sourceIds: ['src-004', 'src-037'] }
    ],
    persecutionExperience: '遭受全国范围报刊围攻、屡次殴打批斗与牢狱虐待致死，家破人亡。',
    subsequentFate: '1979年7月中共北京市委正式为吴晗及“三家村”冤案彻底平反昭雪。',
    evaluations: [
      { perspective: '史学界定论', content: '完全证实《海瑞罢官》系纯历史剧创作，吴晗惨案系文革政治文字狱开端与知识分子厄运缩影。', sourceId: 'src-022' }
    ],
    sourceIds: ['src-022', 'src-004', 'src-037'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-038',
    name: '老舍',
    birthYear: 1899,
    deathYear: 1966,
    identity: '原名舒庆春，现代杰出小说家、剧作家、“人民艺术家”',
    category: 'intellectual-cultural',
    roles: ['中国作家协会副主席', '北京市文联主席'],
    summary: '《骆驼祥子》《茶馆》《四世同堂》作者，在1966年8月23日北京“红八月”中于国子监文庙遭红卫兵野蛮批斗毒打，次日（8月24日）含恨投北京太平湖自尽。',
    preCrBio: '满族正红旗出身的北京平民作家，1949年底应周恩来邀请自美国归国，创作《龙须沟》《茶馆》等不朽名剧，获北京市政府授予“人民艺术家”称号。',
    duringCrBio: '1966年8月23日，刚病愈出院的老舍坚持前往北京市文联上班，旋即与萧军、荀慧生等近三十位文艺家被押往国子监孔庙，在焚烧戏装的大火前跪地遭受中学生红卫兵皮带铜扣猛烈毒打致血流满面，当夜被护送回家时遍体鳞伤；次日（8月24日）清晨离开家门，独自在太平湖畔枯坐整日后投湖自尽，终年67岁。',
    keyEventIds: ['evt-010', 'evt-011'],
    politicalStanceChanges: '一生热爱故土与平民百姓，无法承受人格尊严被彻底践踏的奇耻大辱。',
    relations: [],
    persecutionExperience: '1966年8月23日遭红卫兵公开毒打凌辱，次日被迫自尽。',
    subsequentFate: '1978年6月3日北京市举行老舍骨灰安放仪式（因当年未留骨灰，盒内仅放一副眼镜与一支钢笔），彻底平反恢复“人民艺术家”名誉。',
    evaluations: [
      { perspective: '中国现当代文学史与社会史', content: '老舍投湖是1966年“红八月”摧毁中国现代文化尊严最具震痛力的历史悲剧。', sourceId: 'src-077' }
    ],
    sourceIds: ['src-065', 'src-077', 'src-052'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-039',
    name: '傅雷',
    birthYear: 1908,
    deathYear: 1966,
    identity: '中国杰出文学翻译家、艺术评论家、《傅雷家书》作者',
    category: 'intellectual-cultural',
    roles: ['巴尔扎克与罗曼·罗兰著作中文翻译家', '原上海市政协委员'],
    summary: '以严谨如金的译笔将巴尔扎克、罗曼·罗兰与丹纳介绍给中文世界；1958年被错划为右派，1966年9月初在上海遭连续四天三夜野蛮抄家罚跪凌辱，与夫人朱梅馥写下平静详尽遗书后双双自尽。',
    preCrBio: '早年留学法国，毕生专注外国文学翻译与艺术批评，译著五百余万字，育有著名钢琴家傅聪与编辑傅敏；1958年因拒绝违心检讨被划为右派。',
    duringCrBio: '1966年8月30日至9月2日，上海音乐学院等红卫兵闯入傅雷江苏路寓所连续抄家四天三夜，毁损珍贵资料、强迫傅雷夫妇戴高帽罚跪并搜出旧存亲友寄放物品诬为“反党罪证”；9月3日凌晨，傅雷写下交代清楚每一笔房租、保姆工资与火葬费的详尽遗书，与夫人朱梅馥双双自缢身亡，终年58岁。',
    keyEventIds: ['evt-010', 'evt-012'],
    politicalStanceChanges: '一生恪守中国传统士大夫“士可杀不可辱”的清白气节与现代知识分子独立人格。',
    relations: [],
    persecutionExperience: '1958年错划右派，1966年9月连续四昼夜抄家批斗凌辱，被迫夫妇双双自尽。',
    subsequentFate: '1979年4月上海市文联与中国作协上海分会为傅雷夫妇举行隆重追悼会彻底平反；1981年《傅雷家书》出版感动数代中国读者。',
    evaluations: [
      { perspective: '文化史评价', content: '傅雷夫妇之死是中国现代翻译事业与人文精神不可弥补的惨重损失。', sourceId: 'src-077' }
    ],
    sourceIds: ['src-065', 'src-077'],
    verificationStatus: 'verified'
  },
  {
    id: 'per-040',
    name: '马思聪',
    birthYear: 1912,
    deathYear: 1987,
    identity: '中国现代杰出小提琴家、作曲家、首任中央音乐学院院长',
    category: 'intellectual-cultural',
    roles: ['中央音乐学院院长（1950—1966）', '中国音乐家协会副主席'],
    summary: '《思乡曲》作者，1966年夏在中央音乐学院遭关押“牛棚”、戴高帽、泼墨水与逼迫吃草等极端侮辱，1967年1月携家人冒险经香港出走美国，1985年获中国官方彻底平反。',
    preCrBio: '留学法国巴黎音乐学院，抗战期间创作名曲《思乡曲》，1950年起出任中央音乐学院首任院长。',
    duringCrBio: '1966年6月后在中央音乐学院被打成“反动学术权威”，遭红卫兵抄家、剃阴阳头、挂黑牌殴打甚至强逼吃草；1967年1月15日，忍无可忍的马思聪偕夫人王慕理及子女乘电动渔船从广州偷渡至香港，旋赴美国定居并公开讲述文革受辱真相；此事随即被康生、谢富治定为“叛国投敌案”，株连其数十名在华亲属与学生遭受残酷审讯（其兄嫂、岳母等相继含冤离世）。',
    keyEventIds: ['evt-010', 'evt-012'],
    politicalStanceChanges: '被迫流亡海外仍心系故土，晚年致力于两岸与海外音乐创作。',
    relations: [],
    persecutionExperience: '1966年遭受极端人格侮辱与暴力批斗，出走后大批在华亲友惨遭株连迫害。',
    subsequentFate: '1985年文化部与中央音乐学院正式发文件彻底平反并欢迎其回国，1987年5月20日因心脏手术并发症病逝于美国费城，终年75岁；2007年骨灰归葬广州白云山。',
    evaluations: [
      { perspective: '音乐史与当代史评价', content: '其被迫出走与亲属遭株连的悲剧，让世界在1967年最早直面中国高级知识分子在文革中承受的非人凌辱。', sourceId: 'src-084' }
    ],
    sourceIds: ['src-084', 'src-065'],
    verificationStatus: 'verified'
  }
];
