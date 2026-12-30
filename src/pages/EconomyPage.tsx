import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { SourceCitationsBlock } from '../components/ReadingChrome';
import { ECONOMY_SERIES, ECONOMY_THEMES } from '../data/economy';

type MetricKey = 'gdpGrowthPct' | 'grainMillionTons' | 'steelMillionTons' | 'fiscalRevenueBillionYuan';

const METRICS: { key: MetricKey; label: string; unit: string; desc: string }[] = [
  { key: 'gdpGrowthPct', label: 'GDP 实际增长率', unit: '%', desc: '1957—1980年可比价格回溯核算年增长率（清晰展现1967—1968与1976年负增长及两起两落）' },
  { key: 'steelMillionTons', label: '全国粗钢产量', unit: '百万吨', desc: '重工业核心晴雨表：1967—1968年暴跌逾三成，1974年批林批孔再骤跌410万吨' },
  { key: 'grainMillionTons', label: '全国粮食总产量', unit: '百万吨', desc: '总产随化肥与水利缓增，但同期人口由7.25亿增至9.37亿，人均口粮长期停滞' },
  { key: 'fiscalRevenueBillionYuan', label: '国家财政收入', unit: '十亿元', desc: '1967—1968年财政收入大幅萎缩，1974与1976年再度出现滑坡' }
];

export const EconomyPage: React.FC = () => {
  const [metric, setMetric] = useState<MetricKey>('gdpGrowthPct');
  const [activeYear, setActiveYear] = useState<number>(1967);

  const currentMeta = METRICS.find((m) => m.key === metric) ?? METRICS[0];
  const validRows = ECONOMY_SERIES.filter((r) => r[metric] !== null);
  const values = validRows.map((r) => r[metric] as number);
  const maxVal = Math.max(...values, 0);
  const minVal = Math.min(...values, 0);
  const span = maxVal - minVal || 1;

  const selectedRecord = ECONOMY_SERIES.find((r) => r.year === activeYear) ?? ECONOMY_SERIES[5];

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <BarChart3 size={15} />
          <span>模块八 · 经济与工业发展（国家统计局可比公开历史数据）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>1966—1976 国民经济波动、三线建设与民生账本</h1>
        <p className="cover-lead">
          基于中华人民共和国国家统计局《新中国六十年统计资料汇编》公开历史序列，提供 1966—1976 逐年数据并与 1950 年代、1960 年代初调整期及 1978—1980 改革开放初期横向对照。严格注明统计口径、1967—1969 年基层统计残缺及价格冻结背景，绝不编造数据。
        </p>
      </div>

      {/* 交互式 SVG 历史经济图表 */}
      <section className="surface-block">
        <div className="chip-row" style={{ marginBottom: 12 }}>
          {METRICS.map((m) => (
            <button
              key={m.key}
              type="button"
              className={`chip pressable${metric === m.key ? ' active' : ''}`}
              onClick={() => setMetric(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
          {currentMeta.desc} · <strong>点击任意柱条查看当年历史注释</strong>（深墨蓝 = 参考年份；暗红/浅墨 = 1966—1976 文革年份）
        </p>

        <div style={{ width: '100%', overflowX: 'auto' }}>
          <svg
            viewBox="0 0 760 250"
            style={{ width: '100%', minWidth: 560, height: 'auto', display: 'block' }}
            role="img"
            aria-label={`${currentMeta.label}历史年度对比图`}
          >
            {/* 零基线 */}
            {(() => {
              const topPad = 24;
              const chartH = 178;
              const zeroY = topPad + ((maxVal - 0) / span) * chartH;
              return (
                <>
                  <line x1="34" y1={zeroY} x2="742" y2={zeroY} stroke="var(--border-strong)" strokeWidth="1" />
                  <text x="28" y={zeroY + 4} textAnchor="end" fontSize="10" fill="var(--ink-muted)">0</text>
                  <text x="28" y={topPad + 4} textAnchor="end" fontSize="10" fill="var(--ink-muted)">
                    {Math.round(maxVal)}
                  </text>
                  {minVal < 0 && (
                    <text x="28" y={topPad + chartH + 4} textAnchor="end" fontSize="10" fill="var(--ink-muted)">
                      {Math.round(minVal)}
                    </text>
                  )}

                  {validRows.map((row, idx) => {
                    const val = row[metric] as number;
                    const slotW = (742 - 44) / validRows.length;
                    const barW = Math.max(14, slotW - 10);
                    const x = 44 + idx * slotW + 5;
                    const barH = Math.abs(val / span) * chartH;
                    const y = val >= 0 ? zeroY - barH : zeroY;
                    const isCr = row.periodTag === '文革时期';
                    const isSelected = row.year === activeYear;
                    const fill =
                      val < 0
                        ? 'var(--accent-seal)'
                        : isCr
                          ? isSelected
                            ? 'var(--accent-seal)'
                            : 'var(--accent-ink)'
                          : 'var(--ink-muted)';

                    return (
                      <g
                        key={row.year}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setActiveYear(row.year)}
                      >
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={Math.max(2, barH)}
                          rx="3"
                          fill={fill}
                          opacity={isSelected ? 1 : isCr ? 0.86 : 0.42}
                        />
                        <text
                          x={x + barW / 2}
                          y={val >= 0 ? y - 5 : y + barH + 11}
                          textAnchor="middle"
                          fontSize="9.5"
                          fill="var(--ink-secondary)"
                          className="tabular"
                        >
                          {val}
                        </text>
                        <text
                          x={x + barW / 2}
                          y="236"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight={isSelected ? '700' : '400'}
                          fill={isSelected ? 'var(--accent-seal)' : 'var(--ink-muted)'}
                          className="tabular"
                        >
                          {String(row.year).slice(2)}
                        </text>
                      </g>
                    );
                  })}
                </>
              );
            })()}
          </svg>
        </div>

        <div className="callout-box" style={{ marginTop: 14 }}>
          <div className="callout-label tabular">
            {selectedRecord.year} 年（{selectedRecord.periodTag}）经济实况注释
          </div>
          <div style={{ fontSize: 14, display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 6 }} className="tabular">
            <span>GDP增速：{selectedRecord.gdpGrowthPct !== null ? `${selectedRecord.gdpGrowthPct}%` : '基准年'}</span>
            <span>粮食：{selectedRecord.grainMillionTons} 百万吨</span>
            <span>粗钢：{selectedRecord.steelMillionTons} 百万吨</span>
            <span>财政收入：{selectedRecord.fiscalRevenueBillionYuan} 十亿元</span>
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>{selectedRecord.note}</div>
        </div>
      </section>

      {/* 完整年度统计数据表 */}
      <section className="surface-block">
        <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>1952—1980 核心宏观指标对照表（官方统计口径）</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="stat-table tabular">
            <thead>
              <tr>
                <th>年份</th>
                <th>时期</th>
                <th>GDP实际增速（%）</th>
                <th>粮食（百万吨）</th>
                <th>粗钢（百万吨）</th>
                <th>财政收入（十亿元）</th>
                <th>历史背景说明</th>
              </tr>
            </thead>
            <tbody>
              {ECONOMY_SERIES.map((r) => (
                <tr key={r.year} style={r.periodTag === '文革时期' ? undefined : { opacity: 0.78 }}>
                  <td><strong>{r.year}</strong></td>
                  <td><span className={`badge ${r.periodTag === '文革时期' ? 'badge-seal' : ''}`}>{r.periodTag}</span></td>
                  <td style={{ color: (r.gdpGrowthPct ?? 0) < 0 ? 'var(--accent-seal)' : 'inherit', fontWeight: (r.gdpGrowthPct ?? 0) < 0 ? 700 : 400 }}>
                    {r.gdpGrowthPct !== null ? `${r.gdpGrowthPct}%` : '—'}
                  </td>
                  <td>{r.grainMillionTons}</td>
                  <td>{r.steelMillionTons}</td>
                  <td>{r.fiscalRevenueBillionYuan}</td>
                  <td style={{ fontSize: 13, color: 'var(--ink-secondary)', minWidth: 220 }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 经济与工业分领域深度分析 */}
      <div className="section-header">
        <h2>分领域经济与工业专题分析</h2>
        <p>附统计口径与核算注意事项</p>
      </div>

      <div className="grid-2">
        {ECONOMY_THEMES.map((t) => (
          <section key={t.id} className="surface-block" style={{ marginBottom: 0 }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>{t.title}</h3>
            <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--accent-ink)', fontWeight: 500 }}>{t.summary}</p>
            <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.72 }}>{t.analysis}</p>
            <div style={{ fontSize: 12.5, color: 'var(--accent-seal)', background: 'var(--accent-seal-soft)', padding: '8px 10px', borderRadius: 6 }}>
              统计口径说明：{t.statisticalCaveat}
            </div>
          </section>
        ))}
      </div>

      <SourceCitationsBlock sourceIds={['src-024', 'src-043', 'src-054', 'src-055']} />
    </div>
  );
};
