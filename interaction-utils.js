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
  function characterEmotions(clicks){
 const n=Math.max(0,Math.floor(clicks));
 if(n===0)return ["neutral","neutral"];
 if(n===1)return ["surprised","pleading"];
 if(n===2)return ["pleading","surprised"];
 if(n===3)return ["sad","pleading"];
 if(n===4)return ["pleading","sad"];
 if(n>=7)return ["sad","sad"];
 return n%2?["sad","pleading"]:["pleading","sad"];
}
  return {clamp,bounds,randomPosition,clampPosition,buttonSizes,characterEmotions};
})();if(typeof module==='object'&&module.exports)module.exports=utils;else root.LoveLoopUtils=utils;})(globalThis);
