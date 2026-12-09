(function(root){
"use strict";
const P={
 him:{body:"#b9794d",light:"#f5d1a4",mid:"#d4a06e",dark:"#99613e",ear:"#bd8058",inner:"#e9aa94",line:"#87553d",belly:"#f6dbb8",cloth:"#64806e",clothLight:"#a3b79c",clothDark:"#465f52",patch:null},
 her:{body:"#eee3d9",light:"#fffdf5",mid:"#f0e3d9",dark:"#c5aa9d",ear:"#514641",inner:"#b69a93",line:"#68534c",belly:"#fff6ed",cloth:"#ca888d",clothLight:"#f1b9b7",clothDark:"#a05a66",patch:"#514641"}
};
const face={
 neutral:{eyes:1,wide:1,brow:0,mouth:"smile",tilt:0,blush:.4},
 surprised:{eyes:1.25,wide:1.12,brow:-8,mouth:"o",tilt:-5,blush:.3},
 skeptical:{eyes:.63,wide:1,brow:3,mouth:"side",tilt:9,blush:.25,asym:true},
 pout:{eyes:.83,wide:1.05,brow:4,mouth:"pout",tilt:-4,blush:.8},
 flustered:{eyes:.88,wide:.9,brow:-4,mouth:"wavy",tilt:7,blush:1,sweat:true},
 sad:{eyes:.72,wide:1,brow:3,mouth:"frown",tilt:5,blush:.35},
 grumpy:{eyes:.6,wide:1.1,brow:5,mouth:"flat",tilt:-3,blush:.95,angry:true},
 pleading:{eyes:1.38,wide:1.22,brow:-3,mouth:"small",tilt:8,blush:.8,shine:true},
 teary:{eyes:1.05,wide:1.12,brow:4,mouth:"frown",tilt:-6,blush:.6,tears:true,shine:true},
 sideeye:{eyes:.77,wide:1,brow:-2,mouth:"side",tilt:-9,blush:.3,side:true},
 hopeful:{eyes:1.12,wide:1,brow:-4,mouth:"smile",tilt:4,blush:.7,shine:true},
 amused:{eyes:.08,wide:1,brow:-3,mouth:"laugh",tilt:-5,blush:.9,closed:true},
 happy:{eyes:.08,wide:1,brow:-5,mouth:"laugh",tilt:0,blush:1,closed:true},
 calm:{eyes:.65,wide:1,brow:0,mouth:"smile",tilt:3,blush:.35}
};
const TAU=Math.PI*2;
function path(c,fn,fill,stroke,line=1.7){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.lineCap="round";c.lineJoin="round";c.stroke();}}
function oval(c,x,y,rx,ry,fill,stroke,line=1.6,rot=0){path(c,g=>g.ellipse(x,y,rx,Math.max(.15,ry),rot,0,TAU),fill,stroke,line);}
function radial(c,x,y,rx,ry,hi,mid,lo){const r=Math.max(rx,ry),g=c.createRadialGradient(x-r*.32,y-r*.43,r*.06,x,y,r*1.08);g.addColorStop(0,hi);g.addColorStop(.58,mid);g.addColorStop(1,lo);return g;}
function plush(c,x,y,rx,ry,hi,mid,lo,edge,rot=0){oval(c,x,y,rx,ry,radial(c,x,y,rx,ry,hi,mid,lo),edge,1.4,rot);}
function shape(c,fn,fill,edge,line=1.6){path(c,fn,fill,edge,line);}
function line(c,fn,stroke,width=2.5){path(c,fn,null,stroke,width);}
function dot(c,x,y,r,color){oval(c,x,y,r,r,color);}
function texture(c,x,y,rx,ry,role){
 c.save();c.beginPath();c.ellipse(x,y,rx*.95,ry*.94,0,0,TAU);c.clip();
 for(let i=0;i<100;i++){const angle=(i*2.399963);const rr=Math.sqrt((i+.5)/100);const px=x+Math.cos(angle)*rx*rr,py=y+Math.sin(angle)*ry*rr;const len=1.1+(i%4)*.43;line(c,g=>{g.moveTo(px,py);g.quadraticCurveTo(px+.5,py-.8,px+len,py-.4);},role==="him"?(i%2?"#fff1d519":"#7d4e3012"):(i%2?"#ffffff75":"#90796d12"),.7);}
 c.restore();
}
function heart(c,x,y,s,color){c.save();c.translate(x,y);c.scale(s,s);shape(c,g=>{g.moveTo(0,6);g.bezierCurveTo(-22,-8,-8,-23,0,-12);g.bezierCurveTo(8,-23,22,-8,0,6);g.closePath();},color);c.restore();}
function drawAvatar(c,w,h,role,state="neutral",time=0,gaze={x:0,y:0},reaction=0,still=false){
 const p=P[role]||P.him,f=face[state]||face.neutral,her=role==="her";
 c.clearRect(0,0,w,h);c.save();
 const scale=Math.min(w/320,h/340);c.translate((w-320*scale)/2,(h-340*scale)/2);c.scale(scale,scale);
 const t=still?0:time,bob=still?0:Math.sin(t*2.2+(her?1:0))*2,hop=state==="happy"&&!still?Math.max(0,Math.sin(t*6))*9:0;
 const pop=still?0:Math.sin(reaction*Math.PI*2)*3.2*reaction;
 oval(c,160,313,75,11,radial(c,160,313,75,11,"#73513e29","#73513e16","#73513e00"));
 c.save();c.translate(0,bob-hop-pop);
 // Feet, jacket, belly and paws are shaded separately to read as a plush figure.
 plush(c,110,294,35,20,p.light,her?p.ear:p.ear,p.line,p.line,-.16);
 plush(c,210,294,35,20,p.light,her?p.ear:p.ear,p.line,p.line,.16);
 for(const x of [99,119,199,219])oval(c,x,299,5,3.3,p.inner);
 const coat=radial(c,160,243,74,72,p.clothLight,p.cloth,p.clothDark);
 shape(c,g=>{g.moveTo(95,201);g.quadraticCurveTo(160,170,225,201);g.bezierCurveTo(251,231,236,286,219,295);g.quadraticCurveTo(160,313,101,295);g.bezierCurveTo(83,282,69,232,95,201);g.closePath();},coat,p.clothDark,2);
 oval(c,160,261,39,26,radial(c,160,261,39,26,p.clothLight,p.cloth,p.clothDark),null);
 line(c,g=>{g.moveTo(160,239);g.lineTo(160,294);},p.clothDark,1.5);
 for(const y of [255,275]){dot(c,160,y,4,p.clothDark);dot(c,159,y-1,1.2,p.clothLight);}
 // Arms rotate independently.
 for(const side of [-1,1]){
   c.save();c.translate(160+side*66,222);
   let lift=state==="happy"?side*(.35+Math.sin(t*7)*.21):state==="pleading"?side*.48:state==="grumpy"?side*.18:side*.05;
   if(still&&state==="happy")lift=side*.5;
   c.rotate(lift);
   plush(c,side*10,17,23,35,p.clothLight,p.cloth,p.clothDark,p.clothDark,side*-.3);
   plush(c,side*12,36,19,17,p.light,her?p.ear:p.mid,her?"#332d2b":p.dark,p.line);
   for(let j=-1;j<=1;j++)line(c,g=>{g.moveTo(side*12+j*5,40);g.lineTo(side*12+j*5,44);},her?"#a18e86":p.line,1);
   c.restore();
 }
 // Neck scarf / collar.
 shape(c,g=>{g.moveTo(99,204);g.quadraticCurveTo(160,222,221,204);g.lineTo(214,225);g.quadraticCurveTo(160,242,106,225);g.closePath();},radial(c,160,212,65,25,her?"#ffd0c6":"#d9ba87",her?"#d88d90":"#b3925f",her?"#a7626f":"#896b45"),her?"#b67678":"#99774d",1.7);
 shape(c,g=>{g.moveTo(157,224);g.quadraticCurveTo(177,222,188,227);g.lineTo(192,261);g.lineTo(175,255);g.lineTo(163,262);g.closePath();},her?"#d99293":"#b89c6c",her?"#a7626f":"#896b45");
 // Head rotates over the neck, with soft fur shading and a subtle rim.
 c.save();c.translate(160,211);c.rotate((f.tilt+(still?0:Math.sin(t*1.1)*1.0))*Math.PI/180);c.translate(-160,-211);
 for(const side of [-1,1]){
   const ex=160+side*82,ey=75;
   plush(c,ex,ey,31,34,her?"#7d716a":p.light,p.ear,her?"#342d2b":p.dark,p.line,side*.15);
   plush(c,ex,ey+1,18,21,her?"#d6c1b5":"#ffd1bb",p.inner,her?"#9a8078":"#c98b78",null,side*.12);
   oval(c,ex-5,ey-9,7,4,"#ffffff24");
 }
 const headFill=radial(c,160,138,108,100,p.light,p.mid,p.dark);
 shape(c,g=>{g.moveTo(160,55);g.bezierCurveTo(95,50,57,82,51,128);g.bezierCurveTo(41,191,83,225,160,225);g.bezierCurveTo(237,225,279,191,269,128);g.bezierCurveTo(263,82,225,50,160,55);g.closePath();},headFill,p.line,2.1);
 texture(c,160,139,103,80,role);
 // Small fur tufts, reflected light and cheeks.
 line(c,g=>{g.moveTo(136,57);g.quadraticCurveTo(144,47,150,57);g.quadraticCurveTo(160,44,169,57);g.quadraticCurveTo(179,49,184,59);},p.line,1.4);
 oval(c,113,91,31,12,"#fffdf420",null,1,-.4);
 if(p.patch){for(const side of [-1,1])plush(c,160+side*47,138,27,35,"#756961",p.patch,"#3e3633",null,side*-.26);}
 for(const side of [-1,1]){
   const x=160+side*65;
   c.save();c.globalAlpha=f.blush;oval(c,x,173,22,11,radial(c,x,173,24,12,"#f69c99b8","#e9a3a489","#eaa9a300"));c.restore();
   for(let j=0;j<3;j++)line(c,g=>{g.moveTo(x-7+j*7,170);g.lineTo(x-9+j*7,176);},"#c877742d",1.2);
 }
 // Eye sockets, pupil highlights and independently articulated brows.
 const blink=(!still&&state!=="happy"&&state!=="amused"&&((t+(her?1.5:.4))%4.9)<.13);
 for(const side of [-1,1]){
   const x=160+side*47,y=137,eyeOpen=blink?.06:(f.closed?.05:f.eyes*(f.asym&&side===1?.63:1));
   const bw=f.brow+(f.asym&&side===1?-7:0);
   line(c,g=>{g.moveTo(x-17,107+bw+(f.angry?side*5:0));g.quadraticCurveTo(x,99+bw-(state==="sad"||state==="teary"?-5:0),x+17,107+bw-(f.angry?side*5:0));},her?"#66514c":"#926041",3.5);
   if(eyeOpen<.12){
     line(c,g=>{g.moveTo(x-15,y+3);g.quadraticCurveTo(x,y-13,x+15,y+3);},her?"#fff8ef":"#4a342b",4.2);
   }else{
     const rx=16*f.wide,ry=21*eyeOpen;
     oval(c,x,y,rx,ry,"#fffdf7",her?"#574b47":"#a47050",1.1);
     c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();
     const dx=(f.side?-7:Math.max(-5,Math.min(5,gaze.x||0))),dy=Math.max(-3,Math.min(3,gaze.y||0));
     oval(c,x+dx,y+dy,11.5*f.wide,Math.max(3.5,16.5*eyeOpen),radial(c,x+dx,y+dy,16,16,"#795645","#49352f","#281e1d"));
     oval(c,x+dx,y+dy,7,Math.max(2,11*eyeOpen),"#251c1c");
     dot(c,x+dx-4,y+dy-5*eyeOpen,f.shine?4.3:3.1,"#fffef9");dot(c,x+dx+4,y+dy+4*eyeOpen,1.5,"#fff3d9");
     if(f.shine)dot(c,x+dx+3,y+dy-7*eyeOpen,1.7,"#fffef9");
     c.restore();
     if(her){line(c,g=>{g.moveTo(x+side*rx*.82,y-ry*.55);g.lineTo(x+side*(rx+4),y-ry*.7);},"#51413e",2.3);}
   }
 }
 // Muzzle and mouth shape selected per emotion.
 plush(c,160,177,35,31,her?"#fffdf7":"#fff0d6",p.belly,her?"#e8d7cb":"#e9c297",null);
 shape(c,g=>{g.moveTo(150,161);g.quadraticCurveTo(160,154,170,161);g.quadraticCurveTo(171,169,160,174);g.quadraticCurveTo(149,169,150,161);g.closePath();},radial(c,160,165,12,11,"#9b7162","#65453c","#402c29"));
 oval(c,157,161,4,2,"#fff8e747");
 const mc="#60433c";
 if(f.mouth==="o"){oval(c,160,189,10,13,"#80514b",mc,1.6);oval(c,161,195,6,4,"#e5a09d");}
 else if(f.mouth==="laugh"){shape(c,g=>{g.moveTo(140,180);g.quadraticCurveTo(160,186,180,180);g.quadraticCurveTo(178,205,160,207);g.quadraticCurveTo(142,205,140,180);g.closePath();},"#6e413b",mc);oval(c,160,201,10,4,"#eaa1a1");line(c,g=>{g.moveTo(145,183);g.quadraticCurveTo(160,187,175,183);},"#fff7ec",3);}
 else if(f.mouth==="pout"){oval(c,160,188,10,6,"#c98680",mc,1.2);line(c,g=>{g.moveTo(153,187);g.lineTo(167,187);},mc,1.5);}
 else if(f.mouth==="frown"){line(c,g=>{g.moveTo(145,195);g.quadraticCurveTo(160,179,175,195);},mc,3.2);}
 else if(f.mouth==="flat"){line(c,g=>{g.moveTo(145,190);g.lineTo(175,190);},mc,3.2);}
 else if(f.mouth==="side"){line(c,g=>{g.moveTo(145,187);g.quadraticCurveTo(163,196,175,184);},mc,3.2);}
 else if(f.mouth==="wavy"){line(c,g=>{g.moveTo(145,190);g.quadraticCurveTo(150,181,155,190);g.quadraticCurveTo(160,198,165,190);g.quadraticCurveTo(170,182,175,190);},mc,2.8);}
 else if(f.mouth==="small"){oval(c,160,187,4.5,5,"#8a5850");}
 else{line(c,g=>{g.moveTo(160,174);g.lineTo(160,181);g.quadraticCurveTo(153,190,145,183);g.moveTo(160,181);g.quadraticCurveTo(167,190,175,183);},mc,2.8);}
 // Tears and sweat are actual animated geometry, not static emoji overlays.
 if(f.tears){for(const side of [-1,1]){const y=still?164:159+((t*31+(side+1)*11)%42),x=160+side*53;shape(c,g=>{g.moveTo(x,y-8);g.quadraticCurveTo(x+10,y+7,x+3,y+12);g.quadraticCurveTo(x-9,y+11,x-7,y+3);g.closePath();},radial(c,x,y,9,13,"#efffff","#99d9ef","#6aafd2"),"#7bb9d5",.8);}}
 if(f.sweat){shape(c,g=>{g.moveTo(247,103);g.quadraticCurveTo(260,123,247,126);g.quadraticCurveTo(233,123,247,103);g.closePath();},"#a8d7e9","#76aebf",1);}
 if(f.angry){line(c,g=>{g.moveTo(232,77);g.lineTo(238,86);g.lineTo(247,81);g.moveTo(240,72);g.lineTo(243,79);g.lineTo(251,76);},"#b96357",2.5);}
 if(her){
   // A layered fabric bow distinguishes the second rig.
   c.save();c.translate(228,68);c.rotate(.18);
   shape(c,g=>{g.moveTo(-5,0);g.bezierCurveTo(-36,-26,-38,-2,-27,13);g.quadraticCurveTo(-15,19,-5,4);g.closePath();},radial(c,-20,1,22,19,"#ffd0ce","#df9093","#ae5e6e"),"#b66f76",1.6);
   shape(c,g=>{g.moveTo(5,0);g.bezierCurveTo(36,-26,38,-2,27,13);g.quadraticCurveTo(15,19,5,4);g.closePath();},radial(c,20,1,22,19,"#ffd0ce","#df9093","#ae5e6e"),"#b66f76",1.6);
   oval(c,0,1,8,9,radial(c,0,1,8,9,"#ffd9d0","#d58a90","#ae5e6e"),"#b66f76",1.4);c.restore();
 }
 c.restore();c.restore();
 if(state==="happy"){for(let i=0;i<3;i++){const x=[64,263,160][i],y=[77,68,35][i]+(still?0:Math.sin(t*3+i)*5);heart(c,x,y,.55+i*.055,i%2?"#db898d":"#d27376");}}
 c.restore();
}
const api={drawAvatar,expressions:Object.keys(face)};if(typeof module==="object"&&module.exports)module.exports=api;else root.AvatarRenderer=api;
})(globalThis);
