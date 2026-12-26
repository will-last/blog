// 自动给 content/posts 下缺少 Front Matter 的 .md 文件补写头部元数据
// 已有元数据的文件一律跳过，绝不覆盖。纯 Node 内置模块，零依赖。
import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.resolve('content/posts');

function localISOWithOffset(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const offsetMin = -d.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const oh = pad(Math.floor(Math.abs(offsetMin) / 60));
  const om = pad(Math.abs(offsetMin) % 60);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${oh}:${om}`;
}

function yamlQuote(s) {
  return `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

if (!fs.existsSync(postsDir)) {
  process.exit(0);
}

let added = 0;
for (const entry of fs.readdirSync(postsDir, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.md')) continue;
  if (entry.name.startsWith('_')) continue; // 跳过 _index.md 等特殊文件

  const filePath = path.join(postsDir, entry.name);
  let raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
  const trimmed = raw.trimStart();

  // 已存在 YAML(---) 或 TOML(+++) 头部则跳过
  if (trimmed.startsWith('---') || trimmed.startsWith('+++')) continue;

  // 标题优先级：正文第一行 "# 标题" > 文件名（去掉 -_ 分隔符）
  let title = entry.name.replace(/\.md$/i, '').replace(/[-_]+/g, ' ').trim();
  const h1Match = trimmed.match(/^#\s+(.+)\s*(?:\r?\n|$)/);
  if (h1Match) {
    title = h1Match[1].trim();
    // 主题模板本身会渲染标题 H1，去掉正文首行重复的 H1 避免显示两次
    raw = trimmed.slice(h1Match[0].length).replace(/^\r?\n+/, '');
  }

  const frontmatter = [
    '---',
    `title: ${yamlQuote(title)}`,
    `date: ${localISOWithOffset()}`,
    'draft: false',
    'tags: []',
    '---',
    '',
    ''
  ].join('\n');

  fs.writeFileSync(filePath, frontmatter + raw, 'utf8');
  console.log(`[fix-meta] 已补写元数据: content/posts/${entry.name} (标题: ${title})`);
  added++;
}

if (added === 0) {
  console.log('[fix-meta] 所有文章均已包含元数据，无需处理。');
}
