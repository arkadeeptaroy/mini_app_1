'use strict';
(function(root){const utils=(()=> {
  function clamp(value,min,max){return Math.min(Math.max(value,min),max);}
  function bounds(viewport,width,height,gap=12){
    const {x=0,y=0,w,h}=viewport;
    const maxX=x+Math.max(0,w-width),maxY=y+Math.max(0,h-height);
    const minX=Math.min(x+gap,maxX),minY=Math.min(y+gap,maxY);
    return {minX,maxX:Math.max(minX,maxX-gap),minY,maxY:Math.max(minY,maxY-gap)};
  }
  function randomPosition(viewport,width,height,random=Math.random){
    const b=bounds(viewport,width,height);
    return {x:b.minX+random()*(b.maxX-b.minX),y:b.minY+random()*(b.maxY-b.minY)};
  }
  function clampPosition(pos,viewport,width,height){
    const b=bounds(viewport,width,height);
    return {x:clamp(pos.x,b.minX,b.maxX),y:clamp(pos.y,b.minY,b.maxY)};
  }
  function buttonSizes(clicks){
    const n=Math.max(0,Math.floor(clicks));
    return {yes:Math.min(2.45,1.1+0.16*n),no:Math.max(.82,.95-.025*n),dodge:n>=5&&n<10};
  }
  const REACTIONS=[{"id":"neutral","him":"Hey. I've got a question for you.","her":"Hey, can I ask you something?"},{"id":"surprised","him":"Wait… really?","her":"Oh! I wasn't expecting that."},{"id":"skeptical","him":"Hmm. Are you sure about that?","her":"Hmm… is that your final answer?"},{"id":"pout","him":"Not even a tiny bit?","her":"Not even a little bit?"},{"id":"flustered","him":"Okay, now I'm a little nervous.","her":"Oh dear, now I'm blushing."},{"id":"sad","him":"Aww. I was hoping for a yes.","her":"Aww. That made me a little sad."},{"id":"grumpy","him":"Well, this is going brilliantly.","her":"Hmph. You're making this difficult."},{"id":"pleading","him":"One more chance?","her":"Pretty please? Just one more chance?"},{"id":"teary","him":"I'm being very dramatic now.","her":"Look at these big watery eyes!"},{"id":"sideeye","him":"I see what you're doing.","her":"You're enjoying this, aren't you?"},{"id":"hopeful","him":"How about now?","her":"Maybe now?"},{"id":"amused","him":"Alright, you got me laughing.","her":"Okay, this is actually funny."}];
  function otherRole(role){return role==="him"?"her":role==="her"?"him":null;}
  function reactionAt(clicks,role){const n=Math.max(0,Math.floor(Number(clicks)||0));const i=n===0?0:1+(n-1)%(REACTIONS.length-1);const r=REACTIONS[i];return {id:r.id,line:r[role]||r.him};}
  return {clamp,bounds,randomPosition,clampPosition,buttonSizes,otherRole,reactionAt,REACTIONS};
})();if(typeof module==='object'&&module.exports)module.exports=utils;else root.LoveLoopUtils=utils;})(globalThis);
