'use strict';
(function(root){const api=(function makeRenderer(){
"use strict";
const palette={
 him:{fur:"#dbab79",light:"#ffe2b9",shade:"#b97953",line:"#865c47",inner:"#e4a09a",belly:"#f8dcb4",dark:"#6e493b",accessory:"#719ca6",accLight:"#a3c7cf",accDark:"#4e7e8c"},
 her:{fur:"#fff9ef",light:"#ffffff",shade:"#e6d7c9",line:"#65524a",inner:"#d7b0a8",belly:"#fffdf7",dark:"#514946",accessory:"#df8f9c",accLight:"#f8b6bd",accDark:"#b76b80"}
};
const faces={
 neutral:{eye:1,brow:"soft",mouth:"smile",blush:.48,tilt:0},
 surprised:{eye:1.28,brow:"raised",mouth:"o",blush:.45,tilt:-2},
 skeptical:{eye:.8,brow:"question",mouth:"crooked",blush:.32,tilt:5},
 pout:{eye:.9,brow:"worried",mouth:"pout",blush:.85,tilt:-4},
 flustered:{eye:.85,brow:"raised",mouth:"wobbly",blush:1,tilt:4,sweat:true},
 sad:{eye:.82,brow:"worried",mouth:"sad",blush:.32,tilt:3},
 grumpy:{eye:.7,brow:"stern",mouth:"flat",blush:.76,tilt:-2},
 pleading:{eye:1.23,brow:"worried",mouth:"tiny",blush:.9,tilt:5,shimmer:true},
 teary:{eye:1.15,brow:"worried",mouth:"sad",blush:.55,tilt:-3,tears:true,shimmer:true},
 sideeye:{eye:.9,brow:"question",mouth:"crooked",blush:.4,tilt:-5,side:true},
 hopeful:{eye:1.15,brow:"raised",mouth:"smile",blush:.68,tilt:2,shimmer:true},
 amused:{eye:0,brow:"soft",mouth:"laugh",blush:.9,tilt:-4},
 happy:{eye:0,brow:"raised",mouth:"laugh",blush:1,tilt:0},
 calm:{eye:.85,brow:"soft",mouth:"smile",blush:.4,tilt:0}
};
const TAU=Math.PI*2;
function draw(c,fn,fill,stroke,width=2.5){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.stroke();}}
function oval(c,x,y,rx,ry,fill,stroke,width=2.5,angle=0){draw(c,g=>g.ellipse(x,y,rx,Math.max(.1,ry),angle,0,TAU),fill,stroke,width);}
function stroke(c,fn,color,width=2.8){draw(c,fn,null,color,width);}
function grad(c,x,y,r,a,b,d){const g=c.createRadialGradient(x-r*.24,y-r*.35,r*.07,x,y,r*1.15);g.addColorStop(0,a);g.addColorStop(.68,b);g.addColorStop(1,d);return g;}
function plush(c,x,y,rx,ry,a,b,d,edge,angle=0){oval(c,x,y,rx,ry,grad(c,x,y,Math.max(rx,ry),a,b,d),edge,2.5,angle);}
function heart(c,x,y,size,fill){c.save();c.translate(x,y);c.scale(size,size);draw(c,g=>{g.moveTo(0,13);g.bezierCurveTo(-32,-3,-19,-25,0,-11);g.bezierCurveTo(19,-25,32,-3,0,13);g.closePath();},fill);c.restore();}
function drawAvatar(c,w,h,role,state="neutral",time=0,gaze={x:0,y:0},reaction=0,still=false){
 const p=palette[role]||palette.him,f=faces[state]||faces.neutral,panda=role==="her",t=still?0:time;
 c.clearRect(0,0,w,h);c.save();
 const k=Math.min(w/320,h/340);c.translate((w-320*k)/2,(h-340*k)/2);c.scale(k,k);
 oval(c,160,313,76,10,"#765b491d");
 const bob=still?0:Math.sin(t*2.4)*1.6,hop=state==="happy"&&!still?Math.max(0,Math.sin(t*6))*8:0;
 const react=still?0:Math.sin(reaction*Math.PI*2)*2.4*reaction;
 c.translate(0,bob-hop+react);
 // A small rounded body and broad, gently shaded head create a plush sticker silhouette.
 const fur=(x,y,r)=>grad(c,x,y,r,p.light,p.fur,p.shade);
 const pawA=panda?"#766b65":p.light,pawB=panda?p.dark:p.fur,pawC=panda?"#3c3533":p.shade;
 plush(c,119,286,29,19,pawA,pawB,pawC,p.line,-.11);
 plush(c,201,286,29,19,pawA,pawB,pawC,p.line,.11);
 draw(c,g=>{g.moveTo(160,201);g.bezierCurveTo(99,199,91,241,101,275);g.bezierCurveTo(110,304,210,304,219,275);g.bezierCurveTo(229,241,221,199,160,201);g.closePath();},fur(160,252,72),p.line,3.2);
 oval(c,160,261,36,27,p.belly,null);
 // Independent arms, rounded paws, and a small neck accessory.
 for(const side of [-1,1]){
  c.save();c.translate(160+side*53,229);
  c.rotate((state==="happy"?-side*(.48+(still?.08:Math.sin(t*7)*.2)):state==="pleading"?side*.38:state==="grumpy"?side*.16:side*.09));
  plush(c,side*10,19,20,30,pawA,pawB,pawC,p.line,side*-.24);
  oval(c,side*13,33,8,5,panda?"#a08b80":"#edc09b");
  c.restore();
 }
 // Scarf, rendered before the head so it sits at the neckline.
 draw(c,g=>{g.moveTo(109,202);g.quadraticCurveTo(160,220,211,202);g.lineTo(211,222);g.quadraticCurveTo(160,241,109,222);g.closePath();},grad(c,160,214,55,p.accLight,p.accessory,p.accDark),p.accDark,2.5);
 draw(c,g=>{g.moveTo(169,223);g.quadraticCurveTo(181,221,192,225);g.lineTo(193,254);g.lineTo(180,249);g.lineTo(169,255);g.closePath();},p.accessory,p.accDark,2.2);
 // Head tilt is subtle; ears and the face share one anatomical transform.
 c.save();c.translate(160,211);c.rotate((f.tilt+(still?0:Math.sin(t*1.2)*.65))*Math.PI/180);c.translate(-160,-211);
 for(const side of [-1,1]){
   const ex=160+side*80,ey=76;
   plush(c,ex,ey,29,32,pawA,pawB,pawC,p.line,side*.12);
   oval(c,ex,ey,17,19,p.inner,null,1.5,side*.12);
   oval(c,ex-4,ey-7,6,3,"#ffffff35");
 }
 draw(c,g=>{g.moveTo(160,52);g.bezierCurveTo(102,50,61,73,53,120);g.bezierCurveTo(44,176,81,219,160,221);g.bezierCurveTo(239,219,276,176,267,120);g.bezierCurveTo(259,73,218,50,160,52);g.closePath();},fur(160,136,112),p.line,3.4);
 // Small fur tuft and a very soft reflected highlight.
 stroke(c,g=>{g.moveTo(144,54);g.quadraticCurveTo(151,44,160,52);g.quadraticCurveTo(169,45,177,54);},p.line,2.2);
 oval(c,110,92,25,10,panda?"#fffdf9a0":"#fff1d64a",null,1,-.5);
 if(panda){
  for(const side of [-1,1]){
   plush(c,160+side*43,136,24,28,"#77706a",p.dark,"#45403c",null,side*-.22);
  }
 }
 // Blush, even proportions, small dark eyes and a readable expression.
 for(const side of [-1,1]){
  const x=160+side*62;
  c.save();c.globalAlpha=f.blush;
  oval(c,x,169,18,9,grad(c,x,169,19,"#f5a3a1","#efb0ad","#f0aaa200"));
  for(let i=-1;i<=1;i++)stroke(c,g=>{g.moveTo(x+i*5,167);g.lineTo(x+i*5-2,171);},"#cc7d785c",1.4);
  c.restore();
 }
 const blink=!still&&f.eye!==0&&((t+(panda?.7:1.3))%4.8)<.13;
 for(const side of [-1,1]){
  const x=160+side*43,y=137;
  const browY=f.brow==="raised"?104:109;
  const color=panda?"#78635b":"#936749";
  if(f.brow==="worried")stroke(c,g=>{g.moveTo(x-12,browY+side*3);g.quadraticCurveTo(x,browY-3,x+12,browY-side*3);},color,3);
  else if(f.brow==="stern")stroke(c,g=>{g.moveTo(x-12,browY-side*5);g.lineTo(x+12,browY+side*5);},color,3.3);
  else if(f.brow==="question")stroke(c,g=>{g.moveTo(x-12,browY+(side===1?-5:3));g.quadraticCurveTo(x,browY-6-(side===1?5:0),x+12,browY+(side===1?-5:3));},color,3);
  else stroke(c,g=>{g.moveTo(x-11,browY);g.quadraticCurveTo(x,browY-6,x+11,browY);},color,2.8);
  if(f.eye===0){
   stroke(c,g=>{g.moveTo(x-11,y+3);g.quadraticCurveTo(x,y-12,x+11,y+3);},panda?"#fffaf4":"#573c32",3.7);
  }else if(blink){
   stroke(c,g=>{g.moveTo(x-8,y);g.quadraticCurveTo(x,y+3,x+8,y);},panda?"#fffaf4":"#573c32",3);
  }else{
   const dx=f.side?-2:Math.max(-1.7,Math.min(1.7,gaze.x*.34)),dy=Math.max(-1.5,Math.min(1.5,gaze.y*.38));
   const rx=(f.shimmer?9.8:8.1),ry=11.4*f.eye;
   // A warm cream eye inset on the darker face markings, not a large human sclera.
   if(panda)oval(c,x,y,rx+3,ry+2,"#fff9eb");
   oval(c,x+dx,y+dy,rx,ry,grad(c,x+dx,y+dy,12,"#63443a","#3c2b27","#281e1c"));
   oval(c,x+dx-2.5,y+dy-3.3,2.5,3.1,"#fffdf9");
   if(f.shimmer)oval(c,x+dx+3.5,y+dy+4.1,1.8,2.1,"#fff1d4");
  }
 }
 // A simple muzzle and mouth, drawn without overlapping the eyes.
 oval(c,160,177,32,25,panda?"#fffaf1":"#f8dbb6");
 draw(c,g=>{g.moveTo(151,162);g.quadraticCurveTo(160,157,169,162);g.quadraticCurveTo(168,169,160,173);g.quadraticCurveTo(152,169,151,162);g.closePath();},"#6d4b40");
 oval(c,157,162,3.5,1.5,"#ffffff4d");
 const mouth="#68483c";
 if(f.mouth==="o")oval(c,160,185,6.8,8.3,"#88544b",mouth,2);
 else if(f.mouth==="laugh"){
  draw(c,g=>{g.moveTo(146,180);g.quadraticCurveTo(160,185,174,180);g.quadraticCurveTo(173,201,160,202);g.quadraticCurveTo(147,201,146,180);g.closePath();},"#79433d",mouth,2.2);
  oval(c,160,196,7.8,3.2,"#eaa09d");
 }else if(f.mouth==="sad")stroke(c,g=>{g.moveTo(149,191);g.quadraticCurveTo(160,179,171,191);},mouth,3.1);
 else if(f.mouth==="pout"){oval(c,160,186,7.8,4.7,"#d38b86",mouth,1.8);stroke(c,g=>{g.moveTo(155,185);g.lineTo(165,185);},mouth,1.4);}
 else if(f.mouth==="flat")stroke(c,g=>{g.moveTo(148,186);g.lineTo(172,186);},mouth,3);
 else if(f.mouth==="crooked")stroke(c,g=>{g.moveTo(148,184);g.quadraticCurveTo(160,191,172,181);},mouth,2.9);
 else if(f.mouth==="wobbly")stroke(c,g=>{g.moveTo(148,186);g.quadraticCurveTo(154,179,160,186);g.quadraticCurveTo(166,193,172,186);},mouth,2.6);
 else if(f.mouth==="tiny")oval(c,160,185,3.8,4.6,"#8a544a");
 else stroke(c,g=>{g.moveTo(160,173);g.lineTo(160,179);g.quadraticCurveTo(153,187,146,181);g.moveTo(160,179);g.quadraticCurveTo(167,187,174,181);},mouth,2.8);
 if(f.tears){
  for(const side of [-1,1]){
   const x=160+side*46,y=still?155:151+((t*25+(side+1)*11)%35);
   draw(c,g=>{g.moveTo(x,y-6);g.quadraticCurveTo(x+10,y+7,x+4,y+10);g.quadraticCurveTo(x-7,y+12,x-7,y+3);g.closePath();},grad(c,x,y,10,"#f3ffff","#9fd8ed","#74b9d4"),"#7cbbd7",1.2);
  }
 }
 if(f.sweat)draw(c,g=>{g.moveTo(240,106);g.quadraticCurveTo(251,120,240,124);g.quadraticCurveTo(230,120,240,106);g.closePath();},"#a9d9e9","#80b9cd",1.3);
 if(panda){
  // Rounded fabric bow with a warm highlight; asymmetric styling without facial distortion.
  c.save();c.translate(225,72);c.rotate(.23);
  for(const side of [-1,1]){
   draw(c,g=>{g.moveTo(side*4,0);g.bezierCurveTo(side*26,-21,side*35,-14,side*29,4);g.bezierCurveTo(side*26,20,side*15,12,side*4,4);g.closePath();},grad(c,side*18,0,22,p.accLight,p.accessory,p.accDark),p.accDark,2.2);
  }
  plush(c,0,1,8,9,p.accLight,p.accessory,p.accDark,p.accDark);
  c.restore();
 }
 c.restore();
 if(state==="happy"){
  const float=still?0:Math.sin(t*2.8)*4;
  heart(c,56,58+float,.52,"#de8d95");heart(c,267,45-float,.55,"#e3a1a0");heart(c,160,25+float,.48,"#d57884");
 }
 c.restore();
}
return {drawAvatar,expressions:Object.keys(faces)};
})();if(typeof module==='object'&&module.exports)module.exports=api;else root.AvatarRenderer=api;})(globalThis);
