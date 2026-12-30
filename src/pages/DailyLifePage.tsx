import React, { useState } from 'react';
import { Compass, Layers, Users } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { DAILY_LIFE_DIMENSIONS, DAILY_LIFE_GROUPS } from '../data/dailyLife';

export const DailyLifePage: React.FC = () => {
  const [tab, setTab] = useState<'groups' | 'dimensions' | 'scenario'>('groups');
  const [activeGroupId, setActiveGroupId] = useState(DAILY_LIFE_GROUPS[0].id);

  const activeGroup = DAILY_LIFE_GROUPS.find((g) => g.id === activeGroupId) ?? DAILY_LIFE_GROUPS[0];

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Compass size={15} />
          <span>模块七 · 1966—1976 普通人的生活史</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>柴米油盐与时代洪流：16类群体日常生活档案</h1>
        <p className="cover-lead">
          宏观政治动乱之外，八亿普通中国人在粮票、布票、单位制、生产队工分、知青点与筒子楼里度过了整整十年。本模块提供 16 类社会群体详档、18 项生活史专题及“十年生活史”历史场景重构阅读模式。
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'groups' ? ' btn-primary' : ''}`}
            onClick={() => setTab('groups')}
          >
            <Users size={14} /> 16 类社会群体档案
          </button>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'scenario' ? ' btn-primary' : ''}`}
            onClick={() => setTab('scenario')}
          >
            <Compass size={14} /> “十年生活史”历史重构阅读模式
          </button>
          <button
            type="button"
            className={`btn btn-sm pressable${tab === 'dimensions' ? ' btn-primary' : ''}`}
            onClick={() => setTab('dimensions')}
          >
            <Layers size={14} /> 18 项日常生活专题（粮票/物价/住房/婚恋）
          </button>
        </div>
      </div>

      {tab === 'groups' && (
        <div>
          <div className="chip-row">
            {DAILY_LIFE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`chip pressable${activeGroup.id === g.id ? ' active' : ''}`}
                onClick={() => setActiveGroupId(g.id)}
              >
                {g.groupName}
              </button>
            ))}
          </div>

          <article className="surface-block">
            <h2 style={{ margin: '0 0 8px', fontSize: 24 }}>{activeGroup.groupName}</h2>
            <p style={{ margin: '0 0 18px', fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
              {activeGroup.summary}
            </p>

            <div className="grid-2" style={{ gap: 16 }}>
              <div className="callout-box" style={{ margin: 0 }}>
                <div className="callout-label">收入、工分与票证定量</div>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>{activeGroup.incomeAndRations}</div>
              </div>
              <div className="callout-box" style={{ margin: 0 }}>
                <div className="callout-label">日常生活节奏与物质条件</div>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>{activeGroup.dailyRoutine}</div>
              </div>
              <div className="callout-box seal" style={{ margin: 0 }}>
                <div className="callout-label">政治运动与时代冲击</div>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>{activeGroup.politicalImpact}</div>
              </div>
              <div className="callout-box" style={{ margin: 0 }}>
                <div className="callout-label">社会流动、城乡与地区差异</div>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>
                  <p style={{ margin: '0 0 6px' }}>{activeGroup.socialMobility}</p>
                  <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{activeGroup.regionalUrbanRuralGap}</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 20, padding: '16px 18px', background: 'var(--bg-subtle)', borderRadius: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                <span className="badge badge-seal">历史场景重构（非真实个人口述）</span>
                <span className="badge tabular">{activeGroup.reconstructionScenario.year} 年 · {activeGroup.reconstructionScenario.setting}</span>
              </div>
              <p className="reader-prose" style={{ margin: '0 0 8px' }}>
                {activeGroup.reconstructionScenario.narrative}
              </p>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                {activeGroup.reconstructionScenario.disclaimer}
              </div>
            </div>
          </article>

          <SourceCitationsBlock sourceIds={activeGroup.sourceIds} />
        </div>
      )}

      {tab === 'scenario' && (
        <div>
          <div className="callout-box seal" style={{ marginBottom: 18 }}>
            <div className="callout-label">史学伦理与虚构边界声明（原则第 18 条）</div>
            <div style={{ fontSize: 13.5 }}>
              以下“十年生活史”第一/第三人称切片全部严格依据同期商业票证、地方志、单位档案与社会史专著进行<strong>历史场景重构</strong>，用以帮助学习者直观体悟不同身份群体的生活约束，<strong>绝不冒充真实人物亲历日记或历史原话</strong>。
            </div>
          </div>

          <div className="grid-2">
            {DAILY_LIFE_GROUPS.map((g) => (
              <section key={g.id} className="surface-block" style={{ marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <strong className="serif" style={{ fontSize: 17 }}>{g.groupName}</strong>
                  <span className="badge badge-seal tabular">{g.reconstructionScenario.year} 年</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--accent-ink)', marginBottom: 8 }}>
                  场景：{g.reconstructionScenario.setting}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 14.5, lineHeight: 1.78, color: 'var(--ink-primary)' }}>
                  {g.reconstructionScenario.narrative}
                </p>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
                  {g.reconstructionScenario.disclaimer}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {tab === 'dimensions' && (
        <div className="grid-2">
          {DAILY_LIFE_DIMENSIONS.map((d) => (
            <section key={d.id} className="surface-block" style={{ marginBottom: 0 }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>{d.title}</h3>
              <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--accent-ink)', fontWeight: 500 }}>
                {d.summary}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                {d.details}
              </p>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
                地区与城乡差异：{d.regionalDifference}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
