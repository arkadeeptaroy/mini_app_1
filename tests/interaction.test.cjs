const test=require('node:test');
const assert=require('node:assert/strict');
const U=require('../interaction-utils.js');
test('positions stay inside mobile, desktop and offset visual viewports',()=>{
 for(const v of [{x:0,y:0,w:320,h:568},{x:0,y:0,w:844,h:390},{x:0,y:0,w:1440,h:900},{x:40,y:60,w:280,h:310}]){
  for(const r of [0,.25,.5,.99,1]){
   const p=U.randomPosition(v,72,44,()=>r);
   assert.ok(p.x>=v.x&&p.x+72<=v.x+v.w);
   assert.ok(p.y>=v.y&&p.y+44<=v.y+v.h);
  }
  const p=U.clampPosition({x:99999,y:-99999},v,72,44);
  assert.ok(p.x+72<=v.x+v.w&&p.y>=v.y);
 }
});
test('tiny viewports do not produce negative or NaN coordinates',()=>{
 const p=U.randomPosition({x:0,y:0,w:24,h:20},80,44,()=>.5);
 assert.deepEqual(p,{x:0,y:0});
});
test('button growth is bounded; evasion ends',()=>{
 for(let n=0;n<=100;n++){const s=U.buttonSizes(n);assert.ok(s.yes<=2.45&&s.no>=.82);assert.equal(s.dodge,n>=5&&n<10);}
});

test('character states are independent, deterministic and bounded',()=>{
 assert.deepEqual(U.characterEmotions(0),['neutral','neutral']);
 assert.deepEqual(U.characterEmotions(1),['surprised','pleading']);
 assert.deepEqual(U.characterEmotions(2),['pleading','surprised']);
 assert.deepEqual(U.characterEmotions(3),['sad','pleading']);
 assert.deepEqual(U.characterEmotions(9),['sad','sad']);
 assert.deepEqual(U.characterEmotions(100),['sad','sad']);
 const states=new Set(['neutral','surprised','pleading','sad']);
 for(let i=0;i<100;i++)assert.ok(U.characterEmotions(i).every(x=>states.has(x)));
});
