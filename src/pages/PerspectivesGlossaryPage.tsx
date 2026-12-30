import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Library, Scale } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { CONCEPTS } from '../data/concepts';
import { EVENT_MAP } from '../data/events';
import { PERSON_MAP } from '../data/people';
import { HISTORIOGRAPHY_CLAIMS } from '../data/perspectives';
import type { ConceptEntry } from '../data/types';

export const PerspectivesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(HISTORIOGRAPHY_CLAIMS[0].id);
  const active = HISTORIOGRAPHY_CLAIMS.find((c) => c.id === selectedId) ?? HISTORIOGRAPHY_CLAIMS[0];

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Scale size={15} />
          <span>模块十二 · 国内外历史研究观点对照系统</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>多元史学视角与证据局限对照</h1>
        <p className="cover-lead">
          针对重大历史争议并列呈现中国官方历史评价、大陆学术研究、港台学术研究、欧美学界研究、当事人回忆与地方历史研究。严格区分“事实争议”与“解释争议”，明确提示各分类内部同样观点多元，绝不为追求形式平衡而将未经证实的阴谋论与严肃学术并列。
        </p>
      </div>

      <div className="chip-row">
        {HISTORIOGRAPHY_CLAIMS.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            className={`chip pressable${active.id === c.id ? ' active' : ''}`}
            onClick={() => setSelectedId(c.id)}
          >
            议题 {idx + 1}：{c.topicTitle.slice(0, 18)}…
          </button>
        ))}
      </div>

      <section className="surface-block">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <span className="badge badge-seal">{active.disputeType}</span>
          <span className="badge badge-ink">对比 {active.positions.length} 组代表研究立场</span>
        </div>
        <h2 style={{ margin: '0 0 10px', fontSize: 23 }}>{active.topicTitle}</h2>
        <p style={{ margin: '0 0 12px', fontSize: 15, color: 'var(--ink-primary)', lineHeight: 1.75 }}>
          {active.statement}
        </p>
        <div className="callout-box" style={{ marginBottom: 14 }}>
          <div className="callout-label">分类内部多样性说明</div>
          <div style={{ fontSize: 13.5 }}>{active.internalDiversityNote}</div>
        </div>

        <div className="grid-2" style={{ marginBottom: 18 }}>
          <div className="callout-box" style={{ margin: 0 }}>
            <div className="callout-label">主要共同事实与支持证据</div>
            <div style={{ fontSize: 13.5 }}>{active.supportingEvidence}</div>
          </div>
          <div className="callout-box seal" style={{ margin: 0 }}>
            <div className="callout-label">反证与单一归因局限</div>
            <div style={{ fontSize: 13.5 }}>{active.counterEvidence}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {active.positions.map((pos, idx) => (
            <div
              key={idx}
              style={{
                padding: '16px 18px',
                borderRadius: 10,
                border: '1px solid var(--border-hairline)',
                background: 'var(--bg-canvas)'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                <strong className="serif" style={{ fontSize: 16.5, color: 'var(--accent-ink)' }}>
                  {pos.category}
                </strong>
                <span className="badge tabular">{pos.researchTime}</span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 8 }}>
                代表提出者：{pos.proponent}
              </div>
              <table className="stat-table" style={{ fontSize: 13.5 }}>
                <tbody>
                  <tr>
                    <th style={{ width: 110 }}>核心论点</th>
                    <td>{pos.coreThesis}</td>
                  </tr>
                  <tr>
                    <th>主要证据</th>
                    <td>{pos.keyEvidence}</td>
                  </tr>
                  <tr>
                    <th>代表著作</th>
                    <td>{pos.representativeWorks}</td>
                  </tr>
                  <tr>
                    <th>支持与商榷</th>
                    <td>{pos.supportAndCritique}</td>
                  </tr>
                  <tr>
                    <th>证据局限</th>
                    <td>{pos.evidenceLimitations}</td>
                  </tr>
                  <tr>
                    <th>研究进展</th>
                    <td>{pos.currentProgress}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <SourceCitationsBlock sourceIds={active.sourceIds} />
    </div>
  );
};

const CONCEPT_CATS: ('all' | ConceptEntry['category'])[] = [
  'all',
  '政治理论与口号',
  '政治标签与身份',
  '组织与机构',
  '运动与事件',
  '日常生活与制度',
  '文化教育与传媒',
  '文革后反思与平反'
];

export const GlossaryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const focusId = searchParams.get('term') || '';
  const [cat, setCat] = useState<'all' | ConceptEntry['category']>('all');
  const [onlyLabels, setOnlyLabels] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [expandedId, setExpandedId] = useState<string>(focusId || CONCEPTS[0].id);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return CONCEPTS.filter((c) => {
      if (cat !== 'all' && c.category !== cat) return false;
      if (onlyLabels && !c.isPoliticalLabel) return false;
      if (q) {
        const hay = `${c.term} ${c.definition} ${c.historicalBackground} ${c.contemporaryUsage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cat, onlyLabels, keyword]);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Library size={15} />
          <span>模块十三 · 历史概念词典（{CONCEPTS.length} 个词条）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>文革历史术语、制度与政治标签词典</h1>
        <p className="cover-lead">
          完整收录 {CONCEPTS.length} 个高频历史概念。对“走资派”“牛鬼蛇神”“黑五类”“臭老九”“三株大毒草”等特定历史政治标签作出明确语境辨析——这些词条属于当时历史话语，绝不能当作对历史人物的客观身份判断。
        </p>
      </div>

      <div className="chip-row">
        {CONCEPT_CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip pressable${cat === c ? ' active' : ''}`}
            onClick={() => setCat(c)}
          >
            {c === 'all' ? `全部（${CONCEPTS.length}）` : `${c}（${CONCEPTS.filter((x) => x.category === c).length}）`}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          style={{ maxWidth: 400 }}
          placeholder="检索历史概念词条名称或释义…"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={onlyLabels} onChange={(e) => setOnlyLabels(e.target.checked)} />
          仅看“历史政治标签”类词条
        </label>
        <span className="badge badge-ink tabular">匹配 {filtered.length} 条</span>
      </div>

      <div className="archive-list">
        {filtered.map((c) => {
          const isOpen = expandedId === c.id;
          return (
            <div key={c.id} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
              <button
                type="button"
                className="list-row-link"
                style={{ width: '100%', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer' }}
                onClick={() => setExpandedId(isOpen ? '' : c.id)}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <strong className="serif" style={{ fontSize: 16.5, color: 'var(--ink-primary)' }}>{c.term}</strong>
                    <span className="badge">{c.category}</span>
                    {c.isPoliticalLabel && <span className="badge badge-seal">历史政治标签（非客观身份）</span>}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    {c.definition}
                  </div>
                </div>
                <span className="badge" style={{ flexShrink: 0 }}>{isOpen ? '收起' : '展开详释'}</span>
              </button>

              {isOpen && (
                <div style={{ padding: '4px 18px 18px', background: 'var(--bg-canvas)', fontSize: 14, lineHeight: 1.75 }}>
                  {c.isPoliticalLabel && (
                    <div className="callout-box seal" style={{ marginTop: 4 }}>
                      <div className="callout-label">历史标签使用警示</div>
                      <div style={{ fontSize: 13 }}>
                        “{c.term}”系文化大革命特定历史语境下产生的政治贬称或归类标签，本词典仅作历史语源与社会影响解析，绝不认可其作为对任何个人或群体的客观定性。
                      </div>
                    </div>
                  )}
                  <p><strong>历史背景：</strong>{c.historicalBackground}</p>
                  <p><strong>当时的使用方式：</strong>{c.contemporaryUsage}</p>
                  <p><strong>不同地区的差异：</strong>{c.regionalVariation}</p>
                  <p><strong>实际社会影响：</strong>{c.socialImpact}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                    {c.relatedPersonIds.map((pid) => {
                      const p = PERSON_MAP[pid];
                      return p ? <Link key={pid} to={`/people/${pid}`} className="badge badge-ink">人物：{p.name}</Link> : null;
                    })}
                    {c.relatedEventIds.map((eid) => {
                      const e = EVENT_MAP[eid];
                      return e ? <Link key={eid} to={`/timeline/${eid}`} className="badge">事件：{e.year}年 · {e.title}</Link> : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
