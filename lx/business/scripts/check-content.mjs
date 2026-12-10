import assert from 'node:assert/strict';
import { projects, categories, principles } from '../src/data/projects.ts';
import { caseGuides } from '../src/data/caseGuides.ts';

const ids = new Set(projects.map(p => p.id));
assert.equal(projects[0].id, 'aiplm', 'Feature AIPLM as the first project');
assert.ok(projects[0].name.startsWith('AIPLM'), 'Use the explicit AIPLM project name');
assert.ok(projects[0].implementation.length >= 6, 'Preserve full AIPLM lifecycle scope');
assert.equal(ids.size, projects.length, 'Project IDs must be unique');
assert.equal(new Set(projects.map(p => p.number)).size, projects.length, 'Project numbers must be unique');
for (const p of projects) {
  const guide = caseGuides[p.id];
  assert.ok(guide, `${p.id}: missing reader guide`);
  assert.equal(guide.steps.length, 5, `${p.id}: missing workflow steps`);
  assert.ok(guide.gate.after >= 0 && guide.gate.after < 4, `${p.id}: invalid decision point`);
  assert.ok(guide.gate.returnTo >= 0 && guide.gate.returnTo < 5, `${p.id}: invalid branch target`);
  if (guide.gate.yesTarget !== undefined) assert.ok(guide.gate.yesTarget >= 0 && guide.gate.yesTarget < 5, `${p.id}: invalid affirmative target`);
  assert.ok(guide.terms.length >= 2 && guide.decisions.length >= 2, `${p.id}: missing explanations`);
  for (const step of guide.steps) for (const key of ['title', 'actor', 'action', 'result']) assert.ok(step[key]?.trim(), `${p.id}: missing step ${key}`);
  for (const key of ['audience', 'overview', 'input', 'output', 'recovery', 'completion']) assert.ok(guide[key]?.trim(), `${p.id}: missing guide ${key}`);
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
assert.deepEqual(new Set(Object.keys(caseGuides)), ids, 'Case guides and projects must match');
console.log(`Content checks passed: ${projects.length} projects, ${projects.length} workflow guides, ${principles.length} principle references.`);
