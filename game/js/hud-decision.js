// hud-decision.js — five text blocks only: banner, position/lap, held item, angle dial, minimap.
window.CC = window.CC || {};
CC.drawDecisionBanner = function(g,degrees){
  g.fillStyle="rgba(20,8,40,0.92)"; CC.rr(g,172,64,680,92,16); g.fill();
  g.strokeStyle="#ffb52e"; g.lineWidth=4; g.stroke();
  CC.text(g,"RIDE "+Math.round(degrees)+"° MORE — GOLD CUT −3.0s",512,106,42,"#ffd23e");
  CC.text(g,"OVERSHOOT = FULL TURN +6.0s · MARLA P1 ESCAPES",512,140,24,"#ffffff");
};
CC.drawHud = function(g,state){
  var p=state.karts[0], pos=CC.positionOf(state,p);
  g.fillStyle="rgba(20,8,40,0.88)"; CC.rr(g,10,8,252,50,12); g.fill();
  CC.text(g,pos+"nd/12 · LAP "+Math.min(3,p.lap)+"/3",136,42,24,"#fff");
  CC.text(g,"CAROUSEL CUTOFF GP",412,42,25,"#ffd23e");
  var item=p.item||CC.ITEMS[1];
  g.fillStyle="rgba(20,8,40,0.88)"; CC.rr(g,566,8,448,50,12); g.fill();
  CC.text(g,item.icon,600,46,36,"#fff");
  CC.text(g,item.name+" → MARLA P1 −1.4s",806,41,20,"#ffd23e");
  // exit-angle dial repeating the banner number
  var deg=p.onDisc?CC.degreesToGold(p.onDisc,state.time):90;
  g.fillStyle="rgba(20,8,40,0.85)"; g.beginPath(); g.arc(76,556,62,0,7); g.fill();
  g.strokeStyle="#ffb52e"; g.lineWidth=5; g.stroke();
  g.strokeStyle="#ffd23e"; g.lineWidth=10; g.beginPath(); g.arc(76,556,46,-Math.PI/2,-Math.PI/2+deg*Math.PI/180); g.stroke();
  CC.text(g,Math.round(deg)+"°",76,552,30,"#fff"); CC.text(g,"TO GOLD",76,580,15,"#ffd23e");
  // minimap with 12 racer dots + speed
  g.fillStyle="rgba(20,8,40,0.82)"; CC.rr(g,852,470,160,128,12); g.fill();
  g.strokeStyle="#fff"; g.lineWidth=5; g.beginPath(); g.ellipse(932,526,58,38,0,0,7); g.stroke();
  state.karts.forEach(function(k,i){ var a=k.s/state.trackLength*Math.PI*2;
    g.fillStyle=CC.DRIVERS[i].color; g.beginPath(); g.arc(932+Math.cos(a)*58,526+Math.sin(a)*38,i===0?7:5,0,7); g.fill(); });
  CC.text(g,Math.round(p.speed*0.36)+" km/h",932,592,19,"#fff");
  CC.text(g,"18 circuits · 54 turntables · 12 karts · 14 items · 5 cups",512,628,22,"#ffe9b8");
};
CC.positionOf = function(state,kart){
  return 1+state.karts.filter(function(k){return k.s>kart.s;}).length;
};
