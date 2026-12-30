import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, History } from 'lucide-react';
import { PrevNextNav, ReadingToolbar, SourceCitationsBlock } from '../components/ReadingChrome';
import { BACKGROUND_TOPICS } from '../data/background';

export const BackgroundPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();

  if (id) {
    const idx = BACKGROUND_TOPICS.findIndex((b) => b.id === id);
    const topic = BACKGROUND_TOPICS[idx];
    if (!topic) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到该历史背景专题</h2>
            <Link to="/background" className="btn btn-primary pressable">返回 1949—1966 历史背景目录</Link>
          </div>
        </div>
      );
    }

    const prev = idx > 0 ? BACKGROUND_TOPICS[idx - 1] : undefined;
    const next = idx < BACKGROUND_TOPICS.length - 1 ? BACKGROUND_TOPICS[idx + 1] : undefined;

    const sections = [
      { id: 'sec-bg', title: '一、历史背景', body: topic.historicalBackground },
      { id: 'sec-cause', title: '二、深层原因', body: topic.deepCauses },
      { id: 'sec-trigger', title: '三、直接导火索', body: topic.directTrigger },
      { id: 'sec-process', title: '四、事件经过', body: topic.process },
      { id: 'sec-pos', title: '五、各方立场', body: topic.positions },
      { id: 'sec-impact', title: '六、政治与社会影响', body: topic.politicalSocialImpact },
      { id: 'sec-next', title: '七、后续发展', body: topic.subsequentDevelopment },
      { id: 'sec-debate', title: '八、历史争议', body: topic.controversies }
    ];

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="background"
          entityId={topic.id}
          title={topic.title}
          path={`/background/${topic.id}`}
          moduleName="历史背景（1949—1966）"
          backTo="/background"
          backLabel="背景目录"
          toc={sections.map((s) => ({ id: s.id, title: s.title }))}
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="badge badge-ink tabular">专题 {String(topic.order).padStart(2, '0')} / 20</span>
            <span className="badge tabular">{topic.period}</span>
          </div>
          <h1 style={{ margin: '0 0 10px', fontSize: 28 }}>{topic.title}</h1>
          <p style={{ margin: '0 0 16px', fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
            {topic.summary}
          </p>

          <div className="callout-box">
            <div className="callout-label">主要涉及人物</div>
            <div style={{ fontSize: 14 }}>{topic.keyPeople.join('、')}</div>
          </div>

          <div className="reader-prose">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </section>
            ))}

            <section id="sec-reading">
              <h2>九、延伸阅读书目</h2>
              <ul>
                {topic.furtherReading.map((book) => (
                  <li key={book}>{book}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        <SourceCitationsBlock sourceIds={topic.sourceIds} />

        <PrevNextNav
          prev={prev ? { label: `${prev.order}. ${prev.title}`, to: `/background/${prev.id}` } : undefined}
          next={next ? { label: `${next.order}. ${next.title}`, to: `/background/${next.id}` } : undefined}
        />
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <History size={15} />
          <span>模块一 · 1949—1966 历史背景与起源</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>文革前的十七年：制度演变与危机酝酿</h1>
        <p className="cover-lead">
          系统梳理从1949年新政权建立、土地改革、反右、大跃进、三年困难时期、庐山会议、七千人大会、中苏论战、四清运动直至《海瑞罢官》批判与《二月提纲》的 20 个关键前史专题。每一专题均包含历史背景、深层原因、直接导火索、各方立场、历史争议与可追溯史料。
        </p>
      </div>

      <div className="archive-list">
        {BACKGROUND_TOPICS.map((b) => (
          <Link key={b.id} to={`/background/${b.id}`} className="list-row-link">
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
              <span
                className="badge badge-ink tabular"
                style={{ flexShrink: 0, minWidth: 34, justifyContent: 'center', marginTop: 2 }}
              >
                {String(b.order).padStart(2, '0')}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <strong className="serif" style={{ fontSize: 16, color: 'var(--ink-primary)' }}>
                    {b.title}
                  </strong>
                  <span className="badge tabular">{b.period}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {b.summary}
                </p>
              </div>
            </div>
            <ArrowRight size={16} color="var(--ink-muted)" style={{ flexShrink: 0, marginTop: 6 }} />
          </Link>
        ))}
      </div>
    </div>
  );
};
