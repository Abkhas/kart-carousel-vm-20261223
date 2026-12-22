// race-flow.js — grid → 3 laps through 3 turntables → finish you can cross first → results.
window.CC = window.CC || {};
CC.sampleTrack = function(circuit){
  var pts=circuit.points, out=[], n=pts.length;
  for(var i=0;i<n;i++) for(var t=0;t<24;t++){
    var u=t/24, p0=pts[(i+n-1)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
    function cr(a,b,c,d){ return 0.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u); }
    out.push({x:cr(p0[0],p1[0],p2[0],p3[0]), y:cr(p0[1],p1[1],p2[1],p3[1])});
  }
  var len=0; out.forEach(function(p,i){ var q=out[(i+1)%out.length]; p.s=len; len+=Math.hypot(q.x-p.x,q.y-p.y); });
  return {points:out,length:len};
};
CC.pointAt = function(state,s,lane){
  var pts=state.track.points, L=state.track.length;
  s=((s%L)+L)%L;
  var lo=0,hi=pts.length-1;
  while(lo<hi){ var mid=(lo+hi)>>1; if(pts[mid].s<=s) lo=mid+1; else hi=mid; }
  var a=pts[(lo+pts.length-1)%pts.length], b=pts[lo%pts.length];
  var seg=(b.s-a.s+L)%L||1, f=Math.min(1,((s-a.s+L)%L)/seg);
  var x=a.x+(b.x-a.x)*f, y=a.y+(b.y-a.y)*f;
  var dx=b.x-a.x, dy=b.y-a.y, m=Math.hypot(dx,dy)||1;
  return {x:x-dy/m*lane*95, y:y+dx/m*lane*95, angle:Math.atan2(dy,dx)};
};
CC.newRace = function(circuitIndex){
  var circuit=CC.CIRCUITS[circuitIndex%CC.CIRCUITS.length];
  var track=CC.sampleTrack(circuit);
  var state={circuit:circuit,track:track,trackLength:track.length,time:0,phase:"grid",countdown:3,
    slicks:[],decoys:[],message:"",mirrorForRivals:null,finished:[]};
  state.karts=CC.DRIVERS.map(function(d,i){
    return {name:d.name,style:d.style,skill:d.skill,seed:i*7+3,s:-Math.floor(i/2)*85-40,lane:i%2?0.45:-0.45,
      speed:0,lap:1,item:null,boost:0,slow:0,spin:0,driftCharge:0,lean:0,timeCredit:0,
      onDisc:null,goldHold:0,shield:false,nextItemAt:8+i,lastDisc:-1,finishTime:0,confetti:0};
  });
  state.boxes=[]; for(var b=0;b<24;b++) state.boxes.push({s:track.length*(b+0.5)/24,lane:(b%4-1.5)/2,taken:0});
  return state;
};
CC.updateRace = function(state,input,dt){
  state.time+=dt;
  if(state.phase==="grid"){ state.countdown-=dt; if(state.countdown<=0) state.phase="race"; return; }
  if(state.phase!=="race") return;
  state.karts.forEach(function(kart,i){
    var inp=i===0?input:CC.aiInput(state,kart,dt);
    if(i===0 && kart.onDisc){
      if(input.exit) state.message="GOLD GATE "+CC.exitGoldGate(kart,kart.onDisc,state.time)+" −3.0s";
      else if(input.bail) state.message="SAFE GATE bail +4.0s";
      else if(CC.degreesToGold(kart.onDisc,state.time)>330 && state.time-kart.discEnteredAt>2)
        state.message="OVERSHOT! FULL TURN +6.0s";
    }
    CC.stepKartPhysics(kart,inp,dt);
    var lapS=((kart.s%state.trackLength)+state.trackLength)%state.trackLength;
    kart.lap=1+Math.floor(Math.max(0,kart.s)/state.trackLength);
    // entering a turntable zone: ride the disc until you choose an exit
    state.circuit.discs.forEach(function(disc,di){
      var ds=disc.at*state.trackLength;
      if(Math.abs(lapS-ds)<60 && kart.lastDisc!==di+Math.floor(Math.max(0,kart.s)/state.trackLength)*10){
        kart.lastDisc=di+Math.floor(Math.max(0,kart.s)/state.trackLength)*10;
        CC.rideTheDisc(kart,disc,state.time);
        if(i===0) state.message="ON THE DISC — E gold −3.0s · Q safe +4.0s · overshoot +6.0s";
      }
    });
    state.boxes.forEach(function(box){
      if(box.taken<state.time && Math.abs(lapS-box.s)<55 && Math.abs(kart.lane-box.lane)<0.6 && !kart.item){
        box.taken=state.time+9;
        kart.item=CC.drawComebackItem(CC.positionOf(state,kart),Math.random);
        if(i===0) state.message="ITEM: "+kart.item.name+" — "+kart.item.blurb;
      }
    });
    state.slicks.forEach(function(sl){ if(!sl.used && Math.abs(lapS-sl.s)<40 && sl.by!==kart.name){
      sl.used=true; CC.spinRivalExactlyOnce(kart,sl.by); } });
    if(kart.finishTime) kart.speed=Math.max(0,kart.speed-200*dt);
    if(kart.s>=state.trackLength*3 && !kart.finishTime){
      kart.finishTime=state.time-kart.timeCredit; state.finished.push(kart);
      if(i===0) state.phase="finish";
    }
  });
  if(state.finished.length>=12) state.phase="finish";
};
