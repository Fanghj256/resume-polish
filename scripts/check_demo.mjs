import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

function fail(message) {
  console.error('check:demo 失败：' + message);
  process.exit(1);
}

const normalize = (css) => css.replace(/\s+/g, ' ').trim();

function styleBlock(html, name) {
  const source = html.replace(/<!--[\s\S]*?-->/g, '');
  const match = source.match(/<style>([\s\S]*?)<\/style>/);
  if (!match) fail(name + ' 缺少基础 <style> 块');
  return normalize(match[1]);
}

function editorBlock(html, name) {
  const source = html.replace(/<!--[\s\S]*?-->/g, '');
  const match = source.match(/<style id="editor-layer">([\s\S]*?)<\/style>/);
  if (!match) fail(name + ' 缺少编辑层 <style id="editor-layer">');
  return normalize(match[1]);
}

function sectionOrder(html, name) {
  const sections = [...html.matchAll(/<div class="section-title">([\s\S]*?)<\/div>/g)]
    .map((match) => match[1].replace(/<span class="en">[\s\S]*?<\/span>/g, '').trim());
  if (!sections.length) fail(name + ' 没有找到 section-title');
  return sections;
}

const template = read('templates/resume.html');
const demo = read('examples/demo.html');

if (styleBlock(template, 'templates/resume.html') !== styleBlock(demo, 'examples/demo.html')) {
  fail('demo 的基础 <style> 与模板不一致，请从模板重新生成 demo');
}
if (editorBlock(template, 'templates/resume.html') !== editorBlock(demo, 'examples/demo.html')) {
  fail('demo 的编辑层 <style id="editor-layer"> 与模板不一致');
}

const templateSections = sectionOrder(template, 'templates/resume.html');
const demoSections = sectionOrder(demo, 'examples/demo.html');
if (templateSections.join(' → ') !== demoSections.join(' → ')) {
  fail('demo 的 section 顺序与模板不一致：\n  模板：' + templateSections.join(' → ') +
    '\n  demo：' + demoSections.join(' → '));
}

if (/\{\{[^}]+\}\}/.test(demo.replace(/<!--[\s\S]*?-->/g, ''))) {
  fail('demo 里还有未填写的 {{placeholder}}');
}
if (!demo.includes('id="editor-layer"')) {
  fail('demo 缺少浏览器编辑层，无法用于验证编辑/导出链路');
}

console.log('check:demo 通过：基础样式与编辑层一致，section 顺序：' + templateSections.join(' → '));
