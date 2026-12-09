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

test('role selection shows the counterpart',()=>{
 assert.equal(U.otherRole('him'),'her');
 assert.equal(U.otherRole('her'),'him');
 assert.equal(U.otherRole('invalid'),null);
});
test('every repeated interaction changes expression and dialogue',()=>{
 const renderer=require('../avatar.js');
 for(const role of ['him','her']){
  let previous=U.reactionAt(0,role);
  for(let i=1;i<=100;i++){
   const next=U.reactionAt(i,role);
   assert.notEqual(next.id,previous.id);
   assert.notEqual(next.line,previous.line);
   assert.ok(renderer.expressions.includes(next.id));
   assert.ok(next.line.length>0);
   previous=next;
  }
 }
});
test('each role has distinct dialogue',()=>{
 for(let n=0;n<=11;n++)assert.notEqual(U.reactionAt(n,'him').line,U.reactionAt(n,'her').line);
});
