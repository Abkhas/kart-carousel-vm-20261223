// carousel-turntables.js — the one visible mechanic: timed exit from a rotating junction.
// Prices, always in seconds and always shown: gold cut −3.0s, safe bail +4.0s,
// overshoot full turn +6.0s, red gate +7.0s and one spin.
window.CC = window.CC || {};
CC.PRICE = {gold:-3.0, safe:4.0, overshoot:6.0, red:7.0};
CC.discAngleAt = function(disc, time){ return ((disc.goldAngle + disc.speed*time) % 360 + 360) % 360; };
// Degrees the disc must still turn before the gold gate aligns with the exit lane.
CC.degreesToGold = function(disc, time){
  var a = CC.discAngleAt(disc, time);
  return disc.dir > 0 ? (360 - a) % 360 : a;
};
CC.rideTheDisc = function(kart, disc, time){
  kart.onDisc = disc; kart.discEnteredAt = time;
  kart.degreesLeft = CC.degreesToGold(disc, time);
  return kart.degreesLeft;
};
// Exit now: inside the gold window (±18°, or held open) is the cut; too early is safe.
CC.exitGoldGate = function(kart, disc, time){
  var left = CC.degreesToGold(disc, time);
  var windowDeg = 18 + (kart.goldHold ? 30 : 0);
  kart.onDisc = null; kart.goldHold = 0;
  if(left <= windowDeg || left >= 360 - 6){ kart.timeCredit -= CC.PRICE.gold; kart.boost = 1.6; return "gold"; }
  if(left > 300){ return CC.overshootFullTurn(kart); }
  kart.timeCredit -= CC.PRICE.safe; return "safe";
};
CC.bailSafeGate = function(kart){ kart.onDisc = null; kart.timeCredit -= CC.PRICE.safe; return "safe"; };
CC.overshootFullTurn = function(kart){
  kart.onDisc = null; kart.timeCredit -= CC.PRICE.overshoot; kart.overshot = 2.2; return "overshoot";
};
CC.takeRedGate = function(kart){ kart.onDisc = null; kart.timeCredit -= CC.PRICE.red; return "red"; };
