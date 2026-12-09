(function main(){
"use strict";
const U=globalThis.LoveLoopUtils;
const $=id=>document.getElementById(id);
const card=$("mainCard"),area=$("buttonsArea"),yes=$("btnYes"),no=$("btnNo"),decline=$("decline"),question=$("question"),subtitle=$("subtitle"),img=$("mainImg"),bb=$("bubuBubble"),dd=$("duduBubble"),dialog=$("celebration"),resultImg=$("resultImg"),resultTitle=$("resultTitle"),resultSubtitle=$("resultSubtitle"),replay=$("replay"),canvas=$("confetti");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
const fine=window.matchMedia("(hover: hover) and (pointer: fine)");
let clicks=0,finished=false,chaos=false,lastJump=-Infinity,frame=0,confettiFrame=0;
const timers=new Set(),bubbleTimers=new Map(),effects=new Set();let animTimer=0;
const messages=["Are You Sure?","Really Though?","Pretty Please?","Think Again…","Another Chance?","Come On…","One More Time?","Last Chance!"];
const reactions=["Nooo…","Not Again!","Oh No…","I'm Watching","Bubu Nooo","Please!"];
const questions=["Do You Love Me?","Still No? Really?","Are You Absolutely Sure?","Like, 100% Sure?","One More Chance?","Last Chance To Reconsider."];
function later(fn,delay){const id=setTimeout(()=>{timers.delete(id);fn();},delay);timers.add(id);return id;}
function cancel(id){if(id){clearTimeout(id);timers.delete(id);}}
function cleanFeedback(){timers.forEach(clearTimeout);timers.clear();bubbleTimers.clear();animTimer=0;effects.forEach(node=>node.remove());effects.clear();[bb,dd].forEach(b=>{b.classList.remove("show");b.textContent="";});img.classList.remove("sad","cry");}
function bubble(el,text){cancel(bubbleTimers.get(el));el.textContent=text;el.classList.add("show");bubbleTimers.set(el,later(()=>{el.classList.remove("show");bubbleTimers.delete(el);},1900));}
function animateSad(){cancel(animTimer);img.classList.remove("sad","cry");if(motion.matches)return;void img.offsetWidth;img.classList.add("sad");animTimer=later(()=>{img.classList.remove("sad");animTimer=0;},520);}
function viewport(){const v=window.visualViewport;return v?{x:v.offsetLeft,y:v.offsetTop,w:v.width,h:v.height}:{x:0,y:0,w:document.documentElement.clientWidth,h:document.documentElement.clientHeight};}
function setPos(p){no.style.left=p.x+"px";no.style.top=p.y+"px";}
function stopDodge(){chaos=false;no.classList.remove("chaos");no.style.removeProperty("left");no.style.removeProperty("top");if(no.parentNode!==area)area.append(no);}
function jumpNo(){if(!chaos||finished||motion.matches||!fine.matches)return;const rect=no.getBoundingClientRect();setPos(U.randomPosition(viewport(),rect.width,rect.height));lastJump=performance.now();}
function startDodge(){if(chaos||motion.matches||!fine.matches)return;const rect=no.getBoundingClientRect();document.body.append(no);no.classList.add("chaos");chaos=true;setPos(U.clampPosition({x:rect.left,y:rect.top},viewport(),no.offsetWidth,no.offsetHeight));jumpNo();}
function floatMessage(text,x,y){if(motion.matches)return;const f=document.createElement("div");f.className="float-msg";f.setAttribute("aria-hidden","true");f.textContent=text;document.body.append(f);effects.add(f);const v=viewport(),rect=f.getBoundingClientRect();const p=U.clampPosition({x:x-rect.width/2,y:y-rect.height-5},v,rect.width,rect.height);f.style.left=p.x+"px";f.style.top=p.y+"px";later(()=>{f.remove();effects.delete(f);},2100);}
function clickNo(){
  if(finished)return;
  clicks++;
  const rect=no.getBoundingClientRect(),message=messages[(clicks-1)%messages.length];
  floatMessage(message,rect.left+rect.width/2,rect.top);
  animateSad();
  bubble(clicks%2?bb:dd,clicks%2?message:reactions[(clicks-1)%reactions.length]);
  question.textContent=questions[Math.min(clicks,questions.length-1)];
  subtitle.textContent=clicks>=10?"Your choice is yours.":clicks>=6?"The No Button Is Still Here!":clicks>=4?"The Yes Button Keeps Growing…":"Be Honest, I Can Take It";
  const sizes=U.buttonSizes(clicks);
  yes.style.setProperty("--yes-size",sizes.yes+"rem");no.style.setProperty("--no-size",sizes.no+"rem");
  if(clicks>=10){stopDodge();finish(false);return;}
  if(sizes.dodge&&fine.matches&&!motion.matches){if(!chaos)startDodge();else jumpNo();}
}
function pointerMove(e){
  if(!chaos||finished||motion.matches||!fine.matches||e.pointerType!=="mouse"||document.activeElement===no||performance.now()-lastJump<250||frame)return;
  const x=e.clientX,y=e.clientY;
  frame=requestAnimationFrame(()=>{frame=0;if(!chaos||finished)return;const r=no.getBoundingClientRect();if(Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)<70)jumpNo();});
}
function viewportChanged(){
  if(chaos){const r=no.getBoundingClientRect();setPos(U.clampPosition({x:r.left,y:r.top},viewport(),r.width,r.height));}
}
function stopConfetti(){if(confettiFrame)cancelAnimationFrame(confettiFrame);confettiFrame=0;canvas.hidden=true;const c=canvas.getContext("2d");if(c)c.clearRect(0,0,canvas.width,canvas.height);}
function celebrate(){
  stopConfetti();if(motion.matches||document.hidden)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  canvas.hidden=false;
  let width=0,height=0,dpr=0;
  const colors=["#52c480","#a8e6be","#f06b6b","#f5a8a8","#d99b66","#e8c37d","#88ccff","#ffffff"];
  function size(){const r=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,2);if(r.width!==width||r.height!==height||ratio!==dpr){width=r.width;height=r.height;dpr=ratio;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}}
  size();
  const particles=Array.from({length:width<500?68:100},()=>({x:Math.random(),y:-10-Math.random()*height*.5,v:100+Math.random()*190,w:5+Math.random()*7,h:8+Math.random()*9,a:Math.random()*6.28,spin:(Math.random()-.5)*5,color:colors[Math.floor(Math.random()*colors.length)],drift:(Math.random()-.5)*45}));
  let start=null,previous=null;
  function draw(t){if(!finished||motion.matches||document.hidden){stopConfetti();return;}if(start===null){start=t;previous=t;}const elapsed=(t-start)/1000,dt=Math.min(.05,(t-previous)/1000);previous=t;if(elapsed>4.2){stopConfetti();return;}size();ctx.clearRect(0,0,width,height);ctx.globalAlpha=Math.min(1,Math.max(0,(4.2-elapsed)*2));particles.forEach(p=>{p.y+=p.v*dt;p.x+=p.drift*dt/Math.max(1,width);p.a+=p.spin*dt;ctx.save();ctx.translate(p.x*width,p.y);ctx.rotate(p.a);ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});ctx.globalAlpha=1;confettiFrame=requestAnimationFrame(draw);}
  confettiFrame=requestAnimationFrame(draw);
}
function finish(accepted){
  if(finished)return;finished=true;
  if(frame)cancelAnimationFrame(frame);frame=0;stopDodge();cleanFeedback();
  yes.disabled=true;no.disabled=true;decline.disabled=true;card.inert=true;
  resultTitle.textContent=accepted?"I Knew It.":"That's Okay.";
  resultSubtitle.textContent=accepted?"Some Things Were Always Going To Be This Way.":"Thank You For Being Honest.";
  resultImg.classList.toggle("celebrate",accepted&&!motion.matches);
  dialog.hidden=false;dialog.classList.add("active");replay.focus({preventScroll:true});
  if(accepted)celebrate();
}
function reset(){
  stopConfetti();cleanFeedback();if(frame)cancelAnimationFrame(frame);frame=0;stopDodge();
  clicks=0;finished=false;lastJump=-Infinity;
  dialog.classList.remove("active");dialog.hidden=true;resultImg.classList.remove("celebrate");
  question.textContent="Do You Love Me?";subtitle.textContent="Be Honest, I Can Take It";
  yes.style.removeProperty("--yes-size");no.style.removeProperty("--no-size");
  card.inert=false;yes.disabled=false;no.disabled=false;decline.disabled=false;yes.focus({preventScroll:true});
}
yes.addEventListener("click",()=>finish(true));no.addEventListener("click",clickNo);decline.addEventListener("click",()=>finish(false));replay.addEventListener("click",reset);
no.addEventListener("focus",()=>{if(chaos)stopDodge();});
document.addEventListener("pointermove",pointerMove,{passive:true});
document.addEventListener("keydown",e=>{if(finished&&e.key==="Escape"){e.preventDefault();reset();}else if(finished&&e.key==="Tab"){e.preventDefault();replay.focus();}});
window.addEventListener("resize",viewportChanged,{passive:true});
window.visualViewport?.addEventListener("resize",viewportChanged,{passive:true});
window.visualViewport?.addEventListener("scroll",viewportChanged,{passive:true});
function preferencesChanged(){if(motion.matches||!fine.matches)stopDodge();if(motion.matches){stopConfetti();cleanFeedback();resultImg.classList.remove("celebrate");}}
motion.addEventListener("change",preferencesChanged);fine.addEventListener("change",preferencesChanged);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopConfetti();});
})();
