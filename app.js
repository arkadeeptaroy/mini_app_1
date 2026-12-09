(function appMain(){
"use strict";
const U=globalThis.LoveLoopUtils,R=globalThis.AvatarRenderer,$=id=>document.getElementById(id);
const choose=$("chooseScreen"),question=$("questionScreen"),yes=$("yes"),no=$("no"),avatar=$("avatar"),canvas=$("confetti"),answers=question.querySelector(".answer-zone");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
let phase="choose",role=null,other=null,clicks=0,emotion="neutral",confettiFrame=0;
function fitCanvas(el){const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(el.width!==w||el.height!==h){el.width=w;el.height=h;}return {w,h};}
function render(){if(phase!=="choose"&&other)R.setAvatar(avatar,other,emotion);}

function show(next){phase=next;choose.hidden=next!=="choose";question.hidden=next==="choose";}

function begin(selected){
 if(phase!=="choose")return;const target=U.otherRole(selected);if(!target)return;
 role=selected;other=target;clicks=0;emotion="neutral";question.classList.remove("accepted");answers.hidden=false;$("questionTitle").hidden=false;yes.disabled=false;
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
 function draw(now){if(phase!=="accepted"||motion.matches||document.hidden){stopConfetti();return;}if(start===null){start=now;last=now;}const elapsed=(now-start)/1000,dt=Math.min(.05,(now-last)/1000);last=now;if(elapsed>4){stopConfetti();return;}
 const {w,h}=fitCanvas(canvas);c.clearRect(0,0,w,h);c.globalAlpha=Math.min(1,Math.max(0,(4-elapsed)*2));const scale=Math.min(window.devicePixelRatio||1,2);
 dots.forEach(p=>{p.x+=p.dx*dt;p.y+=p.v*dt;p.a+=dt*3;c.save();c.translate(p.x*w,p.y*h);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(0,0,p.s*scale,p.s*1.45*scale);c.restore();});c.globalAlpha=1;confettiFrame=requestAnimationFrame(draw);}
 confettiFrame=requestAnimationFrame(draw);
}
function finishYes(){
 if(phase!=="question")return;
 emotion="happy";
 question.classList.remove("takeover");
 question.classList.add("accepted");
 yes.disabled=true;answers.hidden=true;
 $("questionTitle").hidden=true;
 $("dialogue").textContent="I knew it!";
 show("accepted");
 render();
 $("back").focus({preventScroll:true});
 confetti();
}
function reset(){
 stopConfetti();role=null;other=null;clicks=0;emotion="neutral";
 question.classList.remove("accepted");answers.hidden=false;$("questionTitle").hidden=false;yes.disabled=false;
 applyButtons(0);show("choose");$("chooseTitle").focus({preventScroll:true});
}
$("chooseHim").addEventListener("click",()=>begin("him"));$("chooseHer").addEventListener("click",()=>begin("her"));
$("back").addEventListener("click",reset);yes.addEventListener("click",finishYes);no.addEventListener("click",reject);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&phase!=="choose"){e.preventDefault();reset();}});

motion.addEventListener("change",()=>{if(motion.matches)stopConfetti();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopConfetti();});
})();
