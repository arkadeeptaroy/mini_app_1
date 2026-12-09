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
test('each visible interaction selects a distinct raster pose and line',()=>{
 const R=require('../avatar.js');
 for(const role of ['him','her']){
  let previous=U.reactionAt(0,role);
  for(let i=1;i<=8;i++){
   const next=U.reactionAt(i,role);
   assert.notEqual(next.id,previous.id);assert.notEqual(next.line,previous.line);
   assert.equal(R.assetFor(role,next.id).index,i-1);previous=next;
  }
  assert.deepEqual(U.reactionAt(100,role),U.reactionAt(8,role));
 }
});
test('each role has distinct dialogue',()=>{
 for(let n=0;n<=8;n++)assert.notEqual(U.reactionAt(n,'him').line,U.reactionAt(n,'her').line);
});

test('raster assets exist and atlas coordinates are valid',()=>{
 const fs=require('node:fs'),path=require('node:path'),R=require('../avatar.js');
 for(const role of ['him','her'])for(const state of R.expressions){
  const f=R.assetFor(role,state),data=fs.readFileSync(path.join(__dirname,'..',f.src.split('?')[0]));
  assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.toString('ascii',8,12),'WEBP');
  assert.ok(f.col>=0&&f.col<=2&&f.row>=0&&f.row<=2);
 }
 assert.equal(R.assetFor('him','neutral').sprite,false);
 assert.equal(R.assetFor('her','happy').index,8);
});
test('DOM sprite switches the asset and frame',()=>{
 const R=require('../avatar.js'),attrs={},props={};
 const img={getAttribute:k=>attrs[k],setAttribute:(k,v)=>attrs[k]=v};
 const el={dataset:{},querySelector:()=>img,style:{setProperty:(k,v)=>props[k]=v}};
 R.setAvatar(el,'her','teary');assert.equal(el.dataset.sprite,'true');
 assert.equal(attrs.src,'assets/her-expressions.webp?v=raster-white-6');
 assert.equal(parseFloat(props['--sprite-x']),-100/3);assert.equal(parseFloat(props['--sprite-y']),-200/3);
 R.setAvatar(el,'him','neutral');assert.equal(el.dataset.sprite,'false');
 assert.equal(attrs.src,'assets/him.webp?v=raster-white-6');
});

test('affirmative completion stays in the existing question view',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
 assert.doesNotMatch(html,/id="resultScreen"|id="yesWall"|id="resultAvatar"/);
 assert.match(app,/show\("accepted"\)/);
 assert.doesNotMatch(app,/fillWall\(|show\("result"\)/);
});
