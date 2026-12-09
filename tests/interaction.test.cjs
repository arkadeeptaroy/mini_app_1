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
test('eight progressive states grow the affirmative control and shrink the other control',()=>{
 let prev=U.buttonState(0);
 for(let n=1;n<=8;n++){
  const s=U.buttonState(n);
  assert.ok(s.yesWidth>=prev.yesWidth);
  assert.ok(s.yesFont>=prev.yesFont);
  assert.ok(s.noScale<prev.noScale);
  assert.equal(s.takeover,n===8);
  assert.equal(s.noVisible,n<8);
  prev=s;
 }
 assert.deepEqual(U.buttonState(100),U.buttonState(8));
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

test('renderer draws every expression for both role palettes without invalid geometry',()=>{
 const R=require('../avatar.js'),gradient={addColorStop(){}};
 const checked=()=>{};
 const canvas={clearRect:checked,save:checked,restore:checked,translate:checked,scale:checked,rotate:checked,beginPath:checked,fill:checked,stroke:checked,moveTo:checked,lineTo:checked,quadraticCurveTo:checked,bezierCurveTo:checked,closePath:checked,ellipse(x,y,rx,ry){assert.ok(Number.isFinite(rx)&&Number.isFinite(ry)&&rx>0&&ry>0);},createRadialGradient(x1,y1,r1,x2,y2,r2){assert.ok(r1>=0&&r2>0);return gradient;}};
 for(const role of ['him','her'])for(const state of R.expressions){R.drawAvatar(canvas,320,340,role,state,1.3,{x:4,y:-2},.4,false);R.drawAvatar(canvas,320,340,role,state,0,{x:0,y:0},0,true);}
});
