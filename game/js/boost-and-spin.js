// boost-and-spin.js — boost reads instantly; every hit spins exactly once, never chained.
window.CC = window.CC || {};
CC.spinRivalExactlyOnce = function(target, byName){
  if(target.shield){ target.shield = false; return target.name+" bubble blocked "+byName; }
  if(target.spin > 0) return target.name+" already spinning — no chain spin";
  target.spin = 1.1; target.spinCount = (target.spinCount||0) + 1;
  return target.name+" SPUN ×1 by "+byName;
};
CC.fireConfettiBoost = function(kart){ kart.boost = Math.max(kart.boost, 1.6); kart.confetti = 1.2; };
CC.applyItem = function(state, kart){
  var item = kart.item; if(!item) return "";
  kart.item = null;
  var ahead = state.karts.filter(function(k){return k!==kart && k.s>kart.s;})
    .sort(function(a,b){return a.s-b.s;})[0];
  var leader = state.karts.slice().sort(function(a,b){return b.s-a.s;})[0];
  switch(item.id){
    case "ticket": return CC.holdGoldGateOpen(kart);
    case "cannon": return ahead ? CC.spinRivalExactlyOnce(ahead, kart.name) : "confetti into empty air";
    case "bubble": kart.shield = true; return kart.name+" bubble shield up";
    case "popcorn": state.slicks.push({s:kart.s-40,lane:kart.lane,by:kart.name}); return "popcorn slick dropped";
    case "balloon": kart.s += 260; CC.fireConfettiBoost(kart); return kart.name+" balloon-hops to gold side";
    case "horn": state.karts.forEach(function(k){ if(k!==kart && Math.abs(k.s-kart.s)<500) k.slow=1.2; }); return "calliope horn wobble";
    case "ribbon": kart.s += 150; return kart.name+" ribbon tow −0.8s gap";
    case "mirror": state.mirrorForRivals = kart.name; return "next disc reverses for rivals";
    case "token": kart.timeCredit += 1; return kart.name+" banks +1.0s ferris token";
    case "sugar": kart.boost = 2; kart.wobble = 2; return kart.name+" sugar rush boost";
    case "decoy": state.decoys.push({s:kart.s+300,by:kart.name}); return "ticket stub decoy planted";
    case "umbrella": kart.speed = Math.min(kart.speed,60); return kart.name+" umbrella brake — safe stop";
    case "bunting": if(leader && leader!==kart) leader.slow = 2; return "bunting snare slows leader";
    case "bell": kart.s += 520; CC.fireConfettiBoost(kart); return kart.name+" grand prize bell swap to gold exit";
  }
  return "";
};
