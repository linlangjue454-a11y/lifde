import { useId, useState } from 'react';
import { ArrowDown, ArrowRight, Check, CornerDownLeft, FileCheck2, GitBranch, RotateCcw, UserRound } from 'lucide-react';
import type { CaseGuide } from './data/caseGuides';

export function CaseFlow({ guide, isDesign }: { guide: CaseGuide; isDesign: boolean }) {
  const [selected, setSelected] = useState(0);
  const [path, setPath] = useState('');
  const panelId = useId();
  const step = guide.steps[selected];
  const choose = (index: number, description = '') => { setSelected(index); setPath(description); };

  return <section className="flowmap" id="workflow" aria-labelledby={`${panelId}-heading`}>
    <div className="flowmap-heading"><div><span className="section-index">HOW IT WORKS / 处理流程</span><h2 id={`${panelId}-heading`}>一项任务，怎样走到结果？</h2><p>交互式阅读示意：点击步骤或分支，查看职责、处理方式与产物。</p></div><span className="flowmap-scope">{isDesign ? '设计流程 · 实现阶段见案例说明' : '主要流程 · 验证范围见下文'}</span></div>
    <div className="flowmap-track" role="group" aria-label="处理步骤">{guide.steps.map((item, index) => <div className="flowmap-cell" key={item.title}>
      <button className="flowmap-node" onClick={() => choose(index)} aria-pressed={selected === index} aria-controls={panelId} aria-label={`步骤 ${index + 1}：${item.title}`}><span className="flowmap-node-top"><span className="mono">0{index + 1}</span>{index === guide.gate.after && <GitBranch size={14} />}</span><strong>{item.title}</strong><span className="flowmap-actor">{item.actor}</span></button>
      {index < guide.steps.length - 1 && <ArrowRight className="flowmap-arrow" size={17} aria-hidden="true" />}
    </div>)}</div>
    <div className="flowmap-detail" id={panelId} aria-live="polite"><div className="flowmap-detail-main"><span className="flowmap-counter">0{selected + 1}</span><div><h3>{step.title}<span><UserRound size={12} />{step.actor}</span></h3><p>{step.action}</p></div></div><div className="flowmap-artifact"><FileCheck2 size={17} /><div><span>这一环节留下</span><strong>{step.result}</strong></div></div>{path && <p className="flowmap-path"><CornerDownLeft size={13} />示意路径：{path}</p>}</div>
    <div className="flowmap-support">
      <div className="flowmap-decision"><div className="flowmap-support-label"><GitBranch size={17} /><span>在第 {guide.gate.after + 1} 步之后，需要判断</span></div><h3>{guide.gate.question}</h3><div className="flowmap-branches"><button onClick={() => choose(guide.gate.yesTarget ?? Math.min(guide.gate.after + 1, guide.steps.length - 1), guide.gate.yes)}><Check size={14} /><span>{guide.gate.yes}</span><ArrowRight size={14} /></button><button onClick={() => choose(guide.gate.returnTo, guide.gate.no)}><RotateCcw size={14} /><span>{guide.gate.no}</span><ArrowDown size={14} /></button></div></div>
      <div className="flowmap-recovery"><div className="flowmap-support-label"><RotateCcw size={17} /><span>遇到异常，怎样继续？</span></div><p>{guide.recovery}</p></div>
    </div>
  </section>;
}

export function CaseContext({ guide }: { guide: CaseGuide }) {
  return <div className="case-context">
    <div className="case-audience"><UserRound size={15} /><span>为谁解决问题</span><strong>{guide.audience}</strong></div>
    <p className="case-plain-overview">{guide.overview}</p>
    <div className="case-input-output"><div><span>从什么开始</span><p>{guide.input}</p></div><ArrowRight size={21} aria-hidden="true" /><div><span>最终得到什么</span><p>{guide.output}</p></div></div>
    <div className="case-example"><span>用一个假设场景理解</span><h3>{guide.example.title}</h3><p>{guide.example.description}</p></div>
  </div>;
}

export function CaseDecisions({ guide }: { guide: CaseGuide }) {
  return <div className="case-explanations"><h3>这些选择，分别解决什么问题？</h3>{guide.decisions.map(item => <div key={item.title}><h4>{item.title}</h4><p>{item.explanation}</p></div>)}</div>;
}

export function CaseTerms({ guide }: { guide: CaseGuide }) {
  return <details className="case-terms"><summary>术语小注：不熟悉技术，也可以读懂<span>{guide.terms.length} 个关键词</span></summary><dl>{guide.terms.map(term => <div key={term.name}><dt>{term.name}</dt><dd>{term.meaning}</dd></div>)}</dl></details>;
}
