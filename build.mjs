import { writeFileSync, readFileSync } from 'node:fs';
import home from './src/home.mjs';
import study from './src/study.mjs';

for (const [file, html] of [
  ['index.html', home],
  ['bizmind.html', study],
]) {
  const target = new URL(file, import.meta.url);
  if (process.argv.includes('--check')) {
    if (readFileSync(target, 'utf8').replaceAll('\r\n', '\n') !== html)
      throw Error('Rebuild ' + file + ' with node build.mjs');
  } else writeFileSync(target, html);
  console.log(file, Buffer.byteLength(html), 'bytes');
}
