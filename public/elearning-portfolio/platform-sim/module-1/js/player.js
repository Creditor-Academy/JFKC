(function(){
'use strict';
var C=window.CONTENT,$=function(s,r){return (r||document).querySelector(s);};
var stage=$('#stage'),slideEl=$('#slide'),cc=$('#cc'),cctx=$('#cctx'),cue=$('#cue'),bNext=$('#bNext'),bBack=$('#bBack'),hint=$('#hint');
var au=new Audio();au.preload='auto';window.__alog=[];
var P=window.P={C:C,defs:[],i:0,state:{},ccOn:true,timers:[],token:0,cleanups:[],demo:/[?&]demo/.test(location.search),scale:1};
if(P.demo){au.muted=true;P.ccOn=false;$('#bCC').setAttribute('aria-pressed','false');}
function st(i){var id=C.slides[i].id;return P.state[id]||(P.state[id]={visited:{},done:false,data:{}});}P.st=st;
function fit(){var s=Math.min(window.innerWidth/1280,window.innerHeight/720);stage.style.transform='scale('+s+')';P.scale=s;}
window.addEventListener('resize',fit);fit();
P.later=function(fn,ms){var t=setTimeout(fn,ms);P.timers.push(t);return t;};
P.wait=function(ms){var tk=P.token;return new Promise(function(res,rej){P.later(function(){if(tk!==P.token)rej('left');else res();},ms);});};
P.onLeave=function(fn){P.cleanups.push(fn);};
var curPlay=null;
function chunks(t){var ss=t.match(/[^.!?]+[.!?]+["\u201d]?\s*|[^.!?]+$/g)||[t];var out=[],cur='';ss.forEach(function(x){if((cur+x).length>105&&cur){out.push(cur.trim());cur=x;}else cur+=x;});if(cur.trim())out.push(cur.trim());return out;}
function showCC(t){cctx.textContent=t||'';cc.classList.toggle('on',!!t&&P.ccOn);}
P.stop=function(){if(curPlay){var c=curPlay;curPlay=null;au.pause();clearTimeout(c.fb);clearTimeout(c.iv);window.__alog.push({k:c.k,ev:'stop',t:Date.now()});c.resolve('stopped');}showCC('');};
P.play=function(k){P.stop();var text=C.clips[k];if(!text)return Promise.resolve('none');
  return new Promise(function(resolve){var c={k:k,resolve:resolve};curPlay=c;var ch=chunks(text),t0=Date.now(),ci=-1;
    var tick=function(){if(curPlay!==c)return;var fr=(au.duration&&!au.paused)?au.currentTime/au.duration:(Date.now()-t0)/((C.durations[k]||3)*1000);var acc=0,idx=ch.length-1;for(var j=0;j<ch.length;j++){acc+=ch[j].length;if(fr<=acc/text.length){idx=j;break;}}if(idx!==ci){ci=idx;showCC(ch[idx]);window.__alog.push({k:k,ev:'cc',i:idx,t:Date.now(),at:au.currentTime});}c.iv=setTimeout(tick,120);};
    tick();
    var finish=function(){if(curPlay!==c)return;clearTimeout(c.iv);curPlay=null;window.__alog.push({k:k,ev:'end',t:Date.now()});P.later(function(){if(!curPlay)showCC('');},450);resolve('ended');};
    au.onended=finish;au.src='assets/audio/'+k+'.mp3';window.__alog.push({k:k,ev:'play',t:Date.now()});
    var pr=au.play();if(pr&&pr.catch)pr.catch(function(){if(curPlay!==c)return;c.fb=setTimeout(finish,(C.durations[k]||3)*1000+200);});});};
P.playing=function(){return !!curPlay;};
P.idle=function(){return new Promise(function(res){(function chk(){if(!curPlay)res();else setTimeout(chk,120);})();});};
P.dur=function(k){return (C.durations[k]||3)*1000;};
var POSE={wave:'waving hello',point:'pointing to the content',think:'thinking',thumbs:'giving a thumbs-up',tablet:'holding a tablet'};
P.avatar=function(pose,cls){return '<div class="avatar '+(cls||'')+'"><img class="float" src="assets/img/anika_'+pose+'.webp" alt="Anika Rao, your sales enablement coach, '+POSE[pose]+'"></div>';};
P.face=function(cls){return '<img class="face-img '+(cls||'')+'" src="assets/img/anika_face.webp" alt="">';};
function setNext(){var s=st(P.i),last=P.i===C.slides.length-1,ok=s.done&&!last;
  bNext.setAttribute('aria-disabled',ok?'false':'true');bNext.classList.toggle('ready',ok&&P.i>0);
  bNext.setAttribute('aria-label',ok?'Next':'Next (locked)');
  bBack.setAttribute('aria-disabled',P.i===0?'true':'false');
  hint.textContent=last?'':(s.done?'':(P.defs[P.i]&&P.defs[P.i].hint)||'');}
P.showCue=function(){cue.classList.add('on');cc.classList.add('up');};
P.complete=function(){st(P.i).done=true;setNext();buildMenu();};
P.allDone=function(){var tk=P.token;(P.demo?new Promise(function(r){setTimeout(r,700);}):P.idle()).then(function(){if(tk!==P.token)return;P.complete();P.showCue();P.play('next');});};
P.track=function(ids,onMark){var s=st(P.i);return{mark:function(id){var first=!s.visited[id];s.visited[id]=true;var n=ids.filter(function(x){return s.visited[x];}).length;if(onMark)onMark(n,ids.length,id);if(first&&n===ids.length&&!s.done)P.allDone();return first;},count:function(){return ids.filter(function(x){return s.visited[x];}).length;},seen:function(id){return !!s.visited[id];}};};
function pad(n){return (n<10?'0':'')+n;}
var MODES={intro:['Welcome','spark'],learn:['Learn','book'],tour:['Tour','compass'],watch:['Watch it','eye'],try:['Try it','hand'],watchtry:['Watch + Try','eyehand'],explore:['Explore','chart'],test:['Test it','target'],results:['Results','award']};
P.go=function(i){if(i<0||i>=C.slides.length)return;P.token++;P.timers.forEach(clearTimeout);P.timers=[];P.stop();
  var cl=P.cleanups;P.cleanups=[];cl.forEach(function(f){try{f();}catch(e){}});
  cue.classList.remove('on');cc.classList.remove('up');closeMenu();
  P.i=i;var s=C.slides[i];$('#snum').textContent=pad(i+1);$('#stot').textContent=pad(C.slides.length);$('#ctitle').textContent=C.title;
  var m=MODES[s.mode]||MODES.intro,me=$('#mode');me.className='mode m-'+s.mode;$('#modeTx').textContent=m[0];$('#modeIco').innerHTML=P.icon(m[1],16);
  me.animate([{transform:'scale(.85)',opacity:.3},{transform:'scale(1.06)'},{transform:'none',opacity:1}],{duration:450,easing:'ease-out'});
  var sg=$('#segs');sg.innerHTML='';C.slides.forEach(function(x,k){var e=document.createElement('i');if(k<i)e.className='on';if(k===i)e.className='cur';sg.appendChild(e);});
  slideEl.innerHTML='';var root=document.createElement('div');root.className='sl s-'+s.id;slideEl.appendChild(root);
  setNext();var def=P.defs[i];def.render(root,s,st(i));setNext();buildMenu();
  if(!def.noIntro)P.play(s.id+'_intro');
  if(st(i).done&&def.cue!==false)P.showCue();
  slideEl.focus({preventScroll:true});};
P.next=function(){if(bNext.getAttribute('aria-disabled')==='true'){bNext.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:300});return;}P.go(P.i+1);};
P.back=function(){if(P.i>0)P.go(P.i-1);};
bNext.onclick=P.next;bBack.onclick=P.back;$('#bReplay').onclick=function(){var s=st(P.i);if(P.defs[P.i].resetOnReplay&&!s.done){P.state[C.slides[P.i].id]=null;}P.go(P.i);};
$('#bCC').onclick=function(){P.ccOn=!P.ccOn;this.setAttribute('aria-pressed',P.ccOn);cc.classList.toggle('on',P.ccOn&&!!curPlay&&!!cctx.textContent);};
var drawer=$('#drawer'),scrim=$('#scrim');drawer.inert=true;
function maxReach(){for(var k=0;k<C.slides.length;k++){if(!st(k).done)return k;}return C.slides.length-1;}
function buildMenu(){var m=$('#mlist');m.innerHTML='';var mr=maxReach();C.slides.forEach(function(s,k){var li=document.createElement('li'),b=document.createElement('button'),d=st(k).done;if(d)li.className='done';if(k===P.i)b.className='cur';if(k>mr)b.disabled=true;
  b.innerHTML='<span class="n">'+(d?'✓':pad(k+1))+'</span><span class="mt">'+s.menu+'</span><span class="mm">'+(MODES[s.mode]||MODES.intro)[0]+'</span>';b.setAttribute('aria-label','Slide '+(k+1)+': '+s.menu+(d?' (completed)':'')+(k>mr?' (locked)':''));b.onclick=function(){P.go(k);};li.appendChild(b);m.appendChild(li);});}
function openMenu(){drawer.inert=false;drawer.classList.add('open');scrim.classList.add('on');$('#bMenu').setAttribute('aria-expanded','true');(drawer.querySelector('button.cur')||$('#bClose')).focus();}
function closeMenu(){if(!drawer.classList.contains('open'))return;drawer.inert=true;drawer.classList.remove('open');scrim.classList.remove('on');$('#bMenu').setAttribute('aria-expanded','false');}
P.openMenu=openMenu;
$('#bMenu').onclick=function(){drawer.classList.contains('open')?closeMenu():openMenu();};$('#bClose').onclick=closeMenu;scrim.onclick=closeMenu;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();if(drawer.classList.contains('open'))return;var t=e.target;if(t&&t.closest&&t.closest('input,textarea,.appframe,[data-keys]'))return;if(e.key==='ArrowRight')P.next();if(e.key==='ArrowLeft')P.back();});
var I={
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3 15.5a1.5 1.5 0 0 1 2.3-2l2.7 2.5"/>',
 eyehand:'<path d="M1.5 9s2.2-4.5 6.5-4.5S14.5 9 14.5 9 12.3 13.5 8 13.5 1.5 9 1.5 9z"/><circle cx="8" cy="9" r="1.8"/><path d="M15 21v-6.5a1.2 1.2 0 0 1 2.4 0V17l2.6.6a1.6 1.6 0 0 1 1.2 1.8L21 21"/>',
 chart:'<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
 play:'<path d="M7 4.5v15l12-7.5z"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 reset:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 kanban:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 note:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 cursor:'<path d="M5 3l14 8-6 1.5L10 19z"/>',
 drag:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'
};
P.icon=function(n,s,cls){return '<svg class="ico '+(cls||'')+'" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';};
P.register=function(d){P.defs.push(d);};
P.start=function(){P.go(0);};
})();
