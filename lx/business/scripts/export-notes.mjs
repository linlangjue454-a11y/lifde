import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects.ts';

const header = '# 李想 · AI 应用工程与产品实践\n\n个人项目概览 · 整理日期：2026-12-10\n\n方向：AI 应用工程 / FDE / 多模态产品工程\n\n本文呈现个人技术理解与通用方法复盘。开源二次开发保留上游归属，研究方案按阶段标注。\n';
const body = projects.map(p => `\n## ${p.number}. ${p.name}\n\n${p.summary}\n\n- 项目方向：${p.category}\n- 当前阶段：${p.status}\n- 个人实践：${p.role}\n- 技术栈：${p.stack.join(' / ')}\n\n### 问题与判断\n\n${p.question}\n\n${p.decision}\n\n### 实现路径\n\n${p.implementation.map(s => `- ${s}`).join('\n')}\n\n### 验证记录\n\n${p.evidence.map(s => `- ${s}`).join('\n')}\n\n### 边界\n\n${p.boundary.map(s => `- ${s}`).join('\n')}\n\n### 复盘\n\n${p.learning}\n${p.upstream ? `\n开源上游：${p.upstream.url}\n` : ''}`).join('\n');
await mkdir(fileURLToPath(new URL('../public/', import.meta.url)), { recursive: true });
await writeFile(new URL('../public/project-notes.md', import.meta.url), header + body, 'utf8');
console.log(`Exported ${projects.length} project notes.`);
