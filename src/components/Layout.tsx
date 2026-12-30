import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Archive,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarClock,
  Compass,
  Download,
  FileText,
  FolderKanban,
  GitFork,
  Globe2,
  GraduationCap,
  History,
  Home,
  Image,
  Landmark,
  Library,
  Map,
  Menu,
  Moon,
  RefreshCw,
  Scale,
  Search,
  ShieldAlert,
  Sun,
  Sunrise,
  Users,
  WifiOff,
  X
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

interface NavEntry {
  to: string;
  label: string;
  icon: React.FC<{ size?: number }>;
  end?: boolean;
}

const NAV_GROUPS: { title: string; items: NavEntry[] }[] = [
  {
    title: '档案馆总览',
    items: [
      { to: '/', label: '档案馆首页', icon: Home, end: true },
      { to: '/search', label: '全站检索', icon: Search },
      { to: '/learning', label: '十阶段学习路线', icon: GraduationCap },
      { to: '/workbench', label: '个人研究工作台', icon: FolderKanban }
    ]
  },
  {
    title: '编年、人物与深度专题',
    items: [
      { to: '/background', label: '历史背景（1949—1966）', icon: History },
      { to: '/timeline', label: '十年时间线（1966—1976）', icon: CalendarClock },
      { to: '/people', label: '历史人物档案（84位）', icon: Users },
      { to: '/topics', label: '重大事件深度研究', icon: BookOpen },
      { to: '/graph', label: '历史关系图谱', icon: GitFork }
    ]
  },
  {
    title: '地方、案件与社会生活',
    items: [
      { to: '/map', label: '全国历史事件地图', icon: Map },
      { to: '/cases', label: '政治迫害与历史案件', icon: ShieldAlert },
      { to: '/daily-life', label: '普通人的生活史', icon: Compass },
      { to: '/economy', label: '经济与工业发展', icon: BarChart3 },
      { to: '/culture', label: '文化、艺术与教育', icon: Landmark },
      { to: '/military-diplomacy', label: '军队与外交专题', icon: Globe2 }
    ]
  },
  {
    title: '史料、争议与长期反思',
    items: [
      { to: '/sources', label: '原始史料档案馆', icon: FileText },
      { to: '/perspectives', label: '国内外研究观点对照', icon: Scale },
      { to: '/glossary', label: '历史概念词典（156条）', icon: Library },
      { to: '/gallery', label: '历史影像与图片档案', icon: Image },
      { to: '/aftermath', label: '1976年后历史影响', icon: BookMarked }
    ]
  }
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, isOnline, swUpdateReady, applySwUpdate, canInstallPwa, triggerPwaInstall, setTheme } = useArchive();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const cycleTheme = () => {
    const order: ('paper' | 'dark' | 'night')[] = ['paper', 'dark', 'night'];
    const idx = order.indexOf(state.preferences.theme);
    setTheme(order[(idx + 1) % order.length]);
  };

  const themeLabel =
    state.preferences.theme === 'paper'
      ? '纸本模式'
      : state.preferences.theme === 'dark'
        ? '深色模式'
        : '夜间暖灯';

  const ThemeIcon =
    state.preferences.theme === 'paper' ? Sun : state.preferences.theme === 'dark' ? Moon : Sunrise;

  const isDockActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <div className="app-shell">
      <aside className="desktop-sidebar" aria-label="主导航栏">
        <div className="sidebar-brand">
          <Link to="/" style={{ color: 'inherit', display: 'block' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Archive size={18} color="var(--accent-seal)" />
              <span style={{ fontSize: 12, color: 'var(--accent-seal)', fontWeight: 600 }}>
                1966—1976 数字历史档案馆
              </span>
            </div>
            <h1 className="sidebar-brand-title">十年风云</h1>
            <p className="sidebar-brand-sub">Decade of Turmoil Archive</p>
          </Link>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="btn btn-sm pressable"
            style={{ flex: 1 }}
            onClick={cycleTheme}
            title="切换纸本/深色/夜间暖灯阅读模式"
          >
            <ThemeIcon size={14} />
            <span>{themeLabel}</span>
          </button>
          {canInstallPwa && (
            <button
              type="button"
              className="btn btn-sm btn-primary pressable"
              onClick={() => void triggerPwaInstall()}
              title="安装档案馆到本地桌面"
            >
              <Download size={14} />
              <span>安装</span>
            </button>
          )}
        </div>

        {NAV_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <div className="nav-group-label">{group.title}</div>
            <ul className="nav-list">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 14,
            borderTop: '1px solid var(--border-hairline)',
            fontSize: 12,
            color: 'var(--ink-muted)',
            lineHeight: 1.55
          }}
        >
          <div>离线可用 · 本地存储 · 无追踪</div>
          <div>所有个人笔记与收藏仅保存于您的设备</div>
        </div>
      </aside>

      <div className="main-column">
        {!isOnline && (
          <div className="status-banner" role="status">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <WifiOff size={15} />
              当前处于离线阅读模式：馆内核心历史档案、时间线、人物与个人笔记均可正常查阅；访问外部档案链接需恢复联网。
            </span>
          </div>
        )}

        {swUpdateReady && (
          <div className="status-banner update" role="status">
            <span>发现新版本历史档案与离线缓存，点击立即刷新更新。</span>
            <button type="button" className="btn btn-sm btn-primary pressable" onClick={applySwUpdate}>
              <RefreshCw size={13} />
              <span>更新缓存</span>
            </button>
          </div>
        )}

        <header className="mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <button
              type="button"
              className="btn btn-sm pressable"
              aria-label="打开全馆目录"
              onClick={() => setDrawerOpen(true)}
              style={{ minWidth: 40, padding: '6px' }}
            >
              <Menu size={18} />
            </button>
            <Link to="/" style={{ color: 'inherit', minWidth: 0 }}>
              <div className="serif" style={{ fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                十年风云档案馆
              </div>
            </Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm pressable"
              aria-label="全站搜索"
              onClick={() => navigate('/search')}
              style={{ minWidth: 40, padding: '6px' }}
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              className="btn btn-sm pressable"
              aria-label="切换阅读模式"
              onClick={cycleTheme}
              style={{ minWidth: 40, padding: '6px' }}
            >
              <ThemeIcon size={16} />
            </button>
          </div>
        </header>

        <main style={{ flex: 1 }}>{children}</main>
      </div>

      {/* 移动端悬浮毛玻璃底部导航 */}
      <div className="mobile-dock-wrap">
        <nav className="mobile-dock" aria-label="底部快捷导航">
          <button
            type="button"
            className={`dock-item${isDockActive('/') ? ' active' : ''}`}
            onClick={() => navigate('/')}
          >
            <Home size={18} />
            <span>总览</span>
          </button>
          <button
            type="button"
            className={`dock-item${isDockActive('/timeline') ? ' active' : ''}`}
            onClick={() => navigate('/timeline')}
          >
            <CalendarClock size={18} />
            <span>时间线</span>
          </button>
          <button
            type="button"
            className={`dock-item${isDockActive('/topics') ? ' active' : ''}`}
            onClick={() => navigate('/topics')}
          >
            <BookOpen size={18} />
            <span>专题</span>
          </button>
          <button
            type="button"
            className={`dock-item${isDockActive('/workbench') ? ' active' : ''}`}
            onClick={() => navigate('/workbench')}
          >
            <FolderKanban size={18} />
            <span>工作台</span>
          </button>
          <button
            type="button"
            className={`dock-item${drawerOpen ? ' active' : ''}`}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={18} />
            <span>目录</span>
          </button>
        </nav>
      </div>

      {/* 移动端分级全馆目录抽屉 */}
      {drawerOpen && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="全馆分级目录"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 700 }}>全馆 19 大研究模块</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Decade of Turmoil Archive</div>
              </div>
              <button
                type="button"
                className="btn btn-sm pressable"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭目录"
              >
                <X size={16} />
              </button>
            </div>

            {canInstallPwa && (
              <button
                type="button"
                className="btn btn-primary pressable"
                style={{ width: '100%', marginBottom: 14 }}
                onClick={() => void triggerPwaInstall()}
              >
                <Download size={16} />
                <span>安装到手机主屏幕（离线可用）</span>
              </button>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <div className="nav-group-label">{group.title}</div>
                  <ul className="nav-list">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end={item.end}
                            onClick={() => setDrawerOpen(false)}
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                          >
                            <Icon size={16} />
                            <span>{item.label}</span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
