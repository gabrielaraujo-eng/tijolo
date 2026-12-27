import {Settings} from './settings.js';
import {Camera} from './camera.js';
import {Environment} from './environment.js';
import {Events} from './events.js';
import {AudioEngine} from './audio.js';
import {Statistics} from './statistics.js';

const $=id=>document.getElementById(id);
const iconLink=document.querySelector('link[rel="icon"]');
if(iconLink){const iconCanvas=document.createElement('canvas');iconCanvas.width=iconCanvas.height=64;const iconContext=iconCanvas.getContext('2d');if(iconContext){iconContext.fillStyle='#211b16';iconContext.fillRect(0,0,64,64);iconContext.fillStyle='#a85734';iconContext.fillRect(8,18,48,30);iconContext.fillStyle='#cc7950';iconContext.fillRect(12,21,40,3);iconContext.fillStyle='#713d2b';iconContext.fillRect(30,21,3,27);iconContext.fillRect(10,34,48,3);iconLink.href=iconCanvas.toDataURL('image/png');}}
const canvas=$('room'),settings=new Settings(),stats=new Statistics(),audio=new AudioEngine(settings),environment=new Environment(canvas,settings);
settings.bind();
let state='menu',returnTarget='menu',lastFrame=performance.now(),uiTimer=0,toastTimer=0,captionTimer=0,thoughtTimer=115,captionText='';
const screens={menu:$('menuScreen'),settings:$('settingsScreen'),about:$('aboutScreen'),pause:$('pauseScreen')};
const camera=new Camera(canvas,settings,()=>stats.look());
const events=new Events(e=>{stats.event();audio.event(e.type);showCaption(e.text,6);$('announcer').textContent=e.text;});

function show(screen){for(const [key,el] of Object.entries(screens)){const visible=key===screen;el.classList.toggle('hidden',!visible);el.setAttribute('aria-hidden',String(!visible));}if(screen==='about')stats.render($('statsGrid'));}
function showToast(text,duration=3500){const el=$('toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),duration);}
function showCaption(text,duration=4){const el=$('sceneCaption');el.textContent=text;el.classList.add('show');captionText=text;captionTimer=duration;}
function enterPlay(isNew=true){if(isNew){camera.reset();events.reset();environment.reset();stats.start();}else stats.start();state='playing';show(null);$('playHud').classList.remove('hidden','hidden-ui');$('playHud').setAttribute('aria-hidden','false');document.body.classList.add('is-playing');document.body.classList.remove('ui-hidden');audio.unlock();audio.resume();scheduleHudHide();if(isNew){showCaption('Primeiro, nada. Depois, talvez também nada.',5);showToast('Você está no mesmo lugar. Isso está funcionando.',3600);}lastFrame=performance.now();}
function pauseGame(){if(state!=='playing')return;state='paused';stats.pause();audio.suspend();show('pause');$('playHud').classList.add('hidden');$('playHud').setAttribute('aria-hidden','true');document.body.classList.remove('is-playing','ui-hidden');$('pauseRecord').textContent=`Tempo observado nesta experiência: ${stats.formatDuration()}. A sala ficou no mesmo lugar.`;}
function resumeGame(){if(state!=='paused')return;state='playing';show(null);$('playHud').classList.remove('hidden');$('playHud').setAttribute('aria-hidden','false');document.body.classList.add('is-playing');audio.resume();lastFrame=performance.now();scheduleHudHide();}
function openSettings(){returnTarget=state==='menu'?'menu':state==='paused'?'pause':'pause';show('settings');$('settingsTitle').focus?.();}
function backFromPanel(){show(returnTarget);if(returnTarget==='pause')$('pauseTitle').focus?.();else $('title').focus?.();}
function scheduleHudHide(){clearTimeout(uiTimer);document.body.classList.remove('ui-hidden');$('playHud').classList.remove('hidden-ui');uiTimer=setTimeout(()=>{if(state==='playing'){document.body.classList.add('ui-hidden');$('playHud').classList.add('hidden-ui');}},5400);}
function restart(){if(state==='playing')stats.pause();if(state==='paused')stats.pause();enterPlay(true);}
function returnToMenu(){if(state==='playing'||state==='paused')stats.pause();state='menu';events.reset();camera.reset();audio.suspend();document.body.classList.remove('is-playing','ui-hidden');$('playHud').classList.add('hidden');$('playHud').setAttribute('aria-hidden','true');show('menu');}

$('startButton').addEventListener('click',()=>enterPlay(true));$('resumeButton').addEventListener('click',resumeGame);$('hudPause').addEventListener('click',pauseGame);$('restartButton').addEventListener('click',restart);$('menuButton').addEventListener('click',returnToMenu);
document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.screen==='settings')openSettings();else if(button.dataset.screen==='about'){returnTarget=state==='paused'?'pause':'menu';show('about');}}));document.querySelectorAll('[data-back]').forEach(button=>button.addEventListener('click',backFromPanel));
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{showToast('Este navegador não permitiu tela cheia.');}});
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Sair':'Ativar';});
document.addEventListener('settingschange',e=>{if(e.detail.key.endsWith('Volume'))audio.setVolume(e.detail.key,e.detail.value);});
document.addEventListener('click',e=>{if(e.target.closest('button'))audio.tone('interface',520,.055,.018);});
document.addEventListener('pointermove',()=>{if(state==='playing')scheduleHudHide();},{passive:true});
window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!screens.settings.classList.contains('hidden')||!screens.about.classList.contains('hidden')){backFromPanel();e.preventDefault();}else if(state==='playing'){pauseGame();e.preventDefault();}else if(state==='paused'){resumeGame();e.preventDefault();}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pauseGame();});

function frame(now){const dt=Math.min(.05,(now-lastFrame)/1000||0);lastFrame=now;if(state==='playing'){camera.update(dt);environment.update(dt);const active=events.update(dt);stats.tick(dt);environment.render(camera,active);thoughtTimer-=dt;if(thoughtTimer<=0){thoughtTimer=115+Math.random()*125;const thoughts=['O tapete está fazendo o possível.','A sala não sabe que está sendo observada.','A xícara esfriou sem nenhuma pressa.','Por enquanto, tudo permanece perfeitamente aqui.'];showCaption(thoughts[Math.floor(Math.random()*thoughts.length)],4);}}else if(state==='menu'){environment.update(dt);environment.render(camera,null);}else if(state==='paused'){environment.render(camera,events.current);}if(captionTimer>0){captionTimer-=dt;if(captionTimer<=0)$('sceneCaption').classList.remove('show');}requestAnimationFrame(frame);}
requestAnimationFrame(frame);
