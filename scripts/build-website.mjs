import { cp, readFile, writeFile, readdir, rm, mkdir } from 'node:fs/promises';
import { resolve, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { languages, pages, pagePath, publicUrl, renderPage } from './render-website.mjs';

export async function assembleWebsite(appDir = 'dist', output = 'site-dist', websiteDir = 'website') {
  const app = resolve(appDir), out = resolve(output), site = resolve(websiteDir);
  if ([app, site].some(dir => dir === out || dir.startsWith(out + sep) || out.startsWith(dir + sep))) throw new Error('Build inputs and output must be separate.');
  const selected = JSON.parse(await readFile(join(site, 'app-release.json'), 'utf8'));
  const version = JSON.parse(await readFile(join(app, 'app/version.json'), 'utf8')).version;
  if (version !== selected.version) throw new Error('Selected app release does not match the supplied app package.');
  for (const file of await readdir(site)) if (!['copy.mjs', 'site.js', 'style.css', 'app-release.json', 'screenshots'].includes(file)) throw new Error('Unexpected website source.');
  await rm(out, { recursive: true, force: true }); await mkdir(out, { recursive: true });
  for (const file of ['app', 'sw.js', 'manifest.webmanifest', '.nojekyll']) await cp(join(app, file), join(out, file), { recursive: true });
  for (const file of ['site.js', 'style.css', 'screenshots']) await cp(join(site, file), join(out, file), { recursive: true });

  const copy = await import(pathToFileURL(join(site, 'copy.mjs')).href);
  const urls = [];
  for (const lang of languages) {
    for (const page of pages) {
      const dir = join(out, pagePath(page, lang));
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, 'index.html'), renderPage(page, lang, copy[lang], version));
      urls.push(publicUrl(page, lang));
    }
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
  await writeFile(join(out, 'sitemap.xml'), sitemap);
  console.log(`Assembled website with app ${version} in ${relative(process.cwd(), out)}; app bytes copied unchanged.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await assembleWebsite(process.argv[2], process.argv[3]);
