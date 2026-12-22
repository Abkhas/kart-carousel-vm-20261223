// circuits-18.js — 18 named fairground circuits, 3 turntables each (54 total), 5 cups.
window.CC = window.CC || {};
CC.CUPS = ["Brass Ring Cup","Ferris Crown Cup","Calliope Cup","Midway Lights Cup","Grand Prize Cup"];
// Each circuit: distinct control-point loop (x,y in world units), palette, disc speeds/directions.
function circuit(name,cup,sky,grass,pts,speeds,hidden){
  return {name:name,cup:cup,sky:sky,grass:grass,points:pts,
    discs:speeds.map(function(sp,i){return {at:0.18+i*0.31,speed:sp,dir:sp<0?-1:1,goldAngle:(i*70+40)%360};}),
    hiddenExit:!!hidden};
}
CC.CIRCUITS = [
 circuit("Carousel Cutoff",0,"#3b1d6e","#1e7a4f",[[0,-900],[700,-650],[900,0],[650,650],[0,900],[-650,650],[-900,0],[-700,-650]],[38,-44,40],false),
 circuit("Ferris Wheel Bend",0,"#40206b","#20704a",[[0,-1000],[850,-400],[700,500],[200,950],[-500,800],[-950,100],[-700,-600]],[42,36,-48],false),
 circuit("Calliope Corner",0,"#351a63","#1c7a55",[[0,-850],[600,-850],[950,-100],[500,700],[-100,950],[-800,500],[-950,-300],[-450,-800]],[ -40,46,38],true),
 circuit("Ticket Booth Loop",0,"#44226e","#237a4a",[[0,-950],[750,-750],[950,250],[350,900],[-450,900],[-950,300],[-800,-550]],[44,-38,50],false),
 circuit("Bunting Straight",1,"#3a1c66","#1e7a4f",[[0,-1100],[500,-900],[900,-200],[900,600],[300,1000],[-600,900],[-900,0],[-500,-900]],[36,48,-42],false),
 circuit("Popcorn Plaza",1,"#3f206e","#267a4c",[[0,-900],[900,-600],[800,400],[0,950],[-800,400],[-900,-600]],[48,-42,36],false),
 circuit("Mirror Maze Mile",1,"#33185e","#1a7050",[[0,-1000],[650,-500],[950,300],[450,950],[-550,850],[-950,-100],[-600,-750]],[ -46,40,44],true),
 circuit("Sugar Rush Spiral",1,"#462470","#207a4a",[[0,-800],[800,-800],[1000,0],[600,800],[-200,1000],[-900,600],[-1000,-400],[-400,-900]],[40,44,-38],false),
 circuit("Balloon Basket Run",2,"#3b1d6e","#1e7a4f",[[0,-1050],[700,-700],[950,100],[600,850],[-300,1000],[-900,400],[-850,-500]],[50,-36,42],false),
 circuit("Soap Bubble Bend",2,"#3e1f6a","#227a52",[[0,-900],[850,-300],[750,650],[0,1000],[-750,650],[-850,-300]],[38,50,-44],false),
 circuit("Ribbon Tow Ridge",2,"#361a62","#1c7a4a",[[0,-950],[600,-950],[1000,-250],[700,750],[-100,950],[-850,550],[-1000,-350]],[ -42,38,48],false),
 circuit("Grand Prize Gate",2,"#482672","#257a4c",[[0,-1000],[900,-500],[900,500],[0,1000],[-900,500],[-900,-500]],[44,-48,40],false),
 circuit("Umbrella Alley",3,"#3a1c66","#1e7a4f",[[0,-850],[550,-900],[950,-100],[550,850],[-350,950],[-950,250],[-700,-650]],[36,-44,50],false),
 circuit("Confetti Cannon Curve",3,"#40206b","#20704a",[[0,-1000],[800,-650],[950,350],[400,950],[-600,800],[-950,-200],[-550,-800]],[48,36,-40],false),
 circuit("Ferris Token Trail",3,"#351a63","#1c7a55",[[0,-900],[700,-850],[1000,150],[500,900],[-500,900],[-1000,150],[-700,-850]],[ -38,46,42],false),
 circuit("Bunting Snare Bend",3,"#44226e","#237a4a",[[0,-950],[850,-450],[800,600],[100,1000],[-700,700],[-950,-250]],[42,-50,38],false),
 circuit("Golden Ticket Mile",4,"#3f206e","#267a4c",[[0,-1100],[650,-800],[1000,0],[650,850],[-250,1050],[-950,450],[-900,-550],[-400,-1000]],[50,-42,44],true),
 circuit("Midnight Midway Final",4,"#2c1452","#186644",[[0,-1000],[900,-700],[1000,300],[550,950],[-550,950],[-1000,300],[-900,-700]],[46,-46,52],false)
];
CC.countTurntables = function(){ return CC.CIRCUITS.reduce(function(n,c){return n+c.discs.length;},0); }; // 54
