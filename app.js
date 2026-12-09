(function appMain(){
"use strict";
const U=globalThis.LoveLoopUtils,R=globalThis.AvatarRenderer,$=id=>document.getElementById(id);
const choose=$("chooseScreen"),question=$("questionScreen"),result=$("resultScreen"),yes=$("yes"),no=$("no"),avatar=$("avatar"),resultAvatar=$("resultAvatar"),canvas=$("confetti"),wall=$("yesWall");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
let phase="choose",role=null,other=null,clicks=0,emotion="neutral",reactionTime=0,start=performance.now(),gaze={x:0,y:0},frame=0,confettiFrame=0;
function fitCanvas(el){const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(el.width!==w||el.height!==h){el.width=w;el.height=h;}return {w,h};}
function paint(el,who,state,t=0,g={x:0,y:0},react=0,still=true){const {w,h}=fitCanvas(el),c=el.getContext("2d");if(c)R.drawAvatar(c,w,h,who,state,t,g,react,still);}
function previews(){if(phase!=="choose")return;paint($("previewHim"),"him","neutral");paint($("previewHer"),"her","hopeful");}
function render(now=performance.now()){
 if(phase==="choose"){previews();return;}
 const active=phase==="question"?avatar:resultAvatar,elapsed=(now-start)/1000,react=motion.matches?0:Math.max(0,1-(now-reactionTime)/520);
 paint(active,other,emotion,elapsed,phase==="question"?gaze:{x:0,y:0},react,motion.matches);
}
function tick(now){frame=0;if(phase==="choose"||document.hidden||motion.matches)return;render(now);frame=requestAnimationFrame(tick);}
function stopLoop(){if(frame)cancelAnimationFrame(frame);frame=0;}
function refresh(){stopLoop();render();if(phase!=="choose"&&!motion.matches&&!document.hidden)frame=requestAnimationFrame(tick);}
function show(next){phase=next;choose.hidden=next!=="choose";question.hidden=next!=="question";result.hidden=next!=="result";}
function begin(selected){
 if(phase!=="choose")return;const target=U.otherRole(selected);if(!target)return;
 role=selected;other=target;clicks=0;emotion="neutral";reactionTime=0;start=performance.now();gaze={x:0,y:0};
 $("avatarStage").dataset.role=other;$("dialogue").textContent=U.reactionAt(0,other).line;
 yes.style.removeProperty("--yes-size");no.style.removeProperty("--no-size");
 show("question");$("questionTitle").focus({preventScroll:true});refresh();
}
function reject(){
 if(phase!=="question")return;clicks++;
 const next=U.reactionAt(clicks,other);emotion=next.id;reactionTime=performance.now();
 $("dialogue").textContent=next.line;
 // Growth preserves the visible, keyboard-accessible alternative at every stage.
 yes.style.setProperty("--yes-size",Math.min(4.6,1.1+clicks*.34)+"rem");
 no.style.setProperty("--no-size",Math.max(.84,.95-clicks*.012)+"rem");
 if(motion.matches)render();
}
function stopConfetti(){if(confettiFrame)cancelAnimationFrame(confettiFrame);confettiFrame=0;canvas.hidden=true;}
function confetti(){
 stopConfetti();if(motion.matches||document.hidden)return;
 canvas.hidden=false;const c=canvas.getContext("2d");if(!c){canvas.hidden=true;return;}
 let start=null,last=null;
 const palette=["#457c53","#a7c494","#dd9d9a","#f5cb7e","#ffffff","#b07675"];
 const dots=Array.from({length:84},()=>({x:Math.random(),y:-.04-Math.random()*.45,dx:(Math.random()-.5)*.1,v:.24+Math.random()*.44,a:Math.random()*6.28,s:4+Math.random()*6,c:palette[Math.floor(Math.random()*palette.length)]}));
 function draw(now){if(phase!=="result"||motion.matches||document.hidden){stopConfetti();return;}if(start===null){start=now;last=now;}const elapsed=(now-start)/1000,dt=Math.min(.05,(now-last)/1000);last=now;if(elapsed>4){stopConfetti();return;}
 const {w,h}=fitCanvas(canvas);c.clearRect(0,0,w,h);c.globalAlpha=Math.min(1,Math.max(0,(4-elapsed)*2));const scale=Math.min(window.devicePixelRatio||1,2);
 dots.forEach(p=>{p.x+=p.dx*dt;p.y+=p.v*dt;p.a+=dt*3;c.save();c.translate(p.x*w,p.y*h);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(0,0,p.s*scale,p.s*1.45*scale);c.restore();});c.globalAlpha=1;confettiFrame=requestAnimationFrame(draw);}
 confettiFrame=requestAnimationFrame(draw);
}
function fillWall(){wall.replaceChildren();const rect=result.getBoundingClientRect(),cols=Math.max(1,Math.floor(rect.width/112)),rows=Math.max(1,Math.ceil(rect.height/65));const frag=document.createDocumentFragment();for(let i=0;i<cols*rows;i++){const word=document.createElement("span");word.textContent="YES!";word.style.setProperty("--delay",Math.min(.8,(i%16)*.045)+"s");frag.append(word);}wall.append(frag);}
function finish(accepted){
 if(phase!=="question")return;emotion=accepted?"happy":"calm";start=performance.now();reactionTime=0;result.dataset.outcome=accepted?"yes":"no";
 $("resultTitle").textContent=accepted?"YES!":"That's okay.";
 $("resultLine").textContent=accepted?"I knew it!":"Thank you for being honest.";
 show("result");wall.hidden=!accepted;if(accepted)fillWall();else wall.replaceChildren();$("resultTitle").focus({preventScroll:true});refresh();if(accepted)confetti();
}
function reset(){stopLoop();stopConfetti();wall.replaceChildren();wall.hidden=true;role=null;other=null;clicks=0;emotion="neutral";show("choose");previews();$("chooseTitle").focus({preventScroll:true});}
$("chooseHim").addEventListener("click",()=>begin("him"));$("chooseHer").addEventListener("click",()=>begin("her"));
$("back").addEventListener("click",reset);yes.addEventListener("click",()=>finish(true));no.addEventListener("click",reject);$("decline").addEventListener("click",()=>finish(false));$("replay").addEventListener("click",reset);
document.addEventListener("pointermove",e=>{if(phase!=="question"||e.pointerType!=="mouse"||motion.matches)return;const rect=avatar.getBoundingClientRect();gaze={x:U.clamp((e.clientX-rect.left-rect.width/2)/32,-5,5),y:U.clamp((e.clientY-rect.top-rect.height*.42)/45,-3,3)};},{passive:true});
document.documentElement.addEventListener("pointerleave",()=>{gaze={x:0,y:0};},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&phase!=="choose"){e.preventDefault();reset();}});
window.addEventListener("resize",()=>{if(phase==="result"&&result.dataset.outcome==="yes")fillWall();render();},{passive:true});
motion.addEventListener("change",()=>{if(motion.matches)stopConfetti();refresh();});
document.addEventListener("visibilitychange",()=>{if(document.hidden){stopLoop();stopConfetti();}else refresh();});
previews();
})();
