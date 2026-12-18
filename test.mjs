import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('function createWorld()'),html.indexOf('const w=createWorld(),initial='));
const make=runInNewContext(src+'\ncreateWorld');
const w=make(),initial=w.count().total,n=w.dig(24,12,24);
assert.equal(initial,27648);assert.equal(n,24);assert.equal(w.get(24,12,24),0);
assert.equal(w.count().total,initial);assert.equal(w.dig(24,12,24),0);assert.equal(w.dig(30,12,30),0);
assert.equal(w.dump(30,12,30),n);assert.equal(w.load,0);
let moved=0;for(let i=0;i<80;i++)moved+=w.step();
assert.ok(moved>0);assert.equal(w.count().total,initial);
for(let k=0;k<200;k++){let x=k*17%48,z=k*29%48,y=12;while(y>0&&!w.get(x,y,z))y--;w.dig(x,y,z);assert.ok(w.load<=w.CAP);w.dump((x+7)%48,12,(z+11)%48);for(let t=0;t<3;t++)w.step();assert.equal(w.count().total,initial);}
assert.equal(w.count().base,48*48);w.reset();assert.equal(w.count().total,initial);assert.equal(w.load,0);
console.log('PASS: volume, shovel capacity, digging, dumping, gravity, 200 cycles, bedrock and reset.');
