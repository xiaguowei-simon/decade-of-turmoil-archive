import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, GitFork, Users } from 'lucide-react';
import { PrevNextNav, ReadingToolbar, SourceCitationsBlock } from '../components/ReadingChrome';
import { EVENT_MAP } from '../data/events';
import { PEOPLE } from '../data/people';
import type { Person } from '../data/types';

const CATEGORY_LABELS: Record<Person['category'], string> = {
  'top-leadership': '最高决策核心',
  'central-crg': '中央文革与“四人帮”',
  military: '军队统帅与将领',
  'senior-cadre': '党政元老与务实干部',
  'red-guard-rebel': '红卫兵与造反派代表',
  'intellectual-cultural': '知识分子、科学家与艺术家',
  'dissident-victim': '思想先驱与受难者代表',
  'regional-leader': '地方主政与大员'
};

const REL_LABELS: Record<string, string> = {
  cooperation: '合作',
  conflict: '冲突',
  hierarchy: '上下级',
  alliance: '政治联盟',
  kinship: '亲属',
  organization: '组织隶属'
};

export const PeoplePage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [category, setCategory] = useState<string>('all');
  const [keyword, setKeyword] = useState('');

  if (id) {
    const idx = PEOPLE.findIndex((p) => p.id === id);
    const person = PEOPLE[idx];
    if (!person) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到该历史人物档案</h2>
            <Link to="/people" className="btn btn-primary pressable">返回历史人物库</Link>
          </div>
        </div>
      );
    }

    const prev = idx > 0 ? PEOPLE[idx - 1] : undefined;
    const next = idx < PEOPLE.length - 1 ? PEOPLE[idx + 1] : undefined;

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="person"
          entityId={person.id}
          title={person.name}
          path={`/people/${person.id}`}
          moduleName="历史人物数据库"
          backTo="/people"
          backLabel="人物名录"
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="badge badge-ink">{CATEGORY_LABELS[person.category]}</span>
            <span className="badge tabular">
              {person.birthYear}—{person.deathYear ?? '健在 / 尚无公开卒年'}
            </span>
            {person.verificationStatus === 'contested' && (
              <span className="badge badge-seal">含史学评价/事实争议</span>
            )}
          </div>

          <h1 style={{ margin: '0 0 8px', fontSize: 30 }}>{person.name}</h1>
          <p style={{ margin: '0 0 14px', fontSize: 15, color: 'var(--accent-ink)', fontWeight: 500 }}>
            {person.identity}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {person.roles.map((r) => (
              <span key={r} className="badge">{r}</span>
            ))}
          </div>

          <div className="reader-prose">
            <h2>一、人物概述</h2>
            <p>{person.summary}</p>

            <h2>二、文革前经历</h2>
            <p>{person.preCrBio}</p>

            <h2>三、文革期间经历（1966—1976）</h2>
            <p>{person.duringCrBio}</p>

            <h2>四、政治立场及其变化</h2>
            <p>{person.politicalStanceChanges}</p>

            <h2>五、被批判、审查或受迫害经历</h2>
            <div className="callout-box seal">
              <div className="callout-label">受难 / 审查档案记录</div>
              <div style={{ fontSize: 14.5 }}>{person.persecutionExperience}</div>
            </div>

            <h2>六、后续命运</h2>
            <p>{person.subsequentFate}</p>

            <h2>七、不同历史评价</h2>
            {person.evaluations.map((ev, i) => (
              <div key={i} className="callout-box">
                <div className="callout-label">{ev.perspective}</div>
                <div style={{ fontSize: 14.5 }}>{ev.content}</div>
              </div>
            ))}
          </div>

          {person.relations.length > 0 && (
            <section style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-hairline)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <h3 style={{ margin: 0, fontSize: 17 }}>带时间坐标的人物关系（避免跨时期混同）</h3>
                <Link to="/graph" style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <GitFork size={13} /> 在关系图谱中查看
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {person.relations.map((rel, i) => (
                  <div key={i} className="archive-item" style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                      <Link to={`/people/${rel.targetId}`} style={{ fontWeight: 700, fontSize: 14.5 }}>
                        {rel.targetName}
                      </Link>
                      <span className={`badge ${rel.relationType === 'conflict' ? 'badge-seal' : 'badge-ink'}`}>
                        {REL_LABELS[rel.relationType] ?? rel.relationType}
                      </span>
                      <span className="badge tabular">{rel.period}</span>
                      <span className="badge">{rel.evidenceType === 'fact' ? '明确事实' : '研究推断'}</span>
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>{rel.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {person.keyEventIds.length > 0 && (
            <section style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-hairline)' }}>
              <h3 style={{ margin: '0 0 10px', fontSize: 17 }}>参与或关联的重要历史事件</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {person.keyEventIds.map((eid) => {
                  const ev = EVENT_MAP[eid];
                  return ev ? (
                    <Link key={eid} to={`/timeline/${eid}`} className="chip pressable" style={{ textDecoration: 'none' }}>
                      <span className="tabular" style={{ color: 'var(--accent-seal)', marginRight: 4 }}>{ev.year}年</span>
                      {ev.title}
                    </Link>
                  ) : null;
                })}
              </div>
            </section>
          )}
        </article>

        <SourceCitationsBlock sourceIds={person.sourceIds} />

        <PrevNextNav
          prev={prev ? { label: `${prev.name}（${prev.birthYear}—${prev.deathYear ?? '今'}）`, to: `/people/${prev.id}` } : undefined}
          next={next ? { label: `${next.name}（${next.birthYear}—${next.deathYear ?? '今'}）`, to: `/people/${next.id}` } : undefined}
        />
      </div>
    );
  }

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return PEOPLE.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (q) {
        const hay = `${p.name} ${p.identity} ${p.roles.join(' ')} ${p.summary} ${p.birthYear}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, keyword]);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Users size={15} />
          <span>模块三 · 历史人物数据库（{PEOPLE.length} 位重要人物）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>历史人物全景档案</h1>
        <p className="cover-lead">
          涵盖最高决策层、中央文革派、军队将帅、老一辈务实干部、红卫兵代表、知识界科技文化大师与民间思想先驱。每位人物均核查生卒年份、文革前后轨迹、受迫害与后续命运，并附带年份坐标的人物关系。
        </p>
        <div style={{ marginTop: 14 }}>
          <Link to="/graph" className="btn btn-sm btn-primary pressable">
            <GitFork size={14} /> 切换至交互式人物与组织关系图谱
          </Link>
        </div>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip pressable${category === 'all' ? ' active' : ''}`}
          onClick={() => setCategory('all')}
        >
          全部人物（{PEOPLE.length}）
        </button>
        {(Object.keys(CATEGORY_LABELS) as Person['category'][]).map((k) => {
          const count = PEOPLE.filter((p) => p.category === k).length;
          return (
            <button
              key={k}
              type="button"
              className={`chip pressable${category === k ? ' active' : ''}`}
              onClick={() => setCategory(k)}
            >
              {CATEGORY_LABELS[k]}（{count}）
            </button>
          );
        })}
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          style={{ maxWidth: 420 }}
          placeholder="搜索人物姓名、职务或历史身份…"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <span className="badge badge-ink tabular">当前显示 {filtered.length} 位</span>
      </div>

      <div className="grid-3">
        {filtered.map((p) => (
          <Link key={p.id} to={`/people/${p.id}`} className="archive-item pressable">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
              <strong className="serif" style={{ fontSize: 17, color: 'var(--ink-primary)' }}>{p.name}</strong>
              <span className="badge tabular">{p.birthYear}—{p.deathYear ?? '今'}</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--accent-ink)', fontWeight: 500 }}>
              {CATEGORY_LABELS[p.category]}
            </div>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              {p.summary.length > 74 ? `${p.summary.slice(0, 74)}…` : p.summary}
            </p>
            <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-muted)' }}>
              <span>关联事件 {p.keyEventIds.length} 项</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                详档 <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
