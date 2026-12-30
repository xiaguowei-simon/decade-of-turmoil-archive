import { BACKGROUND_TOPICS } from '../data/background';
import { PERSECUTION_CASES } from '../data/cases';
import { CONCEPTS } from '../data/concepts';
import { CULTURE_TOPICS } from '../data/culture';
import { DAILY_LIFE_GROUPS } from '../data/dailyLife';
import { ECONOMY_THEMES } from '../data/economy';
import { EVENTS } from '../data/events';
import { MILITARY_DIPLOMACY_TOPICS } from '../data/militaryDiplomacy';
import { PEOPLE } from '../data/people';
import { HISTORIOGRAPHY_CLAIMS } from '../data/perspectives';
import { REGIONS } from '../data/regions';
import { SOURCES } from '../data/sources';
import { TOPICS } from '../data/topics';
import type { SourceItem, StudyNote } from '../data/types';

export type SearchCategory =
  | 'all'
  | 'person'
  | 'event'
  | 'topic'
  | 'concept'
  | 'region'
  | 'source'
  | 'background'
  | 'case'
  | 'note';

export interface SearchHit {
  id: string;
  category: Exclude<SearchCategory, 'all'>;
  categoryLabel: string;
  title: string;
  snippet: string;
  path: string;
  meta: string;
  relatedPersonIds?: string[];
  relatedEventIds?: string[];
  sourceHint?: string;
}

function makeSnippet(text: string, query: string): string {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 110) + (text.length > 110 ? '…' : '');
  const start = Math.max(0, idx - 32);
  const end = Math.min(text.length, idx + query.length + 72);
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

export function runFullSiteSearch(
  rawQuery: string,
  category: SearchCategory,
  userNotes: StudyNote[],
  customSources: SourceItem[]
): SearchHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];
  const allow = (c: Exclude<SearchCategory, 'all'>) => category === 'all' || category === c;

  if (allow('person')) {
    for (const p of PEOPLE) {
      const hay = `${p.name} ${p.birthYear} ${p.deathYear ?? ''} ${p.identity} ${p.roles.join(' ')} ${p.summary} ${p.duringCrBio} ${p.preCrBio}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${p.id}`,
          category: 'person',
          categoryLabel: '历史人物',
          title: `${p.name}（${p.birthYear}—${p.deathYear ?? '今'}）`,
          snippet: makeSnippet(`${p.identity}。${p.summary} ${p.duringCrBio}`, rawQuery.trim()),
          path: `/people/${p.id}`,
          meta: p.roles[0] ?? p.identity,
          relatedEventIds: p.keyEventIds.slice(0, 3),
          sourceHint: `关联史料 ${p.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('event')) {
    for (const e of EVENTS) {
      const hay = `${e.title} ${e.year} ${e.dateDisplay} ${e.location} ${e.summary} ${e.process} ${e.organizations.join(' ')} ${e.impact}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${e.id}`,
          category: 'event',
          categoryLabel: '历史事件',
          title: e.title,
          snippet: makeSnippet(`${e.summary} ${e.process}`, rawQuery.trim()),
          path: `/timeline/${e.id}`,
          meta: `${e.dateDisplay} · ${e.location}`,
          relatedPersonIds: e.keyPersonIds.slice(0, 3),
          sourceHint: `关联史料 ${e.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('topic')) {
    for (const t of TOPICS) {
      const bodyAll = t.chapters.map((c) => `${c.title} ${c.body.join(' ')}`).join(' ');
      const hay = `${t.title} ${t.subtitle} ${t.period} ${t.summary} ${bodyAll}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${t.id}`,
          category: 'topic',
          categoryLabel: '深度专题',
          title: t.title,
          snippet: makeSnippet(`${t.summary} ${bodyAll}`, rawQuery.trim()),
          path: `/topics/${t.id}`,
          meta: `${t.period} · 约 ${t.readingMinutes} 分钟精读`,
          relatedPersonIds: t.relatedPersonIds.slice(0, 3),
          relatedEventIds: t.relatedEventIds.slice(0, 3),
          sourceHint: `关联史料 ${t.sourceIds.length} 条`
        });
      }
    }

    for (const c of CULTURE_TOPICS) {
      const hay = `${c.title} ${c.domain} ${c.summary} ${c.analysis}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${c.id}`,
          category: 'topic',
          categoryLabel: '文化教育专题',
          title: c.title,
          snippet: makeSnippet(`${c.summary} ${c.analysis}`, rawQuery.trim()),
          path: '/culture',
          meta: `${c.domain} · ${c.period}`,
          sourceHint: `关联史料 ${c.sourceIds.length} 条`
        });
      }
    }

    for (const md of MILITARY_DIPLOMACY_TOPICS) {
      const hay = `${md.title} ${md.domain} ${md.summary} ${md.analysis}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${md.id}`,
          category: 'topic',
          categoryLabel: md.domain,
          title: md.title,
          snippet: makeSnippet(`${md.summary} ${md.analysis}`, rawQuery.trim()),
          path: '/military-diplomacy',
          meta: `${md.domain} · ${md.period}`,
          sourceHint: `关联史料 ${md.sourceIds.length} 条`
        });
      }
    }

    for (const eco of ECONOMY_THEMES) {
      const hay = `${eco.title} ${eco.summary} ${eco.analysis}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${eco.id}`,
          category: 'topic',
          categoryLabel: '经济与工业专题',
          title: eco.title,
          snippet: makeSnippet(`${eco.summary} ${eco.analysis}`, rawQuery.trim()),
          path: '/economy',
          meta: '1966—1976 宏观与行业经济史',
          sourceHint: `关联史料 ${eco.sourceIds.length} 条`
        });
      }
    }

    for (const grp of DAILY_LIFE_GROUPS) {
      const hay = `${grp.groupName} ${grp.summary} ${grp.incomeAndRations} ${grp.dailyRoutine}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${grp.id}`,
          category: 'topic',
          categoryLabel: '普通人生活史',
          title: `群体档案：${grp.groupName}`,
          snippet: makeSnippet(`${grp.summary} ${grp.incomeAndRations}`, rawQuery.trim()),
          path: '/daily-life',
          meta: '1966—1976 社会生活史',
          sourceHint: `关联史料 ${grp.sourceIds.length} 条`
        });
      }
    }

    for (const clm of HISTORIOGRAPHY_CLAIMS) {
      const hay = `${clm.topicTitle} ${clm.statement} ${clm.positions.map((x) => x.coreThesis + x.proponent).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${clm.id}`,
          category: 'topic',
          categoryLabel: '史学观点对照',
          title: clm.topicTitle,
          snippet: makeSnippet(clm.statement, rawQuery.trim()),
          path: '/perspectives',
          meta: `${clm.disputeType} · ${clm.positions.length} 组学术立场`,
          sourceHint: `关联史料 ${clm.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('background')) {
    for (const b of BACKGROUND_TOPICS) {
      const hay = `${b.title} ${b.period} ${b.summary} ${b.process} ${b.keyPeople.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${b.id}`,
          category: 'background',
          categoryLabel: '历史背景（1949—1966）',
          title: `${b.order}. ${b.title}`,
          snippet: makeSnippet(`${b.summary} ${b.process}`, rawQuery.trim()),
          path: `/background/${b.id}`,
          meta: b.period,
          sourceHint: `关联史料 ${b.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('concept')) {
    for (const c of CONCEPTS) {
      const hay = `${c.term} ${c.category} ${c.definition} ${c.historicalBackground} ${c.contemporaryUsage}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${c.id}`,
          category: 'concept',
          categoryLabel: '历史概念词条',
          title: c.term,
          snippet: makeSnippet(`${c.definition} ${c.historicalBackground}`, rawQuery.trim()),
          path: `/glossary?term=${encodeURIComponent(c.id)}`,
          meta: c.isPoliticalLabel ? `${c.category} · 历史政治标签` : c.category,
          relatedPersonIds: c.relatedPersonIds.slice(0, 3),
          relatedEventIds: c.relatedEventIds.slice(0, 3),
          sourceHint: `关联史料 ${c.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('region')) {
    for (const r of REGIONS) {
      const hay = `${r.name} ${r.macroRegion} ${r.majorEvents.join(' ')} ${r.massOrganizations.join(' ')} ${r.politicalLandscape} ${r.notableCases.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${r.id}`,
          category: 'region',
          categoryLabel: '地方历史档案',
          title: `${r.name}（${r.macroRegion}）`,
          snippet: makeSnippet(`${r.politicalLandscape} ${r.majorEvents.join('、')}`, rawQuery.trim()),
          path: `/map/${r.id}`,
          meta: `群众组织：${r.massOrganizations.slice(0, 2).join(' / ')}`,
          sourceHint: r.localGazetteers[0]
        });
      }
    }
  }

  if (allow('case')) {
    for (const cs of PERSECUTION_CASES) {
      const hay = `${cs.title} ${cs.category} ${cs.location} ${cs.victims} ${cs.process} ${cs.evidenceBasis}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${cs.id}`,
          category: 'case',
          categoryLabel: '历史案件档案',
          title: cs.title,
          snippet: makeSnippet(`${cs.victims}。${cs.process}`, rawQuery.trim()),
          path: `/cases/${cs.id}`,
          meta: `${cs.category} · ${cs.period}`,
          sourceHint: cs.statistics ? cs.statistics.source : `关联史料 ${cs.sourceIds.length} 条`
        });
      }
    }
  }

  if (allow('source')) {
    const allSources = [...customSources, ...SOURCES];
    for (const s of allSources) {
      const hay = `${s.title} ${s.authorOrIssuer} ${s.date} ${s.summary} ${s.originalProvenance} ${s.publicationInfo} ${(s.tags ?? []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${s.id}`,
          category: 'source',
          categoryLabel: s.isUserUploaded ? '个人导入史料' : '原始史料与书目',
          title: s.title,
          snippet: makeSnippet(`${s.authorOrIssuer}（${s.date}）：${s.summary}`, rawQuery.trim()),
          path: `/sources/${s.id}`,
          meta: `${s.authorOrIssuer} · ${s.date}`,
          sourceHint: s.originalProvenance
        });
      }
    }
  }

  if (allow('note')) {
    for (const n of userNotes) {
      const hay = `${n.title} ${n.content} ${n.tags.join(' ')} ${n.excerpt ?? ''}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          id: `hit-${n.id}`,
          category: 'note',
          categoryLabel: '个人研究笔记',
          title: n.title,
          snippet: makeSnippet(n.content, rawQuery.trim()),
          path: '/workbench',
          meta: `标签：${n.tags.join(' / ') || '未分类'}`,
          sourceHint: n.relatedTitle
        });
      }
    }
  }

  return hits;
}
