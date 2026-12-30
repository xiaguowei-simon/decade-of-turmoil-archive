import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, FileText, Plus, Trash2, Upload, WifiOff, X } from 'lucide-react';
import { ReadingToolbar } from '../components/ReadingChrome';
import { useArchive } from '../context/ArchiveContext';
import { EVENT_MAP } from '../data/events';
import { PERSON_MAP } from '../data/people';
import { SOURCES } from '../data/sources';
import type { EvidenceTier, SourceItem } from '../data/types';

const SOURCE_TYPE_LABELS: Record<SourceItem['sourceType'], string> = {
  'central-document': '中央文件',
  'meeting-record': '会议文献',
  'leader-speech': '领导人讲话/文稿',
  newspaper: '当时报刊',
  magazine: '杂志期刊',
  'mass-publication': '群众组织出版物',
  'big-character-poster': '大字报',
  'letter-diary': '历史书信/日记',
  memoir: '当事人回忆录',
  'local-gazetteer': '地方志',
  'photo-film': '历史影像',
  'investigation-report': '调查/统计报告',
  'academic-paper': '学术论文/数据库',
  monograph: '历史专著',
  'oral-history': '口述史'
};

const TIER_LABELS: Record<EvidenceTier, string> = {
  'official-document': '官方档案/文献',
  'academic-research': '严肃学术研究',
  'memoir-oral': '个人回忆/口述',
  'local-gazetteer': '官修地方志',
  'newspaper-contemporary': '当时报刊（需批判甄别）',
  'to-be-verified': '待核实'
};

export const SourcesPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const { state, isOnline, addCustomSource, deleteCustomSource } = useArchive();
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [keyword, setKeyword] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);

  const [formTitle, setFormTitle] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formDate, setFormDate] = useState('1966');
  const [formType, setFormType] = useState<SourceItem['sourceType']>('memoir');
  const [formProvenance, setFormProvenance] = useState('');
  const [formSummary, setFormSummary] = useState('');
  const [formTags, setFormTags] = useState('个人导入');

  const allSources = useMemo(() => [...state.customSources, ...SOURCES], [state.customSources]);

  if (id) {
    const src = allSources.find((s) => s.id === id);
    if (!src) {
      return (
        <div className="page-container narrow">
          <div className="surface-block">
            <h2>未找到该史料条目</h2>
            <Link to="/sources" className="btn btn-primary pressable">返回原始史料档案馆</Link>
          </div>
        </div>
      );
    }

    return (
      <div className="page-container narrow">
        <ReadingToolbar
          entityType="source"
          entityId={src.id}
          title={src.title}
          path={`/sources/${src.id}`}
          moduleName="原始史料档案馆"
          backTo="/sources"
          backLabel="史料目录"
        />

        <article className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-ink">{SOURCE_TYPE_LABELS[src.sourceType]}</span>
            <span className="badge badge-seal">{TIER_LABELS[src.tier]}</span>
            <span className="badge tabular">{src.date}</span>
            {src.isUserUploaded && <span className="badge">本地用户导入资料</span>}
          </div>

          <h1 style={{ margin: '0 0 12px', fontSize: 26 }}>{src.title}</h1>

          <table className="stat-table" style={{ marginBottom: 18 }}>
            <tbody>
              <tr>
                <th style={{ width: 130 }}>作者 / 发布机构</th>
                <td>{src.authorOrIssuer}</td>
              </tr>
              <tr>
                <th>形成 / 出版时间</th>
                <td className="tabular">{src.date}</td>
              </tr>
              <tr>
                <th>原始出处</th>
                <td>{src.originalProvenance}</td>
              </tr>
              <tr>
                <th>出版与馆藏信息</th>
                <td>{src.publicationInfo}</td>
              </tr>
              <tr>
                <th>版权与使用声明</th>
                <td>{src.copyrightStatus}</td>
              </tr>
              {src.externalUrl && (
                <tr>
                  <th>公开阅读入口</th>
                  <td>
                    {isOnline ? (
                      <a href={src.externalUrl} target="_blank" rel="noreferrer noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <ExternalLink size={14} /> {src.externalUrl}（外部网站）
                      </a>
                    ) : (
                      <span style={{ color: 'var(--accent-seal)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <WifiOff size={14} /> 当前离线，外部公开入口需恢复联网后打开
                      </span>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="reader-prose">
            <h2>一、历史背景</h2>
            <p>{src.historicalBackground}</p>

            <h2>二、内容摘要</h2>
            <p>{src.summary}</p>

            <h2>三、史料可信度与使用注意</h2>
            <div className="callout-box seal">
              <div className="callout-label">史料批判评估</div>
              <div style={{ fontSize: 14.5 }}>{src.credibilityNote}</div>
            </div>
          </div>

          {(src.relatedPersonIds.length > 0 || src.relatedEventIds.length > 0) && (
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {src.relatedPersonIds.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>关联人物：</span>
                  {src.relatedPersonIds.map((pid) => {
                    const p = PERSON_MAP[pid];
                    return p ? <Link key={pid} to={`/people/${pid}`} className="badge badge-ink">{p.name}</Link> : null;
                  })}
                </div>
              )}
              {src.relatedEventIds.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>关联事件：</span>
                  {src.relatedEventIds.map((eid) => {
                    const e = EVENT_MAP[eid];
                    return e ? <Link key={eid} to={`/timeline/${eid}`} className="badge">{e.year}年 · {e.title}</Link> : null;
                  })}
                </div>
              )}
            </div>
          )}

          {src.isUserUploaded && (
            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-sm btn-seal pressable"
                onClick={() => deleteCustomSource(src.id)}
              >
                <Trash2 size={14} /> 从本地移除该导入资料
              </button>
            </div>
          )}
        </article>
      </div>
    );
  }

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return allSources.filter((s) => {
      if (typeFilter !== 'all' && s.sourceType !== typeFilter) return false;
      if (tierFilter !== 'all' && s.tier !== tierFilter) return false;
      if (q) {
        const hay = `${s.title} ${s.authorOrIssuer} ${s.date} ${s.summary} ${s.originalProvenance} ${s.publicationInfo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allSources, typeFilter, tierFilter, keyword]);

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '').slice(0, 12000);
      setFormTitle((prev) => prev || file.name.replace(/\.(md|txt|json)$/i, ''));
      setFormSummary(content);
      setFormProvenance(`本地导入文件：${file.name}`);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim()) return;
    addCustomSource({
      title: formTitle.trim(),
      authorOrIssuer: formAuthor.trim() || '用户自备史料',
      date: formDate.trim() || '年代待标注',
      sourceType: formType,
      historicalBackground: '由研究者通过本地浏览器导入保存，仅存于本机 IndexedDB，不上传任何服务器。',
      originalProvenance: formProvenance.trim() || '用户合法拥有本地资料',
      publicationInfo: '个人研究藏本（本地离线存储）',
      copyrightStatus: '用户自行确权之个人学习研究资料',
      relatedPersonIds: [],
      relatedEventIds: [],
      summary: formSummary.trim(),
      credibilityNote: '用户本地导入资料，请研究者自行核验出处与文本完整性。',
      tier: 'to-be-verified',
      tags: formTags.split(/[,，、\s]+/).filter(Boolean)
    });
    setFormTitle('');
    setFormAuthor('');
    setFormProvenance('');
    setFormSummary('');
    setUploadOpen(false);
  };

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <FileText size={15} />
          <span>模块十一 · 原始史料与参考文献档案馆（{allSources.length} 条）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>结构化史料数据库与本地资料导入</h1>
        <p className="cover-lead">
          严格区分中央公文、会议文献、当时报刊、官修地方志、当事人回忆录与海内外权威学术专著（含 MacFarquhar、Schoenhals、Walder、Yiching Wu、Dikötter、杨继绳、宋永毅、严家其、高皋等）。绝不盗版复制受版权保护整书，并支持研究者将合法拥有的本地资料导入本机离线管理。
        </p>
        <div style={{ marginTop: 14 }}>
          <button type="button" className="btn btn-sm btn-primary pressable" onClick={() => setUploadOpen(true)}>
            <Plus size={14} /> 导入我的本地研究资料（仅存本机）
          </button>
        </div>
      </div>

      <div className="surface-block" style={{ padding: '14px 16px' }}>
        <div className="grid-3" style={{ marginBottom: 10 }}>
          <select className="select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} aria-label="按史料类型筛选">
            <option value="all">全部史料类型</option>
            {(Object.keys(SOURCE_TYPE_LABELS) as SourceItem['sourceType'][]).map((k) => (
              <option key={k} value={k}>{SOURCE_TYPE_LABELS[k]}</option>
            ))}
          </select>

          <select className="select" value={tierFilter} onChange={(e) => setTierFilter(e.target.value)} aria-label="按证据层级筛选">
            <option value="all">全部史料层级</option>
            {(Object.keys(TIER_LABELS) as EvidenceTier[]).map((k) => (
              <option key={k} value={k}>{TIER_LABELS[k]}</option>
            ))}
          </select>

          <input
            type="search"
            className="input"
            placeholder="搜索书名、文件号、作者、出版社或摘要…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <span className="badge badge-ink tabular">当前匹配 {filtered.length} 条史料</span>
      </div>

      <div className="archive-list">
        {filtered.map((s) => (
          <Link key={s.id} to={`/sources/${s.id}`} className="list-row-link">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 5 }}>
                <span className="badge badge-ink">{SOURCE_TYPE_LABELS[s.sourceType]}</span>
                <span className={`badge ${s.tier === 'official-document' ? 'badge-seal' : ''}`}>
                  {TIER_LABELS[s.tier]}
                </span>
                <span className="badge tabular">{s.date}</span>
                {s.isUserUploaded && <span className="badge badge-seal">本地导入</span>}
              </div>
              <strong className="serif" style={{ fontSize: 16, display: 'block', marginBottom: 4, color: 'var(--ink-primary)' }}>
                {s.title}
              </strong>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 4 }}>
                {s.authorOrIssuer} · {s.originalProvenance}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                {s.summary.length > 120 ? `${s.summary.slice(0, 120)}…` : s.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {uploadOpen && (
        <div className="modal-center" role="dialog" aria-modal="true" onClick={() => setUploadOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0 }}>导入本地合法研究资料</h3>
              <button type="button" className="btn btn-sm pressable" onClick={() => setUploadOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ink-secondary)' }}>
              支持读取本地 <code>.md</code> / <code>.txt</code> 摘录文件或手动录入书目，全部数据仅保存在您的浏览器 IndexedDB，绝不上传任何远程服务器。
            </p>

            <label className="btn btn-sm pressable" style={{ marginBottom: 12, cursor: 'pointer' }}>
              <Upload size={14} /> 从本地选择 .txt / .md 文件读取正文
              <input type="file" accept=".txt,.md,.markdown" style={{ display: 'none' }} onChange={handleFileImport} />
            </label>

            <form onSubmit={handleSubmitCustom} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input className="input" placeholder="资料标题（必填）" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} required />
              <div className="grid-2">
                <input className="input" placeholder="作者 / 机构" value={formAuthor} onChange={(e) => setFormAuthor(e.target.value)} />
                <input className="input" placeholder="时间（如 1968-05）" value={formDate} onChange={(e) => setFormDate(e.target.value)} />
              </div>
              <div className="grid-2">
                <select className="select" value={formType} onChange={(e) => setFormType(e.target.value as SourceItem['sourceType'])}>
                  {(Object.keys(SOURCE_TYPE_LABELS) as SourceItem['sourceType'][]).map((k) => (
                    <option key={k} value={k}>{SOURCE_TYPE_LABELS[k]}</option>
                  ))}
                </select>
                <input className="input" placeholder="标签（逗号分隔）" value={formTags} onChange={(e) => setFormTags(e.target.value)} />
              </div>
              <input className="input" placeholder="原始出处 / 馆藏页码备注" value={formProvenance} onChange={(e) => setFormProvenance(e.target.value)} />
              <textarea
                className="textarea"
                placeholder="资料摘要、引文摘录或研究评注（必填）…"
                value={formSummary}
                onChange={(e) => setFormSummary(e.target.value)}
                required
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button type="button" className="btn pressable" onClick={() => setUploadOpen(false)}>取消</button>
                <button type="submit" className="btn btn-primary pressable">保存至本机史料馆</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
