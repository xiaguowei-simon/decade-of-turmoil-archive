import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { PrevNextNav, ReadingToolbar, SourceCitationsBlock } from '../components/ReadingChrome';
import { EVENT_MAP } from '../data/events';
import { PERSON_MAP } from '../data/people';
import { TOPICS } from '../data/topics';
import type { ResearchTopic } from '../data/types';

const TOPIC_CATS: Record<ResearchTopic['category'], string> = {
  'major-event': '核心重大事件',
  institutional: '体制与社会运动',
  'regional-violence': '集体暴力与特大冤案',
  'political-shift': '高层转折与整顿',
  'post-cr': '文革结束与拨乱反正'
};

export const TopicsPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [cat, setCat] = useState<string>('all');

  if (id) {
    const idx = TOPICS.findIndex((t) => t.id === id);
    const topic = TOPICS[idx];
    if (!topic) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到该深度研究专题</h2>
            <Link to="/topics" className="btn btn-primary pressable">返回专题目录</Link>
          </div>
        </div>
      );
    }

    const prev = idx > 0 ? TOPICS[idx - 1] : undefined;
    const next = idx < TOPICS.length - 1 ? TOPICS[idx + 1] : undefined;

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="topic"
          entityId={topic.id}
          title={topic.title}
          path={`/topics/${topic.id}`}
          moduleName="重大事件深度研究"
          backTo="/topics"
          backLabel="专题列表"
          toc={[
            ...topic.chapters.map((c) => ({ id: c.id, title: c.title })),
            { id: 'sec-controversy', title: '研究争议与史料评注' }
          ]}
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-ink">{TOPIC_CATS[topic.category]}</span>
            <span className="badge tabular">{topic.period}</span>
            <span className="badge tabular">
              <Clock size={12} /> 约 {topic.readingMinutes} 分钟精读
            </span>
          </div>

          <h1 style={{ margin: '0 0 8px', fontSize: 28 }}>{topic.title}</h1>
          <p style={{ margin: '0 0 14px', fontSize: 15, color: 'var(--accent-seal)', fontWeight: 500 }}>
            {topic.subtitle}
          </p>
          <p style={{ margin: '0 0 22px', fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.75, paddingBottom: 18, borderBottom: '1px solid var(--border-hairline)' }}>
            {topic.summary}
          </p>

          <div className="reader-prose">
            {topic.chapters.map((ch) => (
              <section key={ch.id} id={ch.id}>
                <h2>{ch.title}</h2>
                {ch.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {ch.callout && (
                  <div className="callout-box seal">
                    <div className="callout-label">{ch.callout.label}</div>
                    <div style={{ fontSize: 14.5 }}>{ch.callout.text}</div>
                  </div>
                )}
              </section>
            ))}

            <section id="sec-controversy">
              <h2>研究争议与史料评注</h2>
              <div className="callout-box">
                <div className="callout-label">学术争鸣与证据边界</div>
                <div style={{ fontSize: 14.5 }}>{topic.controversies}</div>
              </div>
            </section>
          </div>

          <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {topic.relatedPersonIds.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 6 }}>相关历史人物</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {topic.relatedPersonIds.map((pid) => {
                    const p = PERSON_MAP[pid];
                    return p ? (
                      <Link key={pid} to={`/people/${pid}`} className="chip pressable" style={{ textDecoration: 'none' }}>
                        {p.name}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {topic.relatedEventIds.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 6 }}>时间线锚点事件</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {topic.relatedEventIds.map((eid) => {
                    const ev = EVENT_MAP[eid];
                    return ev ? (
                      <Link key={eid} to={`/timeline/${eid}`} className="badge badge-ink">
                        {ev.dateDisplay} · {ev.title}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>
        </article>

        <SourceCitationsBlock sourceIds={topic.sourceIds} />

        <PrevNextNav
          prev={prev ? { label: prev.title, to: `/topics/${prev.id}` } : undefined}
          next={next ? { label: next.title, to: `/topics/${next.id}` } : undefined}
        />
      </div>
    );
  }

  const list = cat === 'all' ? TOPICS : TOPICS.filter((t) => t.category === cat);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <BookOpen size={15} />
          <span>模块四 · 重大事件深度研究（{TOPICS.length} 篇长篇专题）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>多章节长篇历史研究专题库</h1>
        <p className="cover-lead">
          完整覆盖从《五一六通知》《十六条》、红卫兵运动、破四旧、一月风暴、武汉七二〇事件、清队、内人党与广西惨案、上山下乡、九一三事件、1975年全面整顿、四五运动直至拨乱反正与《1981年历史决议》的 30 篇多章节深度研究，内置长文精读模式。
        </p>
      </div>

      <div className="chip-row">
        <button type="button" className={`chip pressable${cat === 'all' ? ' active' : ''}`} onClick={() => setCat('all')}>
          全部专题（{TOPICS.length}）
        </button>
        {(Object.keys(TOPIC_CATS) as ResearchTopic['category'][]).map((k) => (
          <button
            key={k}
            type="button"
            className={`chip pressable${cat === k ? ' active' : ''}`}
            onClick={() => setCat(k)}
          >
            {TOPIC_CATS[k]}（{TOPICS.filter((t) => t.category === k).length}）
          </button>
        ))}
      </div>

      <div className="grid-2">
        {list.map((t) => (
          <Link key={t.id} to={`/topics/${t.id}`} className="archive-item pressable">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between' }}>
              <span className="badge badge-ink">{TOPIC_CATS[t.category]}</span>
              <span className="badge tabular">{t.period} · {t.chapters.length} 章</span>
            </div>
            <strong className="serif" style={{ fontSize: 18, color: 'var(--ink-primary)', marginTop: 4 }}>
              {t.title}
            </strong>
            <div style={{ fontSize: 13, color: 'var(--accent-seal)' }}>{t.subtitle}</div>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
              {t.summary}
            </p>
            <div style={{ marginTop: 'auto', paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-muted)' }}>
              <span>参考史料 {t.sourceIds.length} 条</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--accent-ink)' }}>
                进入精读 <ArrowRight size={13} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
