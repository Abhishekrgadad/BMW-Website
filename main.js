'use strict';
const $ = (q, root = document) => root.querySelector(q);
const all = (q, root = document) => Array.from(root.querySelectorAll(q));
const scenes = all('.scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = n => n.toFixed(4);
const clamp = (n, low=0, high=1) => Math.max(low, Math.min(n,high));
function smooth(a,b,v) {
  const t = clamp((v-a)/(b-a));
  return t*t*(3-2*t);
}
const details = {
  lighting:['Exterior','Twin LED headlights','face','The headlamps meet the kidney grilles in one dark band. Two angled LED elements sit at each outer edge. Optional BMW Iconic Glow traces the grille with light.',['taillights','frunk']],
  taillights:['Exterior','Rear lights','rear','Look at the outer corners of the boot lid. The light strips turn down at the edges to form a shallow L, carrying the front light signature around to the rear.',['lighting','handles']],
  rims:['Exterior','Alloy wheels','rim','The i3 offers light-alloy wheels from 19 to 21 inches. The two-tone design shown here pairs polished faces with dark recesses. Wheel and tyre choice also affects driving range.',['handles','joy']],
  handles:['Exterior','Flush door handles','handle','The door handles sit level with the body while driving. Unlock the car and they extend from the doors, then retract to restore the smooth side profile.',['rims','taillights'],'handles'],
  frunk:['Storage','Front storage','frunk','Lift the bonnet to find a 31-litre compartment. It keeps a coiled charging cable within reach, leaving the 420-litre rear boot available for luggage.',['port','rear']],
  cockpit:['Interior','Driver’s cockpit','dash','The dashboard curves around the driver. A projection along the windscreen, an angled touchscreen and controls on the steering wheel work together as BMW Panoramic iDrive.',['vision','screen','wheel']],
  vision:['Panoramic iDrive','Panoramic Vision','display','Driving information appears on a dark strip along the base of the windscreen. Speed and range sit in front of the driver. The other areas can show widgets that passengers can see too.',['screen','wheel'],'vision'],
  wheel:['Panoramic iDrive','Steering wheel','wheel','The multifunction wheel has touch-sensitive controls with haptic feedback. Buttons light up when their functions are available. The optional Digital White finish is shown here.',['vision','screen']],
  screen:['Panoramic iDrive','Central Display','dash','The 17.9-inch touchscreen angles toward the driver. BMW Operating System X lets you arrange shortcuts and send selected widgets from here to Panoramic Vision.',['vision','ambient']],
  ambient:['Interior','Ambient lighting','trim','Light shines through the passenger-side trim. Choose a personal background image for the Central Display and the ambient lighting can pick up its colours.',['screen','seats']],
  seats:['Interior','Multifunction seats','seats','The optional front seats offer electric adjustment of the seat angle, backrest width and lumbar support. Seven massage programmes let you change the intensity during a journey.',['roof','rear']],
  roof:['Interior','Panoramic sunroof','roof','An optional fixed glass roof extends above both rows. Tinted, layered glass allows daylight in while reducing ultraviolet and infrared exposure.',['seats','rear']],
  rear:['Interior','Rear seating','bench','The rear bench seats three. The 2,897 mm wheelbase sets the distance between the axles, and a fold-down centre armrest divides the outer seats when you need it.',['roof','seats']],
  joy:['Performance','Heart of Joy','dynamics','BMW’s central driving computer coordinates power delivery, braking and energy recovery. As the car enters and leaves a corner, it adjusts how much torque each axle receives.',['frontMotor','rearMotor'],'motors'],
  frontMotor:['Electric xDrive','Front motor','chassis','An asynchronous motor drives the front wheels. It can add traction or support acceleration while the rear motor continues to deliver power. Together the motors produce up to 345 kW.',['battery','rearMotor']],
  battery:['Gen6 eDrive','High-voltage battery','chassis','The 108.7 kWh battery sits flat between the axles. Cylindrical cells pack directly into the battery housing, keeping the heaviest part of the electric drivetrain low in the car.',['port','frontMotor','rearMotor']],
  rearMotor:['Electric xDrive','Rear motor','chassis','An electrically excited synchronous motor drives the rear axle. The motor creates its rotor field with an electric current, allowing the system to adjust that field as the load changes.',['frontMotor','joy']],
  port:['Charging','Fast charging','plug','At a compatible high-power charger, the i3 can add up to 423 km of WLTP range in ten minutes. Charging from 10 to 80% takes as little as 21 minutes in ideal conditions.',['home','frunk','battery'],'plug'],
  home:['Charging','Home charging','bidirectional','The standard AC charger accepts up to 11 kW. With optional AC Charging Professional and a suitable wallbox, the i3 can charge at up to 22 kW.',['port','battery']]
};
function makeButton(title, label, handler) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = title;
  b.setAttribute('aria-label', label);
  b.addEventListener('click',handler);
  return b;
}
for (const layer of all('[data-parts]')) {
  layer.dataset.parts.split(';').forEach((part,i)=>{
    const [key,x,y] = part.split(',');
    const label = details[key][1];
    const mark = makeButton('', 'Explore '+label, () => openDetail(key));
    mark.className = 'spot';
    mark.style.left=x+'%'; mark.style.top=y+'%';
    mark.style.setProperty('--delay', (i*.54)+'s');
    mark.innerHTML = '<i></i><span>'+label+'</span>';
    mark.setAttribute('aria-haspopup','dialog');
    layer.append(mark);
  });
}
const specGroups = [
  ['Performance', [['Drive','Dual-motor all-wheel drive'],['Maximum output','345 kW (469 hp)'],['Peak torque','645 Nm'],['0–100 km/h','4.7 s'],['Top speed','200 km/h']]],
  ['Range & charging',[['Electric range (WLTP)','729–912 km'],['Battery capacity','108.7 kWh'],['Electrical architecture','800 V'],['Max. DC charging','400 kW'],['DC charging 10–80%','From 21 min'],['Range in 10 min (WLTP)','Up to 423 km'],['AC charging','11 kW / 22 kW optional']]],
  ['Dimensions & storage',[['Length','4,760 mm'],['Width, excluding mirrors','1,865 mm'],['Height','1,480 mm'],['Wheelbase','2,897 mm'],['Boot volume','420 litres'],['Front storage','31 litres']]],
  ['Interior & technology',[['Seating','5 seats'],['Central Display','17.9 inches'],['Interface','BMW Panoramic iDrive'],['Operating system','BMW Operating System X'],['3D head-up display','Optional'],['Panoramic sunroof','Optional']]]
];
for (const [i,[group,rows]] of specGroups.entries()){
  const block=document.createElement('details');
  block.open=i===0;
  block.innerHTML='<summary>'+group+'</summary><dl>'+rows.map(([label,val])=>'<div><dt>'+label+'</dt><dd>'+val+'</dd></div>').join('')+'</dl>';
  $('#specs-list').append(block);
}
const sheet=$('#spec-sheet'), detail=$('#detail'), film=$('#film'), feature=$('#feature'), ambient=$('#ambient');
const road=$('#road'), cabinLight=$('#ignition');
let soundOn=false, roadPaused=reduced.matches, activeIndex=-1, replay=false;
function updateAudio(){
  const playing=soundOn&&!film.open&&!document.hidden;
  if(playing){
    ambient.volume=.65;
    ambient.play().catch(e=>{if(e.name==='NotAllowedError'){soundOn=false;updateAudio()}});
  }else ambient.pause();
  $('.sound').setAttribute('aria-pressed',soundOn);
  $('#sound-label').textContent=soundOn?'Sound on':'Sound off';
}
$('.sound').onclick=()=>{soundOn=!soundOn;updateAudio()};
function setMotion(){
  const allowed=!document.hidden&&!$('dialog[open]')&&!$('html').classList.contains('open-menu');
  if(allowed&&activeIndex===5&&!roadPaused)road.play().catch(()=>{});
  else road.pause();
  if(!allowed && replay) cabinLight.pause();
  if(allowed && replay) cabinLight.play().catch(()=>{cabinLight.classList.remove("ready")});
  $('#motion use').setAttribute('href',roadPaused?'#play':'#pause');
  $('#motion').setAttribute('aria-label',roadPaused?'Play driving video':'Pause driving video');
}
$('#motion').onclick=()=>{loadOptional(road);roadPaused=!roadPaused;setMotion()};
document.addEventListener('visibilitychange',()=>{updateAudio();setMotion()});
function openDialog(dialog){
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  setMotion();
}
function openDetail(key){
  const [group,title,img,body,related,clip]=details[key];
  $('#detail-group').textContent=group;
  $('#detail-title').textContent=title;
  $('#detail-body').textContent=body;
  const media=$('.detail-media');
  const photo=new Image();
  photo.src='assets/'+img+'.webp';
  photo.alt=title;
  if(img==='chassis'){
    photo.style.objectPosition=({frontMotor:'20% 60%',rearMotor:'88% 42%',battery:'50% 54%'})[key];
  }
  if(img==='dash'||img==='face')photo.style.objectPosition='center 58%';
  media.replaceChildren(photo);
  if(clip){
    const player=document.createElement('video');
    player.src='assets/'+clip+'.mp4';
    player.muted=true;player.playsInline=true;player.loop=true;
    player.controls=true;
    if(clip==='vision')player.className='wide';
    player.setAttribute('aria-label',title);
    player.poster=photo.src;
    media.append(player);
    if(!reduced.matches)player.play().catch(()=>{});
  }
  $('#related').replaceChildren(...related.map(next=>makeButton(details[next][1],details[next][1],()=>openDetail(next))));
  openDialog(detail);
  $('.close',detail).focus({preventScroll:true});
}
for(const b of all('[data-detail]'))b.addEventListener('click',()=>openDetail(b.dataset.detail));
for(const b of all('[data-specs]'))b.addEventListener('click',()=>{
  const notes=b.closest('.credits');
  openDialog(sheet);
  if(notes) sheet.scrollTop=sheet.scrollHeight;
});
$('#playFilm').onclick=()=>{
  openDialog(film);
  updateAudio();
  feature.currentTime=0;
  feature.volume=.56;
  feature.play().catch(()=>{});
};
for(const dialog of all('dialog')){
  $('.close',dialog).onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
    if(dialog===film){feature.pause();updateAudio()}
    if(dialog===detail)$('.detail-media').replaceChildren();
    setMotion();
  });
}
const menu=$('.menu');
function toggleMenu(open){
  document.documentElement.classList.toggle('open-menu',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close menu':'Menu');
  $('#story').inert=open;
  setMotion();
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false');
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}
});
for (const choice of all('[data-lamp]'))choice.onclick=()=>{
  const rear=choice.dataset.lamp==='rear';
  $('.lights').classList.toggle('back',rear);
  $('#lamp-title').textContent=rear?'Rear lights':'Twin headlights';
  $('#lamp-text').textContent=rear?'Slim L-shaped lights stretch to the outer edges of the boot lid, emphasising the width of the car.':'A fine line of light brings the two kidney grilles and LED headlights together.';
  for (const b of all('[data-lamp]')) b.setAttribute('aria-pressed',b===choice);
};
const paints=['M Le Castellet Blue','Alpine White','Black Sapphire','Space Silver'];
const finishes=['Digital White','Contemporary Black','Castanea','M Black'];
function buildPalette(type,names,colours) {
  const group=$('#'+type+'-choice');
  const view=$('.'+type+' .selection');
  let token=0;
  names.forEach((name,i)=>{
    const b=makeButton('',name,async ()=>{
      const v=++token;
      const photo=new Image();
      photo.src='assets/'+type+i+'.webp';
      try {await photo.decode()} catch {return}
      if(v!==token)return;
      const temp=view.cloneNode();
      temp.removeAttribute('data-src');
      temp.setAttribute('aria-hidden','true');
      view.after(temp);
      view.src=photo.src;view.alt=(type==='paint'?'BMW i3 in ':'BMW i3 interior in ')+name;
      if(type==='paint')$('.spec-car').src=view.src;
      for (const mark of all('button',group))mark.setAttribute('aria-pressed',mark===b);
      $('span',group).textContent=name;
      temp.animate([{opacity:1},{opacity:0}],{duration:reduced.matches?0:400,easing:'ease-out',fill:'forwards'}).finished.then(()=>temp.remove());
    });
    b.className='swatch';
    b.title=name;
    b.setAttribute('aria-pressed',i===0);
    b.style.setProperty('--swatch','linear-gradient(145deg,'+colours[i]+')');
    $('.palette',group).append(b);
  });
}
buildPalette('paint',paints,['#082660,#4694fc 40%,#0a378d 65%,#03173b','#e6e6e3,#fff 55%,#aaaeb4','#020206,#4a4e57 41%,#090b0d 79%','#93989d,#e1e1df 43%,#6e747c']);
buildPalette('cabin',finishes,['#b3b5b8,#f3f4f6 60%,#919292','#121315,#42444a 45%,#202124','#663425,#bc7254 52%,#5f291c','#07080a,#131519 72%,#1958ae 73%,#1d4381 81%,#ce2c3c 82%']);
// Scroll position drives small camera movements. Crossing a boundary starts one
// reversible handoff. No scroll correction or delayed snap on pointer release.
const positions=[0,.95,1.94,3.14,4.24,5.26,6.29,7.53,8.59];
const chapters={overview:0,exterior:1,interior:3,performance:5,charging:7};
const story=$('#story'), header=$('#header'), nav=all('nav a');
const scan=$('.scan'), chargeBar=$('.level span'), percentage=$('#percentage');
const panels=scenes.map(scene=>({
  scene,visual:$('.visual',scene),copy:all('.copy',scene),points:all('.spots',scene),
  images:all('img.photo',scene),video:$('video.photo',scene),ready:false
}));
const last=positions.length-1;
let unit, lastWidth=innerWidth, lastHeight=innerHeight;
let frame=0, lastTime=0, cursor=0, raw=0, desired=0, transition=null, charge=-1;

function loadOptional(player){
  if(!player.dataset.src)return;
  player.preload='auto';
  player.src=player.dataset.src;
  player.removeAttribute('data-src');
}
function warm(i,includeVideo=false){
  const panel=panels[i];
  if(!panel)return;
  if(!panel.ready){
    panel.ready=true;
    for(const img of panel.images){
      img.decoding='async';
      if(img.dataset.src){
        img.src=img.dataset.src;
        img.removeAttribute('data-src');
      }
      img.decode().catch(()=>{});
    }
  }
  if(includeVideo&&panel.video&&!reduced.matches)loadOptional(panel.video);
}
function prepare(i){
  warm(i,true);
  warm(i+1,true);
  warm(i-1,true);
  warm(i+2);
  warm(i-2);
}
// Only seek on entry or explicit replay. The decoder can then run continuously.
function welcome(rate){
  loadOptional(cabinLight);
  cabinLight.currentTime=0;
  cabinLight.playbackRate=rate;
  replay=true;
  setMotion();
}
$('#replay').onclick=()=>welcome(1);
cabinLight.addEventListener('ended',()=>{replay=false});
for(const player of [cabinLight,road]){
  player.addEventListener('playing',()=>player.classList.add('ready'));
  player.addEventListener('error',()=>{
    player.classList.remove('ready');
    $(player===road?'#motion':'#replay').hidden=true;
  });
}

function measure(){
  unit=innerHeight;
  story.style.height=(Math.round(unit*positions[last])+unit)+'px';
  lastWidth=innerWidth;lastHeight=innerHeight;
}
function chapterPosition(){
  const p=clamp(scrollY/unit,0,positions[last]);
  let j=0;
  while(j<last-1&&positions[j+1]<=p)j++;
  return j+(p-positions[j])/(positions[j+1]-positions[j]);
}
function jump(index,immediate=false){
  warm(index,true);
  window.scrollTo({top:Math.round(unit*positions[index]),behavior:'instant'});
  raw=desired=index;
  if(immediate||reduced.matches)showStill(index);
  else requestPaint();
}
function toHash(fast=false){
  const name=location.hash.slice(1);
  if(Object.hasOwn(chapters,name))jump(chapters[name],fast);
}
for(const a of all('a[href^="#"]'))a.addEventListener('click',e=>{
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  e.preventDefault();
  if(menu.getAttribute('aria-expanded')==='true')toggleMenu(false);
  const id=a.hash.slice(1);
  if(id==='exterior'&&$('.lights').classList.contains('back'))$('[data-lamp=front]').click();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  jump(chapters[id]);
});
window.addEventListener('popstate',()=>location.hash?toHash():jump(0));

function setActive(i){
  if(activeIndex===i)return;
  if(activeIndex===3){replay=false;cabinLight.pause()}
  if(activeIndex>=0){
    scenes[activeIndex].inert=true;
    scenes[activeIndex].classList.remove('active');
  }
  activeIndex=i;
  scenes[i].inert=false;
  scenes[i].classList.add('active');
  for(const a of nav){
    if(a.hash==='#'+scenes[i].dataset.chapter)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  prepare(i);
  if(i===3&&!reduced.matches)welcome(3);
  else setMotion();
}
function zoomFor(i,t){
  switch(i){
    case 0:return 1+1.18*Math.pow(Math.max(0,t),1.75);
    case 1:return 1.08-.14*t;
    case 2:return 1+.09*Math.min(0,t)+1.55*Math.pow(Math.max(0,t),2.6);
    case 3:return 1.025-.054*t;
    case 4:return 1.03+.095*t;
    case 5:return 1.05-.075*t;
    case 6:return 1.03-.09*t;
    case 7:return 1.05-.1*t;
    default:return 1-.16*t;
  }
}
function pose(index,phase,alpha){
  const {scene,visual,copy,points}=panels[index];
  const distance=Math.abs(phase);
  const drift=clamp(cursor-index,-.55,.55)*.25;
  const t=reduced.matches?0:drift*(1-distance)+.76*phase;
  scene.style.opacity=fmt(alpha);
  visual.style.transform='scale('+fmt(zoomFor(index,t))+')';
  const fade=fmt(1-smooth(.025,.59,distance));
  const shift=index===0?'translate3d('+fmt(-t*92)+'px,0,0)':'translate3d(0,'+fmt(-t*68)+'px,0)';
  for(const el of copy){
    el.style.opacity=fade;
    el.style.transform=shift;
    el.style.pointerEvents=distance>.38?'none':'';
  }
  if(points.length){
    const opacity=fmt(1-smooth(.02,.35,distance));
    for(const group of points){
      group.style.setProperty('--points',opacity);
      group.classList.toggle('out',distance>.28);
    }
  }
  if(index===6){
    const progress=smooth(-.88,0,phase);
    scan.style.transform='translate3d('+fmt(100*progress)+'%,0,0)';
    scan.style.opacity=fmt(reduced.matches?0:Math.sin(progress*Math.PI));
  }
  if(index===7){
    const value=Math.round(10+70*smooth(-.75,0,phase));
    if(charge!==value){
      charge=value;
      percentage.firstChild.nodeValue=value+'%';
      chargeBar.style.transform='scaleX('+value/100+')';
    }
  }
}
function shade(value){
  header.style.setProperty('--navshade',fmt(value));
}
function showStill(i){
  transition=null;
  cursor=raw;
  for(const scene of scenes)scene.classList.remove('visible');
  setActive(i);
  shade(i===0?0:1);
  pose(i,0,1);
}
function begin(dest){
  if(transition){
    if(transition.from===dest){
      // A direction change retraces the same two frames without a flash.
      const t=transition;
      transition={from:t.to,to:t.from,progress:1-t.progress};
      setActive(dest);
      return;
    }
    // If two photos are already visible, finish the blend before showing a
    // third. Near either end we can drop the transparent layer immediately.
    if(transition.progress>.10&&transition.progress<.90)return;
    const keep=transition.progress<.5?transition.from:transition.to;
    const discard=keep===transition.from?transition.to:transition.from;
    scenes[discard].classList.remove('visible');
    scenes[keep].style.opacity='1';
    transition={from:keep,to:dest,progress:0};
  }else{
    transition={from:activeIndex,to:dest,progress:0};
  }
  scenes[transition.from].classList.add('visible');
  scenes[dest].classList.add('visible');
  setActive(dest);
}
function tick(now){
  frame=0;
  const dt=Math.max(1,now-lastTime);
  lastTime=now;
  if(reduced.matches){showStill(desired);return}
  if(desired!==activeIndex)begin(desired);
  // A short low-pass filter softens individual mouse wheel steps. The section
  // boundary uses the actual scroll position, independent of this camera drift.
  cursor+=(raw-cursor)*(1-Math.exp(-dt/30));
  if(Math.abs(raw-cursor)<.001)cursor=raw;
  if(transition){
    const t=transition;
    const duration=desired!==t.to?100:360-150*clamp((raw-t.to)*Math.sign(t.to-t.from)*1.8);
    t.progress=clamp(t.progress+dt/duration);
    const mix=smooth(0,1,t.progress);
    const direction=Math.sign(t.to-t.from);
    const topAlpha=direction>0?mix:1-mix;
    pose(t.from,direction*mix,direction>0?1:topAlpha);
    pose(t.to,direction*(mix-1),direction>0?topAlpha:1);
    shade(t.from===0?mix:t.to===0?1-mix:1);
    if(t.progress>=1){
      scenes[t.from].classList.remove('visible');
      scenes[t.to].classList.remove('visible');
      transition=null;
    }
  }else pose(activeIndex,0,1);
  if(transition||desired!==activeIndex||cursor!==raw)frame=requestAnimationFrame(tick);
}
function requestPaint(){
  raw=chapterPosition();
  // A narrow dead band keeps tiny trackpad reversals from toggling a boundary.
  if(Math.abs(raw-desired)>.515)desired=Math.round(raw);
  if(!frame){
    lastTime=performance.now()-12;
    frame=requestAnimationFrame(tick);
  }
}
window.addEventListener('scroll',requestPaint,{passive:true});
window.addEventListener('resize',()=>{
  if(innerWidth===lastWidth && Math.abs(innerHeight-lastHeight)<130 && matchMedia('(pointer:coarse)').matches)return;
  const progress=clamp(window.scrollY/unit,0,positions.at(-1));
  if(innerWidth>900&&menu.getAttribute('aria-expanded')==='true')toggleMenu(false);
  measure();
  window.scrollTo({top:Math.round(unit*progress),behavior:'instant'});
  requestPaint();
},{passive:true});
reduced.addEventListener('change',()=>{
  roadPaused=reduced.matches;
  if(reduced.matches){replay=false;cabinLight.pause();cabinLight.classList.remove('ready')}
  prepare(activeIndex);setMotion();requestPaint();
});
document.addEventListener('keydown',e=>{
  if($('dialog[open]')||document.documentElement.classList.contains('open-menu')||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='PageDown'||e.key==='PageUp'){
    e.preventDefault();
    jump(clamp(desired+(e.key==='PageDown'?1:-1),0,scenes.length-1));
  }
});
measure();
raw=chapterPosition();
desired=Math.round(raw);
showStill(desired);
if(location.hash)toHash(true);
