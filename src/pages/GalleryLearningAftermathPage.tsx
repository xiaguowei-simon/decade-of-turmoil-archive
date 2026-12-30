import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, CheckCircle2, Circle, ExternalLink, GraduationCap, Image as ImageIcon, WifiOff } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { useArchive } from '../context/ArchiveContext';
import { AFTERMATH_MILESTONES, LONG_TERM_IMPACTS } from '../data/aftermath';
import { EVENT_MAP } from '../data/events';
import { GALLERY_ITEMS } from '../data/gallery';
import { LEARNING_STAGES } from '../data/learning';
import { PERSON_MAP } from '../data/people';

export const GalleryPage: React.FC = () => {
  const { isOnline } = useArchive();
  const [cat, setCat] = useState<string>('all');

  const categories = Array.from(new Set(GALLERY_ITEMS.map((g) => g.category)));
  const list = cat === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === cat);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <ImageIcon size={15} />
          <span>模块十五 · 历史影像与图片文献档案馆</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>真实历史影像目录与版权出处著录</h1>
        <p className="cover-lead">
          严格遵循治史原则第 17 条与第 19 条：本馆<strong>绝不使用 AI 生成图片冒充真实历史照片，亦绝不收录血腥猎奇图片</strong>。对于受版权保护或需馆藏核查的珍贵历史照片与纪录片，均以标准博物馆文字档案卡片精确标注拍摄时间、地点、摄影者、原始出处与版权状态。
        </p>
      </div>

      <div className="chip-row">
        <button type="button" className={`chip pressable${cat === 'all' ? ' active' : ''}`} onClick={() => setCat('all')}>
          全部影像档案（{GALLERY_ITEMS.length}）
        </button>
        {categories.map((c) => (
          <button key={c} type="button" className={`chip pressable${cat === c ? ' active' : ''}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {list.map((item) => (
          <article key={item.id} className="surface-block" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* 博物馆文献档案图版说明框（透明标识，绝无假图） */}
            <div
              style={{
                padding: '16px 14px',
                borderRadius: 8,
                border: '1px dashed var(--border-strong)',
                background: 'var(--bg-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <span className="badge badge-ink">{item.category}</span>
                <span className="badge tabular">{item.dateTaken}</span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--accent-seal)', fontWeight: 600 }}>
                {item.placeholderNotice}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                地点：{item.location} · 拍摄/制作：{item.photographerOrCreator}
              </div>
            </div>

            <h2 style={{ margin: 0, fontSize: 17.5 }}>{item.title}</h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.68 }}>
              {item.description}
            </p>
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.6, paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
              <div><strong>原始出处：</strong>{item.originalProvenance}</div>
              <div><strong>版权状态：</strong>{item.copyrightStatus}</div>
              {item.archivalReferenceUrl && (
                <div style={{ marginTop: 4 }}>
                  {isOnline ? (
                    <a href={item.archivalReferenceUrl} target="_blank" rel="noreferrer noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <ExternalLink size={12} /> 联网访问公共档案库原址
                    </a>
                  ) : (
                    <span style={{ color: 'var(--accent-seal)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <WifiOff size={12} /> 外部公开档案链接需联网访问
                    </span>
                  )}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
              {item.relatedEventIds.map((eid) => {
                const ev = EVENT_MAP[eid];
                return ev ? (
                  <Link key={eid} to={`/timeline/${eid}`} className="badge badge-ink">
                    关联事件：{ev.year}年 · {ev.title.slice(0, 16)}
                  </Link>
                ) : null;
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const LearningPage: React.FC = () => {
  const { state, toggleStageCompleted, saveStageNote } = useArchive();
  const [activeStage, setActiveStage] = useState<number>(1);
  const current = LEARNING_STAGES.find((s) => s.stage === activeStage) ?? LEARNING_STAGES[0];
  const isDone = state.completedStages.includes(current.stage);
  const noteVal = state.stageNotes[current.stage] ?? '';
  const pct = Math.round((state.completedStages.length / LEARNING_STAGES.length) * 100);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <GraduationCap size={15} />
          <span>模块十六 · 从零开始的系统化十阶段历史学习路线</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>十阶段历史研究学习路径</h1>
        <p className="cover-lead">
          摒弃死记硬背的刷题模式，以“背景建立 → 十年编年 → 人物关系 → 重大专题 → 地方与生活史 → 经济文化外交 → 原始史料批判 → 观点对照 → 历史反思 → 个人研究报告”十个循序渐进阶段，引导学习者形成扎实独立的史学判断。
        </p>

        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 6 }}>
            <span>整体学习进度</span>
            <strong className="tabular">{state.completedStages.length} / 10 阶段（{pct}%）</strong>
          </div>
          <div style={{ height: 8, background: 'var(--bg-subtle)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent-ink)', transition: 'width 200ms var(--ease-out)' }} />
          </div>
        </div>
      </div>

      <div className="chip-row">
        {LEARNING_STAGES.map((st) => {
          const done = state.completedStages.includes(st.stage);
          return (
            <button
              key={st.stage}
              type="button"
              className={`chip pressable${activeStage === st.stage ? ' active' : ''}`}
              onClick={() => setActiveStage(st.stage)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              {done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
              <span className="tabular">阶段 {st.stage}</span>
            </button>
          );
        })}
      </div>

      <article className="surface-block">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <h2 style={{ margin: '0 0 6px', fontSize: 22 }}>{current.title}</h2>
            <div style={{ fontSize: 14, color: 'var(--accent-seal)' }}>{current.subtitle}</div>
          </div>
          <button
            type="button"
            className={`btn pressable${isDone ? ' btn-primary' : ''}`}
            onClick={() => toggleStageCompleted(current.stage)}
          >
            {isDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            <span>{isDone ? '本阶段已完成' : '标记本阶段完成'}</span>
          </button>
        </div>

        <div className="reader-prose">
          <h3>一、本阶段核心学习目标</h3>
          <ul>
            {current.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          <h3>二、馆内必读模块与专题入口</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {current.requiredRoutes.map((r) => (
              <Link key={r.path} to={r.path} className="btn btn-sm btn-primary pressable">
                {r.label}
              </Link>
            ))}
          </div>

          <h3>三、重点关联事件与人物</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {current.relatedEventIds.map((eid) => {
              const ev = EVENT_MAP[eid];
              return ev ? <Link key={eid} to={`/timeline/${eid}`} className="badge badge-ink">{ev.year}年 · {ev.title}</Link> : null;
            })}
            {current.relatedPersonIds.map((pid) => {
              const p = PERSON_MAP[pid];
              return p ? <Link key={pid} to={`/people/${pid}`} className="badge">人物：{p.name}</Link> : null;
            })}
          </div>

          <h3>四、本阶段推荐延伸书目</h3>
          <ul>
            {current.recommendedBooks.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div className="callout-box" style={{ marginTop: 18 }}>
          <div className="callout-label">阶段研究思考题与个人笔记（自动实时保存于本机）</div>
          <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>{current.researchPrompt}</p>
          <textarea
            className="textarea"
            placeholder="在此记录本阶段你的阅读总结、疑问或史料摘录（将自动汇总进个人工作台与研究报告导出）…"
            value={noteVal}
            onChange={(e) => saveStageNote(current.stage, e.target.value)}
          />
        </div>
      </article>

      <SourceCitationsBlock sourceIds={current.sourceIds} />
    </div>
  );
};

export const AftermathPage: React.FC = () => {
  const [tab, setTab] = useState<'milestones' | 'impacts'>('milestones');

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <BookMarked size={15} />
          <span>模块十七 · 1976年后的历史影响与后续反思</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>走出浩劫：拨乱反正与十三个领域的长远历史回响</h1>
        <p className="cover-lead">
          系统追踪 1976 年 10 月之后的十一个关键历史节点，并对政治、法律、经济、教育、知识分子、家庭结构、社会信任、传统文化、民族关系、代际记忆、公共治理、外交与现代化进程十三个领域严格区分“直接影响”“间接影响”与“存在争议的因果解释”。
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          <button type="button" className={`btn btn-sm pressable${tab === 'milestones' ? ' btn-primary' : ''}`} onClick={() => setTab('milestones')}>
            1976年后历史转折进程（{AFTERMATH_MILESTONES.length}）
          </button>
          <button type="button" className={`btn btn-sm pressable${tab === 'impacts' ? ' btn-primary' : ''}`} onClick={() => setTab('impacts')}>
            十三个领域长期影响深度分析（{LONG_TERM_IMPACTS.length}）
          </button>
        </div>
      </div>

      {tab === 'milestones' && (
        <div className="archive-list">
          {AFTERMATH_MILESTONES.map((m) => (
            <div key={m.id} className="list-row-link" style={{ cursor: 'default' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <span className="badge badge-ink tabular">{m.year}</span>
                  <strong className="serif" style={{ fontSize: 16.5 }}>{m.title}</strong>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: 14, color: 'var(--ink-primary)', lineHeight: 1.68 }}>{m.summary}</p>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>{m.analysis}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'impacts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {LONG_TERM_IMPACTS.map((imp) => (
            <section key={imp.id} className="surface-block" style={{ marginBottom: 0 }}>
              <h2 style={{ margin: '0 0 12px', fontSize: 19 }}>{imp.domain}</h2>
              <div className="grid-3" style={{ gap: 12 }}>
                <div className="callout-box seal" style={{ margin: 0 }}>
                  <div className="callout-label">直接影响</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.68 }}>{imp.directImpact}</div>
                </div>
                <div className="callout-box" style={{ margin: 0 }}>
                  <div className="callout-label">间接影响</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.68 }}>{imp.indirectImpact}</div>
                </div>
                <div style={{ padding: '14px 16px', background: 'var(--bg-canvas)', borderRadius: 8, border: '1px solid var(--border-hairline)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 4 }}>存在争议的因果解释</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.68 }}>{imp.debatedCausalInterpretation}</div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      <SourceCitationsBlock sourceIds={['src-003', 'src-074', 'src-088', 'src-095', 'src-096', 'src-102']} />
    </div>
  );
};
