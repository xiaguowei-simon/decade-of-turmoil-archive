import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CalendarClock, ChevronDown, ChevronRight, MapPin } from 'lucide-react';
import { PrevNextNav, ReadingToolbar, SourceCitationsBlock } from '../components/ReadingChrome';
import { EVENT_MAP, EVENTS } from '../data/events';
import { PEOPLE, PERSON_MAP } from '../data/people';
import { REGION_MAP, REGIONS } from '../data/regions';
import type { HistoricalEvent } from '../data/types';

const EVENT_TYPE_LABELS: Record<HistoricalEvent['eventType'], string> = {
  'political-decision': '高层决策与会议',
  'mass-movement': '群众运动',
  'power-seizure': '夺权与政权变动',
  'military-conflict': '军队与武装冲突',
  persecution: '迫害与历史案件',
  diplomacy: '对外关系与外交',
  'economy-society': '经济与社会变迁',
  'culture-education': '文化与教育'
};

export const TimelinePage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [searchParams] = useSearchParams();
  const initialYear = searchParams.get('year') || 'all';

  const [yearFilter, setYearFilter] = useState<string>(initialYear);
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [personFilter, setPersonFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [keyword, setKeyword] = useState('');
  const [collapsedYears, setCollapsedYears] = useState<Record<number, boolean>>({});

  // 事件详情页
  if (id) {
    const idx = EVENTS.findIndex((e) => e.id === id);
    const ev = EVENTS[idx];
    if (!ev) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到对应历史事件</h2>
            <Link to="/timeline" className="btn btn-primary pressable">返回历史时间线</Link>
          </div>
        </div>
      );
    }

    const prev = idx > 0 ? EVENTS[idx - 1] : undefined;
    const next = idx < EVENTS.length - 1 ? EVENTS[idx + 1] : undefined;
    const region = REGION_MAP[ev.regionId];

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="event"
          entityId={ev.id}
          title={ev.title}
          path={`/timeline/${ev.id}`}
          moduleName="历史时间线"
          backTo="/timeline"
          backLabel="时间线"
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="badge badge-seal tabular">{ev.dateDisplay}</span>
            <span className="badge badge-ink">{EVENT_TYPE_LABELS[ev.eventType]}</span>
            <span className="badge">
              <MapPin size={12} /> {ev.location}
            </span>
            {ev.verificationStatus === 'contested' && (
              <span className="badge badge-seal">含史学解释争议</span>
            )}
          </div>

          <h1 style={{ margin: '0 0 12px', fontSize: 27 }}>{ev.title}</h1>
          <p style={{ margin: '0 0 18px', fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
            {ev.summary}
          </p>

          <div className="reader-prose">
            <h2>一、历史背景</h2>
            <p>{ev.background}</p>

            <h2>二、详细经过</h2>
            <p>{ev.process}</p>

            <h2>三、直接原因与长期原因</h2>
            <div className="grid-2" style={{ marginBottom: 16 }}>
              <div className="callout-box" style={{ margin: 0 }}>
                <div className="callout-label">直接原因</div>
                <div style={{ fontSize: 14 }}>{ev.directCause}</div>
              </div>
              <div className="callout-box seal" style={{ margin: 0 }}>
                <div className="callout-label">长期原因</div>
                <div style={{ fontSize: 14 }}>{ev.longTermCause}</div>
              </div>
            </div>

            <h2>四、结果与历史影响</h2>
            <p><strong>直接结果：</strong>{ev.outcome}</p>
            <p><strong>深远影响：</strong>{ev.impact}</p>

            <h2>五、史学争议与辨析</h2>
            <p>{ev.controversies}</p>
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 6 }}>相关组织与机构</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {ev.organizations.map((org) => (
                  <span key={org} className="badge">{org}</span>
                ))}
                {region && (
                  <Link to={`/map/${region.id}`} className="badge badge-ink">
                    地区档案：{region.name}
                  </Link>
                )}
              </div>
            </div>

            {ev.keyPersonIds.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 6 }}>主要关联人物</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {ev.keyPersonIds.map((pid) => {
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

            {ev.relatedEventIds.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 6 }}>关联历史事件</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {ev.relatedEventIds.map((eid) => {
                    const rel = EVENT_MAP[eid];
                    return rel ? (
                      <Link key={eid} to={`/timeline/${eid}`} className="badge badge-ink">
                        {rel.year}年 · {rel.title}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>
        </article>

        <SourceCitationsBlock sourceIds={ev.sourceIds} />

        <PrevNextNav
          prev={prev ? { label: `${prev.dateDisplay} · ${prev.title}`, to: `/timeline/${prev.id}` } : undefined}
          next={next ? { label: `${next.dateDisplay} · ${next.title}`, to: `/timeline/${next.id}` } : undefined}
        />
      </div>
    );
  }

  const yearsAvailable = useMemo(
    () => Array.from(new Set(EVENTS.map((e) => e.year))).sort((a, b) => a - b),
    []
  );

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return EVENTS.filter((e) => {
      if (yearFilter !== 'all' && String(e.year) !== yearFilter) return false;
      if (regionFilter !== 'all' && e.regionId !== regionFilter) return false;
      if (personFilter !== 'all' && !e.keyPersonIds.includes(personFilter)) return false;
      if (typeFilter !== 'all' && e.eventType !== typeFilter) return false;
      if (q) {
        const hay = `${e.title} ${e.summary} ${e.location} ${e.organizations.join(' ')} ${e.process}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [yearFilter, regionFilter, personFilter, typeFilter, keyword]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, HistoricalEvent[]>();
    for (const ev of filtered) {
      const arr = map.get(ev.year) ?? [];
      arr.push(ev);
      map.set(ev.year, arr);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <CalendarClock size={15} />
          <span>模块二 · 1966—1976 完整交互式历史时间线（含后续转折锚点）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>十年风云编年史（{EVENTS.length} 项事件）</h1>
        <p className="cover-lead">
          支持按年份、地区、关键人物、事件类型及关键词多维交叉筛选；点击年份可折叠展开，点击任意事件进入独立详细史料档案页。
        </p>
      </div>

      {/* 多维筛选器 */}
      <div className="surface-block" style={{ padding: '16px 18px' }}>
        <div className="grid-4" style={{ marginBottom: 10 }}>
          <select className="select" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} aria-label="按年份筛选">
            <option value="all">全部年份（1966—1981）</option>
            {yearsAvailable.map((y) => (
              <option key={y} value={String(y)}>{y} 年</option>
            ))}
          </select>

          <select className="select" value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} aria-label="按地区筛选">
            <option value="all">全部地区</option>
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>

          <select className="select" value={personFilter} onChange={(e) => setPersonFilter(e.target.value)} aria-label="按人物筛选">
            <option value="all">全部核心人物</option>
            {PEOPLE.slice(0, 40).map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select className="select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} aria-label="按事件类型筛选">
            <option value="all">全部事件类型</option>
            {(Object.keys(EVENT_TYPE_LABELS) as HistoricalEvent['eventType'][]).map((k) => (
              <option key={k} value={k}>{EVENT_TYPE_LABELS[k]}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="search"
            className="input"
            style={{ flex: 1, minWidth: 200 }}
            placeholder="输入关键词筛选事件标题、地点、组织或经过…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-sm pressable"
            onClick={() => {
              setYearFilter('all');
              setRegionFilter('all');
              setPersonFilter('all');
              setTypeFilter('all');
              setKeyword('');
            }}
          >
            重置筛选
          </button>
          <span className="badge badge-ink tabular">匹配 {filtered.length} 条</span>
        </div>
      </div>

      {groupedByYear.length === 0 ? (
        <div className="surface-block" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
          当前筛选条件下暂无匹配历史事件，请尝试放宽筛选条件。
        </div>
      ) : (
        groupedByYear.map(([year, list]) => {
          const isCollapsed = Boolean(collapsedYears[year]);
          return (
            <section key={year} style={{ marginBottom: 20 }}>
              <button
                type="button"
                className="pressable"
                onClick={() => setCollapsedYears((prev) => ({ ...prev, [year]: !prev[year] }))}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  borderLeft: '4px solid var(--accent-ink)',
                  borderRadius: isCollapsed ? '10px' : '10px 10px 0 0',
                  cursor: 'pointer',
                  color: 'var(--ink-primary)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {isCollapsed ? <ChevronRight size={17} /> : <ChevronDown size={17} />}
                  <strong className="serif tabular" style={{ fontSize: 19 }}>{year} 年</strong>
                </span>
                <span className="badge tabular">{list.length} 项事件</span>
              </button>

              {!isCollapsed && (
                <div className="archive-list" style={{ borderTop: 'none', borderRadius: '0 0 10px 10px' }}>
                  {list.map((ev) => (
                    <Link key={ev.id} to={`/timeline/${ev.id}`} className="list-row-link">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                          <span className="badge badge-seal tabular">{ev.dateDisplay}</span>
                          <span className="badge">{EVENT_TYPE_LABELS[ev.eventType]}</span>
                          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{ev.location}</span>
                        </div>
                        <div className="serif" style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 4 }}>
                          {ev.title}
                        </div>
                        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                          {ev.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
};
