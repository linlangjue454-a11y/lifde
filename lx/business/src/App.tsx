import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Code2, FileText, FolderKanban, Image, Layers, LayoutDashboard, MoveUpRight, Search, ShieldCheck, Sparkles, Workflow, X } from 'lucide-react';
import { categories, principles, projects } from './data/projects';
import type { Category, Project } from './data/projects';
import { AiplmCover, AiplmOverview } from './AiplmOverview';
import { CaseContext, CaseDecisions, CaseFlow, CaseTerms } from './CaseFlow';
import { caseGuides } from './data/caseGuides';

const github = 'https://github.com/linlangjue454-a11y';
const Github = Code2;
const notesUrl = `${import.meta.env.BASE_URL}project-notes.md`;
const navItems = [{ id: 'overview', label: '首页' }, { id: 'projects', label: '项目案例' }, { id: 'method', label: '工程方法' }, { id: 'about', label: '关于我' }];

function readRoute() {
  const hash = window.location.hash.slice(1) || 'overview';
  return hash === 'case/workflow-system' ? 'case/aiplm' : hash;
}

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
        <a className="brand" href="#overview" aria-label="李想，返回首页"><span className="brand-icon">L<MoveUpRight size={14} /></span><span>李想<span className="brand-divider">/</span><span className="brand-en">ENGINEERING PORTFOLIO</span></span></a>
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
        <Eyebrow>AI APPLICATIONS · PRODUCT ENGINEERING</Eyebrow>
        <h1>让技术，<br />走进真实的<br /><span>产品与流程。</span></h1>
        <p className="hero-description">我是李想，关注 AI 应用工程与产品落地。<br className="desktop-break" />从 AIPLM 的全流程协作，到多模态内容与语义检索，<br className="desktop-break" />把需求、实现与验证，连接成可交付的系统。</p>
        <div className="hero-actions"><a className="button primary" href="#projects">查看项目案例<ArrowUpRight size={17} /></a><a className="text-link" href="#method">我的工程方法<ArrowRight size={16} /></a></div>
        <div className="hero-foot"><span className="availability-dot" />AI 应用工程 / FDE<span className="hero-foot-date">SELECTED WORK · 2026</span></div>
      </div>
      <HeroDiagram />
    </section>
    <div className="expertise-strip"><div className="shell expertise-inner"><span>从模型到产品的完整链路</span><div><span><Sparkles size={16} />多模态内容</span><span><Search size={16} />检索与评估</span><span><Workflow size={16} />系统集成</span><span><ShieldCheck size={16} />可验证交付</span></div></div></div>
    <section className="section shell" aria-labelledby="selected-heading">
      <div className="section-heading"><div><Eyebrow>SELECTED WORK / 01—03</Eyebrow><h2 id="selected-heading">用项目，说明我的工作方式。</h2><p>从业务流程到 AI 创作，关注完整链路中的每一个关键判断。</p></div><a className="text-link" href="#projects">全部 {projects.length} 个案例<ArrowUpRight size={17} /></a></div>
      <div className="featured-grid">{projects.slice(0, 3).map(p => <ProjectCard key={p.id} project={p} featured />)}</div>
    </section>
    <section className="approach-section"><div className="shell approach-layout"><div><Eyebrow>HOW I BUILD</Eyebrow><h2>从理解问题，<br />到系统真正运行。</h2><p>我关心一个能力如何进入真实任务：<br />输入是否清晰，过程能否修改，失败如何恢复，<br />结果用什么证据验收。</p><a className="text-link" href="#method">阅读工程方法<ArrowUpRight size={17} /></a></div><div className="principle-preview">{principles.slice(0, 3).map(p => <a key={p.number} href={`#case/${p.project}`}><span className="mono">{p.number}</span><div><h3>{p.title}</h3><p>{p.detail}</p></div><ArrowUpRight size={19} /></a>)}</div></div></section>
    <section className="closing shell"><div><Eyebrow>LET'S BUILD SOMETHING USEFUL</Eyebrow><h2>用作品展开对话。</h2><p>我希望参与从需求理解、方案验证到持续迭代的完整过程。<br />这些项目记录了我如何处理不确定性，也记录了尚待解决的问题。</p></div><a className="button primary" href="#about">了解我的能力与关注方向<ArrowUpRight size={18} /></a></section>
  </>;
}

const diagramStages = [
  { label: '需求', title: '让需求有清晰的起点', text: '把目标、参考资料与提交状态放到统一入口，修改与撤回都有迹可循。', icon: FileText },
  { label: '立项', title: '让评审与版本建立联系', text: '评审面对本次提交的资料，保留意见与状态，连接后续项目。', icon: ShieldCheck },
  { label: '协作', title: '让每个节点有明确的责任', text: '围绕办理人、交付物与前后置关系组织项目，区分草稿与正式交接。', icon: FolderKanban },
  { label: '审批', title: '让权限与流程一起成立', text: '服务端检查角色、范围与资料版本，界面说明当前可以进行的操作。', icon: Workflow },
  { label: '档案', title: '让产品资料可以追溯', text: '以 SKU 聚合资料与阶段快照，保留来源项目，把看板与审批职责分开。', icon: Layers },
];

function HeroDiagram() {
  const [stage, setStage] = useState(2);
  return <div className="hero-visual">
    <div className="visual-top"><span className="visual-project"><LayoutDashboard size={18} />AIPLM</span><span className="visual-tag">项目 01 · 产品全流程</span></div>
    <div className="visual-title">从一个需求，<br /><strong>到完整的产品档案。</strong></div>
    <div className="plm-scene" aria-hidden="true">
      <div className="plm-scene-top"><span>产品开发协作</span><span><span className="status-dot" />流程架构示意</span></div>
      <div className="plm-lanes">
        <div className="plm-lane"><span>定义与确认</span><div className="plm-node complete"><Check size={15} /><span>需求提报</span><small>输入与资料</small></div><div className="plm-node complete"><Check size={15} /><span>评审立项</span><small>意见与版本</small></div></div>
        <ChevronRight className="lane-arrow" size={20} />
        <div className="plm-lane"><span>协作与交付</span><div className="plm-node active"><FolderKanban size={15} /><span>项目节点</span><small>任务与责任人</small></div><div className="plm-node"><ShieldCheck size={15} /><span>节点审批</span><small>权限与快照</small></div></div>
        <ChevronRight className="lane-arrow" size={20} />
        <div className="plm-lane"><span>沉淀与追溯</span><div className="plm-node archive"><Layers size={19} /><span>SKU 档案</span><small>产品 · 资料 · 来源</small><div className="archive-lines"><i /><i /><i /></div></div></div>
      </div>
      <div className="plm-foundation"><span><ShieldCheck size={13} />权限边界</span><span><Workflow size={13} />状态一致</span><span><Layers size={13} />版本追溯</span></div>
    </div>
    <div className="stage-nav" aria-label="查看 AIPLM 流程阶段">{diagramStages.map((s,i) => <button key={s.label} aria-pressed={stage === i} onClick={() => setStage(i)}><s.icon size={15} /><span>{s.label}</span></button>)}</div>
    <div className="stage-description" aria-live="polite"><span className="mono">0{stage + 1}</span><div><h3>{diagramStages[stage].title}</h3><p>{diagramStages[stage].text}</p></div></div>
    <a className="visual-link" href="#case/aiplm">深入了解 AIPLM<ArrowUpRight size={15} /></a>
  </div>;
}

function ProjectCover({ project }: { project: Project }) {
  const isSearch = project.category === '检索与评估';
  const isWorkflow = project.category === '流程与工程';
  return <div className={`project-cover cover-${project.accent}`} aria-hidden="true">
    <div className="cover-top"><span>{project.english}</span><span>/{project.number}</span></div>
    {project.id === 'aiplm' ? <AiplmCover /> : isSearch ? <div className="search-illustration"><div className="document back"><i /><i /><i /><i /></div><div className="document front"><span><Search size={16} />EVIDENCE</span><i /><i className="highlight" /><i /><i className="highlight short" /></div><div className="evidence-badge"><Check size={14} />可追溯的证据</div></div> : isWorkflow ? <div className="workflow-illustration"><div className="flow-point start"><Workflow size={20} /></div><div className="flow-branch"><span><Check size={15} />状态与权限</span><span><ShieldCheck size={15} />验证与恢复</span></div><div className="flow-point end"><ArrowUpRight size={21} /></div></div> : <div className="media-illustration"><div className="mini-image"><Image size={31} /><span>ASSETS</span></div><div className="media-link"><ArrowRight size={20} /></div><div className="mini-output"><Layers size={28} /><div><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><span>CREATE / REVIEW / DELIVER</span></div></div>}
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
  return <div className="shell page-content"><div className="page-intro"><Eyebrow>PROJECT INDEX / {projects.length} CASES</Eyebrow><h1>项目与工程复盘<span className="title-period">.</span></h1><p>从 AIPLM 的产品开发协作，到图片视频创作、语义检索与开发工具。<br />先读场景和输入输出，再沿流程图了解实现；每个案例都保留技术取舍、个人复盘与验证边界。</p><div className="index-reading-note"><div><h3>内容与多模态</h3><p>把图片、文案和声音组织成可以审核与交付的创作过程。</p></div><div><h3>检索与评估</h3><p>寻找相关信息、解释命中来源，再用对照样例检查质量。</p></div><div><h3>流程与工程</h3><p>把状态、权限、版本和恢复路径落实到真实的协作任务。</p></div></div></div>
    <div className="filters"><div className="filter-buttons" role="group" aria-label="按项目方向筛选">{(['全部', ...categories] as const).map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}{c === '全部' && <span>{projects.length}</span>}</button>)}</div><div className="search-controls"><label className="sr-only" htmlFor="maturity">项目阶段</label><select id="maturity" value={maturity} onChange={e => setMaturity(e.target.value)}><option>全部阶段</option><option>实践与实现</option><option>原型与方案</option></select><div className="search-box"><Search size={16} /><label className="sr-only" htmlFor="project-search">搜索项目或技术栈</label><input id="project-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索项目 / 技术栈" />{query && <button onClick={() => setQuery('')} aria-label="清除搜索"><X size={14} /></button>}</div></div></div>
    <div className="results-info" role="status">{filtered.length} 个案例<span>资料整理于 2026.12.10 · 阶段以各案例说明为准</span></div>
    {filtered.length ? <div className="project-grid">{filtered.map(p => <ProjectCard key={p.id} project={p} />)}</div> : <div className="empty-state"><Search size={30} /><h2>暂时没有匹配的项目</h2><p>试试其他关键词，或清除筛选查看全部案例。</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('全部'); setMaturity('全部阶段'); }}>清除筛选<ArrowRight size={16} /></button></div>}
    <div className="library-note"><FileText size={19} /><p>更适合离线阅读？项目概览包含全部案例的定位、技术选择与验证边界。</p><a className="text-link" href={notesUrl} download="李想-项目概览.md">下载项目概览<ArrowDown size={15} /></a></div>
  </div>;
}

function CaseStudy({ project: p }: { project: Project }) {
  const guide = caseGuides[p.id];
  const related = p.related?.map(id => projects.find(project => project.id === id)).filter((project): project is Project => !!project) || [];
  const sections = [{ id: 'context', label: '先看项目场景' }, { id: 'workflow', label: '任务流程图' }, { id: 'problem', label: '问题与判断' }, { id: 'implementation', label: '实现路径' }, { id: 'evidence', label: '验证记录' }, { id: 'learning', label: '边界与复盘' }];
  return <article className="case-page shell" key={p.id}>
    <a className="breadcrumb" href="#projects"><ArrowRight size={14} />全部项目<span>/</span>{p.number}</a>
    <div className="case-hero"><div><Eyebrow>{p.english} / CASE {p.number}</Eyebrow><h1>{p.name}</h1><p className="case-summary">{p.summary}</p><div className="case-badges"><span className="status-badge"><span className={`status-dot ${p.maturity === '原型与方案' ? 'research' : ''}`} />{p.status}</span><span>{p.category}</span></div><div className="case-role"><span>个人实践</span><p>{p.role}</p></div><div className="project-tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div><ProjectCover project={p} /></div>
    <section className="case-reading-intro" id="context"><div className="section-index">PROJECT IN CONTEXT / 场景与目标</div><CaseContext guide={guide} /></section>
    <CaseFlow guide={guide} isDesign={p.maturity === '原型与方案'} />
    {p.id === 'aiplm' && <AiplmOverview />}
    <div className="case-content"><aside className="case-nav"><span className="mono">IN THIS CASE</span>{sections.map(s => <button key={s.id} onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })}>{s.label}<ArrowDown size={13} /></button>)}<button className="print-button" onClick={() => window.print()}><FileText size={14} />打印 / 保存 PDF</button></aside><div className="case-body">
      <section id="problem"><span className="section-index">01 / CONTEXT & DECISION</span><h2>先把问题定义清楚。</h2><p>{p.question}</p><div className="decision-box"><span>我的技术判断</span><p>{p.decision}</p></div><CaseDecisions guide={guide} /></section>
      <section id="implementation"><span className="section-index">02 / IMPLEMENTATION</span><h2>从判断到实现路径。</h2><ol className="implementation-list">{p.implementation.map((text,i) => <li key={text}><span className="mono">0{i+1}</span><p>{text}</p></li>)}</ol></section>
      <section id="evidence"><span className="section-index">03 / VERIFICATION</span><h2>让结论有对应的证据。</h2><div className="completion-criteria"><strong>怎样判断这项工作完成了？</strong><p>{guide.completion}</p></div><ul className="evidence-list">{p.evidence.map(text => <li key={text}><Check size={17} /><p>{text}</p></li>)}</ul><p className="evidence-source">依据个人项目材料与阶段性验证记录整理；本页为公开复盘摘要。</p></section>
      <section id="learning"><span className="section-index">04 / BOUNDARIES & LEARNING</span><h2>知道边界，才能继续迭代。</h2><ul className="boundary-list">{p.boundary.map(text => <li key={text}>{text}</li>)}</ul><blockquote><span>这个项目留给我的思考</span><p>{p.learning}</p></blockquote></section>
      <CaseTerms guide={guide} />
      {p.upstream && <a className="upstream-link" href={p.upstream.url} target="_blank" rel="noopener noreferrer"><Github size={17} /><span>{p.upstream.label}<small>查看开源上游与原始项目</small></span><ArrowUpRight size={18} /></a>}
    </div></div>
    <section className="related-section"><div className="section-heading"><div><Eyebrow>CONNECTED WORK</Eyebrow><h2>继续看相关实践</h2></div><a className="text-link" href="#projects">返回项目库<ArrowUpRight size={17} /></a></div><div className="related-grid">{related.map(project => <a className="related-card" key={project.id} href={`#case/${project.id}`}><span className="mono">{project.number} / {project.category}</span><h3>{project.name}<ArrowUpRight size={19} /></h3><p>{project.summary}</p></a>)}</div></section>
  </article>;
}

function Method() {
  return <div className="shell page-content"><div className="page-intro"><Eyebrow>ENGINEERING NOTES</Eyebrow><h1>让系统接住<br />模型的不确定性<span className="title-period">.</span></h1><p>模型可能超时，用户可能改稿，审批中的资料也可能变化。<br />我的工程方法是把这些变化放进设计：先定义任务、状态和责任，再用真实输入检查成功与失败路径。</p></div>
    <div className="method-loop"><div className="loop-header"><span className="mono">A REPEATABLE DELIVERY LOOP</span><span>以真实任务为起点</span></div><div className="loop-steps">{['定义问题', '建立契约', '实现窄闭环', '验证与复盘', '沉淀与迭代'].map((s,i) => <div key={s}><span className="mono">0{i+1}</span><h3>{s}</h3><p>{['输入、目标、人工确认点', '状态、接口、权限与版本', '一条任务走到可用结果', '成功、失败与未验证项', '复用已成立的能力'][i]}</p>{i<4 && <ArrowRight size={17} />}</div>)}</div><div className="loop-feedback"><span />用失败样本和使用反馈，重新校准问题定义<ArrowRight size={14} /></div></div>
    <div className="method-principles">{principles.map(p => <section key={p.number}><span className="method-number">{p.number}</span><div><h2>{p.title}</h2><p>{p.detail}</p><p className="method-example">{({ '01': '例如在 AIPLM 中，先分清需求、项目与节点任务，才能判断哪一次操作会改变状态、由谁负责。', '02': '例如语义查重除了返回相似分，还需要让使用者看见来源原文、相近句段和本次比较的范围。', '03': '例如视频下载失败时，先查原来的云端任务；已经生成的内容，不应因为网络波动再次付费提交。', '04': '例如文档解析完成了整本输出，还需要同页核对表格与流程图，才能知道哪些内容可以交给下游使用。' } as Record<string,string>)[p.number]}</p><a className="text-link" href={`#case/${p.project}`}>{p.label}<ArrowUpRight size={16} /></a></div></section>)}</div>
    <section className="validation-panel"><div><Eyebrow light>WHAT COUNTS AS DONE</Eyebrow><h2>每个阶段，都有自己的完成标准。</h2></div><div className="validation-grid">{[{ title:'原型',text:'验证输入、路径与交互，显式标注演示数据和模拟接口。'},{title:'本地集成',text:'连接真实组件，检查失败恢复、状态一致性与关键边界。'},{title:'真实服务',text:'核对目标模型、真实返回与实际产物，记录配置和样例。'},{title:'发布环境',text:'在实际部署条件下确认权限、依赖、运行状态与回滚路径。'}].map((v,i) => <div key={v.title}><span className="mono">0{i+1}</span><h3>{v.title}</h3><p>{v.text}</p></div>)}</div></section>
    <div className="method-ending"><h2>工程判断，要能回到具体案例。</h2><a className="button primary" href="#projects">阅读项目复盘<ArrowUpRight size={17} /></a></div>
  </div>;
}

function About() {
  return <div className="shell page-content about-page"><div className="about-top"><div className="page-intro"><Eyebrow>ABOUT / LIXIANG</Eyebrow><h1>你好，我是李想<span className="title-period">.</span></h1><p className="about-lead">关注 AI 应用工程，<br />也关注产品怎样被真正使用。</p><p>我习惯从一个具体任务开始：弄清输入与目标，选择合适的模型或工作流，完成前后端与服务集成，再用真实结果检验判断。</p><p>近期实践集中在多模态内容生产、语义检索、复杂流程与 Agent 开发工具。我希望把模型能力、产品体验与工程可靠性连接起来。</p><div className="hero-actions"><a className="button primary" href={github} target="_blank" rel="noopener noreferrer"><Github size={17} />访问我的 GitHub<ArrowUpRight size={17} /></a><a className="text-link" href={notesUrl} download="李想-项目概览.md">下载项目概览<ArrowDown size={16} /></a></div></div><div className="about-mark" aria-hidden="true"><span className="mono">CURIOUS MIND.<br />WORKING SYSTEMS.</span><strong>LX<span>↗</span></strong><div><span>理解问题</span><span>构建系统</span><span>验证结果</span></div><span className="mono">PERSONAL PORTFOLIO / 2026</span></div></div>
    <section className="about-evolution"><div className="section-heading"><div><Eyebrow>HOW MY THINKING EVOLVED</Eyebrow><h2>这些项目，怎样改变我的理解？</h2></div></div><div className="evolution-grid">{[
      {title:'从页面功能，到协作流程',text:'AIPLM 让我更关注对象之间的关系、审批的资料版本，以及谁有权推进下一步。页面好用只是起点，状态、责任和数据来源也需要一致。',link:'aiplm',label:'看 AIPLM 的设计与实践'},
      {title:'从模型返回，到完整创作',text:'多模态工作台让我把注意力移向输入保留、脚本修改、配音试听和任务恢复。用户需要的是完成一件事，而不只是看到一次生成成功。',link:'pixelle-studio',label:'看图片到成片的流程'},
      {title:'从个人判断，到可复核证据',text:'文档评测、语义查重和开发工具都在回答同一个问题：别人怎样核对这个结论？我开始把源页、版本、失败记录与验收口径作为交付的一部分。',link:'document-benchmark',label:'看评测如何形成依据'},
    ].map(item=><div key={item.title}><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={`#case/${item.link}`}>{item.label}<ArrowUpRight size={15} /></a></div>)}</div></section>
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
