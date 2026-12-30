import React, { useState } from 'react';
import { Globe2, Landmark } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { CULTURE_TOPICS } from '../data/culture';
import { DIPLOMATIC_TIMELINE, MILITARY_DIPLOMACY_TOPICS } from '../data/militaryDiplomacy';

export const CulturePage: React.FC = () => {
  const [domain, setDomain] = useState<'all' | '文化艺术' | '文物与传统' | '教育与科研'>('all');
  const list = domain === 'all' ? CULTURE_TOPICS : CULTURE_TOPICS.filter((c) => c.domain === domain);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Landmark size={15} />
          <span>模块九 · 文化、艺术与教育（18 个深度专题）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>文化断层、文物浩劫与教育科研的十年变迁</h1>
        <p className="cover-lead">
          完整涵盖样板戏、革命电影、宣传画、地下文学、文物古迹损毁与抢救、停课与工农兵学员、赤脚医生、科研保护与 1977 年恢复高考 18 个专题。坚持用真实文献与博物馆著录替代虚假 AI 配图。
        </p>
      </div>

      <div className="chip-row">
        {(['all', '文化艺术', '文物与传统', '教育与科研'] as const).map((d) => (
          <button
            key={d}
            type="button"
            className={`chip pressable${domain === d ? ' active' : ''}`}
            onClick={() => setDomain(d)}
          >
            {d === 'all' ? `全部专题（${CULTURE_TOPICS.length}）` : `${d}（${CULTURE_TOPICS.filter((x) => x.domain === d).length}）`}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {list.map((c) => (
          <article key={c.id} className="surface-block" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <span className="badge badge-ink">{c.domain}</span>
              <span className="badge tabular">{c.period}</span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{c.title}</h2>
            <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--accent-seal)', fontWeight: 500 }}>{c.summary}</p>
            <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>{c.analysis}</p>
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', background: 'var(--bg-subtle)', padding: '8px 10px', borderRadius: 6 }}>
              {c.archivalVisualNote}
            </div>
          </article>
        ))}
      </div>

      <SourceCitationsBlock sourceIds={['src-052', 'src-053', 'src-088', 'src-089', 'src-090', 'src-093']} />
    </div>
  );
};

export const MilitaryDiplomacyPage: React.FC = () => {
  const [tab, setTab] = useState<'military' | 'diplomacy' | 'timeline'>('military');

  const militaryList = MILITARY_DIPLOMACY_TOPICS.filter((x) => x.domain === '军队专题');
  const diplomacyList = MILITARY_DIPLOMACY_TOPICS.filter((x) => x.domain === '外交专题');

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Globe2 size={15} />
          <span>模块十 · 军队与外交专题（冷战格局下的内政与对外战略）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>枪杆子、边疆危机与外交大突围</h1>
        <p className="cover-lead">
          系统研究解放军“三支两军”介入地方政治、军内动荡与整顿，以及从 1967 年极左外交低谷、1969 年珍宝岛危机到乒乓外交、恢复联合国合法席位、尼克松访华与中日邦交正常化的战略大转折。
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'military' ? ' btn-primary' : ''}`}
            onClick={() => setTab('military')}
          >
            军队专题（{militaryList.length}）
          </button>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'diplomacy' ? ' btn-primary' : ''}`}
            onClick={() => setTab('diplomacy')}
          >
            外交专题（{diplomacyList.length}）
          </button>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'timeline' ? ' btn-primary' : ''}`}
            onClick={() => setTab('timeline')}
          >
            1966—1976 外交关系转折时间线（{DIPLOMATIC_TIMELINE.length}）
          </button>
        </div>
      </div>

      {tab === 'military' && (
        <div className="grid-2">
          {militaryList.map((m) => (
            <article key={m.id} className="surface-block" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-seal">军队专题</span>
                <span className="badge tabular">{m.period}</span>
              </div>
              <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{m.title}</h2>
              <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--accent-ink)', fontWeight: 500 }}>{m.summary}</p>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>{m.analysis}</p>
            </article>
          ))}
        </div>
      )}

      {tab === 'diplomacy' && (
        <div className="grid-2">
          {diplomacyList.map((d) => (
            <article key={d.id} className="surface-block" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge badge-ink">外交专题</span>
                <span className="badge tabular">{d.period}</span>
              </div>
              <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{d.title}</h2>
              <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--accent-seal)', fontWeight: 500 }}>{d.summary}</p>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>{d.analysis}</p>
            </article>
          ))}
        </div>
      )}

      {tab === 'timeline' && (
        <div className="archive-list">
          {DIPLOMATIC_TIMELINE.map((item, i) => (
            <div key={i} className="list-row-link" style={{ cursor: 'default' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 5 }}>
                  <span className="badge badge-ink tabular">{item.date}</span>
                  <span className="badge">{item.partner}</span>
                  <span className="badge badge-seal">{item.shift}</span>
                </div>
                <strong className="serif" style={{ fontSize: 16, display: 'block', marginBottom: 4 }}>{item.title}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {item.significance}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <SourceCitationsBlock sourceIds={['src-009', 'src-018', 'src-019', 'src-020', 'src-036', 'src-086', 'src-087']} />
    </div>
  );
};
