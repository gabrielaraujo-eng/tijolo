export class Environment {
  constructor(canvas,settings){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.settings=settings;this.w=0;this.h=0;this.dpr=1;this.elapsed=0;this.reduced=false;this.resize();window.addEventListener('resize',()=>this.resize());document.addEventListener('settingschange',e=>{if(e.detail.key==='quality')this.resize();});}
  resize(){const r=this.canvas.getBoundingClientRect(),q=this.settings.get('quality');this.dpr=q==='low'?1:q==='standard'?Math.min(1.5,devicePixelRatio||1):Math.min(2,devicePixelRatio||1);this.w=Math.max(1,r.width);this.h=Math.max(1,r.height);this.canvas.width=Math.round(this.w*this.dpr);this.canvas.height=Math.round(this.h*this.dpr);this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);}
  update(dt){this.elapsed+=dt;}
  reset(){this.elapsed=0;}
  render(camera,event){const c=this.ctx,w=this.w,h=this.h;if(!w||!h)return;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,w,h);
    const phase=(.28+this.elapsed/480)%1,day=Math.max(0,Math.sin((phase-.04)*Math.PI*2)*.5+.5),warm=Math.max(0,Math.sin((phase-.70)*Math.PI*2));
    const daylight=.16+day*.78;const viewW=w*2,shift=w*.5+camera.yaw*w*.52;
    c.save();c.translate(-shift,-camera.pitch*h*.65);
    this.#room(c,w,h,viewW,daylight,phase,event);
    c.restore();
    // Ambient grading is painted above the room, not over the interface.
    c.fillStyle=`rgba(18,24,43,${(1-day)*.28})`;c.fillRect(0,0,w,h);
    if(warm>.05){const g=c.createLinearGradient(0,h*.2,w*.7,h*.78);g.addColorStop(0,`rgba(233,143,82,${warm*.10})`);g.addColorStop(1,'rgba(233,143,82,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}
    c.fillStyle=`rgba(248,222,174,${day*.035})`;c.fillRect(0,0,w,h);
  }
  #room(c,w,h,worldW,light,phase,event){const floor=h*.66,wallTop=-h*.08;
    let bg=c.createLinearGradient(0,wallTop,0,floor);bg.addColorStop(0,'#b9a48c');bg.addColorStop(.68,'#c9b59d');bg.addColorStop(1,'#927f69');c.fillStyle=bg;c.fillRect(0,wallTop,worldW,h*1.1);
    // Wall panels and picture rail
    c.fillStyle='rgba(72,57,43,.17)';c.fillRect(0,floor*.19,worldW,2);c.fillStyle='rgba(245,225,197,.15)';c.fillRect(0,floor*.19+2,worldW,2);
    for(let i=0;i<12;i++){const x=i*worldW/11;c.strokeStyle='rgba(94,74,55,.045)';c.lineWidth=1;c.beginPath();c.moveTo(x,wallTop);c.lineTo(x,floor);c.stroke();}
    // warm wood floor perspective
    const fg=c.createLinearGradient(0,floor,0,h);fg.addColorStop(0,'#806b56');fg.addColorStop(.23,'#755d47');fg.addColorStop(1,'#47392f');c.fillStyle=fg;c.beginPath();c.moveTo(0,floor);c.lineTo(worldW,floor);c.lineTo(worldW+worldW*.18,h);c.lineTo(-worldW*.18,h);c.closePath();c.fill();
    c.strokeStyle='rgba(230,197,155,.12)';c.lineWidth=1;for(let i=0;i<11;i++){let y=floor+Math.pow(i/10,1.8)*(h-floor);c.beginPath();c.moveTo(-worldW*.15,y);c.lineTo(worldW*1.15,y);c.stroke();}for(let i=-2;i<14;i++){const x=i*worldW/11;c.beginPath();c.moveTo(worldW/2+(x-worldW/2)*.2,floor);c.lineTo(x,h);c.stroke();}
    // skirting
    c.fillStyle='#9a846c';c.fillRect(0,floor-9,worldW,11);c.fillStyle='rgba(255,231,194,.22)';c.fillRect(0,floor-9,worldW,2);
    this.#window(c,w,h,worldW,floor,light,phase,event);
    this.#wallArt(c,w,h,worldW);
    this.#door(c,w,h,worldW,floor,light);
    this.#plant(c,w,h,worldW,floor);
    this.#sofa(c,w,h,worldW,floor);
    this.#table(c,w,h,worldW,floor);
    this.#tv(c,w,h,worldW,floor,light,event);
    this.#rug(c,w,h,worldW,floor);
    if(event?.type==='shadow')this.#shadow(c,w,h,worldW,floor,event.progress);
    if(event?.type==='cat')this.#cat(c,w,h,worldW,floor,event.progress);
    // foreground glancing edge: viewer is fixed, never rendered as a moving actor
    const glow=c.createRadialGradient(worldW*.5,floor*.73,0,worldW*.5,floor*.73,worldW*.48);glow.addColorStop(0,`rgba(255,224,174,${light*.10})`);glow.addColorStop(1,'rgba(255,224,174,0)');c.fillStyle=glow;c.fillRect(0,0,worldW,h);
  }
  #window(c,w,h,worldW,floor,light,phase,event){const x=worldW*.17,y=h*.11,ww=w*.43,hh=h*.45;
    c.fillStyle='rgba(37,29,24,.4)';c.fillRect(x-13,y-13,ww+26,hh+22);c.fillStyle='#e9d9c0';c.fillRect(x-8,y-8,ww+16,hh+16);
    const sky=c.createLinearGradient(0,y,0,y+hh);const night=light<.45;sky.addColorStop(0,night?'#26334b':'#8eb3c4');sky.addColorStop(.7,night?'#647187':'#d9c3a0');sky.addColorStop(1,night?'#394456':'#8e9b7d');c.fillStyle=sky;c.fillRect(x,y,ww,hh);
    // distant rooftops / trees
    c.fillStyle=night?'#34424b':'#697766';c.beginPath();c.moveTo(x,y+hh*.78);c.lineTo(x+ww*.17,y+hh*.53);c.lineTo(x+ww*.28,y+hh*.8);c.lineTo(x+ww*.48,y+hh*.47);c.lineTo(x+ww*.69,y+hh*.82);c.lineTo(x+ww*.84,y+hh*.58);c.lineTo(x+ww,y+hh*.79);c.lineTo(x+ww,y+hh);c.lineTo(x,y+hh);c.closePath();c.fill();
    if(night){c.fillStyle='rgba(247,213,142,.9)';c.beginPath();c.arc(x+ww*.78,y+hh*.2,Math.max(3,w*.009),0,Math.PI*2);c.fill();for(let i=0;i<11;i++){const sx=x+ww*(.1+(i*37%83)/100),sy=y+hh*(.1+(i*19%57)/100);c.fillStyle=`rgba(255,238,194,${.35+(i%3)*.2})`;c.fillRect(sx,sy,2,2);}}
    if(event?.type==='rain'){c.strokeStyle='rgba(218,231,233,.48)';c.lineWidth=1.3;for(let i=0;i<30;i++){const rx=x+((i*67+this.elapsed*170)%(ww+40))-20,ry=y+((i*41+this.elapsed*210)%(hh+15));c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-5,ry+13);c.stroke();}}
    // window frame
    c.fillStyle='#ece1d0';c.fillRect(x+ww*.48,y,Math.max(7,w*.009),hh);c.fillRect(x,y+hh*.53,ww,Math.max(7,w*.009));c.fillStyle='rgba(101,73,51,.4)';c.fillRect(x+ww*.49,y,2,hh);c.fillRect(x,y+hh*.54,ww,2);
    const curtainSwing=event?.type==='curtain'?Math.sin(event.progress*14)*ww*.025:Math.sin(this.elapsed*1.1)*ww*.008;
    c.fillStyle='rgba(231,216,192,.88)';c.beginPath();c.moveTo(x-ww*.05,y-8);c.quadraticCurveTo(x+ww*.08,y+hh*.3,x+ww*.02+curtainSwing,y+hh*.78);c.quadraticCurveTo(x+ww*.11,y+hh*.75,x+ww*.17,y+hh*.8);c.lineTo(x+ww*.14,y-8);c.closePath();c.fill();c.beginPath();c.moveTo(x+ww*.84,y-8);c.quadraticCurveTo(x+ww*.94,y+hh*.35,x+ww*.94-curtainSwing,y+hh*.82);c.quadraticCurveTo(x+ww*.89,y+hh*.76,x+ww*.98,y+hh*.8);c.lineTo(x+ww*.97,y-8);c.closePath();c.fill();
    c.fillStyle='#7e6854';c.fillRect(x-ww*.08,y-15,ww*1.16,7);
    const beam=c.createLinearGradient(x+ww*.35,y+hh,x+ww*.6,floor);beam.addColorStop(0,`rgba(250,218,157,${light*.18})`);beam.addColorStop(1,'rgba(250,218,157,0)');c.fillStyle=beam;c.beginPath();c.moveTo(x+ww*.14,y+hh);c.lineTo(x+ww*.82,y+hh);c.lineTo(x+ww*1.35,floor);c.lineTo(x-ww*.48,floor);c.closePath();c.fill();
  }
  #wallArt(c,w,h,worldW){const x=worldW*.67,y=h*.17;this.#shadowRect(c,x-4,y+6,w*.25,h*.23,8,'rgba(54,43,35,.2)');c.fillStyle='#eee2cf';c.fillRect(x,y,w*.25,h*.23);c.fillStyle='#91806a';c.fillRect(x+w*.012,y+h*.012,w*.226,h*.206);const g=c.createLinearGradient(x,y,x+w*.23,y+h*.2);g.addColorStop(0,'#b8c1ab');g.addColorStop(.5,'#9c9f85');g.addColorStop(1,'#dfc5a0');c.fillStyle=g;c.fillRect(x+w*.023,y+h*.023,w*.204,h*.184);c.fillStyle='rgba(79,83,65,.72)';c.beginPath();c.moveTo(x+w*.02,y+h*.18);c.lineTo(x+w*.08,y+h*.09);c.lineTo(x+w*.12,y+h*.15);c.lineTo(x+w*.17,y+h*.07);c.lineTo(x+w*.22,y+h*.18);c.closePath();c.fill();c.fillStyle='rgba(252,239,212,.65)';c.beginPath();c.arc(x+w*.15,y+h*.07,h*.018,0,7);c.fill();}
  #door(c,w,h,worldW,floor,light){const x=worldW*.83,y=h*.045,ww=w*.37,hh=floor-y+2;c.fillStyle='#8e765b';c.fillRect(x-11,y-10,ww+22,hh+11);const d=c.createLinearGradient(x,y,x+ww,y);d.addColorStop(0,'#70563f');d.addColorStop(.5,'#9a7958');d.addColorStop(1,'#795d43');c.fillStyle=d;c.fillRect(x,y,ww,hh);c.strokeStyle='rgba(226,203,168,.38)';c.lineWidth=3;c.strokeRect(x+ww*.08,y+hh*.04,ww*.84,hh*.9);c.strokeRect(x+ww*.13,y+hh*.1,ww*.74,hh*.38);c.strokeRect(x+ww*.13,y+hh*.56,ww*.74,hh*.31);c.fillStyle='#d3ad73';c.beginPath();c.arc(x+ww*.82,y+hh*.54,w*.014,0,Math.PI*2);c.fill();c.fillStyle=`rgba(242,205,145,${light*.1})`;c.fillRect(x+ww*.12,y+hh*.11,ww*.72,hh*.35);}
  #plant(c,w,h,worldW,floor){const x=worldW*.105,base=floor-h*.02;c.fillStyle='rgba(34,27,22,.3)';c.beginPath();c.ellipse(x+w*.12,base,w*.13,h*.025,0,0,7);c.fill();c.fillStyle='#a47b58';c.beginPath();c.moveTo(x,base-h*.17);c.lineTo(x+w*.24,base-h*.17);c.lineTo(x+w*.21,base);c.lineTo(x+w*.03,base);c.closePath();c.fill();c.fillStyle='#c49a6a';c.fillRect(x+w*.015,base-h*.17,w*.22,h*.025);for(let i=0;i<8;i++){const a=-2.9+i*.42,hh=h*(.13+(i%3)*.03);c.strokeStyle=i%2?'#587354':'#6e805e';c.lineWidth=Math.max(3,w*.009);c.beginPath();c.moveTo(x+w*.12,base-h*.15);c.quadraticCurveTo(x+w*(.12+Math.cos(a)*.09),base-h*(.25+hh*.3),x+w*(.12+Math.cos(a)*.13),base-h*(.19+hh));c.stroke();c.fillStyle=i%2?'#768c68':'#849474';c.beginPath();c.ellipse(x+w*(.12+Math.cos(a)*.13),base-h*(.19+hh),w*.037,h*.055,a,0,7);c.fill();}}
  #sofa(c,w,h,worldW,floor){const x=worldW*.42,y=floor-h*.28,ww=w*.74,hh=h*.25;this.#shadowRect(c,x-ww*.05,y+hh*.8,ww*1.1,hh*.35,ww*.2,'rgba(31,25,21,.38)');c.fillStyle='#63564d';this.#roundRect(c,x,y+hh*.25,ww,hh*.72,ww*.065);c.fill();c.fillStyle='#75665a';this.#roundRect(c,x-ww*.04,y+hh*.05,ww*1.08,hh*.52,ww*.075);c.fill();c.fillStyle='#857565';this.#roundRect(c,x+ww*.045,y+hh*.1,ww*.43,hh*.48,ww*.05);c.fill();this.#roundRect(c,x+ww*.52,y+hh*.1,ww*.43,hh*.48,ww*.05);c.fill();c.fillStyle='#c49a75';this.#roundRect(c,x+ww*.28,y+hh*.06,ww*.2,hh*.31,ww*.035);c.fill();c.fillStyle='#8e7967';this.#roundRect(c,x+ww*.66,y+hh*.04,ww*.19,hh*.29,ww*.035);c.fill();c.fillStyle='rgba(244,225,201,.18)';c.fillRect(x+ww*.08,y+hh*.14,ww*.35,2);c.fillRect(x+ww*.55,y+hh*.14,ww*.35,2);c.fillStyle='#453a31';c.fillRect(x+ww*.1,y+hh*.84,ww*.08,hh*.24);c.fillRect(x+ww*.83,y+hh*.84,ww*.08,hh*.24);}
  #table(c,w,h,worldW,floor){const x=worldW*.55,y=floor-h*.12,ww=w*.38,hh=h*.07;c.fillStyle='rgba(35,27,20,.3)';c.beginPath();c.ellipse(x+ww*.5,y+hh*1.9,ww*.65,hh*.6,0,0,7);c.fill();c.fillStyle='#76583f';c.fillRect(x+ww*.12,y+hh*.4,ww*.12,hh*1.8);c.fillRect(x+ww*.76,y+hh*.4,ww*.1,hh*1.8);const g=c.createLinearGradient(x,y,x,y+hh);g.addColorStop(0,'#b08a62');g.addColorStop(1,'#795b41');c.fillStyle=g;this.#roundRect(c,x,y,ww,hh,8);c.fill();c.fillStyle='rgba(255,235,206,.22)';c.fillRect(x+ww*.08,y+4,ww*.7,3);
    // cup and small folded paper
    c.fillStyle='#e4d8c6';c.beginPath();c.ellipse(x+ww*.28,y-hh*.15,ww*.06,hh*.28,0,0,7);c.fill();c.fillStyle='#6d4b38';c.beginPath();c.ellipse(x+ww*.28,y-hh*.15,ww*.04,hh*.17,0,0,7);c.fill();c.strokeStyle='#e4d8c6';c.lineWidth=3;c.beginPath();c.arc(x+ww*.34,y-hh*.14,ww*.05,-1.2,1.2);c.stroke();c.fillStyle='#e8ddc9';c.beginPath();c.moveTo(x+ww*.53,y-4);c.lineTo(x+ww*.73,y-7);c.lineTo(x+ww*.76,y+3);c.lineTo(x+ww*.55,y+5);c.closePath();c.fill();}
  #tv(c,w,h,worldW,floor,light,event){const x=worldW*.71,y=floor-h*.31,ww=w*.53,hh=h*.3;c.fillStyle='rgba(28,24,22,.25)';this.#roundRect(c,x-ww*.06,y+hh*.4,ww*1.12,hh*.77,10);c.fill();c.fillStyle='#665745';this.#roundRect(c,x-ww*.035,y+hh*.31,ww*1.07,hh*.72,8);c.fill();c.fillStyle='#342f2a';this.#roundRect(c,x,y,ww,hh,8);c.fill();let flicker=event?.type==='tv'?(.65+Math.sin(event.progress*31)*.23):.55;const tv=c.createLinearGradient(x,y,x+ww,y+hh);tv.addColorStop(0,light<.45?'#29384c':'#526b73');tv.addColorStop(.55,light<.45?'#695c60':'#a18c71');tv.addColorStop(1,light<.45?'#4b5262':'#6f7f73');c.fillStyle=tv;c.fillRect(x+ww*.035,y+hh*.06,ww*.93,hh*.85);c.fillStyle=`rgba(234,202,143,${.1*flicker})`;c.fillRect(x+ww*.035,y+hh*.06,ww*.93,hh*.85);if(event?.type==='tv'){c.fillStyle=`rgba(255,255,235,${.18*Math.sin(event.progress*40)**2})`;c.fillRect(x,y,ww,hh);}c.fillStyle='#b59971';c.beginPath();c.arc(x+ww*.5,y+hh*.96,2,0,7);c.fill();c.fillStyle='#795e42';c.fillRect(x+ww*.15,y+hh,ww*.7,hh*.1);}
  #rug(c,w,h,worldW,floor){const x=worldW*.5,y=floor+h*.14,ww=w*.88,hh=h*.11;c.fillStyle='rgba(31,25,21,.17)';c.beginPath();c.ellipse(x+ww*.52,y+hh*.65,ww*.58,hh*.53,0,0,7);c.fill();c.fillStyle='#a68c70';c.beginPath();c.moveTo(x,y);c.lineTo(x+ww,y-hh*.12);c.lineTo(x+ww*1.1,y+hh*.83);c.lineTo(x+ww*.03,y+hh);c.closePath();c.fill();c.strokeStyle='rgba(238,217,190,.3)';c.lineWidth=3;c.stroke();c.strokeStyle='rgba(100,74,53,.4)';c.lineWidth=2;c.beginPath();c.moveTo(x+ww*.08,y+hh*.2);c.lineTo(x+ww*.94,y+hh*.1);c.moveTo(x+ww*.08,y+hh*.75);c.lineTo(x+ww*.98,y+hh*.66);c.stroke();}
  #shadow(c,w,h,worldW,floor,p){const x=worldW*.2+(worldW*.55)*p,y=floor-h*.15,fade=Math.sin(Math.PI*p)*.14;c.fillStyle=`rgba(25,27,31,${fade})`;c.beginPath();c.ellipse(x,y,h*.07,h*.28,.08,0,7);c.fill();c.beginPath();c.arc(x,y-h*.31,h*.055,0,7);c.fill();}
  #cat(c,w,h,worldW,floor,p){const travel=worldW*.3, x=worldW*.28+travel*p,y=floor-h*.04,scale=Math.min(1,w/1200);c.save();c.translate(x,y);c.scale(scale,scale);c.fillStyle='rgba(36,30,25,.88)';c.beginPath();c.ellipse(0,-16,27,13,0,0,7);c.fill();c.beginPath();c.arc(25,-27,11,0,7);c.fill();c.beginPath();c.moveTo(18,-34);c.lineTo(20,-46);c.lineTo(27,-35);c.moveTo(27,-35);c.lineTo(35,-45);c.lineTo(36,-32);c.fill();c.strokeStyle='rgba(36,30,25,.9)';c.lineWidth=5;c.beginPath();c.moveTo(-24,-18);c.quadraticCurveTo(-40,-40,-47,-32);c.stroke();c.fillStyle='rgba(36,30,25,.88)';c.fillRect(-16,-10,5,10);c.fillRect(7,-10,5,10);c.restore();}
  #shadowRect(c,x,y,w,h,r,color){c.fillStyle=color;this.#roundRect(c,x,y,w,h,r);c.fill();}
  #roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
}
