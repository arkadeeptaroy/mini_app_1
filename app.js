(function appMain(){
"use strict";
const U=globalThis.LoveLoopUtils,R=globalThis.AvatarRenderer,$=id=>document.getElementById(id);
const choose=$("chooseScreen"),question=$("questionScreen"),result=$("resultScreen"),yes=$("yes"),no=$("no"),avatar=$("avatar"),resultAvatar=$("resultAvatar"),canvas=$("confetti"),wall=$("yesWall");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
let phase="choose",role=null,other=null,clicks=0,emotion="neutral",confettiFrame=0;
function fitCanvas(el){const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(el.width!==w||el.height!==h){el.width=w;el.height=h;}return {w,h};}
function render(){if(phase!=="choose"&&other)R.setAvatar(phase==="question"?avatar:resultAvatar,other,emotion);}
function show(next){phase=next;choose.hidden=next!=="choose";question.hidden=next!=="question";result.hidden=next!=="result";}
function begin(selected){
 if(phase!=="choose")return;const target=U.otherRole(selected);if(!target)return;
 role=selected;other=target;clicks=0;emotion="neutral";
 $("avatarStage").dataset.role=other;$("dialogue").textContent=U.reactionAt(0,other).line;
 applyButtons(0);
 show("question");$("questionTitle").focus({preventScroll:true});render();
}
function applyButtons(count){
 const s=U.buttonState(count);
 question.classList.toggle("takeover",s.takeover);
 yes.style.setProperty("--yes-width",s.yesWidth+"px");
 yes.style.setProperty("--yes-size",s.yesFont+"rem");
 no.style.setProperty("--no-scale",String(s.noScale));
 no.style.setProperty("--no-opacity",String(s.noScale===0?0:Math.max(.35,s.noScale)));
 no.hidden=!s.noVisible;
 if(s.takeover&&phase==="question")yes.focus({preventScroll:true});
}
function reject(){
 if(phase!=="question"||!U.buttonState(clicks).noVisible)return;
 clicks++;
 const next=U.reactionAt(clicks,other);emotion=next.id;
 $("dialogue").textContent=next.line;
 applyButtons(clicks);
 render();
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
function finishYes(){
 if(phase!=="question")return;
 emotion="happy";
 question.classList.remove("takeover");
 $("resultTitle").textContent="YES!";
 $("resultLine").textContent="I knew it!";
 show("result");wall.hidden=false;fillWall();$("resultTitle").focus({preventScroll:true});render();confetti();
}
function reset(){stopConfetti();wall.replaceChildren();wall.hidden=true;role=null;other=null;clicks=0;emotion="neutral";applyButtons(0);show("choose");$("chooseTitle").focus({preventScroll:true});}
$("chooseHim").addEventListener("click",()=>begin("him"));$("chooseHer").addEventListener("click",()=>begin("her"));
$("back").addEventListener("click",reset);yes.addEventListener("click",finishYes);no.addEventListener("click",reject);$("replay").addEventListener("click",reset);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&phase!=="choose"){e.preventDefault();reset();}});
window.addEventListener("resize",()=>{if(phase==="result")fillWall();},{passive:true});
motion.addEventListener("change",()=>{if(motion.matches)stopConfetti();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopConfetti();});
})();
