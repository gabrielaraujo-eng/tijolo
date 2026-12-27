const KEY = 'tijolo.preferences.v1';
export const DEFAULTS = Object.freeze({sensitivity:0.85,ambientVolume:0.22,eventVolume:0.42,interfaceVolume:0.24,quality:'standard',invertY:false});

export class Settings {
  constructor(){this.values={...DEFAULTS,...this.#read()};if(!['low','standard','high'].includes(this.values.quality))this.values.quality='standard';}
  #read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return {};}}
  save(){try{localStorage.setItem(KEY,JSON.stringify(this.values));}catch{}}
  get(name){return this.values[name];}
  set(name,value){if(!(name in DEFAULTS))return;this.values[name]=name==='invertY'?Boolean(value):name==='quality'?value:Number(value);this.save();}
  bind(){
    const pairs=[['sensitivity','sensitivityValue',v=>`${Number(v).toFixed(2)}×`],['ambientVolume','ambientVolumeValue',v=>`${Math.round(v*100)}%`],['eventVolume','eventVolumeValue',v=>`${Math.round(v*100)}%`],['interfaceVolume','interfaceVolumeValue',v=>`${Math.round(v*100)}%`]];
    for(const [id,out,format] of pairs){const el=document.getElementById(id),output=document.getElementById(out);el.value=this.values[id];output.value=format(this.values[id]);output.textContent=format(this.values[id]);el.addEventListener('input',()=>{this.set(id,el.value);output.value=format(this.values[id]);output.textContent=format(this.values[id]);document.dispatchEvent(new CustomEvent('settingschange',{detail:{key:id,value:this.values[id]}}));});}
    const quality=document.getElementById('quality');quality.value=this.values.quality;quality.addEventListener('change',()=>{this.set('quality',quality.value);document.dispatchEvent(new CustomEvent('settingschange',{detail:{key:'quality',value:quality.value}}));});
    const invert=document.getElementById('invertY');invert.checked=this.values.invertY;invert.addEventListener('change',()=>{this.set('invertY',invert.checked);document.dispatchEvent(new CustomEvent('settingschange',{detail:{key:'invertY',value:invert.checked}}));});
  }
}
