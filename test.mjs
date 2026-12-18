import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('function createWorld()'),html.indexOf('const w=createWorld(),initial='));
const {createWorld,smoothMesh}=runInNewContext(src+'\n({createWorld,smoothMesh})');
const w=createWorld(),base=w.count();
function invariant(){const c=w.count();assert.equal(c.dryMass,base.dryMass);assert.equal(c.waterMass,base.waterMass+c.waterDelta);assert.equal(c.base,5184);assert.ok(c.load<=w.CAP);}
function settle(){let peak=0;for(let i=0;i<240&&w.active;i++){w.step();peak=Math.max(peak,w.airborne);invariant();}assert.equal(w.airborne,0);assert.equal(w.queued,0);assert.equal(w.active,false);return peak;}
assert.equal(JSON.stringify(w.raycast([36.5,60,36.5],[0,-1,0])),'[36,18,36]');
assert.equal(w.raycast([-2,20,20],[0,-1,0]),null);
const mesh=smoothMesh(w);assert.ok(mesh.verts.every(v=>v.every(Number.isFinite)));
assert.equal(w.dig(36,18,36),80);invariant();assert.equal(w.dump(44,18,44),80);assert.equal(w.queued,80);assert.equal(w.airborne,0);const peak=settle();assert.ok(peak>0&&peak<80);
w.setMoisture(2);assert.ok(w.condition(20,18,20)>0);assert.ok(w.materialAt(20,18,20).wet>.15);assert.ok(w.materialAt(10,18,10).wet<.15);
const prior=w.count().total,n=w.compact(10,18,10);assert.ok(n>0);assert.equal(w.count().total,prior-n);invariant();
for(let k=0;k<32;k++){const x=8+(k*17)%56,z=8+(k*29)%56;let y=18;while(y>0&&!w.solid(x,y,z))y--;w.dig(x,y,z,k*.1);w.dump((x+9)%72,18,(z+11)%72);settle();invariant();}
assert.notEqual(smoothMesh(w).tris.length,mesh.tris.length);
w.reset();invariant();assert.equal(w.count().total,base.total);
console.log('PASS: mass and water, delayed pour, compaction, local moisture, raycast, 32 cycles, reset; peak airborne='+peak);
