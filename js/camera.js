export class Camera {
  constructor(canvas,settings,onLook=()=>{}){this.canvas=canvas;this.settings=settings;this.onLook=onLook;this.yaw=0;this.pitch=0;this.targetYaw=0;this.targetPitch=0;this.dragging=false;this.lastX=0;this.lastY=0;this.pointerType='mouse';this.lastCount=0;this.#bind();}
  #bind(){
    this.canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){this.dragging=true;this.lastX=e.clientX;this.lastY=e.clientY;this.pointerType='touch';this.canvas.setPointerCapture(e.pointerId);}});
    this.canvas.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'){if(!this.dragging)return;const dx=e.clientX-this.lastX,dy=e.clientY-this.lastY;this.lastX=e.clientX;this.lastY=e.clientY;this.#addDelta(dx,dy);return;}
      if(e.pointerType==='mouse'&&document.body.classList.contains('is-playing')){const r=this.canvas.getBoundingClientRect(),s=this.settings.get('sensitivity');this.targetYaw=this.#clamp(((e.clientX-r.left)/r.width-.5)*1.38*s,-.88,.88);const inv=this.settings.get('invertY')?-1:1;this.targetPitch=this.#clamp(((e.clientY-r.top)/r.height-.5)*-.42*s*inv,-.18,.18);this.pointerType='mouse';}
    });
    const release=()=>{this.dragging=false;};this.canvas.addEventListener('pointerup',release);this.canvas.addEventListener('pointercancel',release);
    window.addEventListener('keydown',e=>{if(!document.body.classList.contains('is-playing'))return;const step=.045*this.settings.get('sensitivity');if(['ArrowLeft','a','A'].includes(e.key)){this.targetYaw=this.#clamp(this.targetYaw-step,-.88,.88);e.preventDefault();}if(['ArrowRight','d','D'].includes(e.key)){this.targetYaw=this.#clamp(this.targetYaw+step,-.88,.88);e.preventDefault();}if(['ArrowUp','w','W'].includes(e.key)){this.targetPitch=this.#clamp(this.targetPitch+step*(this.settings.get('invertY')?-1:1),-.18,.18);e.preventDefault();}if(['ArrowDown','s','S'].includes(e.key)){this.targetPitch=this.#clamp(this.targetPitch-step*(this.settings.get('invertY')?-1:1),-.18,.18);e.preventDefault();}});
  }
  #addDelta(dx,dy){const s=this.settings.get('sensitivity');this.targetYaw=this.#clamp(this.targetYaw+dx/innerWidth*.95*s,-.88,.88);this.targetPitch=this.#clamp(this.targetPitch+dy/innerHeight*.55*s*(this.settings.get('invertY')?-1:1),-.18,.18);}
  #clamp(n,min,max){return Math.max(min,Math.min(max,n));}
  update(dt){const ease=1-Math.exp(-dt*5.5);const prev=this.yaw;this.yaw+=(this.targetYaw-this.yaw)*ease;this.pitch+=(this.targetPitch-this.pitch)*ease;if(Math.abs(this.yaw-prev)>.002&&Math.abs(this.yaw-this.lastCount)>.09){this.lastCount=this.yaw;this.onLook();}}
  reset(){this.yaw=0;this.pitch=0;this.targetYaw=0;this.targetPitch=0;}
}
