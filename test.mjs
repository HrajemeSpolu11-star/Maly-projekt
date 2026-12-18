import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('function createWorld()'),html.indexOf('const w=createWorld(),initial='));
const {createWorld,smoothMesh}=runInNewContext(src+'\n({createWorld,smoothMesh})');
const w=createWorld(),initial=w.count().total;
assert.equal(initial,93312);
const flat=smoothMesh(w);assert.ok(flat.tris.length>10000);
const edges=new Map();
for(const t of flat.tris)for(let j=0;j<3;j++){const a=t[j],b=t[(j+1)%3],k=Math.min(a,b)+':'+Math.max(a,b);edges.set(k,(edges.get(k)||0)+1);}
assert.ok([...edges.values()].every(x=>x===2));
const n=w.dig(36,18,36);
assert.equal(n,80);assert.equal(w.get(36,18,36),0);assert.equal(w.count().total,initial);assert.equal(w.dig(32,18,32),0);
assert.equal(w.dump(44,18,44),80);assert.equal(w.load,0);
let moved=0;for(let i=0;i<40;i++)moved+=w.step();
assert.ok(moved>0);assert.equal(w.count().total,initial);
assert.notEqual(smoothMesh(w).tris.length,flat.tris.length);
for(let k=0;k<240;k++){w.setMoisture(k%3);let x=k*17%72,z=k*29%72,y=18;while(y>0&&!w.get(x,y,z))y--;w.dig(x,y,z);assert.ok(w.load<=w.CAP);w.dump((x+7)%72,18,(z+11)%72);w.step();assert.equal(w.count().total,initial);}
assert.equal(w.count().base,5184);w.reset();assert.equal(w.count().total,initial);assert.equal(w.load,0);
console.log('PASS: closed initial mesh, updated geometry, volume, capacity, gravity, 240 cycles, three moisture modes, bedrock and reset.');
