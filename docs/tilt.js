'use strict'
// Gravity in the device's native coordinate system, expressed as the direction
// of world-up. Keep all three axes so we can reject a roll of the phone.
const Tilt=(()=>{
 const rad=Math.PI/180
 const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0)
 const unit=v=>v.map(x=>x/Math.hypot(...v))
 function vector(beta,gamma){
  const b=beta*rad,g=gamma*rad
  return [-Math.cos(b)*Math.sin(g),Math.sin(b),Math.cos(b)*Math.cos(g)]
 }
 function side(angle){
  return ((angle%360)+360)%360
 }
 function standard(angle){
  const a=side(angle)*rad
  return {center:[Math.sin(a),Math.cos(a),0],up:[0,0,1],limit:32,auto:true}
 }
 function learn(center,sample){
  const c=unit(center),v=unit(sample),projection=dot(c,v)
  const distance=Math.acos(Math.min(1,Math.max(-1,projection)))/rad
  if(distance<22||distance>105)return {distance}
  const up=unit(v.map((x,i)=>x-projection*c[i]))
  return {distance,profile:{center:c,up,limit:Math.max(19,Math.min(36,distance*.72))}}
 }
 function measure(profile,v){
  const forward=dot(v,profile.center),vertical=dot(v,profile.up)
  // The sign of the long edge depends on which way the phone was rotated.
  const pitch=Math.atan2(vertical,profile.auto?Math.abs(forward):forward)/rad
  const roll=Math.acos(Math.min(1,Math.hypot(forward,vertical)))/rad
  const lateral=roll>28||Math.abs(pitch)>110
  const centered=!lateral&&Math.abs(pitch)<Math.min(14,profile.limit*.55)&&roll<20
  const sign=lateral||Math.abs(pitch)<profile.limit?0:Math.sign(pitch)
  return {pitch,roll,lateral,centered,sign}
 }
 function smooth(prev,next){
  return prev&&dot(prev,next)>.15 ? unit(next.map((n,i)=>.6*n+.4*prev[i])) : next
 }
 return {side,standard,learn,measure,vector,smooth}
})()
