// main.js — input, live race view, and staged screenshot scenes drawn by the game's own code.
window.CC = window.CC || {};
var canvas=document.getElementById("game"), g=canvas.getContext("2d");
var circuitIndex=0, state=CC.newRace(0);
var keys={};
addEventListener("keydown",function(e){ keys[e.key.toLowerCase()]=true; CC.audio.start();
  if(e.key==="Enter"&&state.phase!=="race") state=CC.newRace(circuitIndex);
  if(e.key.toLowerCase()==="c"){ circuitIndex=(circuitIndex+1)%18; state=CC.newRace(circuitIndex); }
  if(e.key===" "){ e.preventDefault(); var m=CC.applyItem(state,state.karts[0]); if(m) state.message=m; }
});
addEventListener("keyup",function(e){ keys[e.key.toLowerCase()]=false; });
function playerInput(){ return {
  gas:!!(keys["arrowup"]||keys["w"]), brake:!!(keys["arrowdown"]||keys["s"]),
  steer:(keys["arrowright"]||keys["d"]?1:0)-(keys["arrowleft"]||keys["a"]?1:0),
  drift:!!keys["shift"], exit:!!keys["e"], bail:!!keys["q"] }; }

// Live view: camera follows the hero; track, discs, gates, item rows and all 12 karts in world space.
function drawLive(){
  var circuit=state.circuit, hero=state.karts[0], hp=CC.pointAt(state,hero.s,hero.lane);
  CC.drawSkyAndGround(g,circuit,state.time);
  g.save(); g.translate(512,360); g.scale(0.52,0.52); g.translate(-hp.x,-hp.y);
  var pts=state.track.points;
  function strokeTrack(width,color,dash){ g.strokeStyle=color; g.lineWidth=width; g.setLineDash(dash||[]);
    g.beginPath(); pts.forEach(function(p,i){ i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y); }); g.closePath(); g.stroke(); g.setLineDash([]); }
  strokeTrack(300,"#ffffff"); strokeTrack(272,"#e8262d",[46,46]); strokeTrack(240,"#4a4a5e");
  strokeTrack(6,"#ffd23e",[30,34]);
  circuit.discs.forEach(function(disc){ var p=CC.pointAt(state,disc.at*state.trackLength,0);
    CC.drawCarouselDisc(g,p.x,p.y,215,CC.discAngleAt(disc,state.time),state.time); });
  state.boxes.forEach(function(box){ if(box.taken>state.time) return;
    var p=CC.pointAt(state,box.s,box.lane);
    g.fillStyle="#fff3d6"; CC.rr(g,p.x-34,p.y-34,68,68,12); g.fill();
    g.strokeStyle="#ffb52e"; g.lineWidth=6; g.stroke(); CC.text(g,"?",p.x,p.y+16,44,"#e8262d"); });
  var order=state.karts.map(function(k,i){return i;}).sort(function(a,b){return state.karts[a].s-state.karts[b].s;});
  order.forEach(function(i){ var k=state.karts[i], p=CC.pointAt(state,k.s,k.lane);
    CC.drawKart(g,p.x,p.y,i===0?150:118,CC.DRIVERS[i],{angle:p.angle,time:state.time,
      boost:k.boost>0,drift:k.drifting,shield:k.shield,handUp:!!k.onDisc,
      spin:k.spin>0?state.time*9:0,starRing:k.spin>0,number:String(i+1),
      tag:k.name+" P"+CC.positionOf(state,k)}); });
  g.restore();
  CC.drawBoothsAndCrowd(g,state.time);
  if(hero.onDisc) CC.drawDecisionBanner(g,CC.degreesToGold(hero.onDisc,state.time));
  CC.drawHud(g,state);
  if(state.phase==="grid"){ CC.text(g,state.circuit.name.toUpperCase()+" — GRID · 12 KARTS",512,300,46,"#ffd23e");
    CC.text(g,""+Math.max(1,Math.ceil(state.countdown)),512,380,90,"#ffffff");
    CC.text(g,"Arrows drive · Shift drift · Space item · E exit gold · Q bail safe",512,440,24,"#fff"); }
  if(state.message) CC.text(g,state.message,512,150,24,"#7df9ff");
  if(state.phase==="finish") drawResults();
}
function drawResults(){
  g.fillStyle="rgba(20,8,40,0.9)"; CC.rr(g,262,120,500,400,18); g.fill();
  g.strokeStyle="#ffb52e"; g.lineWidth=4; g.stroke();
  CC.text(g,"FINISH — RESULTS",512,168,38,"#ffd23e");
  state.karts.slice().sort(function(a,b){return (a.finishTime||999)-(b.finishTime||999);})
    .slice(0,8).forEach(function(k,i){ CC.text(g,(i+1)+". "+k.name+"  "+(k.finishTime?k.finishTime.toFixed(1)+"s":"racing…"),512,216+i*36,26,i===0?"#7df9ff":"#fff"); });
  CC.text(g,"Enter: race again · C: next of 18 circuits",512,500,20,"#ffd9ec");
}

// Staged scenes for screenshots: same draw functions, fixed race moment (mid-race ~40%).
function stagedBase(){ CC.drawSkyAndGround(g,CC.CIRCUITS[0],2.4); }
function drawCover(){
  stagedBase();
  // track apron + kerbs under the disc
  g.fillStyle="#4a4a5e"; g.beginPath(); g.ellipse(512,392,520,268,0,0,7); g.fill();
  g.strokeStyle="#e8262d"; g.lineWidth=16; g.setLineDash([42,42]);
  g.beginPath(); g.ellipse(512,392,512,260,0,0,7); g.stroke(); g.setLineDash([]);
  g.strokeStyle="#ffffff"; g.lineWidth=5; g.beginPath(); g.ellipse(512,392,488,244,0,0,7); g.stroke();
  CC.drawBoothsAndCrowd(g,2.4);
  CC.drawCarouselDisc(g,500,402,268,-38,2.4);
  CC.drawGateLane(g,716,244,236,72,"#ffb52e","GOLD GATE","CUT −3.0s",-0.3);
  CC.drawGateLane(g,58,492,214,58,"#6b7280","SAFE GATE","LONG LOOP +4.0s",0.05);
  CC.drawGateLane(g,756,428,198,54,"#b91c1c","RED GATE","+7.0s SPIN ×1",-0.06);
  // rivals: MARLA P1 at gold mouth, OBEN overshot on disc, pack tagged
  CC.drawKart(g,824,356,124,CC.DRIVERS[1],{angle:-0.3,time:2.4,number:"1",tag:"MARLA P1"});
  CC.drawKart(g,332,332,100,CC.DRIVERS[4],{angle:2.6,time:2.4,handsHead:true,number:"5",tag:"OBEN OVERSHOT +6.0s"});
  CC.drawKart(g,238,404,104,CC.DRIVERS[2],{angle:0.25,time:2.4,number:"3",tag:"TALO P3"});
  CC.drawKart(g,672,528,100,CC.DRIVERS[3],{angle:-0.15,time:2.4,number:"4",tag:"KORA P4",tagDy:64});
  CC.drawKart(g,300,548,96,CC.DRIVERS[5],{angle:0.1,time:2.4,number:"6",tag:"MIRA P6",tagDy:-6});
  CC.drawKart(g,652,322,94,CC.DRIVERS[6],{angle:-0.4,time:2.4,number:"7",tag:"VEXA P7"});
  CC.drawItemBoxRow(g,364,164,56,["🎟","🎉","🎈","🍿"]);
  // hero foreground, exiting gold, hand up, drift sparks + confetti boost
  CC.drawKart(g,496,528,208,CC.DRIVERS[0],{angle:-0.18,time:2.4,handUp:true,drift:true,boost:true,number:"2",tag:"YOU P2",tagDy:118});
  var fake=CC.newRace(0); fake.karts[0].s=1000; fake.karts[1].s=1200; fake.karts[0].lap=2;
  fake.karts[0].item=CC.ITEMS[1]; fake.karts[0].speed=264;
  CC.drawDecisionBanner(g,90); CC.drawHud(g,fake);
}
function drawGrid(){
  stagedBase(); CC.drawBoothsAndCrowd(g,1.2);
  g.fillStyle="#4a4a5e"; g.fillRect(60,196,904,404);
  g.strokeStyle="#e8262d"; g.lineWidth=14; g.setLineDash([36,36]);
  g.beginPath(); g.moveTo(60,210); g.lineTo(964,210); g.moveTo(60,586); g.lineTo(964,586); g.stroke(); g.setLineDash([]);
  g.strokeStyle="#ffffff"; g.lineWidth=4; g.setLineDash([24,24]);
  g.beginPath(); g.moveTo(60,398); g.lineTo(964,398); g.stroke(); g.setLineDash([]);
  // fairground arch + countdown lights
  g.fillStyle="#7b2ff7"; CC.rr(g,172,52,680,66,16); g.fill(); g.strokeStyle="#ffd23e"; g.lineWidth=4; g.stroke();
  CC.text(g,"CAROUSEL CUTOFF — GRID · 12 KARTS",512,96,34,"#ffd23e");
  [0,1,2].forEach(function(i){ g.fillStyle=i<2?"#e8262d":"#22b573";
    g.beginPath(); g.arc(462+i*50,152,18,0,7); g.fill();
    g.strokeStyle="#fff"; g.lineWidth=3; g.stroke(); });
  for(var i=0;i<12;i++){ var col=i%6,row=Math.floor(i/6);
    CC.drawKart(g,140+col*152,308+row*196,126,CC.DRIVERS[i],{angle:0,time:1.2,number:String(i+1),
      tag:CC.DRIVERS[i].name+" P"+(i+1)}); }
  CC.text(g,"Arrows drive · Shift drift · Space item · E exit gold −3.0s · Q bail safe +4.0s",512,628,21,"#ffe9b8");
}
function drawItemHit(){
  stagedBase();
  g.fillStyle="#4a4a5e"; g.beginPath(); g.ellipse(512,420,540,250,0,0,7); g.fill();
  g.strokeStyle="#e8262d"; g.lineWidth=16; g.setLineDash([42,42]);
  g.beginPath(); g.ellipse(512,420,530,242,0,0,7); g.stroke(); g.setLineDash([]);
  CC.drawCarouselDisc(g,250,300,190,20,3.1);
  CC.drawGateLane(g,700,210,260,72,"#ffb52e","GOLD GATE","CUT −3.0s",-0.2);
  CC.drawBoothsAndCrowd(g,3.1);
  // confetti burst between hero and MARLA
  for(var i=0;i<46;i++){ g.fillStyle=["#ffd23e","#ff4fa3","#7df9ff","#22b573"][i%4];
    g.save(); g.translate(560+Math.sin(i*7.3)*120,330+Math.cos(i*5.1)*90); g.rotate(i); g.fillRect(-6,-3,12,6); g.restore(); }
  CC.drawKart(g,700,360,170,CC.DRIVERS[1],{angle:0.7,time:3.1,spin:1.2,starRing:true,number:"1",tag:"MARLA P1 SPUN ×1"});
  CC.drawKart(g,400,500,210,CC.DRIVERS[0],{angle:-0.1,time:3.1,handUp:true,boost:true,number:"2",tag:"YOU P2"});
  CC.drawKart(g,180,540,104,CC.DRIVERS[3],{angle:0.05,time:3.1,number:"3",tag:"KORA P3"});
  CC.drawKart(g,880,520,100,CC.DRIVERS[2],{angle:-0.05,time:3.1,number:"4",tag:"TALO P4"});
  g.fillStyle="rgba(20,8,40,0.9)"; CC.rr(g,212,16,600,92,16); g.fill();
  g.strokeStyle="#ffb52e"; g.lineWidth=4; g.stroke();
  CC.text(g,"CONFETTI CANNON HIT — MARLA SPUN ×1",512,58,36,"#ffd23e");
  CC.text(g,"GAP 1.4s → 0.2s · COMEBACK ITEMS WORK",512,94,25,"#ffffff");
  CC.text(g,"2nd/12 · LAP 2/3",110,44,22,"#fff");
  CC.text(g,"18 circuits · 54 turntables · 12 karts · 14 items · 5 cups",512,628,22,"#ffe9b8");
}
function drawFinish(){
  stagedBase(); CC.drawBoothsAndCrowd(g,4.0);
  g.fillStyle="#4a4a5e"; g.fillRect(150,180,724,460);
  g.strokeStyle="#e8262d"; g.lineWidth=14; g.setLineDash([36,36]);
  g.beginPath(); g.moveTo(164,180); g.lineTo(164,640); g.moveTo(860,180); g.lineTo(860,640); g.stroke(); g.setLineDash([]);
  // chequered finish line + gantry with confetti cannons
  for(var r=0;r<3;r++) for(var c=0;c<18;c++){ g.fillStyle=(r+c)%2?"#111":"#fff"; g.fillRect(190+c*36,330+r*24,36,24); }
  g.fillStyle="#7b2ff7"; CC.rr(g,150,120,724,66,14); g.fill(); g.strokeStyle="#ffd23e"; g.lineWidth=4; g.stroke();
  CC.text(g,"🏁 FINISH 1st · MARLA +0.5s · LAP 3/3 🏁",512,164,38,"#ffd23e");
  for(var i=0;i<70;i++){ g.fillStyle=["#ffd23e","#ff4fa3","#7df9ff","#22b573"][i%4];
    g.save(); g.translate(120+((i*137)%790),190+((i*89)%300)); g.rotate(i*1.3); g.fillRect(-7,-3,14,6); g.restore(); }
  CC.drawKart(g,500,360,226,CC.DRIVERS[0],{angle:0,time:4,handUp:true,boost:true,number:"1",tag:"YOU P1 — WINNER"});
  CC.drawKart(g,730,470,150,CC.DRIVERS[1],{angle:0,time:4,number:"2",tag:"MARLA P2 +0.5s"});
  CC.drawKart(g,280,500,132,CC.DRIVERS[2],{angle:0,time:4,number:"3",tag:"TALO P3 +1.8s"});
  CC.drawKart(g,620,580,110,CC.DRIVERS[3],{angle:0,time:4,number:"4",tag:"KORA P4"});
  g.fillStyle="rgba(20,8,40,0.9)"; CC.rr(g,262,556,500,62,12); g.fill();
  CC.text(g,"1 YOU 96.4s · 2 MARLA +0.5 · 3 TALO +1.8 · 4 KORA +2.6 · 5 MIRA +3.9",512,596,21,"#fff");
}
var shot=new URLSearchParams(location.search).get("shot");
if(shot){ document.getElementById("help").style.display="none";
  document.getElementById("stage").style.padding="0";
  canvas.style.width="1024px"; canvas.style.border="none"; canvas.style.borderRadius="0"; }
var last=performance.now();
function frame(now){
  var dt=Math.min(0.05,(now-last)/1000); last=now;
  if(shot==="cover") drawCover();
  else if(shot==="grid") drawGrid();
  else if(shot==="item") drawItemHit();
  else if(shot==="finish") drawFinish();
  else { CC.updateRace(state,playerInput(),dt); CC.audio.update(); drawLive(); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
