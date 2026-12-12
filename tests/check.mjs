import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const base=new URL('../',import.meta.url);
const read=name=>readFileSync(new URL(name,base),'utf8');
const home=read('index.html'),site=read('steady-study/index.html');
assert.match(home,/steady-study\/index\.html/);
assert.match(home,/weekend-explorer\/shanghai\/index\.html/);
assert.match(home,/weekend-explorer\/routes\/index\.html/);
for(const file of ['transfer.js','transfer.css']){
  assert.ok(site.includes('"'+file+'"'));
  assert.ok(read('steady-study/'+file).length);
}
new Script(read('steady-study/transfer.js'));
for(const m of site.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1]);
assert.equal((site.match(/\{t:'/g)||[]).length,12);
assert.match(site,/initial:\s*100000/);
assert.match(site,/checks:\{\},notes:\{\},answers:\{\}/);
assert.match(site,/curforever\.web-lab\.lessons\.v2/);
assert.match(site,/curforever\.web-lab\.practice\.v1/);
assert.match(site,/id="studyBackup"/);
assert.doesNotMatch(site,/fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket\s*\(/);
console.log('12 weeks, practice data, backup controls and links verified.');
