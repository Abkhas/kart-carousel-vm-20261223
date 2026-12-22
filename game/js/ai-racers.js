// ai-racers.js — rival personalities you can see on the discs: greedy rides, safe bails, shaky overshoots.
window.CC = window.CC || {};
CC.aiInput = function(state, kart, dt){
  var input = {gas:true, brake:false, steer:Math.sin(state.time*0.7+kart.seed)*0.6, drift:false};
  if(Math.abs(input.steer) > 0.55 && kart.speed > 200) input.drift = true;
  if(kart.onDisc){
    var left = CC.degreesToGold(kart.onDisc, state.time);
    if(kart.style === "safe" && left > 120) CC.bailSafeGate(kart);
    else if(kart.style === "greedy" && left <= 16) CC.exitGoldGate(kart, kart.onDisc, state.time);
    else if(kart.style === "shaky" && left <= 4 && kart.seed % 3 === 0) CC.overshootFullTurn(kart);
    else if(left <= 10) CC.exitGoldGate(kart, kart.onDisc, state.time);
  }
  if(kart.item && state.time > kart.nextItemAt){ CC.applyItem(state, kart); kart.nextItemAt = state.time + 6 + kart.seed % 5; }
  return input;
};
