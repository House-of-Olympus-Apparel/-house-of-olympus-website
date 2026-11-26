import { readdir, readFile, writeFile } from 'node:fs/promises';

// The CMS stores each product in its own Markdown file with YAML front matter.
import yaml from 'js-yaml';
const directory = 'data/products';
const catalog = [];
for (const file of (await readdir(directory)).sort()) {
  if (!/\.(?:md|markdown)$/i.test(file)) continue;
  const text = await readFile(directory + '/' + file, 'utf8');
  const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!header) throw new Error('Missing product header in ' + file);
  const { name, category, price, quantity = 1, status = 'Available', image, description } = yaml.load(header[1]);
  catalog.push({ name, category, price, quantity, status, image, ...(category === 'Wholesale' && {description}) });
}
await writeFile('data/catalog.json', JSON.stringify(catalog));
