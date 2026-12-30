import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dataDir = path.join(root, 'src', 'data');

async function loadTs(relPath) {
  return import(pathToFileURL(path.join(dataDir, relPath)).href);
}

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

async function main() {
  const [
    { SOURCES },
    { BACKGROUND_TOPICS },
    { EVENTS },
    { PEOPLE },
    { TOPICS },
    { REGIONS },
    { PERSECUTION_CASES },
    { DAILY_LIFE_GROUPS, DAILY_LIFE_DIMENSIONS },
    { ECONOMY_SERIES, ECONOMY_THEMES },
    { CULTURE_TOPICS },
    { MILITARY_DIPLOMACY_TOPICS, DIPLOMATIC_TIMELINE },
    { HISTORIOGRAPHY_CLAIMS },
    { CONCEPTS },
    { GRAPH_NODES, GRAPH_EDGES },
    { GALLERY_ITEMS },
    { LEARNING_STAGES },
    { AFTERMATH_MILESTONES, LONG_TERM_IMPACTS }
  ] = await Promise.all([
    loadTs('sources.ts'),
    loadTs('background.ts'),
    loadTs('events.ts'),
    loadTs('people.ts'),
    loadTs('topics.ts'),
    loadTs('regions.ts'),
    loadTs('cases.ts'),
    loadTs('dailyLife.ts'),
    loadTs('economy.ts'),
    loadTs('culture.ts'),
    loadTs('militaryDiplomacy.ts'),
    loadTs('perspectives.ts'),
    loadTs('concepts.ts'),
    loadTs('graph.ts'),
    loadTs('gallery.ts'),
    loadTs('learning.ts'),
    loadTs('aftermath.ts')
  ]);

  // 1. 内容规模核验
  const counts = {
    sources: SOURCES.length,
    background: BACKGROUND_TOPICS.length,
    events: EVENTS.length,
    events1966_1976: EVENTS.filter((e) => e.year >= 1966 && e.year <= 1976).length,
    people: PEOPLE.length,
    topics: TOPICS.length,
    regions: REGIONS.length,
    concepts: CONCEPTS.length,
    cases: PERSECUTION_CASES.length,
    dailyGroups: DAILY_LIFE_GROUPS.length,
    dailyDimensions: DAILY_LIFE_DIMENSIONS.length,
    economyYears: ECONOMY_SERIES.length,
    economyThemes: ECONOMY_THEMES.length,
    culture: CULTURE_TOPICS.length,
    militaryDiplomacy: MILITARY_DIPLOMACY_TOPICS.length,
    diplomaticTimeline: DIPLOMATIC_TIMELINE.length,
    perspectives: HISTORIOGRAPHY_CLAIMS.length,
    graphNodes: GRAPH_NODES.length,
    graphEdges: GRAPH_EDGES.length,
    gallery: GALLERY_ITEMS.length,
    learningStages: LEARNING_STAGES.length,
    aftermathMilestones: AFTERMATH_MILESTONES.length,
    longTermImpacts: LONG_TERM_IMPACTS.length
  };

  if (counts.events < 100) fail(`事件数量不足 100（当前 ${counts.events}）`);
  if (counts.people < 80) fail(`人物数量不足 80（当前 ${counts.people}）`);
  if (counts.concepts < 150) fail(`历史概念不足 150（当前 ${counts.concepts}）`);
  if (counts.topics < 30) fail(`深度专题不足 30（当前 ${counts.topics}）`);
  if (counts.regions < 30) fail(`地区档案不足 30（当前 ${counts.regions}）`);
  if (counts.sources < 100) fail(`参考资料不足 100（当前 ${counts.sources}）`);
  if (counts.background < 20) fail(`历史背景专题不足 20（当前 ${counts.background}）`);

  // 2. 唯一ID与参考资料查重 + URL格式检验
  const sourceIds = new Set();
  const sourceTitles = new Set();
  for (const s of SOURCES) {
    if (sourceIds.has(s.id)) fail(`重复史料ID: ${s.id}`);
    sourceIds.add(s.id);
    if (sourceTitles.has(s.title)) fail(`重复史料标题: ${s.title}`);
    sourceTitles.add(s.title);
    if (s.externalUrl && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(s.externalUrl)) {
      fail(`史料 ${s.id} 外部链接格式非法: ${s.externalUrl}`);
    }
    if (!s.originalProvenance || !s.credibilityNote) {
      fail(`史料 ${s.id} 缺少原始出处或可信度说明`);
    }
  }

  const personIds = new Set();
  const personById = new Map();
  for (const p of PEOPLE) {
    if (personIds.has(p.id)) fail(`重复人物ID: ${p.id}`);
    personIds.add(p.id);
    personById.set(p.id, p);
    if (p.birthYear < 1850 || p.birthYear > 1965) {
      fail(`人物 ${p.name} 出生年份异常: ${p.birthYear}`);
    }
    if (p.deathYear !== null && p.deathYear <= p.birthYear) {
      fail(`人物 ${p.name} 生卒年份冲突: ${p.birthYear}-${p.deathYear}`);
    }
    if (p.deathYear !== null && p.deathYear - p.birthYear > 115) {
      fail(`人物 ${p.name} 寿命异常: ${p.birthYear}-${p.deathYear}`);
    }
  }

  const regionIds = new Set(REGIONS.map((r) => r.id));
  const eventIds = new Set();
  for (const e of EVENTS) {
    if (eventIds.has(e.id)) fail(`重复事件ID: ${e.id}`);
    eventIds.add(e.id);
    if (e.year < 1965 || e.year > 1981) fail(`事件 ${e.id} 年份超出范围: ${e.year}`);
    if (e.month < 1 || e.month > 12) fail(`事件 ${e.id} 月份非法: ${e.month}`);
    if (e.day !== undefined && (e.day < 1 || e.day > 31)) fail(`事件 ${e.id} 日期非法: ${e.day}`);
    if (!regionIds.has(e.regionId)) fail(`事件 ${e.id} 引用不存在地区ID: ${e.regionId}`);
    for (const pid of e.keyPersonIds) {
      if (!personIds.has(pid)) fail(`事件 ${e.id} 引用不存在人物ID: ${pid}`);
    }
    for (const sid of e.sourceIds) {
      if (!sourceIds.has(sid)) fail(`事件 ${e.id} 引用不存在史料ID: ${sid}`);
    }
  }

  // 检查事件间引用
  for (const e of EVENTS) {
    for (const rel of e.relatedEventIds) {
      if (!eventIds.has(rel)) fail(`事件 ${e.id} 引用不存在关联事件ID: ${rel}`);
    }
  }

  // 检查人物关系时间与引用
  for (const p of PEOPLE) {
    for (const eid of p.keyEventIds) {
      if (!eventIds.has(eid)) fail(`人物 ${p.id} 引用不存在事件ID: ${eid}`);
    }
    for (const sid of p.sourceIds) {
      if (!sourceIds.has(sid)) fail(`人物 ${p.id} 引用不存在史料ID: ${sid}`);
    }
    for (const rel of p.relations) {
      if (!personIds.has(rel.targetId)) fail(`人物 ${p.id} 关系指向不存在人物: ${rel.targetId}`);
      if (rel.startYear > rel.endYear) fail(`人物 ${p.id} 关系时间倒置: ${rel.startYear}-${rel.endYear}`);
      const target = personById.get(rel.targetId);
      if (target && p.deathYear !== null && rel.startYear > p.deathYear) {
        fail(`人物 ${p.name} 关系起始年晚于逝世年: ${rel.startYear} > ${p.deathYear}`);
      }
      for (const sid of rel.sourceIds) {
        if (!sourceIds.has(sid)) fail(`人物 ${p.id} 关系引用不存在史料: ${sid}`);
      }
    }
  }

  // 检查专题、背景、地区、案件、概念、史学争议、图谱、影像引用
  const checkSources = (label, arr) => {
    for (const item of arr) {
      if (!item.sourceIds || item.sourceIds.length === 0) {
        fail(`${label} ${item.id || item.title} 未标注任何参考来源`);
        continue;
      }
      for (const sid of item.sourceIds) {
        if (!sourceIds.has(sid)) fail(`${label} ${item.id || item.title} 引用不存在史料ID: ${sid}`);
      }
    }
  };

  checkSources('背景专题', BACKGROUND_TOPICS);
  checkSources('深度专题', TOPICS);
  checkSources('地区档案', REGIONS);
  checkSources('迫害案件', PERSECUTION_CASES);
  checkSources('生活群体', DAILY_LIFE_GROUPS);
  checkSources('生活专题', DAILY_LIFE_DIMENSIONS);
  checkSources('经济专题', ECONOMY_THEMES);
  checkSources('文化教育', CULTURE_TOPICS);
  checkSources('军队外交', MILITARY_DIPLOMACY_TOPICS);
  checkSources('外交时间线', DIPLOMATIC_TIMELINE);
  checkSources('史学争议', HISTORIOGRAPHY_CLAIMS);
  checkSources('历史概念', CONCEPTS);
  checkSources('关系图谱边', GRAPH_EDGES);
  checkSources('学习路线', LEARNING_STAGES);
  checkSources('后续里程碑', AFTERMATH_MILESTONES);
  checkSources('长期影响', LONG_TERM_IMPACTS);

  for (const t of TOPICS) {
    if (t.chapters.length < 3) fail(`专题 ${t.id} 章节深度不足 3 章`);
    for (const pid of t.relatedPersonIds) {
      if (!personIds.has(pid)) fail(`专题 ${t.id} 引用不存在人物: ${pid}`);
    }
    for (const eid of t.relatedEventIds) {
      if (!eventIds.has(eid)) fail(`专题 ${t.id} 引用不存在事件: ${eid}`);
    }
  }

  // 统计数字口径核验
  for (const cs of PERSECUTION_CASES) {
    if (cs.statistics) {
      const st = cs.statistics;
      if (!st.source || !st.scope || !st.caliber || !st.reliability) {
        fail(`案件 ${cs.id} 统计数字缺少来源/范围/口径/可信度标注`);
      }
    }
  }

  // 史学争议归属核验
  for (const clm of HISTORIOGRAPHY_CLAIMS) {
    if (clm.positions.length < 2) fail(`争议 ${clm.id} 观点数量不足`);
    for (const pos of clm.positions) {
      if (!pos.proponent || !pos.coreThesis || !pos.evidenceLimitations) {
        fail(`争议 ${clm.id} 存在未明确归属或缺少证据局限的观点`);
      }
    }
  }

  // 图谱节点与边一致性
  const gNodeIds = new Set(GRAPH_NODES.map((n) => n.id));
  for (const edge of GRAPH_EDGES) {
    if (!gNodeIds.has(edge.source) || !gNodeIds.has(edge.target)) {
      fail(`图谱边 ${edge.id} 指向不存在节点`);
    }
    if (edge.yearStart > edge.yearEnd) {
      fail(`图谱边 ${edge.id} 时间范围非法`);
    }
  }

  // 影像出处核验（严禁无出处或伪造历史照片）
  for (const g of GALLERY_ITEMS) {
    if (!g.dateTaken || !g.originalProvenance || !g.copyrightStatus) {
      fail(`影像档案 ${g.id} 缺少拍摄时间、出处或版权状态`);
    }
    if (g.archivalReferenceUrl && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(g.archivalReferenceUrl)) {
      fail(`影像档案 ${g.id} 外部链接格式非法: ${g.archivalReferenceUrl}`);
    }
  }

  // 禁止空白占位文案扫描
  const bannedPhrases = ['此处填写内容', '后续补充', '敬请期待', 'Lorem ipsum', 'TODO:'];
  const dataFiles = fs.readdirSync(dataDir).filter((f) => f.endsWith('.ts'));
  for (const file of dataFiles) {
    const text = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    for (const phrase of bannedPhrases) {
      if (text.includes(phrase)) {
        fail(`数据文件 ${file} 发现禁止占位语: "${phrase}"`);
      }
    }
  }

  // 统计尚未核实或存争议的条目提示
  const contestedEvents = EVENTS.filter((e) => e.verificationStatus !== 'verified').length;
  const contestedPeople = PEOPLE.filter((p) => p.verificationStatus !== 'verified').length;
  warn(`标注“含争议/待进一步核实”条目：事件 ${contestedEvents} 条、人物 ${contestedPeople} 条（均已透明呈现多方口径）`);

  console.log('=== 历史数据真实性与引用完整性核验报告 ===');
  console.log(JSON.stringify(counts, null, 2));
  if (warnings.length > 0) {
    console.log('\n[核验提示]');
    warnings.forEach((w) => console.log(`- ${w}`));
  }
  if (errors.length > 0) {
    console.error(`\n[核验失败] 共发现 ${errors.length} 项错误：`);
    errors.forEach((e) => console.error(`  x ${e}`));
    process.exit(1);
  }
  console.log('\n[核验通过] 全部 12 类历史真实性、引用完整性与规模约束检查均已通过！');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
