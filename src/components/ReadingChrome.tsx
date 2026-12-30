import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Moon,
  PenLine,
  Sun,
  Sunrise,
  Type,
  WifiOff,
  X
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { SOURCE_MAP } from '../data/sources';
import type { BookmarkItem, UserPreferences } from '../data/types';

interface ReadingToolbarProps {
  entityType: BookmarkItem['entityType'];
  entityId: string;
  title: string;
  path: string;
  moduleName: string;
  backTo: string;
  backLabel: string;
  toc?: { id: string; title: string }[];
}

export const ReadingToolbar: React.FC<ReadingToolbarProps> = ({
  entityType,
  entityId,
  title,
  path,
  moduleName,
  backTo,
  backLabel,
  toc
}) => {
  const { state, setTheme, setFontSize, toggleBookmark, isBookmarked, addNote, recordReading } = useArchive();
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState(`研读笔记：${title}`);
  const [noteContent, setNoteContent] = useState('');
  const [noteTags, setNoteTags] = useState(moduleName);
  const [tocOpen, setTocOpen] = useState(false);

  const bookmarked = isBookmarked(entityType, entityId);

  useEffect(() => {
    recordReading(path, title, moduleName, 15);
  }, [path, title, moduleName, recordReading]);

  useEffect(() => {
    let maxSeen = 15;
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 100;
      setScrollPct(pct);
      setShowBackTop(window.scrollY > 360);
      if (pct >= maxSeen + 25 || (pct >= 95 && maxSeen < 100)) {
        maxSeen = pct >= 95 ? 100 : pct;
        recordReading(path, title, moduleName, maxSeen);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path, title, moduleName, recordReading]);

  const sizes: { key: UserPreferences['fontSize']; label: string }[] = [
    { key: 'sm', label: '小' },
    { key: 'md', label: '中' },
    { key: 'lg', label: '大' },
    { key: 'xl', label: '特大' }
  ];

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    addNote({
      title: noteTitle.trim() || `研读笔记：${title}`,
      content: noteContent.trim(),
      tags: noteTags
        .split(/[,，、\s]+/)
        .map((s) => s.trim())
        .filter(Boolean),
      relatedPath: path,
      relatedTitle: title
    });
    setNoteContent('');
    setNoteOpen(false);
  };

  return (
    <>
      <div className="reading-progress-track" aria-hidden="true">
        <div className="reading-progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="reader-toolbar">
        <Link to={backTo} className="btn btn-sm pressable">
          <ArrowLeft size={14} />
          <span>{backLabel}</span>
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          {toc && toc.length > 0 && (
            <button
              type="button"
              className="btn btn-sm pressable"
              onClick={() => setTocOpen((v) => !v)}
            >
              <span>章节目录（{toc.length}）</span>
            </button>
          )}

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, background: 'var(--bg-subtle)', padding: '2px 4px', borderRadius: 8 }}>
            <Type size={13} color="var(--ink-muted)" style={{ margin: '0 4px' }} />
            {sizes.map((s) => (
              <button
                key={s.key}
                type="button"
                className="pressable"
                onClick={() => setFontSize(s.key)}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  padding: '4px 7px',
                  fontSize: 12,
                  cursor: 'pointer',
                  background: state.preferences.fontSize === s.key ? 'var(--accent-ink)' : 'transparent',
                  color: state.preferences.fontSize === s.key ? 'var(--accent-ink-contrast)' : 'var(--ink-secondary)'
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'inline-flex', gap: 3, background: 'var(--bg-subtle)', padding: '2px 4px', borderRadius: 8 }}>
            <button
              type="button"
              className="pressable"
              title="纸本浅色模式"
              onClick={() => setTheme('paper')}
              style={{
                border: 'none', borderRadius: 6, padding: '5px 7px', cursor: 'pointer',
                background: state.preferences.theme === 'paper' ? 'var(--accent-ink)' : 'transparent',
                color: state.preferences.theme === 'paper' ? 'var(--accent-ink-contrast)' : 'var(--ink-secondary)'
              }}
            >
              <Sun size={13} />
            </button>
            <button
              type="button"
              className="pressable"
              title="暗室深色模式"
              onClick={() => setTheme('dark')}
              style={{
                border: 'none', borderRadius: 6, padding: '5px 7px', cursor: 'pointer',
                background: state.preferences.theme === 'dark' ? 'var(--accent-ink)' : 'transparent',
                color: state.preferences.theme === 'dark' ? 'var(--accent-ink-contrast)' : 'var(--ink-secondary)'
              }}
            >
              <Moon size={13} />
            </button>
            <button
              type="button"
              className="pressable"
              title="夜间暖灯模式"
              onClick={() => setTheme('night')}
              style={{
                border: 'none', borderRadius: 6, padding: '5px 7px', cursor: 'pointer',
                background: state.preferences.theme === 'night' ? 'var(--accent-ink)' : 'transparent',
                color: state.preferences.theme === 'night' ? 'var(--accent-ink-contrast)' : 'var(--ink-secondary)'
              }}
            >
              <Sunrise size={13} />
            </button>
          </div>

          <button
            type="button"
            className={`btn btn-sm pressable${bookmarked ? ' btn-primary' : ''}`}
            onClick={() => toggleBookmark({ entityType, entityId, title, path })}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            <span>{bookmarked ? '已收藏' : '收藏'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm pressable"
            onClick={() => {
              setNoteTitle(`研读笔记：${title}`);
              setNoteOpen(true);
            }}
          >
            <PenLine size={14} />
            <span>记笔记</span>
          </button>
        </div>
      </div>

      {tocOpen && toc && toc.length > 0 && (
        <div className="surface-block" style={{ padding: '14px 18px', marginBottom: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-secondary)', marginBottom: 8 }}>
            本文章节目录
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {toc.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pressable"
                onClick={() => {
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  setTocOpen(false);
                }}
                style={{
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  padding: '4px 0',
                  color: 'var(--accent-ink)',
                  fontSize: 14,
                  cursor: 'pointer'
                }}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {showBackTop && (
        <button
          type="button"
          className="back-top-btn pressable"
          aria-label="返回顶部"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      )}

      {noteOpen && (
        <div className="modal-center" role="dialog" aria-modal="true" onClick={() => setNoteOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 18 }}>添加本地研究笔记</h3>
              <button type="button" className="btn btn-sm pressable" onClick={() => setNoteOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <form onSubmit={handleSaveNote} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 4, color: 'var(--ink-secondary)' }}>
                  笔记标题
                </label>
                <input className="input" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 4, color: 'var(--ink-secondary)' }}>
                  标签（逗号或空格分隔）
                </label>
                <input className="input" value={noteTags} onChange={(e) => setNoteTags(e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 4, color: 'var(--ink-secondary)' }}>
                  研究心得、史料疑问或摘录（仅保存于本机 IndexedDB）
                </label>
                <textarea
                  className="textarea"
                  placeholder="写下你的历史分析、比对发现或待核查线索…"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button type="button" className="btn pressable" onClick={() => setNoteOpen(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary pressable">
                  保存至工作台
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export const PrevNextNav: React.FC<{
  prev?: { label: string; to: string };
  next?: { label: string; to: string };
}> = ({ prev, next }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 12,
      marginTop: 28,
      paddingTop: 20,
      borderTop: '1px solid var(--border-hairline)'
    }}
  >
    <div>
      {prev && (
        <Link to={prev.to} className="archive-item pressable" style={{ height: '100%' }}>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={13} /> 上一篇
          </span>
          <strong style={{ fontSize: 14, color: 'var(--ink-primary)' }}>{prev.label}</strong>
        </Link>
      )}
    </div>
    <div>
      {next && (
        <Link to={next.to} className="archive-item pressable" style={{ height: '100%', textAlign: 'right', alignItems: 'flex-end' }}>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            下一篇 <ArrowRight size={13} />
          </span>
          <strong style={{ fontSize: 14, color: 'var(--ink-primary)' }}>{next.label}</strong>
        </Link>
      )}
    </div>
  </div>
);

export const SourceCitationsBlock: React.FC<{ sourceIds: string[] }> = ({ sourceIds }) => {
  const { isOnline } = useArchive();
  const valid = sourceIds.map((id) => SOURCE_MAP[id]).filter(Boolean);
  if (valid.length === 0) return null;

  return (
    <section className="surface-block" style={{ marginTop: 24 }}>
      <h3 style={{ margin: '0 0 12px', fontSize: 17 }}>可追溯参考史料与研究书目（{valid.length}）</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {valid.map((s) => (
          <div
            key={s.id}
            style={{
              paddingBottom: 10,
              borderBottom: '1px solid var(--border-hairline)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <Link to={`/sources/${s.id}`} style={{ fontWeight: 600, fontSize: 14 }}>
                {s.title}
              </Link>
              <span className="badge tabular">{s.date}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
              {s.authorOrIssuer} · {s.originalProvenance}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{s.credibilityNote}</div>
            {s.externalUrl && (
              <div style={{ marginTop: 2 }}>
                {isOnline ? (
                  <a
                    href={s.externalUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    <ExternalLink size={12} /> 外部公开档案入口（需联网）
                  </a>
                ) : (
                  <span style={{ fontSize: 12, color: 'var(--accent-seal)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <WifiOff size={12} /> 外部链接需联网访问（当前离线，可先阅读馆内原始摘要）
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
