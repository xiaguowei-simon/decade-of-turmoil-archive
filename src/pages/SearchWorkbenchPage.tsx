import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Download,
  FileDown,
  FolderKanban,
  GitCompare,
  PenLine,
  Plus,
  Search,
  Trash2,
  Upload
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { EVENTS } from '../data/events';
import { LEARNING_STAGES } from '../data/learning';
import { PERSON_MAP } from '../data/people';
import { SOURCES } from '../data/sources';
import type { WorkbenchBackup } from '../data/types';
import { runFullSiteSearch, type SearchCategory } from '../utils/searchEngine';

function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={idx} className="hl">{part}</mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const SEARCH_CATS: { key: SearchCategory; label: string }[] = [
  { key: 'all', label: '全站综合' },
  { key: 'person', label: '人物' },
  { key: 'event', label: '事件' },
  { key: 'topic', label: '专题与文化经济' },
  { key: 'concept', label: '历史概念' },
  { key: 'region', label: '省区档案' },
  { key: 'source', label: '原始史料' },
  { key: 'background', label: '历史背景' },
  { key: 'case', label: '迫害案件' },
  { key: 'note', label: '个人笔记' }
];

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const { state, addSearchHistory, clearSearchHistory } = useArchive();
  const [inputVal, setInputVal] = useState(initialQ);
  const [query, setQuery] = useState(initialQ);
  const [cat, setCat] = useState<SearchCategory>('all');

  const hits = useMemo(
    () => runFullSiteSearch(query, cat, state.notes, state.customSources),
    [query, cat, state.notes, state.customSources]
  );

  const executeSearch = (q: string) => {
    const trimmed = q.trim();
    setQuery(trimmed);
    setInputVal(trimmed);
    if (trimmed) {
      setSearchParams({ q: trimmed });
      addSearchHistory(trimmed);
    }
  };

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <Search size={15} />
          <span>模块十八 · 全站中文全文检索引擎（离线毫秒响应）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>全馆档案跨库检索</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeSearch(inputVal);
          }}
          style={{ display: 'flex', gap: 8, marginTop: 14, maxWidth: 680 }}
        >
          <input
            type="search"
            className="input"
            placeholder="输入人物、事件、年份（如 1971）、地区（如 广西、重庆）、历史概念、书名或个人笔记…"
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value);
              setQuery(e.target.value);
            }}
          />
          <button type="submit" className="btn btn-primary pressable">检索</button>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>热门检索：</span>
          {['五一六通知', '林彪', '周恩来', '清理阶级队伍', '遇罗克', '广西', '上山下乡', '四五运动', '恢复高考'].map((kw) => (
            <button key={kw} type="button" className="chip pressable" style={{ minHeight: 30, padding: '3px 10px', fontSize: 12 }} onClick={() => executeSearch(kw)}>
              {kw}
            </button>
          ))}
        </div>

        {state.searchHistory.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>搜索历史：</span>
            {state.searchHistory.map((h) => (
              <button key={h} type="button" className="badge pressable" style={{ border: 'none', cursor: 'pointer' }} onClick={() => executeSearch(h)}>
                {h}
              </button>
            ))}
            <button type="button" className="btn btn-sm pressable" style={{ minHeight: 26, padding: '2px 8px', fontSize: 11.5 }} onClick={clearSearchHistory}>
              清空历史
            </button>
          </div>
        )}
      </div>

      <div className="chip-row">
        {SEARCH_CATS.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`chip pressable${cat === c.key ? ' active' : ''}`}
            onClick={() => setCat(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {!query.trim() ? (
        <div className="surface-block" style={{ color: 'var(--ink-muted)', textAlign: 'center', padding: 36 }}>
          请在上方输入任意关键词，系统将实时检索全部人物、事件、专题、概念词条、地区档案、原始史料与您的个人研究笔记。
        </div>
      ) : hits.length === 0 ? (
        <div className="surface-block" style={{ color: 'var(--ink-muted)', textAlign: 'center', padding: 36 }}>
          未检索到包含“{query}”的馆藏记录，请尝试缩短关键词或切换至“全站综合”。
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: 12, fontSize: 13.5, color: 'var(--ink-secondary)' }} className="tabular">
            共检索到 <strong>{hits.length}</strong> 条匹配档案（关键词高亮显示）
          </div>
          <div className="archive-list">
            {hits.map((h) => (
              <Link key={h.id} to={h.path} className="list-row-link">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                    <span className="badge badge-ink">{h.categoryLabel}</span>
                    <span className="badge">{h.meta}</span>
                    {h.sourceHint && <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{h.sourceHint}</span>}
                  </div>
                  <strong className="serif" style={{ fontSize: 16, display: 'block', marginBottom: 4, color: 'var(--ink-primary)' }}>
                    {highlightText(h.title, query)}
                  </strong>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    {highlightText(h.snippet, query)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const WorkbenchPage: React.FC = () => {
  const {
    state,
    toggleBookmark,
    addNote,
    deleteNote,
    addCollection,
    assignBookmarkCollection,
    exportBackup,
    importBackup
  } = useArchive();

  const [tab, setTab] = useState<'bookmarks' | 'notes' | 'compare' | 'backup'>('bookmarks');
  const [selectedCol, setSelectedCol] = useState<string>('all');
  const [newColName, setNewColName] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteTags, setNoteTags] = useState('');
  const [noteExcerpt, setNoteExcerpt] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [cmpLeft, setCmpLeft] = useState<string>('evt-016');
  const [cmpRight, setCmpRight] = useState<string>('evt-091');
  const [restoreMsg, setRestoreMsg] = useState('');

  const leftEv = EVENTS.find((e) => e.id === cmpLeft) ?? EVENTS[0];
  const rightEv = EVENTS.find((e) => e.id === cmpRight) ?? EVENTS[1];

  const handleExportMarkdown = () => {
    const lines: string[] = [
      '# 《十年风云——文化大革命历史研究档案馆》个人研究笔记与报告',
      `导出时间：${new Date().toLocaleString('zh-CN')}`,
      `学习路线完成：${state.completedStages.length} / ${LEARNING_STAGES.length} 阶段`,
      '',
      '## 一、个人研究笔记与摘录',
      ''
    ];
    if (state.notes.length === 0) {
      lines.push('（暂无自由研究笔记）', '');
    } else {
      state.notes.forEach((n, i) => {
        lines.push(`### ${i + 1}. ${n.title}`);
        lines.push(`- 标签：${n.tags.join('、') || '无'}`);
        if (n.relatedTitle) lines.push(`- 关联文献：${n.relatedTitle}`);
        if (n.excerpt) lines.push(`> 摘录：${n.excerpt}`);
        lines.push('', n.content, '');
      });
    }
    lines.push('## 二、十阶段学习路线心得', '');
    LEARNING_STAGES.forEach((st) => {
      const txt = state.stageNotes[st.stage];
      if (txt?.trim()) {
        lines.push(`### ${st.title}`, '', txt.trim(), '');
      }
    });
    lines.push('## 三、收藏书目与档案清单', '');
    state.bookmarks.forEach((b) => {
      lines.push(`- [${b.entityType}] ${b.title}`);
    });
    downloadTextFile(`decade-archive-notes-${new Date().toISOString().slice(0, 10)}.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
  };

  const handleExportBibliography = () => {
    const lines = [
      '# 文化大革命历史研究参考书目与原始史料清单',
      '',
      ...SOURCES.map((s, i) => `${i + 1}. **${s.title}** — ${s.authorOrIssuer}（${s.date}）。出处：${s.originalProvenance}。出版信息：${s.publicationInfo}`)
    ];
    downloadTextFile('cultural-revolution-bibliography.md', lines.join('\n'), 'text/markdown;charset=utf-8');
  };

  const handleExportJson = () => {
    const payload = exportBackup();
    downloadTextFile(
      `decade-archive-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as WorkbenchBackup;
        await importBackup(parsed);
        setRestoreMsg('已成功从 JSON 备份文件恢复全部本地收藏、笔记、目录与学习进度！');
      } catch {
        setRestoreMsg('恢复失败：文件格式不是有效的档案馆 JSON 备份。');
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const filteredBookmarks =
    selectedCol === 'all'
      ? state.bookmarks
      : state.bookmarks.filter((b) => (b.collectionId || 'col-default') === selectedCol);

  return (
    <div className="page-container">
      <div className="archival-cover" style={{ padding: '24px 26px' }}>
        <div className="cover-kicker">
          <FolderKanban size={15} />
          <span>模块十九 · 个人历史研究工作台（IndexedDB 本地存储 · 绝不上传云端）</span>
        </div>
        <h1 className="cover-title" style={{ fontSize: 28 }}>我的历史研究案头</h1>
        <p className="cover-lead">
          集中管理收藏夹、个人研究目录、带标签与摘录的 Markdown 笔记、跨事件对照分析与学习进度统计；支持一键导出 Markdown 笔记、参考文献清单与完整 JSON 备份并跨设备恢复。
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          <button type="button" className={`btn btn-sm pressable${tab === 'bookmarks' ? ' btn-primary' : ''}`} onClick={() => setTab('bookmarks')}>
            <Bookmark size={14} /> 收藏与研究目录（{state.bookmarks.length}）
          </button>
          <button type="button" className={`btn btn-sm pressable${tab === 'notes' ? ' btn-primary' : ''}`} onClick={() => setTab('notes')}>
            <PenLine size={14} /> 个人笔记与摘录（{state.notes.length}）
          </button>
          <button type="button" className={`btn btn-sm pressable${tab === 'compare' ? ' btn-primary' : ''}`} onClick={() => setTab('compare')}>
            <GitCompare size={14} /> 历史事件并列对照
          </button>
          <button type="button" className={`btn btn-sm pressable${tab === 'backup' ? ' btn-primary' : ''}`} onClick={() => setTab('backup')}>
            <Download size={14} /> 导出报告与数据备份
          </button>
        </div>
      </div>

      {/* 学习统计摘要 */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>收藏档案</span>
          <strong className="serif tabular" style={{ fontSize: 22 }}>{state.bookmarks.length}</strong>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>研究笔记</span>
          <strong className="serif tabular" style={{ fontSize: 22 }}>{state.notes.length}</strong>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>已读文献</span>
          <strong className="serif tabular" style={{ fontSize: 22 }}>{state.readingHistory.length}</strong>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>完成学习阶段</span>
          <strong className="serif tabular" style={{ fontSize: 22 }}>{state.completedStages.length} / 10</strong>
        </div>
      </div>

      {tab === 'bookmarks' && (
        <section className="surface-block">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 14 }}>
            <button type="button" className={`chip pressable${selectedCol === 'all' ? ' active' : ''}`} onClick={() => setSelectedCol('all')}>
              全部收藏（{state.bookmarks.length}）
            </button>
            {state.collections.map((c) => (
              <button key={c.id} type="button" className={`chip pressable${selectedCol === c.id ? ' active' : ''}`} onClick={() => setSelectedCol(c.id)}>
                {c.name}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newColName.trim()) return;
              addCollection(newColName.trim(), '自定义专题研究目录');
              setNewColName('');
            }}
            style={{ display: 'flex', gap: 8, marginBottom: 18, maxWidth: 420 }}
          >
            <input className="input" placeholder="新建个人研究目录（如：上海专题、林彪事件）…" value={newColName} onChange={(e) => setNewColName(e.target.value)} />
            <button type="submit" className="btn btn-sm btn-primary pressable">
              <Plus size={14} /> 新建
            </button>
          </form>

          {filteredBookmarks.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>
              当前目录下暂无收藏。在阅读任意专题、事件、人物或史料时，点击顶部工具栏“收藏”即可收入工作台。
            </p>
          ) : (
            <div className="archive-list">
              {filteredBookmarks.map((b) => (
                <div key={b.id} className="list-row-link" style={{ alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <span className="badge badge-ink" style={{ marginRight: 8 }}>{b.entityType}</span>
                    <Link to={b.path} style={{ fontWeight: 600, fontSize: 15 }}>{b.title}</Link>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <select
                      className="select"
                      style={{ width: 'auto', minHeight: 34, padding: '4px 8px', fontSize: 12.5 }}
                      value={b.collectionId || 'col-default'}
                      onChange={(e) => assignBookmarkCollection(b.id, e.target.value)}
                    >
                      {state.collections.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-sm pressable"
                      onClick={() => toggleBookmark({ entityType: b.entityType, entityId: b.entityId, title: b.title, path: b.path })}
                      aria-label="取消收藏"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'notes' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <section className="surface-block">
            <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>撰写新历史研究笔记 / 资料摘录</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteTitle.trim() || !noteContent.trim()) return;
                addNote({
                  title: noteTitle.trim(),
                  content: noteContent.trim(),
                  excerpt: noteExcerpt.trim() || undefined,
                  tags: noteTags.split(/[,，、\s]+/).filter(Boolean)
                });
                setNoteTitle('');
                setNoteTags('');
                setNoteExcerpt('');
                setNoteContent('');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <input className="input" placeholder="笔记标题（必填）" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} required />
              <input className="input" placeholder="自定义标签（如：1968, 清队, 地方志）" value={noteTags} onChange={(e) => setNoteTags(e.target.value)} />
              <input className="input" placeholder="可选：原始史料引文摘录" value={noteExcerpt} onChange={(e) => setNoteExcerpt(e.target.value)} />
              <textarea className="textarea" placeholder="写下你的研读分析、人物比对或史料疑问（支持 Markdown 格式）…" value={noteContent} onChange={(e) => setNoteContent(e.target.value)} required />
              <button type="submit" className="btn btn-primary pressable">保存至本地工作台</button>
            </form>
          </section>

          <section className="surface-block">
            <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>已保存笔记（{state.notes.length}）</h2>
            {state.notes.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>暂无笔记。可在左侧新建，或在任意文章页点击“记笔记”。</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {state.notes.map((n) => (
                  <div key={n.id} style={{ paddingBottom: 12, borderBottom: '1px solid var(--border-hairline)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <strong className="serif" style={{ fontSize: 16 }}>{n.title}</strong>
                      <button type="button" className="btn btn-sm pressable" onClick={() => deleteNote(n.id)} aria-label="删除笔记">
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, margin: '6px 0' }}>
                      {n.tags.map((t) => <span key={t} className="badge badge-ink">{t}</span>)}
                      {n.relatedPath && n.relatedTitle && (
                        <Link to={n.relatedPath} className="badge">来源：{n.relatedTitle}</Link>
                      )}
                    </div>
                    {n.excerpt && (
                      <blockquote style={{ margin: '6px 0', padding: '6px 10px', borderLeft: '3px solid var(--accent-seal)', background: 'var(--bg-subtle)', fontSize: 13 }}>
                        {n.excerpt}
                      </blockquote>
                    )}
                    <p style={{ margin: '6px 0 0', fontSize: 13.5, whiteSpace: 'pre-wrap', lineHeight: 1.7, color: 'var(--ink-secondary)' }}>
                      {n.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'compare' && (
        <section className="surface-block">
          <h2 style={{ margin: '0 0 12px', fontSize: 19 }}>历史事件并列对照研究工具</h2>
          <div className="grid-2" style={{ marginBottom: 16 }}>
            <select className="select" value={cmpLeft} onChange={(e) => setCmpLeft(e.target.value)} aria-label="选择对照事件甲">
              {EVENTS.map((e) => <option key={e.id} value={e.id}>{e.dateDisplay} · {e.title}</option>)}
            </select>
            <select className="select" value={cmpRight} onChange={(e) => setCmpRight(e.target.value)} aria-label="选择对照事件乙">
              {EVENTS.map((e) => <option key={e.id} value={e.id}>{e.dateDisplay} · {e.title}</option>)}
            </select>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="stat-table">
              <thead>
                <tr>
                  <th style={{ width: 110 }}>对照维度</th>
                  <th><Link to={`/timeline/${leftEv.id}`}>{leftEv.title}</Link></th>
                  <th><Link to={`/timeline/${rightEv.id}`}>{rightEv.title}</Link></th>
                </tr>
              </thead>
              <tbody>
                <tr><th>时间与地点</th><td>{leftEv.dateDisplay} · {leftEv.location}</td><td>{rightEv.dateDisplay} · {rightEv.location}</td></tr>
                <tr><th>历史背景</th><td>{leftEv.background}</td><td>{rightEv.background}</td></tr>
                <tr><th>直接原因</th><td>{leftEv.directCause}</td><td>{rightEv.directCause}</td></tr>
                <tr><th>关键人物</th><td>{leftEv.keyPersonIds.map((pid) => PERSON_MAP[pid]?.name).filter(Boolean).join('、') || '无特定单人'}</td><td>{rightEv.keyPersonIds.map((pid) => PERSON_MAP[pid]?.name).filter(Boolean).join('、') || '无特定单人'}</td></tr>
                <tr><th>直接结果</th><td>{leftEv.outcome}</td><td>{rightEv.outcome}</td></tr>
                <tr><th>深远影响</th><td>{leftEv.impact}</td><td>{rightEv.impact}</td></tr>
                <tr><th>史学争议</th><td>{leftEv.controversies}</td><td>{rightEv.controversies}</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'backup' && (
        <section className="surface-block">
          <h2 style={{ margin: '0 0 10px', fontSize: 19 }}>个人研究数据导出与离线恢复</h2>
          <p style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--ink-secondary)' }}>
            您的全部收藏、研究目录、笔记、十阶段进度与自导入史料均保存在本设备浏览器 IndexedDB 中。建议定期导出备份文件，以便在更换手机或电脑时无损迁移。
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <button type="button" className="btn btn-primary pressable" onClick={handleExportMarkdown}>
              <FileDown size={15} /> 导出 Markdown 个人研究笔记与报告
            </button>
            <button type="button" className="btn pressable" onClick={handleExportBibliography}>
              <FileDown size={15} /> 导出全馆 105 条参考书目清单
            </button>
            <button type="button" className="btn pressable" onClick={handleExportJson}>
              <Download size={15} /> 导出完整 JSON 数据备份
            </button>
            <label className="btn pressable" style={{ cursor: 'pointer' }}>
              <Upload size={15} /> 从 JSON 备份文件恢复
              <input type="file" accept=".json" style={{ display: 'none' }} onChange={handleImportJson} />
            </label>
          </div>

          {restoreMsg && (
            <div className="callout-box">
              <div className="callout-label">备份恢复状态</div>
              <div style={{ fontSize: 14 }}>{restoreMsg}</div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
