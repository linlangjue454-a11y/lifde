import assert from 'node:assert/strict';
import { projects, categories, principles } from '../src/data/projects.ts';

const ids = new Set(projects.map(p => p.id));
assert.equal(ids.size, projects.length, 'Project IDs must be unique');
assert.equal(new Set(projects.map(p => p.number)).size, projects.length, 'Project numbers must be unique');
for (const p of projects) {
  assert.ok(categories.includes(p.category), `${p.id}: invalid category`);
  assert.equal(p.flow.length, 5, `${p.id}: flow requires 5 steps`);
  for (const key of ['question', 'decision', 'role', 'learning']) assert.ok(p[key]?.trim(), `${p.id}: missing ${key}`);
  for (const key of ['implementation', 'evidence', 'boundary']) assert.ok(p[key].length, `${p.id}: missing ${key}`);
  for (const related of p.related || []) assert.ok(ids.has(related), `${p.id}: broken related project ${related}`);
  if (p.upstream) assert.equal(new URL(p.upstream.url).protocol, 'https:');
}
for (const p of principles) assert.ok(ids.has(p.project), `Broken principle reference: ${p.project}`);
assert.ok(projects.some(p => p.id === 'research-agent'), 'Preserve original personal research project');
assert.ok(projects.some(p => p.id === 'business-agent-design'), 'Preserve original architecture research');
console.log(`Content checks passed: ${projects.length} projects, ${principles.length} principle references.`);
