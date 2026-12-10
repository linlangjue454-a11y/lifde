import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects.ts';
import { caseGuides } from '../src/data/caseGuides.ts';

const header = '# 李想 · AI 应用工程与产品实践\n\n个人项目概览 · 整理日期：2026-12-10\n\n方向：AI 应用工程 / FDE / 多模态产品工程\n\n本文呈现个人技术理解与通用方法复盘。开源二次开发保留上游归属，研究方案按阶段标注。\n';
const body = projects.map(p => {
  const guide = caseGuides[p.id];
  const mermaid = ['flowchart LR', ...guide.steps.map((step, i) => `  n${i}[${JSON.stringify(step.title)}]`), `  gate{${JSON.stringify(guide.gate.question)}}`];
  for (let i = 0; i < guide.steps.length - 1; i++) {
    mermaid.push(i === guide.gate.after ? `  n${i} --> gate\n  gate -->|${guide.gate.yes}| n${guide.gate.yesTarget ?? i + 1}` : `  n${i} --> n${i + 1}`);
  }
  mermaid.push(`  gate -.->|${guide.gate.no}| n${guide.gate.returnTo}`);
  return `\n## ${p.number}. ${p.name}\n\n${p.summary}\n\n- 项目方向：${p.category}\n- 当前阶段：${p.status}\n- 个人实践：${p.role}\n- 技术栈：${p.stack.join(' / ')}\n\n### 场景与目标\n\n${guide.overview}\n\n- 为谁解决问题：${guide.audience}\n- 输入：${guide.input}\n- 输出：${guide.output}\n\n### 用一个假设场景理解\n\n**${guide.example.title}**\n\n${guide.example.description}\n\n### 任务流程图\n\n${p.maturity === '原型与方案' ? '设计流程，实际完成范围以下文阶段说明为准。' : '主要处理流程，验证范围以下文记录为准。'}\n\n\`\`\`mermaid\n${mermaid.join('\n')}\n\`\`\`\n\n${guide.steps.map((step,i) => `${i+1}. **${step.title}**（${step.actor}）：${step.action} 留下：${step.result}。`).join('\n')}\n\n异常与恢复：${guide.recovery}\n\n### 问题与判断\n\n${p.question}\n\n${p.decision}\n\n${guide.decisions.map(item => `**${item.title}**\n\n${item.explanation}`).join('\n\n')}\n\n### 实现路径\n\n${p.implementation.map(s => `- ${s}`).join('\n')}\n\n### 验证记录\n\n怎样判断完成：${guide.completion}\n\n${p.evidence.map(s => `- ${s}`).join('\n')}\n\n### 边界\n\n${p.boundary.map(s => `- ${s}`).join('\n')}\n\n### 复盘\n\n${p.learning}\n\n### 术语小注\n\n${guide.terms.map(term => `- **${term.name}**：${term.meaning}`).join('\n')}\n${p.upstream ? `\n开源上游：${p.upstream.url}\n` : ''}`;
}).join('\n');
await mkdir(fileURLToPath(new URL('../public/', import.meta.url)), { recursive: true });
await writeFile(new URL('../public/project-notes.md', import.meta.url), header + body, 'utf8');
console.log(`Exported ${projects.length} project notes.`);
