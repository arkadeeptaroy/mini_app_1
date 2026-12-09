'use strict';
(function(root){
 const FRAMES=Object.freeze({"surprised":0,"skeptical":1,"pout":2,"flustered":3,"sad":4,"grumpy":5,"pleading":6,"teary":7,"happy":8});
 function assetFor(role,state){
  if(!["him","her"].includes(role))throw new RangeError("Unknown character");
  const index=Object.prototype.hasOwnProperty.call(FRAMES,state)?FRAMES[state]:null;
  return {src:"assets/"+role+(index===null?".webp":"-expressions.webp")+"?v=raster-white-6",sprite:index!==null,index,col:index===null?0:index%3,row:index===null?0:Math.floor(index/3)};
 }
 function setAvatar(el,role,state){
  const f=assetFor(role,state),img=el.querySelector("img");
  el.dataset.emotion=state;el.dataset.sprite=String(f.sprite);
  el.style.setProperty("--sprite-x",(-f.col*100/3)+"%");
  el.style.setProperty("--sprite-y",(-f.row*100/3)+"%");
  if(img.getAttribute("src")!==f.src)img.setAttribute("src",f.src);
 }
 const api={assetFor,setAvatar,expressions:["neutral",...Object.keys(FRAMES)]};
 if(typeof module==="object"&&module.exports)module.exports=api;else root.AvatarRenderer=api;
})(globalThis);
