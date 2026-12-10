import { useId, useState } from 'react';
import { Check, FileText, FolderKanban, Layers, Network, ShieldCheck } from 'lucide-react';

const modules = [
  {
    label: '需求与立项', icon: FileText, title: '从需求进入可追踪的项目',
    text: '把提交资料、评审意见、撤回补充和立项结果连接起来。让参与者知道当前状态、有效资料与下一步动作。',
    points: ['需求对象与提交资料共同保存', '评审与当前提交版本建立联系', '附件、时间线和操作入口统一组织'],
  },
  {
    label: '项目协作', icon: FolderKanban, title: '围绕节点组织责任与交付',
    text: '从流程定义生成项目节点，围绕办理人、前后置条件和交付物开展协作。通过任务、甘特和节点工作区观察同一个项目。',
    points: ['流程定义与运行实例分开管理', '明确草稿、审批与业务交接的区别', '办理人、节点任务与交付物保持关联'],
  },
  {
    label: '审批与权限', icon: ShieldCheck, title: '把授权落实到每一次操作',
    text: '角色权限、数据范围与节点操作分别检查。审批绑定具体资料版本，在重提、退回和并发修改时保持可解释的行为。',
    points: ['服务端执行状态与授权校验', '审批快照保留本次提交依据', '版本冲突与重复动作有明确处理'],
  },
  {
    label: 'SKU 档案', icon: Layers, title: '让产品资料有来源与版本',
    text: '以 SKU 汇总产品定义、阶段、资料和流程卡点，保留关联需求、项目与快照。汇总看板提供追溯入口，正式办理仍回到项目节点。',
    points: ['聚合产品资料与阶段信息', '保留来源项目和快照版本', '只读查看与审批动作职责分离'],
  },
  {
    label: 'AI 与集成', icon: Network, title: '用可靠的接口连接外部能力',
    text: '待办同步通过事件与投递记录连接流程；AI 报告采用独立的异步任务，保留输入快照、查询位置和人工复核。',
    points: ['Outbox 承接投递与失败重试', '异步任务保留请求身份和恢复位置', '模型结果经过人工确认进入流程'],
  },
];

export function AiplmOverview() {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const current = modules[selected];
  return <section className="aiplm-architecture" aria-labelledby={`${panelId}-title`}>
    <div className="architecture-heading"><h2 id={`${panelId}-title`}>一套系统，五个相互连接的模块。</h2><span>点击查看设计重点</span></div>
    <div className="architecture-tabs" role="group" aria-label="AIPLM 系统模块">{modules.map((item, index) => <button key={item.label} onClick={() => setSelected(index)} aria-pressed={selected === index} aria-controls={panelId}><item.icon size={19} /><span>{item.label}</span></button>)}</div>
    <div className="architecture-detail" id={panelId} aria-live="polite"><div><h3>{current.title}</h3><p>{current.text}</p></div><ul>{current.points.map(point => <li key={point}><Check size={15} /><span>{point}</span></li>)}</ul></div>
  </section>;
}

export function AiplmCover() {
  return <div className="aiplm-cover"><div className="plm-mini-column"><span><i />需求与立项</span><span><i />项目与节点</span><span><i />审批与权限</span></div><Network size={23} /><div className="plm-mini-archive"><Layers size={25} /><span>SKU 档案</span><small>对象 · 版本 · 来源</small></div></div>;
}
