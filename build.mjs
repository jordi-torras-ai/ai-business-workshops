import { readFile, writeFile, readdir, mkdir, rm, copyFile } from 'node:fs/promises';
import { marked } from 'marked';

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const [css, js] = await Promise.all(['site.css', 'copy.js'].map(file => readFile(file, 'utf8')));
const site = '_site';
const files = (await readdir('workshops')).filter(file => /^\d+-[a-z0-9-]+\.md$/.test(file)).sort();
if (!files.length) throw Error('No workshops found');
await rm(site, { recursive: true, force: true });
await mkdir(site);
const items = [];

function page(title, body, scripts = '', extraCSS = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} · Jordi Torras</title>
  <style>${css}${extraCSS}</style>
</head>
<body>
  <main>${body}</main>
  ${scripts}
</body>
</html>`;
}

for (const file of files) {
  const slug = file.slice(0, -3);
  const md = await readFile('workshops/' + file, 'utf8');
  const tokens = marked.lexer(md);
  const heading = tokens.find(t => t.type === 'heading' && t.depth === 1);
  const prompts = tokens.filter(t => t.type === 'code');
  const steps = tokens.filter(t => t.type === 'heading' && t.depth === 2 && /^\d+\. /.test(t.text));
  if (!heading || !prompts.length || steps.length !== prompts.length) throw Error('Check title and numbered steps in ' + file);
  const dir = site + '/' + slug;
  const title = heading.text;
  const lesson = marked.parser(tokens).replace(/<h2>(\d+)\. /g, '<h2 id="step-$1">$1. ');
  let scripts = `<script>${js}</script>`;
  let extraCSS = '';
  if (slug === '04-predicting-customer-churn') {
    scripts += `<script>${await readFile('retention.js', 'utf8')}</script>`;
    extraCSS = await readFile('retention.css', 'utf8');
  }
  if (slug === '08-automating-sales-lead-management') {
    scripts += `<script>${await readFile('sales.js', 'utf8')}</script>`;
    extraCSS = await readFile('sales.css', 'utf8');
  }
  const html = page(title, `
    <header>
      <a class="back" href="../">← All workshops</a>
      <a download href="./${file}">Markdown ↓</a>
    </header>
    <article>${lesson}</article>
    <span id="status" role="status" class="visually-hidden"></span>`, scripts, extraCSS);
  await mkdir(dir);
  await writeFile(dir + '/index.html', html);
  await copyFile('workshops/' + file, dir + '/' + file);
  // Keep the original Workshop 3 link working for earlier copies of the slides.
  if (slug === '03-predicting-medical-costs') {
    const previous = site + '/03-predicting-life-insurance-premiums';
    await mkdir(previous);
    await writeFile(previous + '/index.html', `<!doctype html>
<html lang="en"><meta charset="utf-8"><title>${escape(title)}</title>
<meta http-equiv="refresh" content="0;url=../${slug}/">
<a href="../${slug}/">${escape(title)}</a></html>`);
  }
  const [number, ...rest] = title.split(' — ');
  items.push(`<section class="listing">
      <div class="eyebrow">${escape(number)}</div>
      <h2><a href="./${slug}/">${escape(rest.join(' — ') || title)}</a></h2>
      <ol>${steps.map(step => '<li>' + escape(step.text.replace(/^\d+\. /, '')) + '</li>').join('')}</ol>
      <a class="open" href="./${slug}/">Open workshop <span aria-hidden="true">→</span></a>
    </section>`);
  console.log(`${slug}/ · ${prompts.length} prompts`);
}

const course = 'AI as a Strategic Business Tool';
await writeFile(site + '/index.html', page(course, `
  <header><span>Jordi Torras</span></header>
  <article class="catalog">
    <h1>${course}</h1>
    ${items.join('\n')}
  </article>`));
