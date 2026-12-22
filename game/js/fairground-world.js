// fairground-world.js — inhabited dusk fairground: ferris wheel, booths, crowd, string lights, horses.
window.CC = window.CC || {};
CC.rr = function(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
CC.text = function(g,str,x,y,size,color,align,weight){
  g.font=(weight||"bold")+" "+size+"px Verdana,Geneva,sans-serif"; g.textAlign=align||"center";
  g.lineWidth=Math.max(3,size/9); g.strokeStyle="rgba(20,8,40,0.85)"; g.strokeText(str,x,y);
  g.fillStyle=color||"#fff"; g.fillText(str,x,y);
};
CC.drawSkyAndGround = function(g,circuit,time){
  var grad=g.createLinearGradient(0,0,0,640); grad.addColorStop(0,circuit.sky); grad.addColorStop(0.34,"#7a3b8f"); grad.addColorStop(0.36,circuit.grass); grad.addColorStop(1,"#14532d");
  g.fillStyle=grad; g.fillRect(0,0,1024,640);
  // ferris wheel turning behind the track, top-left
  var fx=128,fy=118,fr=92; g.strokeStyle="#ffe9b8"; g.lineWidth=5;
  g.beginPath(); g.arc(fx,fy,fr,0,7); g.stroke(); g.beginPath(); g.arc(fx,fy,fr*0.62,0,7); g.stroke();
  for(var i=0;i<8;i++){ var a=time*0.25+i*Math.PI/4, x=fx+Math.cos(a)*fr, y=fy+Math.sin(a)*fr;
    g.beginPath(); g.moveTo(fx,fy); g.lineTo(x,y); g.stroke();
    g.fillStyle=["#ff4fa3","#ffd23e","#1e9be0","#22b573"][i%4]; CC.rr(g,x-13,y-4,26,20,6); g.fill(); }
  g.strokeStyle="#5a3a1a"; g.lineWidth=8; g.beginPath(); g.moveTo(fx,fy); g.lineTo(fx-52,238); g.moveTo(fx,fy); g.lineTo(fx+52,238); g.stroke();
  // string lights across the top
  for(var s=0;s<3;s++){ g.strokeStyle="rgba(0,0,0,0.35)"; g.lineWidth=2; g.beginPath();
    for(var x=240;x<=1024;x+=16){ var y=18+s*34+Math.sin((x-240)/784*Math.PI)*36; x===240?g.moveTo(x,y):g.lineTo(x,y);} g.stroke();
    for(var j=0;j<22;j++){ var lx=252+j*36, ly=20+s*34+Math.sin((lx-240)/784*Math.PI)*36;
      g.fillStyle=["#ffd23e","#ff4fa3","#7df9ff","#ffb52e"][(j+s)%4]; g.beginPath(); g.arc(lx,ly+5,5,0,7); g.fill(); } }
};
CC.drawBoothsAndCrowd = function(g,time){
  var booths=[[18,470,"POPCORN","#e8262d"],[872,452,"TICKETS","#1e9be0"],[884,250,"PRIZES","#7b2ff7"],[8,262,"RING TOSS","#22b573"]];
  booths.forEach(function(b){
    g.fillStyle="#fff3d6"; g.fillRect(b[0],b[1]+34,132,86);
    for(var i=0;i<6;i++){ g.fillStyle=i%2?b[3]:"#ffffff"; g.beginPath();
      g.moveTo(b[0]-6+i*24,b[1]+38); g.lineTo(b[0]+6+i*24,b[1]); g.lineTo(b[0]+18+i*24,b[1]+38); g.fill(); }
    CC.text(g,b[2],b[0]+66,b[1]+72,17,"#3a1c00");
    g.fillStyle="#8a5a2b"; g.fillRect(b[0]+8,b[1]+92,116,12);
  });
  // crowd rows waving flags along both edges
  for(var side=0;side<2;side++) for(var i=0;i<16;i++){
    var x=side?986:38, y=150+i*29, bob=Math.sin(time*6+i)*3;
    g.fillStyle=["#ffd23e","#ff4fa3","#1e9be0","#22b573","#ff7a1a"][i%5];
    g.beginPath(); g.arc(x,y+bob,9,0,7); g.fill(); g.fillRect(x-8,y+8+bob,16,18);
    g.strokeStyle="#fff"; g.lineWidth=2; g.beginPath(); g.moveTo(x+(side?-8:8),y+bob); g.lineTo(x+(side?-24:24),y-16+bob); g.stroke();
    g.fillStyle="#e8262d"; g.beginPath(); var fx2=x+(side?-24:24); g.moveTo(fx2,y-16+bob); g.lineTo(fx2+(side?-14:14),y-11+bob); g.lineTo(fx2,y-6+bob); g.fill();
  }
};
// The giant carousel disc: painted sectors, gold sector sweeping to the gate, horses on the rim.
CC.drawCarouselDisc = function(g,cx,cy,r,angleDeg,time){
  g.save(); g.translate(cx,cy);
  g.fillStyle="rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0,r*0.92,r*1.02,r*0.2,0,0,7); g.fill();
  for(var i=0;i<12;i++){ g.fillStyle=i%2?"#f7e7c3":"#e8262d"; g.beginPath(); g.moveTo(0,0);
    g.arc(0,0,r,i*Math.PI/6,(i+1)*Math.PI/6); g.fill(); }
  // gold sector: the shortcut, a wide gold surface with chevrons
  var ga=angleDeg*Math.PI/180;
  g.fillStyle="#ffb52e"; g.beginPath(); g.moveTo(0,0); g.arc(0,0,r,ga-0.42,ga+0.42); g.fill();
  g.strokeStyle="#fff3d6"; g.lineWidth=7;
  for(var c=0;c<3;c++){ var cr=r*(0.45+c*0.2); g.beginPath();
    g.moveTo(Math.cos(ga-0.3)*cr,Math.sin(ga-0.3)*cr); g.lineTo(Math.cos(ga)*(cr+26),Math.sin(ga)*(cr+26));
    g.lineTo(Math.cos(ga+0.3)*cr,Math.sin(ga+0.3)*cr); g.stroke(); }
  g.strokeStyle="#7a2b12"; g.lineWidth=10; g.beginPath(); g.arc(0,0,r,0,7); g.stroke();
  g.strokeStyle="#ffd23e"; g.lineWidth=4; g.beginPath(); g.arc(0,0,r*0.66,0,7); g.stroke();
  // direction arrows
  g.fillStyle="#ffffff";
  for(var k=0;k<4;k++){ var aa=time*0.7+k*Math.PI/2; g.save(); g.rotate(aa); g.translate(r*0.82,0); g.rotate(Math.PI/2);
    g.beginPath(); g.moveTo(0,-24); g.lineTo(17,12); g.lineTo(-17,12); g.fill(); g.restore(); }
  // carved horses rising and falling around the rim
  for(var h=0;h<8;h++){ var ha=h*Math.PI/4+time*0.12, hx=Math.cos(ha)*r*0.9, hy=Math.sin(ha)*r*0.9+Math.sin(time*4+h*1.7)*7;
    g.save(); g.translate(hx,hy); g.rotate(ha+Math.PI/2);
    g.fillStyle=["#ffffff","#ffd9ec","#cfe8ff","#fff3d6"][h%4];
    g.beginPath(); g.ellipse(0,0,26,12,0,0,7); g.fill();
    g.beginPath(); g.ellipse(24,-10,11,8,-0.6,0,7); g.fill();
    g.fillRect(-18,8,6,16); g.fillRect(12,8,6,16);
    g.fillStyle="#e8262d"; g.fillRect(-9,-13,18,10); g.restore(); }
  // centre pole + canopy star
  g.fillStyle="#7b2ff7"; g.beginPath(); g.arc(0,0,r*0.16,0,7); g.fill();
  g.fillStyle="#ffd23e"; g.beginPath(); g.arc(0,0,r*0.09,0,7); g.fill();
  g.restore();
};
// A big acting kart: driver leans, scarf streams, hand up when signalling the exit.
CC.drawKart = function(g,x,y,size,driver,opts){
  opts=opts||{}; var w=size, h=size*0.62;
  g.save(); g.translate(x,y); g.rotate(opts.angle||0);
  if(opts.spin){ g.rotate(opts.spin); }
  g.fillStyle="rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0,h*0.52,w*0.55,h*0.18,0,0,7); g.fill();
  if(opts.boost){ for(var i=0;i<14;i++){ g.fillStyle=["#ffd23e","#ff4fa3","#7df9ff","#22b573"][i%4];
    g.fillRect(-w*0.55-i*9, Math.sin(i*2.3)*h*0.3, 8,5); } }
  if(opts.drift){ g.strokeStyle="#ffd23e"; g.lineWidth=4;
    for(var s2=0;s2<5;s2++){ g.beginPath(); g.moveTo(-w*0.4,h*0.42); g.lineTo(-w*0.4-18-s2*9,h*0.42+((s2%3)-1)*9); g.stroke(); } }
  // wheels + body
  g.fillStyle="#191926";
  [[-w*0.38,h*0.34],[w*0.3,h*0.34],[-w*0.34,-h*0.4],[w*0.3,-h*0.4]].forEach(function(p){
    g.beginPath(); g.ellipse(p[0],p[1],w*0.13,h*0.2,0,0,7); g.fill();
    g.fillStyle="#cfd6e4"; g.beginPath(); g.arc(p[0],p[1],w*0.055,0,7); g.fill(); g.fillStyle="#191926"; });
  g.fillStyle=driver.color; CC.rr(g,-w*0.5,-h*0.42,w,h*0.84,h*0.3); g.fill();
  g.strokeStyle="rgba(0,0,0,0.4)"; g.lineWidth=3; g.stroke();
  g.fillStyle="rgba(255,255,255,0.85)"; CC.rr(g,w*0.18,-h*0.3,w*0.3,h*0.6,8); g.fill(); // nose plate
  CC.text(g,opts.number||"",w*0.33,h*0.12,size*0.2,"#222");
  // driver: suit, helmet, scarf, acting arm
  g.fillStyle=driver.suit; g.beginPath(); g.ellipse(-w*0.08,0,w*0.2,h*0.34,0,0,7); g.fill();
  g.strokeStyle=driver.scarf; g.lineWidth=size*0.07; g.beginPath();
  g.moveTo(-w*0.2,-h*0.1); g.quadraticCurveTo(-w*0.55,-h*0.34,-w*0.78,-h*0.05+Math.sin((opts.time||0)*9)*6); g.stroke();
  g.fillStyle="#f2c79b"; g.beginPath(); g.arc(-w*0.05,0,size*0.17,0,7); g.fill();
  g.fillStyle=driver.color; g.beginPath(); g.arc(-w*0.05,0,size*0.18,Math.PI*0.95,Math.PI*2.05); g.fill();
  g.fillStyle="#222"; g.fillRect(w*0.02,-size*0.07,size*0.13,size*0.08); // visor
  g.strokeStyle="#f2c79b"; g.lineWidth=size*0.07; g.lineCap="round"; g.beginPath();
  if(opts.handUp){ g.moveTo(-w*0.05,-h*0.2); g.lineTo(w*0.12,-h*0.78); }
  else if(opts.handsHead){ g.moveTo(-w*0.05,-h*0.2); g.lineTo(-w*0.02,-h*0.62); }
  else { g.moveTo(-w*0.02,-h*0.18); g.lineTo(w*0.3,-h*0.3); }
  g.stroke();
  if(opts.starRing){ g.fillStyle="#ffd23e"; for(var st=0;st<6;st++){ var sa=st*Math.PI/3+(opts.time||0)*5;
    CC.text(g,"★",Math.cos(sa)*w*0.42,-h*0.55+Math.sin(sa)*12,size*0.22,"#ffd23e"); } }
  if(opts.shield){ g.strokeStyle="rgba(125,249,255,0.9)"; g.lineWidth=4; g.beginPath(); g.arc(0,0,w*0.62,0,7); g.stroke(); }
  g.restore();
  if(opts.tag){ var tw=Math.max(86,opts.tag.length*11), ty=y-size*0.78+(opts.tagDy||0);
    g.fillStyle="rgba(20,8,40,0.82)"; CC.rr(g,x-tw/2,ty,tw,26,8); g.fill();
    g.fillStyle=driver.color; g.fillRect(x-tw/2,ty,8,26);
    CC.text(g,opts.tag,x+4,ty+19,17,"#ffffff"); }
};
CC.drawItemBoxRow = function(g,x,y,box,icons){
  icons.forEach(function(icon,i){
    var bx=x+i*(box+14);
    g.fillStyle="#fff3d6"; CC.rr(g,bx,y,box,box,10); g.fill();
    g.strokeStyle="#ffb52e"; g.lineWidth=5; g.stroke();
    CC.text(g,"?",bx+box/2,y+box*0.42,box*0.5,"#e8262d");
    CC.text(g,icon,bx+box/2,y+box*0.86,box*0.42,"#222");
  });
};
CC.drawGateLane = function(g,x,y,w,h,color,label,sub,angle){
  g.save(); g.translate(x,y); g.rotate(angle||0);
  g.fillStyle=color; CC.rr(g,0,-h/2,w,h,12); g.fill();
  g.strokeStyle="#ffffff"; g.lineWidth=4; g.setLineDash([16,12]); g.strokeRect(4,-h/2+4,w-8,h-8); g.setLineDash([]);
  CC.text(g,label,w/2,2,30,"#ffffff"); CC.text(g,sub,w/2,30,21,"#fff3d6");
  g.restore();
};
