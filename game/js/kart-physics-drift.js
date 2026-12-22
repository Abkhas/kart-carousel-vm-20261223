// kart-physics-drift.js — drift with intent: lean, sparks, release boost.
window.CC = window.CC || {};
CC.stepKartPhysics = function(kart, input, dt){
  var top = 300 * kart.skill * (kart.boost > 0 ? 1.45 : 1) * (kart.slow > 0 ? 0.55 : 1);
  if(kart.spin > 0){ kart.speed = Math.max(0, kart.speed - 260*dt); }
  else if(input.gas){ kart.speed = Math.min(top, kart.speed + 190*dt); }
  else { kart.speed = Math.max(0, kart.speed - 90*dt); }
  if(input.brake) kart.speed = Math.max(0, kart.speed - 320*dt);
  kart.drifting = !!input.drift && Math.abs(input.steer) > 0 && kart.speed > 140;
  if(kart.drifting){ kart.driftCharge = Math.min(1, kart.driftCharge + dt*0.8); kart.lean = input.steer * 0.5; }
  else {
    if(kart.driftCharge > 0.45) kart.boost = Math.max(kart.boost, 0.9); // drift release boost reads
    kart.driftCharge = 0; kart.lean *= 0.8;
  }
  kart.lane += input.steer * dt * (kart.drifting ? 2.6 : 1.7);
  kart.lane = Math.max(-1, Math.min(1, kart.lane));
  kart.s += kart.speed * dt;
  kart.boost = Math.max(0, kart.boost - dt);
  kart.slow = Math.max(0, kart.slow - dt);
  kart.spin = Math.max(0, kart.spin - dt);
  kart.overshot = Math.max(0, (kart.overshot||0) - dt);
};
