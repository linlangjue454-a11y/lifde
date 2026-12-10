import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Check, ChevronRight, Code2, FileText, Image, Layers, MoveUpRight, Search, ShieldCheck, Sparkles, Workflow, X } from 'lucide-react';
import { categories, principles, projects } from './data/projects';
import type { Category, Project } from './data/projects';

const github = 'https://github.com/linlangjue454-a11y';
const Github = Code2;
const notesUrl = `${import.meta.env.BASE_URL}project-notes.md`;
const navItems = [{ id: 'overview', label: '首页' }, { id: 'projects', label: '项目案例' }, { id: 'method', label: '工程方法' }, { id: 'about', label: '关于我' }];

function readRoute() { return window.location.hash.slice(1) || 'overview'; }

function App() {
  const [route, setRoute] = useState(readRoute);
  const firstRender = useRef(true);
  const mainRef = useRef<HTMLElement>(null);
  const project = route.startsWith('case/') ? projects.find(p => p.id === route.slice(5)) : undefined;
  const active = project ? 'projects' : route;

  useEffect(() => {
    const change = () => setRoute(readRoute());
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  useEffect(() => {
    document.title = project ? `${project.name} · 李想` : '李想 · AI 应用工程与产品实践';
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (firstRender.current) firstRender.current = false;
    else mainRef.current?.focus({ preventScroll: true });
  }, [route, project]);

  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); mainRef.current?.focus(); }}>跳到正文</a>
    <header className="header">
      <div className="header-inner shell">
        <a className="brand" href="#overview" aria-label="李想，返回首页"><span className="brand-icon">L<MoveUpRight size={14} /></span><span>李想<span className="brand-divider">/</span><span className="brand-en">PORTFOLIO</span></span></a>
        <nav aria-label="主导航">{navItems.map(n => <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'page' : undefined}>{n.label}</a>)}</nav>
        <a className="header-github" href={github} target="_blank" rel="noopener noreferrer"><Github size={16} /><span>GitHub</span><ArrowUpRight size={13} /></a>
      </div>
    </header>
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      {route === 'overview' ? <Overview /> : route === 'projects' ? <ProjectLibrary /> : route === 'method' ? <Method /> : route === 'about' ? <About /> : project ? <CaseStudy project={project} /> : <NotFound />}
    </main>
    <Footer />
  </>;
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) { return <div className={`eyebrow${light ? ' light' : ''}`}><span className="eyebrow-dot" />{children}</div>; }

function Overview() {
  return <>
    <section className="hero shell">
      <div className="hero-copy">
        <Eyebrow>AI APPLICATION ENGINEERING</Eyebrow>
        <h1>把 AI 能力，<br />变成可交付的<br /><span>产品与系统。</span></h1>
        <p className="hero-description">我是李想，关注 AI 应用工程与产品落地。<br className="desktop-break" />从多模态生成到检索评估，从原型验证到可靠交付，<br className="desktop-break" />用具体项目回答技术如何真正解决问题。</p>
        <div className="hero-actions"><a className="button primary" href="#projects">查看项目案例<ArrowUpRight size={17} /></a><a className="text-link" href="#method">我的工程方法<ArrowRight size={16} /></a></div>
        <div className="hero-foot"><span className="availability-dot" />面向 AI 应用工程 / FDE 方向<span className="hero-foot-date">2026 SELECTED WORK</span></div>
      </div>
      <HeroDiagram />
    </section>
    <div className="expertise-strip"><div className="shell expertise-inner"><span>从模型到产品的完整链路</span><div><span><Sparkles size={16} />多模态内容</span><span><Search size={16} />检索与评估</span><span><Workflow size={16} />系统集成</span><span><ShieldCheck size={16} />可验证交付</span></div></div></div>
    <section className="section shell" aria-labelledby="selected-heading">
      <div className="section-heading"><div><Eyebrow>SELECTED WORK / 01—03</Eyebrow><h2 id="selected-heading">从实际问题出发的作品</h2><p>重点展示产品思考、技术判断与实现过程。</p></div><a className="text-link" href="#projects">全部 {projects.length} 个案例<ArrowUpRight size={17} /></a></div>
      <div className="featured-grid">{projects.slice(0, 3).map(p => <ProjectCard key={p.id} project={p} featured />)}</div>
    </section>
    <section className="approach-section"><div className="shell approach-layout"><div><Eyebrow>HOW I BUILD</Eyebrow><h2>模型之外，<br />还有整个系统。</h2><p>我更关心一个能力如何进入真实任务：<br />输入是否清晰，过程能否修改，失败如何恢复，<br />结果用什么证据验收。</p><a className="text-link" href="#method">阅读工程方法<ArrowUpRight size={17} /></a></div><div className="principle-preview">{principles.slice(0, 3).map(p => <a key={p.number} href={`#case/${p.project}`}><span className="mono">{p.number}</span><div><h3>{p.title}</h3><p>{p.detail}</p></div><ArrowUpRight size={19} /></a>)}</div></div></section>
    <section className="closing shell"><div><Eyebrow>LET'S BUILD SOMETHING USEFUL</Eyebrow><h2>用作品展开对话。</h2><p>期待参与 AI 应用、多模态内容与工程落地相关的工作。</p></div><a className="button primary" href="#about">了解我的能力与关注方向<ArrowUpRight size={18} /></a></section>
  </>;
}

const diagramStages = [
  { label: '理解', title: '先理解素材，再确定表达', text: '视觉模型提供描述；已确认的信息与创作目标由使用者补充。', icon: Image },
  { label: '编导', title: '把目标变成可修改的分镜', text: '结构化脚本保留镜头、画面与旁白，生成前可以逐项检查。', icon: FileText },
  { label: '声音', title: '先试听，再提交视频任务', text: '模型、音色、语速与情绪独立选择，确认声音后进入生成。', icon: AudioLines },
  { label: '生成', title: '每个长任务都有恢复位置', text: '保留任务编号；查询与下载重试优先复用已提交的任务。', icon: Sparkles },
  { label: '交付', title: '从成片回到可复用的资产', text: '视频、声音、字幕与脚本进入作品记录，支持预览和下载。', icon: Layers },
];

function HeroDiagram() {
  const [stage, setStage] = useState(1);
  return <div className="hero-visual">
    <div className="visual-top"><span className="mono">PROJECT 01</span><span className="visual-tag">OPEN SOURCE / 二次开发</span></div>
    <div className="visual-title">一张图片之后，<br /><strong>是一条创作链路。</strong></div>
    <div className="creative-scene" aria-hidden="true">
      <div className="asset-sheet"><div className="asset-meta">INPUT ASSETS <span>03</span></div><div className="asset-photo"><div className="asset-sun" /><div className="asset-hill one" /><div className="asset-hill two" /><span>素材输入</span></div><div className="asset-lines"><i /><i /></div></div>
      <div className="scene-connector"><i /><ChevronRight size={18} /></div>
      <div className="video-sheet"><div className="video-top"><span /><span /><span /><b>CREATIVE OUTPUT</b></div><div className="video-art"><div className="orb one" /><div className="orb two" /><div className="orb three" /><div className="frame-corner tl" /><div className="frame-corner tr" /><div className="frame-corner bl" /><div className="frame-corner br" /><span>STORY → MOTION</span></div><div className="wave-row"><AudioLines size={14} /><div>{[8,15,10,22,14,26,18,11,24,17,28,12,20,8,16,23,13,19,9,25,15,10].map((h,i) => <i key={i} style={{ height: h }} />)}</div><span>VOICE</span></div></div>
      <div className="scene-note"><Check size={13} />脚本 · 声音 · 视频 · 字幕</div>
    </div>
    <div className="stage-nav" aria-label="查看创作阶段">{diagramStages.map((s,i) => <button key={s.label} aria-pressed={stage === i} onClick={() => setStage(i)}><s.icon size={15} /><span>{s.label}</span></button>)}</div>
    <div className="stage-description" aria-live="polite"><span className="mono">0{stage + 1}</span><div><h3>{diagramStages[stage].title}</h3><p>{diagramStages[stage].text}</p></div></div>
    <a className="visual-link" href="#case/pixelle-studio">Pixelle Studio · 查看案例<ArrowUpRight size={15} /></a><span className="diagram-caption">流程架构示意</span>
  </div>;
}

function ProjectCover({ project }: { project: Project }) {
  const isSearch = project.category === '检索与评估';
  const isWorkflow = project.category === '流程与工程';
  return <div className={`project-cover cover-${project.accent}`} aria-hidden="true">
    <div className="cover-top"><span>{project.english}</span><span>/{project.number}</span></div>
    {isSearch ? <div className="search-illustration"><div className="document back"><i /><i /><i /><i /></div><div className="document front"><span><Search size={16} />EVIDENCE</span><i /><i className="highlight" /><i /><i className="highlight short" /></div><div className="evidence-badge"><Check size={14} />可追溯的证据</div></div> : isWorkflow ? <div className="workflow-illustration"><div className="flow-point start"><Workflow size={20} /></div><div className="flow-branch"><span><Check size={15} />状态与权限</span><span><ShieldCheck size={15} />验证与恢复</span></div><div className="flow-point end"><ArrowUpRight size={21} /></div></div> : <div className="media-illustration"><div className="mini-image"><Image size={31} /><span>ASSETS</span></div><div className="media-link"><ArrowRight size={20} /></div><div className="mini-output"><Layers size={28} /><div><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><span>CREATE / REVIEW / DELIVER</span></div></div>}
    <div className="cover-bottom"><span>{project.flow[0]}</span><span className="cover-line" /><span>{project.flow[4]}</span><ArrowUpRight size={13} /></div>
  </div>;
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <a className={`project-card${featured ? ' featured' : ''}`} href={`#case/${project.id}`}>
    <ProjectCover project={project} />
    <div className="project-card-body"><div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div><h3>{project.name}<ArrowUpRight size={20} /></h3><p>{project.summary}</p><div className="project-tags">{project.stack.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div><div className="project-state"><span className={`status-dot ${project.maturity === '原型与方案' ? 'research' : ''}`} />{project.status}</div></div>
  </a>;
}

function ProjectLibrary() {
  const [category, setCategory] = useState<Category | '全部'>('全部');
  const [query, setQuery] = useState('');
  const [maturity, setMaturity] = useState('全部阶段');
  const needle = query.trim().toLocaleLowerCase();
  const filtered = projects.filter(p => (category === '全部' || p.category === category) && (maturity === '全部阶段' || p.maturity === maturity) && `${p.name} ${p.english} ${p.summary} ${p.stack.join(' ')}`.toLocaleLowerCase().includes(needle));
  return <div className="shell page-content"><div className="page-intro"><Eyebrow>PROJECT INDEX / {projects.length} CASES</Eyebrow><h1>项目与工程复盘<span className="title-period">.</span></h1><p>从内容生成、检索评估，到流程集成与开发工具。<br />每个案例都说明解决什么问题、为什么这样做，以及验证到了哪一步。</p></div>
    <div className="filters"><div className="filter-buttons" role="group" aria-label="按项目方向筛选">{(['全部', ...categories] as const).map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}{c === '全部' && <span>{projects.length}</span>}</button>)}</div><div className="search-controls"><label className="sr-only" htmlFor="maturity">项目阶段</label><select id="maturity" value={maturity} onChange={e => setMaturity(e.target.value)}><option>全部阶段</option><option>实践与实现</option><option>原型与方案</option></select><div className="search-box"><Search size={16} /><label className="sr-only" htmlFor="project-search">搜索项目或技术栈</label><input id="project-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索项目 / 技术栈" />{query && <button onClick={() => setQuery('')} aria-label="清除搜索"><X size={14} /></button>}</div></div></div>
    <div className="results-info" role="status">{filtered.length} 个案例<span>资料整理至 2026.12.09 · 阶段以各案例说明为准</span></div>
    {filtered.length ? <div className="project-grid">{filtered.map(p => <ProjectCard key={p.id} project={p} />)}</div> : <div className="empty-state"><Search size={30} /><h2>暂时没有匹配的项目</h2><p>试试其他关键词，或清除筛选查看全部案例。</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('全部'); setMaturity('全部阶段'); }}>清除筛选<ArrowRight size={16} /></button></div>}
    <div className="library-note"><FileText size={19} /><p>更适合离线阅读？项目概览包含全部案例的定位、技术选择与验证边界。</p><a className="text-link" href={notesUrl} download="李想-项目概览.md">下载项目概览<ArrowDown size={15} /></a></div>
  </div>;
}

function CaseStudy({ project: p }: { project: Project }) {
  const related = p.related?.map(id => projects.find(project => project.id === id)).filter((project): project is Project => !!project) || [];
  const sections = [{ id: 'problem', label: '问题与判断' }, { id: 'implementation', label: '实现路径' }, { id: 'evidence', label: '验证记录' }, { id: 'learning', label: '边界与复盘' }];
  return <article className="case-page shell" key={p.id}>
    <a className="breadcrumb" href="#projects"><ArrowRight size={14} />全部项目<span>/</span>{p.number}</a>
    <div className="case-hero"><div><Eyebrow>{p.english} / CASE {p.number}</Eyebrow><h1>{p.name}</h1><p className="case-summary">{p.summary}</p><div className="case-badges"><span className="status-badge"><span className={`status-dot ${p.maturity === '原型与方案' ? 'research' : ''}`} />{p.status}</span><span>{p.category}</span></div><div className="case-role"><span>个人实践</span><p>{p.role}</p></div><div className="project-tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div><ProjectCover project={p} /></div>
    <div className="case-flow" aria-label="项目流程">{p.flow.map((step,i) => <div key={step}><span className="mono">0{i+1}</span><strong>{step}</strong>{i < p.flow.length - 1 && <ArrowRight size={16} />}</div>)}</div>
    <div className="case-content"><aside className="case-nav"><span className="mono">IN THIS CASE</span>{sections.map(s => <button key={s.id} onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })}>{s.label}<ArrowDown size={13} /></button>)}<button className="print-button" onClick={() => window.print()}><FileText size={14} />打印 / 保存 PDF</button></aside><div className="case-body">
      <section id="problem"><span className="section-index">01 / CONTEXT & DECISION</span><h2>先把问题定义清楚。</h2><p>{p.question}</p><div className="decision-box"><span>我的技术判断</span><p>{p.decision}</p></div></section>
      <section id="implementation"><span className="section-index">02 / IMPLEMENTATION</span><h2>从判断到实现路径。</h2><ol className="implementation-list">{p.implementation.map((text,i) => <li key={text}><span className="mono">0{i+1}</span><p>{text}</p></li>)}</ol></section>
      <section id="evidence"><span className="section-index">03 / VERIFICATION</span><h2>让结论有对应的证据。</h2><ul className="evidence-list">{p.evidence.map(text => <li key={text}><Check size={17} /><p>{text}</p></li>)}</ul><p className="evidence-source">依据个人项目材料与阶段性验证记录整理；本页为公开复盘摘要。</p></section>
      <section id="learning"><span className="section-index">04 / BOUNDARIES & LEARNING</span><h2>知道边界，才能继续迭代。</h2><ul className="boundary-list">{p.boundary.map(text => <li key={text}>{text}</li>)}</ul><blockquote><span>这个项目留给我的思考</span><p>{p.learning}</p></blockquote></section>
      {p.upstream && <a className="upstream-link" href={p.upstream.url} target="_blank" rel="noopener noreferrer"><Github size={17} /><span>{p.upstream.label}<small>查看开源上游与原始项目</small></span><ArrowUpRight size={18} /></a>}
    </div></div>
    <section className="related-section"><div className="section-heading"><div><Eyebrow>CONNECTED WORK</Eyebrow><h2>继续看相关实践</h2></div><a className="text-link" href="#projects">返回项目库<ArrowUpRight size={17} /></a></div><div className="related-grid">{related.map(project => <a className="related-card" key={project.id} href={`#case/${project.id}`}><span className="mono">{project.number} / {project.category}</span><h3>{project.name}<ArrowUpRight size={19} /></h3><p>{project.summary}</p></a>)}</div></section>
  </article>;
}

function Method() {
  return <div className="shell page-content"><div className="page-intro"><Eyebrow>ENGINEERING NOTES</Eyebrow><h1>让系统接住<br />模型的不确定性<span className="title-period">.</span></h1><p>把一次有效的演示，继续推进为可以修改、恢复与验收的产品。<br />这些方法来自具体问题，也会在下一次实践中继续修正。</p></div>
    <div className="method-loop"><div className="loop-header"><span className="mono">A REPEATABLE DELIVERY LOOP</span><span>以真实任务为起点</span></div><div className="loop-steps">{['定义问题', '建立契约', '实现窄闭环', '验证与复盘', '沉淀与迭代'].map((s,i) => <div key={s}><span className="mono">0{i+1}</span><h3>{s}</h3><p>{['输入、目标、人工确认点', '状态、接口、权限与版本', '一条任务走到可用结果', '成功、失败与未验证项', '复用已成立的能力'][i]}</p>{i<4 && <ArrowRight size={17} />}</div>)}</div><div className="loop-feedback"><span />用失败样本和使用反馈，重新校准问题定义<ArrowRight size={14} /></div></div>
    <div className="method-principles">{principles.map(p => <section key={p.number}><span className="method-number">{p.number}</span><div><h2>{p.title}</h2><p>{p.detail}</p><a className="text-link" href={`#case/${p.project}`}>{p.label}<ArrowUpRight size={16} /></a></div></section>)}</div>
    <section className="validation-panel"><div><Eyebrow light>WHAT COUNTS AS DONE</Eyebrow><h2>每个阶段，都有自己的完成标准。</h2></div><div className="validation-grid">{[{ title:'原型',text:'验证输入、路径与交互，显式标注演示数据和模拟接口。'},{title:'本地集成',text:'连接真实组件，检查失败恢复、状态一致性与关键边界。'},{title:'真实服务',text:'核对目标模型、真实返回与实际产物，记录配置和样例。'},{title:'发布环境',text:'在实际部署条件下确认权限、依赖、运行状态与回滚路径。'}].map((v,i) => <div key={v.title}><span className="mono">0{i+1}</span><h3>{v.title}</h3><p>{v.text}</p></div>)}</div></section>
    <div className="method-ending"><h2>工程判断，要能回到具体案例。</h2><a className="button primary" href="#projects">阅读项目复盘<ArrowUpRight size={17} /></a></div>
  </div>;
}

function About() {
  return <div className="shell page-content about-page"><div className="about-top"><div className="page-intro"><Eyebrow>ABOUT / LIXIANG</Eyebrow><h1>你好，我是李想<span className="title-period">.</span></h1><p className="about-lead">关注 AI 应用工程，<br />也关注产品怎样被真正使用。</p><p>我习惯从一个具体任务开始：弄清输入与目标，选择合适的模型或工作流，完成前后端与服务集成，再用真实结果检验判断。</p><p>近期实践集中在多模态内容生产、语义检索、复杂流程与 Agent 开发工具。我希望把模型能力、产品体验与工程可靠性连接起来。</p><div className="hero-actions"><a className="button primary" href={github} target="_blank" rel="noopener noreferrer"><Github size={17} />访问我的 GitHub<ArrowUpRight size={17} /></a><a className="text-link" href={notesUrl} download="李想-项目概览.md">下载项目概览<ArrowDown size={16} /></a></div></div><div className="about-mark" aria-hidden="true"><span className="mono">CURIOUS MIND.<br />WORKING SYSTEMS.</span><strong>LX<span>↗</span></strong><div><span>理解问题</span><span>构建系统</span><span>验证结果</span></div><span className="mono">PERSONAL PORTFOLIO / 2026</span></div></div>
    <section className="capabilities"><div className="section-heading"><div><Eyebrow>CAPABILITIES IN PRACTICE</Eyebrow><h2>在项目中积累的能力</h2></div></div><div className="capability-grid">{[
      {icon: Sparkles,title:'多模态应用',text:'图片理解、分镜编导、语音适配、视频任务与素材管理。',tags:'Python / Streamlit / FFmpeg / 模型 API'},
      {icon: Search,title:'检索与评估',text:'语义检索、来源对照、文档解析评测与失败样本分析。',tags:'BGE-M3 / Qdrant / MySQL / RAG'},
      {icon: Workflow,title:'系统与交互',text:'状态建模、异步恢复、权限校验与前后端交互实现。',tags:'TypeScript / Vue / React / FastAPI'},
      {icon: ShieldCheck,title:'工程交付',text:'任务拆解、工作区隔离、回归验证、审计与可恢复的开发流程。',tags:'Git / CLI / Harness / 自动化验证'},
    ].map(c => <div key={c.title}><c.icon size={24} /><h3>{c.title}</h3><p>{c.text}</p><span className="mono">{c.tags}</span></div>)}</div></section>
    <section className="about-direction"><div><Eyebrow>NEXT CHAPTER</Eyebrow><h2>下一阶段，继续深入真实场景。</h2><p>关注 AI 应用工程师、FDE 与多模态产品工程方向。<br />希望参与从问题定义、原型验证到持续迭代的完整过程。</p></div><a className="text-link" href="#projects">从项目了解我<ArrowUpRight size={18} /></a></section><p className="publication-note">本站呈现个人技术理解、项目实践与通用方法复盘。案例经过场景抽象，不包含组织信息、内部业务数据或未授权素材。开源二次开发保留上游归属，研究方案按实际阶段标注。</p>
  </div>;
}

function NotFound() { return <div className="shell empty-state"><Eyebrow>404 / PAGE NOT FOUND</Eyebrow><h1>这个页面暂时没有内容。</h1><a className="button primary" href="#projects">返回项目库<ArrowRight size={16} /></a></div>; }

function Footer() { return <footer className="footer"><div className="shell footer-inner"><a href="#overview">李想<span>/ AI APPLICATIONS & SYSTEMS</span></a><span className="footer-note">独立思考，持续交付。</span><div><a href={github} target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={13} /></a><span className="mono">© 2026</span></div></div></footer>; }

export default App;
