import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Map as MapIcon, MapPin } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { EVENT_MAP } from '../data/events';
import { REGION_MAP, REGIONS } from '../data/regions';
import type { RegionArchive } from '../data/types';

const MACRO_REGIONS: ('all' | RegionArchive['macroRegion'])[] = [
  'all',
  '华北',
  '东北',
  '华东',
  '华中',
  '华南',
  '西南',
  '西北'
];

const HIGHLIGHT_REGIONS = new Set(['reg-bj', 'reg-sh', 'reg-cq', 'reg-gx', 'reg-nm', 'reg-hn', 'reg-hb', 'reg-yn']);

export const MapPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const [macro, setMacro] = useState<'all' | RegionArchive['macroRegion']>('all');
  const [keyword, setKeyword] = useState('');

  const selectedRegion: RegionArchive | undefined = id ? REGION_MAP[id] : REGION_MAP['reg-bj'];

  const filteredList = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return REGIONS.filter((r) => {
      if (macro !== 'all' && r.macroRegion !== macro) return false;
      if (q) {
        const hay = `${r.name} ${r.macroRegion} ${r.majorEvents.join(' ')} ${r.massOrganizations.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [macro, keyword]);

  // 省份独立深度视图
  if (id && selectedRegion) {
    return (
      <div className="page-container narrow">
        <div style={{ marginBottom: 16 }}>
          <Link to="/map" className="btn btn-sm pressable">
            <ArrowLeft size={14} /> 返回全国 31 省区市历史地图
          </Link>
        </div>

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="badge badge-ink">{selectedRegion.macroRegion}</span>
            <span className="badge tabular">档案代码 {selectedRegion.code}</span>
          </div>
          <h1 style={{ margin: '0 0 12px', fontSize: 28 }}>{selectedRegion.name} · 文革地方历史档案</h1>
          <p style={{ margin: '0 0 18px', fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
            {selectedRegion.politicalLandscape}
          </p>

          <div className="reader-prose">
            <h2>一、当地重大历史事件</h2>
            <ul>
              {selectedRegion.majorEvents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>二、地方群众组织与派系格局</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {selectedRegion.massOrganizations.map((org) => (
                <span key={org} className="badge badge-ink">{org}</span>
              ))}
            </div>

            <h2>三、地方夺权与革委会成立过程</h2>
            <p>{selectedRegion.powerSeizureProcess}</p>

            <h2>四、军队介入情况（三支两军与军管）</h2>
            <p>{selectedRegion.militaryIntervention}</p>

            <h2>五、地方政治运动演进</h2>
            <p>{selectedRegion.localMovements}</p>

            <h2>六、受迫害群体与重大历史案件</h2>
            <p>{selectedRegion.persecutedGroups}</p>
            <ul>
              {selectedRegion.notableCases.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <h2>七、地方志与研究文献索引</h2>
            <ul>
              {selectedRegion.localGazetteers.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>

          {selectedRegion.relatedEventIds.length > 0 && (
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-hairline)' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 8 }}>
                时间线关联事件
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {selectedRegion.relatedEventIds.map((eid) => {
                  const ev = EVENT_MAP[eid];
                  return ev ? (
                    <Link key={eid} to={`/timeline/${eid}`} className="chip pressable" style={{ textDecoration: 'none' }}>
                      {ev.year}年 · {ev.title}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </article>

        <SourceCitationsBlock sourceIds={selectedRegion.sourceIds} />
      </div>
    );
  }

  // 生成离线可用的 9x7 中国地理网格示意地图（纯静态，绝不依赖外部失效瓦片）
  const tileMap = new Map<string, RegionArchive>();
  for (const r of REGIONS) {
    const key = `${r.gridX}-${r.gridY}`;
    if (!tileMap.has(key)) {
      tileMap.set(key, r);
    }
  }

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <MapIcon size={15} />
          <span>模块五 · 全国历史事件地图与 31 省区市地方档案</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>全国省区市历史地理索引</h1>
        <p className="cover-lead">
          打破“京沪中心视角”，按地理位置直观点击查看全国 31 个省级行政区（含文革时期属广东行政区的海南历史建制注记）的地方群众组织、夺权过程、军队介入、受迫害群体与官修地方志文献。采用纯离线静态方格地理地图，离线零依赖、绝无失效外部瓦片。
        </p>
      </div>

      {/* 交互式离线中国省区地理网格图 */}
      <section className="surface-block">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>交互式离线省份方格地图（点击任意省区进入详档）</h2>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            底边暗红标记 = 重点高烈度事件/典型样本地区
          </span>
        </div>

        <div className="china-tile-map" role="region" aria-label="中国省级行政区历史事件离线网格地图">
          {Array.from({ length: 7 }).map((_, rowIdx) =>
            Array.from({ length: 9 }).map((__, colIdx) => {
              const gx = colIdx + 1;
              const gy = rowIdx + 1;
              // 找到落在该网格坐标的全部省份（如甘/宁、苏/皖等相邻省灵活展示）
              const cellRegions = REGIONS.filter((r) => r.gridX === gx && r.gridY === gy);
              if (cellRegions.length === 0) {
                return <div key={`${gx}-${gy}`} style={{ minHeight: 54 }} aria-hidden="true" />;
              }
              return (
                <div key={`${gx}-${gy}`} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {cellRegions.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`map-tile pressable${HIGHLIGHT_REGIONS.has(r.id) ? ' high-intensity' : ''}`}
                      onClick={() => navigate(`/map/${r.id}`)}
                      title={`${r.name}：${r.majorEvents[0]}`}
                    >
                      <span>{r.name.replace(/（.*）/, '')}</span>
                      <span className="tabular" style={{ fontSize: 10, opacity: 0.72 }}>
                        {r.majorEvents.length} 项
                      </span>
                    </button>
                  ))}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* 大区筛选 + 省份详单索引 */}
      <div className="chip-row">
        {MACRO_REGIONS.map((m) => (
          <button
            key={m}
            type="button"
            className={`chip pressable${macro === m ? ' active' : ''}`}
            onClick={() => setMacro(m)}
          >
            {m === 'all' ? `全部省区（${REGIONS.length}）` : m}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          style={{ maxWidth: 420 }}
          placeholder="搜索省份名称、地方群众组织（如百万雄师、联指）或事件…"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <span className="badge badge-ink tabular">{filteredList.length} 个地区档案</span>
      </div>

      <div className="grid-3">
        {filteredList.map((r) => (
          <Link key={r.id} to={`/map/${r.id}`} className="archive-item pressable">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong className="serif" style={{ fontSize: 17, color: 'var(--ink-primary)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={15} color="var(--accent-seal)" />
                {r.name}
              </strong>
              <span className="badge">{r.macroRegion}</span>
            </div>
            <p style={{ margin: '2px 0 4px', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              {r.politicalLandscape.length > 72 ? `${r.politicalLandscape.slice(0, 72)}…` : r.politicalLandscape}
            </p>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              群众组织：{r.massOrganizations.slice(0, 2).join(' / ')}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
