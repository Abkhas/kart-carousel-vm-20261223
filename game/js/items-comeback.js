// items-comeback.js — 14 original fairground items; strength scales with position.
window.CC = window.CC || {};
CC.ITEMS = [
 {id:"ticket",  name:"GOLDEN TICKET",    icon:"🎟", power:3, blurb:"holds your gold gate open +2s"},
 {id:"cannon",  name:"CONFETTI CANNON",  icon:"🎉", power:3, blurb:"spins the kart ahead exactly once"},
 {id:"bubble",  name:"SOAP-BUBBLE SHIELD",icon:"🫧",power:1, blurb:"blocks one hit"},
 {id:"popcorn", name:"POPCORN SLICK",    icon:"🍿", power:2, blurb:"dropped slick spins a follower once"},
 {id:"balloon", name:"BALLOON LIFT",     icon:"🎈", power:3, blurb:"hop the disc rim to the gold side"},
 {id:"horn",    name:"CALLIOPE HORN",    icon:"📯", power:2, blurb:"rivals in earshot wobble off line"},
 {id:"ribbon",  name:"RIBBON TOW",       icon:"🎀", power:2, blurb:"tow toward kart ahead, −0.8s gap"},
 {id:"mirror",  name:"MIRROR MAZE CARD", icon:"🪞", power:3, blurb:"next disc reverses for rivals only"},
 {id:"token",   name:"FERRIS TOKEN",     icon:"🪙", power:2, blurb:"bank +1.0s time credit"},
 {id:"sugar",   name:"SUGAR RUSH",       icon:"🍭", power:2, blurb:"boost with wobbly steering"},
 {id:"decoy",   name:"TICKET STUB DECOY",icon:"🧾", power:2, blurb:"fake gold gate traps a follower"},
 {id:"umbrella",name:"UMBRELLA BRAKE",   icon:"☂",  power:1, blurb:"instant safe stop on the disc"},
 {id:"bunting", name:"BUNTING SNARE",    icon:"🚩", power:3, blurb:"slows the leader"},
 {id:"bell",    name:"GRAND PRIZE BELL", icon:"🔔", power:4, blurb:"P9–P12 only: swap to next gold exit"}
];
// Comeback draw: leaders get weak items, P9-P12 can draw the bell.
CC.drawComebackItem = function(position, rng){
  var pool = CC.ITEMS.filter(function(it){
    if(it.id==="bell") return position>=9;
    if(position<=2) return it.power<=1;
    if(position<=5) return it.power<=2;
    return true;
  });
  return pool[Math.floor(rng()*pool.length)];
};
CC.holdGoldGateOpen = function(kart){ kart.goldHold = 2; return "gold gate held open +2s for "+kart.name; };
