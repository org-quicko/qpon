// Writes one HTML redirect for each page of the old docs site
// (org-quicko.github.io/qpon) to its new page on Mintlify.
// GitHub Pages has no server redirects, so each page uses a meta refresh.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://org-quicko-qpon.mintlify.site';
const out = process.argv[2];

const redirects = {
  '': '/',
  qpon: '/',
  installation: '/deployment',
  'api-introduction': '/api-reference/overview',
};

// An old endpoint page had the same name as the new one, such as create-coupon.
const spec = JSON.parse(readFileSync('docs/openapi.json', 'utf8'));
for (const path of Object.values(spec.paths)) {
  for (const operation of Object.values(path)) {
    const href = operation['x-mint']?.href;
    if (href) redirects[href.split('/').pop()] = href;
  }
}

const html = (path) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Qpon documentation has moved</title>
<link rel="canonical" href="${site}${path}">
<meta http-equiv="refresh" content="0; url=${site}${path}">
</head>
<body><p>This page has moved to <a href="${site}${path}">${site}${path}</a>.</p></body>
</html>
`;

for (const [page, path] of Object.entries(redirects)) {
  mkdirSync(join(out, page), { recursive: true });
  writeFileSync(join(out, page, 'index.html'), html(path));
}
writeFileSync(join(out, '404.html'), html('/'));
console.log(`${Object.keys(redirects).length} redirects`);
