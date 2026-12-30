import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitFork, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { GRAPH_EDGES, GRAPH_NODES } from '../data/graph';
import { SOURCE_MAP } from '../data/sources';
import type { GraphEdge, GraphNode } from '../data/types';

const NODE_TYPE_LABELS: Record<GraphNode['nodeType'], string> = {
  person: '历史人物',
  organization: '政治组织',
  event: '重大事件',
  policy: '政策整顿',
  region: '关键地区'
};

const REL_LABELS: Record<GraphEdge['relationType'], string> = {
  cooperation: '合作',
  conflict: '冲突',
  hierarchy: '上下级',
  alliance: '政治联盟',
  kinship: '亲属',
  organization: '组织隶属',
  causality: '历史因果'
};

function computeInitialPositions(nodes: GraphNode[]): Record<string, { x: number; y: number }> {
  const pos: Record<string, { x: number; y: number }> = {};
  const cx = 500;
  const cy = 310;
  const rings: Record<GraphNode['nodeType'], { rx: number; ry: number; phase: number; list: GraphNode[] }> = {
    organization: { rx: 145, ry: 98, phase: -Math.PI / 6, list: [] },
    person: { rx: 285, ry: 185, phase: -Math.PI / 2, list: [] },
    event: { rx: 415, ry: 258, phase: -Math.PI / 2 + 0.28, list: [] },
    policy: { rx: 420, ry: 260, phase: Math.PI / 3, list: [] },
    region: { rx: 420, ry: 260, phase: -Math.PI / 3, list: [] }
  };
  nodes.forEach((n) => rings[n.nodeType].list.push(n));

  for (const type of Object.keys(rings) as GraphNode['nodeType'][]) {
    const { rx, ry, phase, list } = rings[type];
    const filtered = list.filter((n) => n.id !== 'n-mao');
    if (list.some((n) => n.id === 'n-mao')) {
      pos['n-mao'] = { x: cx, y: cy };
    }
    filtered.forEach((n, idx) => {
      const angle = phase + (idx / Math.max(1, filtered.length)) * Math.PI * 2;
      pos[n.id] = {
        x: Math.round(cx + Math.cos(angle) * rx),
        y: Math.round(cy + Math.sin(angle) * ry)
      };
    });
  }
  return pos;
}

export const GraphPage: React.FC = () => {
  const [yearCut, setYearCut] = useState<number>(1976);
  const [allYears, setAllYears] = useState(true);
  const [relFilter, setRelFilter] = useState<string>('all');
  const [evidenceFilter, setEvidenceFilter] = useState<'all' | 'fact' | 'inference'>('all');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    computeInitialPositions(GRAPH_NODES)
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>('n-mao');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const dragNodeRef = useRef<string | null>(null);
  const panStartRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const visibleEdges = useMemo(() => {
    return GRAPH_EDGES.filter((e) => {
      if (!allYears && (yearCut < e.yearStart || yearCut > e.yearEnd)) return false;
      if (relFilter !== 'all' && e.relationType !== relFilter) return false;
      if (evidenceFilter !== 'all' && e.evidenceType !== evidenceFilter) return false;
      return true;
    });
  }, [allYears, yearCut, relFilter, evidenceFilter]);

  const visibleNodeIds = useMemo(() => {
    const set = new Set<string>();
    visibleEdges.forEach((e) => {
      set.add(e.source);
      set.add(e.target);
    });
    if (allYears && relFilter === 'all' && evidenceFilter === 'all') {
      GRAPH_NODES.forEach((n) => set.add(n.id));
    }
    return set;
  }, [visibleEdges, allYears, relFilter, evidenceFilter]);

  const visibleNodes = useMemo(
    () => GRAPH_NODES.filter((n) => visibleNodeIds.has(n.id)),
    [visibleNodeIds]
  );

  const selectedNode = GRAPH_NODES.find((n) => n.id === selectedNodeId);
  const selectedEdge = selectedEdgeId ? GRAPH_EDGES.find((e) => e.id === selectedEdgeId) : null;
  const nodeEdges = useMemo(
    () => visibleEdges.filter((e) => e.source === selectedNodeId || e.target === selectedNodeId),
    [visibleEdges, selectedNodeId]
  );

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragNodeRef.current) {
      const svg = e.currentTarget;
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 1000;
      const sy = ((e.clientY - rect.top) / rect.height) * 620;
      const wx = (sx - 500 - pan.x) / zoom + 500;
      const wy = (sy - 310 - pan.y) / zoom + 310;
      const id = dragNodeRef.current;
      setPositions((prev) => ({ ...prev, [id]: { x: wx, y: wy } }));
      return;
    }
    if (panStartRef.current) {
      const dx = e.clientX - panStartRef.current.x;
      const dy = e.clientY - panStartRef.current.y;
      setPan({ x: panStartRef.current.px + dx, y: panStartRef.current.py + dy });
    }
  };

  const handlePointerUp = () => {
    dragNodeRef.current = null;
    panStartRef.current = null;
  };

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <GitFork size={15} />
          <span>模块十四 · 带时间坐标的交互式历史关系图谱</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>人物、政治组织与重大事件关系网络</h1>
        <p className="cover-lead">
          所有连线均严格标注生效历史年份（避免将不同时期的盟友与决裂混为一谈）并区分“明确事实（实线）”与“学术因果推断（虚线）”。支持节点拖拽、画布平移缩放、年份切片和关系类型筛选。
        </p>
      </div>

      {/* 筛选控制栏 */}
      <div className="surface-block" style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 10 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, cursor: 'pointer' }}>
            <input type="checkbox" checked={allYears} onChange={(e) => setAllYears(e.target.checked)} />
            显示 1966—1976 全部时期
          </label>

          {!allYears && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-seal tabular">时间切片：{yearCut} 年</span>
              <input
                type="range"
                min={1966}
                max={1976}
                value={yearCut}
                onChange={(e) => setYearCut(Number(e.target.value))}
                aria-label="选择历史年份切片"
              />
            </div>
          )}

          <select className="select" style={{ width: 'auto' }} value={relFilter} onChange={(e) => setRelFilter(e.target.value)}>
            <option value="all">全部关系类型</option>
            {(Object.keys(REL_LABELS) as GraphEdge['relationType'][]).map((k) => (
              <option key={k} value={k}>{REL_LABELS[k]}</option>
            ))}
          </select>

          <select
            className="select"
            style={{ width: 'auto' }}
            value={evidenceFilter}
            onChange={(e) => setEvidenceFilter(e.target.value as 'all' | 'fact' | 'inference')}
          >
            <option value="all">全部证据类型</option>
            <option value="fact">仅看明确历史事实（实线）</option>
            <option value="inference">仅看学术因果推断（虚线）</option>
          </select>

          <div style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6 }}>
            <button type="button" className="btn btn-sm pressable" onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))} aria-label="放大">
              <ZoomIn size={14} />
            </button>
            <button type="button" className="btn btn-sm pressable" onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))} aria-label="缩小">
              <ZoomOut size={14} />
            </button>
            <button
              type="button"
              className="btn btn-sm pressable"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
                setPositions(computeInitialPositions(GRAPH_NODES));
              }}
              aria-label="重置视图"
            >
              <RotateCcw size={14} /> 重置
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12, color: 'var(--ink-muted)' }}>
          <span>深墨蓝圆点 = 人物</span>
          <span>暗红圆点 = 组织/事件</span>
          <span>实线 = 明确史实 · 虚线 = 研究推断</span>
          <span className="tabular">当前显示 {visibleNodes.length} 个节点 / {visibleEdges.length} 条关系</span>
        </div>
      </div>

      {/* 交互 SVG 画布 + 右侧/下方详情面板 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(260px, 1fr)', gap: 16 }} className="graph-layout-grid">
        <div
          className="surface-block"
          style={{ padding: 0, overflow: 'hidden', marginBottom: 0, minHeight: 420 }}
        >
          <svg
            viewBox="0 0 1000 620"
            style={{ width: '100%', height: '100%', minHeight: 460, display: 'block', touchAction: 'none', cursor: 'grab' }}
            onPointerDown={(e) => {
              if ((e.target as Element).tagName === 'svg') {
                panStartRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
              }
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            <g transform={`translate(${500 + pan.x}, ${310 + pan.y}) scale(${zoom}) translate(-500, -310)`}>
              {visibleEdges.map((edge) => {
                const p1 = positions[edge.source];
                const p2 = positions[edge.target];
                if (!p1 || !p2) return null;
                const isHighlighted =
                  selectedEdgeId === edge.id || edge.source === selectedNodeId || edge.target === selectedNodeId;
                const stroke =
                  edge.relationType === 'conflict'
                    ? 'var(--accent-seal)'
                    : isHighlighted
                      ? 'var(--accent-ink)'
                      : 'var(--border-strong)';
                return (
                  <g
                    key={edge.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedEdgeId(edge.id)}
                  >
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={stroke}
                      strokeWidth={isHighlighted ? 2.4 : 1.2}
                      strokeDasharray={edge.evidenceType === 'inference' ? '5 4' : undefined}
                      opacity={isHighlighted ? 0.95 : 0.55}
                    />
                  </g>
                );
              })}

              {visibleNodes.map((node) => {
                const pt = positions[node.id];
                if (!pt) return null;
                const isSelected = node.id === selectedNodeId;
                const isPerson = node.nodeType === 'person';
                const r = node.id === 'n-mao' ? 24 : isPerson ? 17 : 15;
                const fill = isSelected
                  ? 'var(--accent-seal)'
                  : isPerson
                    ? 'var(--accent-ink)'
                    : 'var(--bg-subtle)';
                const stroke = isPerson ? 'var(--bg-surface)' : 'var(--accent-seal)';

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pt.x}, ${pt.y})`}
                    style={{ cursor: 'pointer' }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      dragNodeRef.current = node.id;
                      setSelectedNodeId(node.id);
                      setSelectedEdgeId(null);
                    }}
                  >
                    <circle r={r} fill={fill} stroke={stroke} strokeWidth={isSelected ? 3 : 1.6} />
                    <text
                      y={r + 14}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight={isSelected ? '700' : '500'}
                      fill="var(--ink-primary)"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* 节点或连线详情抽屉面板 */}
        <aside className="surface-block" style={{ marginBottom: 0 }}>
          {selectedEdge ? (
            <div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                <span className="badge badge-seal">{REL_LABELS[selectedEdge.relationType]}</span>
                <span className="badge tabular">{selectedEdge.period}</span>
                <span className="badge">{selectedEdge.evidenceType === 'fact' ? '明确事实' : '研究推断'}</span>
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 17 }}>
                {GRAPH_NODES.find((n) => n.id === selectedEdge.source)?.label} →{' '}
                {GRAPH_NODES.find((n) => n.id === selectedEdge.target)?.label}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{selectedEdge.label}</p>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 10 }}>
                史料依据：
                {selectedEdge.sourceIds.map((sid) => SOURCE_MAP[sid]?.title).filter(Boolean).join('；')}
              </div>
            </div>
          ) : selectedNode ? (
            <div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                <span className="badge badge-ink">{NODE_TYPE_LABELS[selectedNode.nodeType]}</span>
                <span className="badge tabular">{selectedNode.yearStart}—{selectedNode.yearEnd}</span>
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 20 }}>{selectedNode.label}</h3>
              <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                {selectedNode.summary}
              </p>
              <Link to={selectedNode.linkTo} className="btn btn-sm btn-primary pressable" style={{ marginBottom: 16 }}>
                查看完整档案 <ArrowRight size={13} />
              </Link>

              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 8 }}>
                关联关系（{nodeEdges.length} 条）
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 280, overflowY: 'auto' }}>
                {nodeEdges.map((ed) => {
                  const otherId = ed.source === selectedNode.id ? ed.target : ed.source;
                  const other = GRAPH_NODES.find((n) => n.id === otherId);
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      className="archive-item pressable"
                      style={{ padding: '10px 12px', textAlign: 'left', cursor: 'pointer' }}
                      onClick={() => setSelectedEdgeId(ed.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                        <strong style={{ fontSize: 13.5 }}>{other?.label}</strong>
                        <span className="badge tabular" style={{ fontSize: 11 }}>{ed.period}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                        [{REL_LABELS[ed.relationType]}] {ed.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
};
