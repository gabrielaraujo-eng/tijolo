const EVENT_TEXT={tv:'A televisão mudou de ideia sobre o canal.',curtain:'A cortina ensaiou um gesto pequeno.',shadow:'Alguém passou do lado de fora. Talvez.',cat:'Um gato atravessou a sala como quem já esteve aqui.',rain:'Começou a chover, sem pedir licença.'};
export class Events {
  constructor(onEvent=()=>{}){this.onEvent=onEvent;this.current=null;this.wait=this.#nextWait();this.clock=0;}
  #nextWait(){return 48+Math.random()*72;}
  update(dt){this.clock+=dt;if(this.current){this.current.age+=dt;this.current.progress=Math.min(1,this.current.age/this.current.duration);if(this.current.age>=this.current.duration)this.current=null;}if(!this.current&&this.clock>=this.wait){this.clock=0;this.wait=this.#nextWait();const types=['tv','curtain','shadow','cat','rain'];const type=types[Math.floor(Math.random()*types.length)];this.current={type,age:0,duration:type==='shadow'||type==='cat'?8:6,progress:0};this.onEvent({type,text:EVENT_TEXT[type]});}return this.current;}
  reset(){this.current=null;this.clock=0;this.wait=this.#nextWait();}
}
