import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarClock,
  Compass,
  FileText,
  FolderKanban,
  GitFork,
  Globe2,
  GraduationCap,
  History,
  Image,
  Landmark,
  Library,
  Map,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { BACKGROUND_TOPICS } from '../data/background';
import { CONCEPTS } from '../data/concepts';
import { EVENTS } from '../data/events';
import { LEARNING_STAGES } from '../data/learning';
import { PEOPLE } from '../data/people';
import { REGIONS } from '../data/regions';
import { SOURCES } from '../data/sources';
import { TOPICS } from '../data/topics';

const DECADE_YEARS = [1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976];

const YEAR_THEMES: Record<number, string> = {
  1966: '全面发动：《五一六通知》、《十六条》、红卫兵运动、“红八月”、破四旧与全国大串联',
  1967: '夺权与失控：上海一月风暴、二月逆流、军队介入、武汉七二〇事件与全国热兵器大武斗',
  1968: '重塑与清洗：革委会全国全覆盖、工宣队进驻、“清理阶级队伍”高峰、广西与内人党惨案、知青上山下乡',
  1969: '九大与战备：中共九大确立林彪法定接班人、珍宝岛中苏冲突、刘少奇开封含冤病逝、三线建设高潮',
  1970: '庐山裂痕：“一打三反”、东方红一号发射、高校招收工农兵学员、九届二中全会毛林失和',
  1971: '历史分水岭：乒乓外交、基辛格密访、九一三事件林彪坠机宣告文革理论破产、恢复联合国合法席位',
  1972: '外交破冰：尼克松访华与《上海公报》、中日邦交正常化、“四三方案”引进、周恩来批极左被叫停',
  1973: '权力重组：邓小平复出、李庆霖上书、张铁生白卷、中共十大“四人帮”成型、八大军区司令员对调',
  1974: '批林批孔：影射攻击周恩来、铁路工业滑坡、毛泽东警告“四人帮”、李一哲大字报、彭德怀含冤逝世',
  1975: '整顿与逆转：四届人大重申四个现代化、邓小平全面整顿见效、沙甸事件、年底反击右倾翻案风',
  1976: '时代落幕：周恩来与朱德逝世、天安门四五运动、唐山大地震、毛泽东逝世、10月6日粉碎“四人帮”'
};

export const HomePage: React.FC = () => {
  const { state } = useArchive();
  const [selectedYear, setSelectedYear] = useState<number>(1966);
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const yearEvents = useMemo(
    () => EVENTS.filter((e) => e.year === selectedYear),
    [selectedYear]
  );

  const stageProgressPct = Math.round(
    (state.completedStages.length / LEARNING_STAGES.length) * 100
  );

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) {
      navigate('/search');
      return;
    }
    navigate(`/search?q=${encodeURIComponent(quickQuery.trim())}`);
  };

  const portals = [
    { to: '/background', title: '历史背景与起源', desc: `1949—1966年 ${BACKGROUND_TOPICS.length} 个核心前史专题`, icon: History },
    { to: '/timeline', title: '十年完整时间线', desc: `${EVENTS.length} 个编年事件，按年/月/日与多维筛选`, icon: CalendarClock },
    { to: '/people', title: '历史人物档案库', desc: `${PEOPLE.length} 位重要人物完整传记与带时间关系`, icon: Users },
    { to: '/topics', title: '重大事件深度研究', desc: `${TOPICS.length} 篇多章节长篇研究专题`, icon: BookOpen },
    { to: '/map', title: '全国历史事件地图', desc: `${REGIONS.length} 个省区市地方事件、组织与方志`, icon: Map },
    { to: '/cases', title: '政治迫害与历史案件', desc: '15类专题档案与严格统计口径标注', icon: ShieldAlert },
    { to: '/daily-life', title: '普通人的生活史', desc: '16类社会群体与“十年生活史”场景重构', icon: Compass },
    { to: '/economy', title: '经济与工业发展', desc: '1966—1976国家统计局真实曲线与行业分析', icon: BarChart3 },
    { to: '/culture', title: '文化、艺术与教育', desc: '样板戏、文物损毁与保护、高考与赤脚医生', icon: Landmark },
    { to: '/military-diplomacy', title: '军队与外交专题', desc: '三支两军、珍宝岛、乒乓外交与中美中日破冰', icon: Globe2 },
    { to: '/sources', title: '原始史料档案馆', desc: `${SOURCES.length + state.customSources.length} 条可核查史料书目，支持本地导入`, icon: FileText },
    { to: '/perspectives', title: '国内外研究观点对照', desc: '六类史学视角并列比对，区分事实与解释争议', icon: Scale },
    { to: '/glossary', title: '历史概念词典', desc: `${CONCEPTS.length} 个历史概念与政治标签语境辨析`, icon: Library },
    { to: '/graph', title: '历史关系图谱', desc: '可拖拽缩放、按年份与事实/推断筛选的关系网', icon: GitFork },
    { to: '/gallery', title: '历史影像与图片档案', desc: '22组来源与版权清晰的文献视觉著录', icon: Image },
    { to: '/aftermath', title: '1976年后历史影响', desc: '拨乱反正与13个领域长期影响深度反思', icon: BookMarked }
  ];

  return (
    <div className="page-container">
      {/* 博物馆主题封面 + 首屏专属主角：1966—1976 十年历史刻度卷轴 */}
      <section className="archival-cover">
        <div className="cover-kicker">
          <ShieldCheck size={15} />
          <span>纯前端离线数字历史博物馆 · 可核查史料驱动 · 免费开源研究平台</span>
        </div>
        <h1 className="cover-title">十年风云——文化大革命历史研究档案馆</h1>
        <p className="cover-subtitle">Decade of Turmoil – Cultural Revolution Archive（1966—1976）</p>
        <p className="cover-lead">
          一座面向历史爱好者、学习者与研究者的随身数字档案馆。本馆严格恪守可核查历史事实原则：区分官方文件、学术研究、当事人回忆与地方志口径；不编造引语、档案号与统计数字；不回避政治迫害、集体暴力与文化创伤，亦不以个别建设成就掩盖社会灾难。
        </p>

        {/* 全站快速检索 */}
        <form onSubmit={handleQuickSearch} style={{ display: 'flex', gap: 8, marginTop: 20, maxWidth: 620 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search
              size={16}
              color="var(--ink-muted)"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder="检索人物、事件、年份、省份、历史概念、原始史料或个人笔记…"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary pressable">
            全站搜索
          </button>
        </form>

        {/* Signature Element：1966—1976 十年历史刻度卷轴 */}
        <div className="chronometer" aria-label="1966至1976年历史刻度卷轴">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span className="serif" style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-primary)' }}>
              1966—1976 十年历史刻度卷轴
            </span>
            <Link to={`/timeline?year=${selectedYear}`} style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              进入 {selectedYear} 年完整编年 <ArrowRight size={14} />
            </Link>
          </div>

          <div className="chronometer-years" role="tablist" aria-label="选择年份">
            {DECADE_YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                role="tab"
                aria-selected={selectedYear === yr}
                className={`year-pill pressable${selectedYear === yr ? ' active' : ''}`}
                onClick={() => setSelectedYear(yr)}
              >
                {yr}
              </button>
            ))}
          </div>

          <div className="chronometer-readout">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
              <strong className="serif tabular" style={{ fontSize: 17, color: 'var(--ink-primary)' }}>
                {selectedYear} 年历史脉络
              </strong>
              <span className="badge badge-seal tabular">已收录 {yearEvents.length} 项重点编年事件</span>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-secondary)' }}>
              {YEAR_THEMES[selectedYear]}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {yearEvents.slice(0, 5).map((ev) => (
                <Link
                  key={ev.id}
                  to={`/timeline/${ev.id}`}
                  className="chip pressable"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}
                >
                  <span className="tabular" style={{ color: 'var(--accent-seal)', fontWeight: 600 }}>
                    {ev.month}月
                  </span>
                  <span>{ev.title.length > 18 ? `${ev.title.slice(0, 18)}…` : ev.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 馆藏数据实盘概览（无装饰性假KPI，纯真实数据规模） */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>编年事件条目</span>
          <strong className="serif tabular" style={{ fontSize: 24, color: 'var(--accent-ink)' }}>{EVENTS.length}</strong>
          <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>覆盖 1966—1976 全部十年及后续</span>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>历史人物档案</span>
          <strong className="serif tabular" style={{ fontSize: 24, color: 'var(--accent-ink)' }}>{PEOPLE.length}</strong>
          <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>含生卒、经历、带年份关系与多维评价</span>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>历史概念词条</span>
          <strong className="serif tabular" style={{ fontSize: 24, color: 'var(--accent-ink)' }}>{CONCEPTS.length}</strong>
          <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>明确标示历史政治标签与语境</span>
        </div>
        <div className="archive-item">
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>可核查参考史料</span>
          <strong className="serif tabular" style={{ fontSize: 24, color: 'var(--accent-ink)' }}>
            {SOURCES.length + state.customSources.length}
          </strong>
          <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>公文、专著、方志与回忆录分层标定</span>
        </div>
      </div>

      {/* 我的学习进度 & 最近阅读 */}
      <div className="grid-2" style={{ marginBottom: 10 }}>
        <section className="surface-block" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GraduationCap size={18} color="var(--accent-ink)" />
              <h2 style={{ margin: 0, fontSize: 17 }}>我的学习进度</h2>
            </div>
            <span className="badge badge-ink tabular">
              已完成 {state.completedStages.length} / {LEARNING_STAGES.length} 阶段（{stageProgressPct}%）
            </span>
          </div>
          <div style={{ height: 7, background: 'var(--bg-subtle)', borderRadius: 99, overflow: 'hidden', marginBottom: 12 }}>
            <div style={{ width: `${stageProgressPct}%`, height: '100%', background: 'var(--accent-ink)', transition: 'width 220ms var(--ease-out)' }} />
          </div>
          <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            已收藏 <strong>{state.bookmarks.length}</strong> 项档案 · 本地笔记 <strong>{state.notes.length}</strong> 篇 · 累计阅读 <strong>{state.readingHistory.length}</strong> 篇文献。
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link to="/learning" className="btn btn-sm btn-primary pressable">
              继续十阶段学习路线
            </Link>
            <Link to="/workbench" className="btn btn-sm pressable">
              <FolderKanban size={14} /> 打开个人工作台
            </Link>
          </div>
        </section>

        <section className="surface-block" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontSize: 17 }}>最近阅读</h2>
            <Link to="/workbench" style={{ fontSize: 13 }}>全部记录</Link>
          </div>
          {state.readingHistory.length === 0 ? (
            <div style={{ fontSize: 13.5, color: 'var(--ink-muted)', lineHeight: 1.7 }}>
              尚未留下阅读记录。建议从
              <Link to="/background/bg-01" style={{ margin: '0 4px' }}>1949年后的政治体制建立</Link>
              或
              <Link to="/topics/top-01" style={{ margin: '0 4px' }}>《五一六通知》专题</Link>
              开启系统研读。
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {state.readingHistory.slice(0, 4).map((rec) => (
                <Link
                  key={rec.path}
                  to={rec.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingBottom: 6,
                    borderBottom: '1px solid var(--border-hairline)',
                    color: 'inherit',
                    fontSize: 13.5
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {rec.title}
                  </span>
                  <span className="badge tabular" style={{ flexShrink: 0 }}>{rec.progress}%</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 全馆研究模块矩阵 */}
      <div className="section-header">
        <h2>全馆核心研究模块</h2>
        <p>19 大结构化专题与工具模块，离线完整可用</p>
      </div>

      <div className="grid-3">
        {portals.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} className="archive-item pressable">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-ink)' }}>
                  <Icon size={17} />
                  <strong className="serif" style={{ fontSize: 16, color: 'var(--ink-primary)' }}>
                    {item.title}
                  </strong>
                </div>
                <ArrowRight size={14} color="var(--ink-muted)" />
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </p>
            </Link>
          );
        })}
      </div>

      {/* 治史基本原则声明 */}
      <section className="surface-block" style={{ marginTop: 28 }}>
        <h2 style={{ margin: '0 0 10px', fontSize: 18 }}>本馆历史研究与史料核验基本原则</h2>
        <div className="grid-2" style={{ fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>以可核实的历史档案、地方志与严肃学术研究为基石，严禁编造人物、数字、档案号与虚假引语。</li>
            <li>清晰区分官方公文、学术著作、个人回忆与民间传闻；对存在争议的事实与解释并列呈现各家证据与局限。</li>
            <li>对不同年份、省份、城乡与社会群体作细分实证研究，拒绝笼统标签与非黑即白叙事。</li>
          </ul>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>不回避政治迫害、集体暴力与文化破坏，同时客观记录经济、医疗、科技与外交的实际演变，绝不用个别成就掩盖社会灾难。</li>
            <li>尊重历史受害者，绝不使用血腥猎奇图片，亦绝不以 AI 生成图片冒充真实历史照片。</li>
            <li>所有重要统计数字均标注来源、统计范围、口径与可信程度；尚缺可靠资料处明确标示“待核实”。</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
