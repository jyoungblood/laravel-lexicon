import { readFile, writeFile } from 'node:fs/promises';

// The sourced research stays the editorial source for the full glossary.
const markdown = await readFile(new URL('../docs/ecosystem-research.md', import.meta.url), 'utf8');
const clean = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '').trim();
const sections = [
  ['## Core: application', 'Foundation'],
  ['## Core: requests', 'Requests & data'],
  ['## Core: work', 'Capabilities'],
  ['## Every entry', 'Official packages'],
  ['## Official tools', 'Frontend & tools'],
  ['### Starter choices', 'Starter kits'],
  ['## Official hosted', 'Products'],
  ['## Community ecosystem', 'Community & integrations'],
];
let group = '';
const records = [];
for (const line of markdown.split('\n')) {
  if (line.startsWith('##')) group = sections.find(([prefix]) => line.startsWith(prefix))?.[1] || '';
  if (!group || !line.startsWith('| ') || line.includes('| ---')) continue;
  const cells = line.split('|').slice(1, -1).map(clean);
  if (['Term', 'Package', 'Name', 'Starter', 'Product'].includes(cells[0])) continue;
  const sources = [...line.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)].map(m => ({ label: m[1], url: m[2] }));
  if (!sources.length) throw new Error(`Missing source: ${cells[0]}`);
  const hasClassification = ['Official packages', 'Frontend & tools'].includes(group);
  records.push({
    name: cells[0], group,
    classification: hasClassification ? cells[1] : '',
    summary: cells[hasClassification ? 2 : 1],
    note: group === 'Products' ? cells[2] : '',
    sources,
  });
}
await writeFile(new URL('../src/catalog.generated.js', import.meta.url), `// Generated from docs/ecosystem-research.md. Run npm run catalog.\nexport default ${JSON.stringify(records, null, 2)};\n`);
console.log(`Generated ${records.length} sourced glossary entries.`);
