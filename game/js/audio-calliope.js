// audio-calliope.js — synthesised calliope waltz + effects, no external files.
window.CC = window.CC || {};
CC.audio = {ctx:null, note:0, nextAt:0,
  start:function(){ if(this.ctx||typeof AudioContext==="undefined") return;
    this.ctx=new AudioContext(); this.nextAt=this.ctx.currentTime+0.1; },
  tone:function(freq,when,dur,type,gain){ if(!this.ctx) return;
    var o=this.ctx.createOscillator(), g=this.ctx.createGain();
    o.type=type||"triangle"; o.frequency.value=freq;
    g.gain.setValueAtTime(gain||0.06,when); g.gain.exponentialRampToValueAtTime(0.001,when+dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(when); o.stop(when+dur); },
  update:function(){ if(!this.ctx) return;
    var tune=[523,659,784,659,587,740,880,740,523,659,784,1046,880,784,659,587];
    while(this.nextAt<this.ctx.currentTime+0.4){
      this.tone(tune[this.note%tune.length],this.nextAt,0.24,"triangle",0.05);
      if(this.note%3===0) this.tone(131,this.nextAt,0.3,"sine",0.07);
      this.note++; this.nextAt+=0.26; } },
  blip:function(kind){ if(!this.ctx) return; var t=this.ctx.currentTime;
    if(kind==="gold"){ this.tone(880,t,0.18); this.tone(1318,t+0.1,0.3); }
    if(kind==="spin") this.tone(220,t,0.4,"sawtooth",0.04);
    if(kind==="item") this.tone(1174,t,0.15); }
};
