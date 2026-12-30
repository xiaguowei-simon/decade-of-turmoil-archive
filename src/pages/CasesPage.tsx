import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { PrevNextNav, ReadingToolbar, SourceCitationsBlock } from '../components/ReadingChrome';
import { PERSECUTION_CASES } from '../data/cases';

export const CasesPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [selectedCat, setSelectedCat] = useState<string>('all');

  if (id) {
    const idx = PERSECUTION_CASES.findIndex((c) => c.id === id);
    const item = PERSECUTION_CASES[idx];
    if (!item) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到该历史案件档案</h2>
            <Link to="/cases" className="btn btn-primary pressable">返回案件档案库</Link>
          </div>
        </div>
      );
    }

    const prev = idx > 0 ? PERSECUTION_CASES[idx - 1] : undefined;
    const next = idx < PERSECUTION_CASES.length - 1 ? PERSECUTION_CASES[idx + 1] : undefined;

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="case"
          entityId={item.id}
          title={item.title}
          path={`/cases/${item.id}`}
          moduleName="政治迫害与历史案件"
          backTo="/cases"
          backLabel="案件库"
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="badge badge-seal">{item.category}</span>
            <span className="badge tabular">{item.period}</span>
            <span className="badge">{item.location}</span>
          </div>
          <h1 style={{ margin: '0 0 14px', fontSize: 27 }}>{item.title}</h1>

          {item.statistics && (
            <div className="callout-box seal" style={{ marginBottom: 20 }}>
              <div className="callout-label">统计数字与口径透明度声明（严禁使用未经核实夸张数字）</div>
              <table className="stat-table" style={{ marginTop: 8 }}>
                <tbody>
                  <tr>
                    <th style={{ width: 120 }}>核实数字/区间</th>
                    <td className="tabular"><strong>{item.statistics.figure}</strong></td>
                  </tr>
                  <tr>
                    <th>数据来源</th>
                    <td>{item.statistics.source}</td>
                  </tr>
                  <tr>
                    <th>统计范围与时间</th>
                    <td>{item.statistics.scope}（{item.statistics.timeRecorded}）</td>
                  </tr>
                  <tr>
                    <th>统计口径</th>
                    <td>{item.statistics.caliber}</td>
                  </tr>
                  <tr>
                    <th>可信程度</th>
                    <td><span className="badge badge-ink">{item.statistics.reliability}</span></td>
                  </tr>
                  <tr>
                    <th>不同估计说明</th>
                    <td>{item.statistics.alternativeEstimates}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          <div className="reader-prose">
            <h2>一、事件背景</h2>
            <p>{item.background}</p>

            <h2>二、受害者群体</h2>
            <p>{item.victims}</p>

            <h2>三、责任主体</h2>
            <p>{item.responsibleEntities}</p>

            <h2>四、发生过程</h2>
            <p>{item.process}</p>

            <h2>五、史料依据</h2>
            <p>{item.evidenceBasis}</p>

            <h2>六、调查核实情况</h2>
            <p>{item.investigationStatus}</p>

            <h2>七、后续平反与司法处理</h2>
            <p>{item.subsequentHandling}</p>

            <h2>八、争议与研究说明</h2>
            <p>{item.controversies}</p>
          </div>
        </article>

        <SourceCitationsBlock sourceIds={item.sourceIds} />

        <PrevNextNav
          prev={prev ? { label: prev.title, to: `/cases/${prev.id}` } : undefined}
          next={next ? { label: next.title, to: `/cases/${next.id}` } : undefined}
        />
      </div>
    );
  }

  const categories = Array.from(new Set(PERSECUTION_CASES.map((c) => c.category)));
  const list = selectedCat === 'all' ? PERSECUTION_CASES : PERSECUTION_CASES.filter((c) => c.category === selectedCat);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <ShieldAlert size={15} />
          <span>模块六 · 政治迫害与历史案件档案库（尊重受害者 · 绝无猎奇血腥渲染）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>冤假错案、集体暴力与平反司法档案</h1>
        <p className="cover-lead">
          完整覆盖 15 类政治迫害与历史案件。凡涉及受难人数统计，均强制列明数据来源、统计范围、统计时间、统计口径、可信程度及不同估计，以严肃治史致敬每一位历史受难者。
        </p>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip pressable${selectedCat === 'all' ? ' active' : ''}`}
          onClick={() => setSelectedCat('all')}
        >
          全部 15 类案件（{PERSECUTION_CASES.length}）
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip pressable${selectedCat === cat ? ' active' : ''}`}
            onClick={() => setSelectedCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="archive-list">
        {list.map((c) => (
          <Link key={c.id} to={`/cases/${c.id}`} className="list-row-link">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 5 }}>
                <span className="badge badge-seal">{c.category}</span>
                <span className="badge tabular">{c.period}</span>
                <span className="badge">{c.location}</span>
                {c.statistics && <span className="badge badge-ink">含多口径统计核验</span>}
              </div>
              <strong className="serif" style={{ fontSize: 16.5, color: 'var(--ink-primary)', display: 'block', marginBottom: 4 }}>
                {c.title}
              </strong>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                受害者：{c.victims}
              </p>
            </div>
            <ArrowRight size={16} color="var(--ink-muted)" style={{ flexShrink: 0, marginTop: 8 }} />
          </Link>
        ))}
      </div>
    </div>
  );
};
