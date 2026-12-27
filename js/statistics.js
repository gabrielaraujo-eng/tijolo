const KEY='tijolo.statistics.v1';
export class Statistics {
  constructor(){this.data=this.#read();this.active=false;this.dirty=0;}
  #read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return{observedSeconds:Math.max(0,Number(d.observedSeconds)||0),sessions:Math.max(0,Number(d.sessions)||0),events:Math.max(0,Number(d.events)||0),cameraAdjustments:Math.max(0,Number(d.cameraAdjustments)||0),brickMoves:0};}catch{return{observedSeconds:0,sessions:0,events:0,cameraAdjustments:0,brickMoves:0};}}
  #save(){try{localStorage.setItem(KEY,JSON.stringify({...this.data,brickMoves:0}));}catch{}}
  start(){this.active=true;this.data.sessions++;this.#save();}
  pause(){this.active=false;this.#save();}
  tick(dt){if(!this.active)return;this.data.observedSeconds+=dt;this.dirty+=dt;if(this.dirty>=5){this.dirty=0;this.#save();}}
  event(){this.data.events++;this.#save();}
  look(){this.data.cameraAdjustments++;this.#save();}
  get snapshot(){return{...this.data,brickMoves:0};}
  render(target){const s=this.snapshot;const duration=this.#time(s.observedSeconds);target.innerHTML=`<div class="stat"><strong>${duration}</strong><span>tempo observado</span></div><div class="stat"><strong>${s.events}</strong><span>eventos passivos</span></div><div class="stat"><strong>${s.cameraAdjustments}</strong><span>ajustes de câmera</span></div><div class="stat"><strong>0</strong><span>movimentações do tijolo</span></div><div class="stat"><strong>${s.sessions}</strong><span>vezes que a experiência começou</span></div>`;}
  formatDuration(){return this.#time(this.data.observedSeconds);}
  #time(seconds){const total=Math.floor(seconds),h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;return h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}m ${String(s).padStart(2,'0')}s`;}
}
