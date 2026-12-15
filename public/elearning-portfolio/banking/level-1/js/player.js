(function(){
'use strict';
var C=window.CONTENT, $=function(s,r){return (r||document).querySelector(s)};
var stage=$('#stage'), slideEl=$('#slide'), cc=$('#cc'), cue=$('#cue'), bNext=$('#bNext'), bBack=$('#bBack'), hint=$('#hint');
var au=new Audio(); au.preload='auto';
window.__alog=[];
var P=window.P={C:C,defs:[],i:0,state:{},ccOn:true,timers:[],token:0,cur:null,demo:/[?&]demo/.test(location.search)};
if(P.demo){au.muted=true;P.ccOn=false;$('#bCC').setAttribute('aria-pressed','false');}
function st(i){var id=C.slides[i].id;return P.state[id]||(P.state[id]={visited:{},done:false,data:{}});}
P.st=st;
// ---- scaling
function fit(){var s=Math.min(window.innerWidth/1280,window.innerHeight/720);stage.style.transform='scale('+s+')';}
window.addEventListener('resize',fit);fit();
// ---- timers
P.later=function(fn,ms){var t=setTimeout(fn,ms);P.timers.push(t);return t;};
function clearTimers(){P.timers.forEach(clearTimeout);P.timers=[];}
// ---- audio + captions
var curPlay=null;
function chunks(t){var ss=t.match(/[^.!?]+[.!?]+["\u201d]?\s*|[^.!?]+$/g)||[t];var out=[],cur='';ss.forEach(function(x){if((cur+x).length>115&&cur){out.push(cur.trim());cur=x;}else cur+=x;});if(cur.trim())out.push(cur.trim());return out;}
function showCC(text){cc.textContent=text||'';cc.classList.toggle('on',!!text&&P.ccOn);}
P.stop=function(){if(curPlay){var c=curPlay;curPlay=null;au.pause();clearTimeout(c.fb);clearTimeout(c.iv);window.__alog.push({k:c.k,ev:'stop',t:Date.now()});c.resolve('stopped');}showCC('');};
P.play=function(k){
  P.stop();
  var text=C.clips[k]; if(!text) return Promise.resolve('none');
  return new Promise(function(resolve){
    var c={k:k,resolve:resolve,fb:null}; curPlay=c;
    var ch=chunks(text),t0=Date.now(),ci=-1;
    var tick=function(){if(curPlay!==c)return;var fr=(au.duration&&!au.paused)?au.currentTime/au.duration:(Date.now()-t0)/((C.durations[k]||3)*1000);var acc=0,tot=text.length,idx=ch.length-1;for(var j=0;j<ch.length;j++){acc+=ch[j].length;if(fr<=acc/tot){idx=j;break;}}if(idx!==ci){ci=idx;showCC(ch[idx]);}c.iv=setTimeout(tick,150);};
    tick();
    var finish=function(){if(curPlay!==c)return;clearTimeout(c.iv);curPlay=null;window.__alog.push({k:k,ev:'end',t:Date.now()});P.later(function(){if(!curPlay)showCC('');},500);resolve('ended');};
    au.onended=finish;
    au.src='assets/audio/'+k+'.mp3';
    window.__alog.push({k:k,ev:'play',t:Date.now()});
    var pr=au.play();
    if(pr&&pr.catch)pr.catch(function(){ if(curPlay!==c)return; c.fb=setTimeout(finish,(C.durations[k]||3)*1000+200); });
  });
};
P.idle=function(){return new Promise(function(res){(function chk(){if(!curPlay)res();else setTimeout(chk,150);})();});};
P.dur=function(k){return (C.durations[k]||3)*1000;};
// ---- avatar helper
P.avatar=function(pose,cls,style){return '<div class="avatar '+(cls||'')+'" style="'+(style||'')+'"><img src="assets/img/aisha_'+pose+'.webp" alt="Aisha Rao, your guide, '+({wave:'waving hello',explain:'explaining',thumbs:'giving a thumbs-up',think:'thinking'}[pose])+'" class="float"></div>';};
P.pose=function(el,pose){var img=el.querySelector('img');if(!img||img.src.indexOf('aisha_'+pose)>-1)return;img.style.transition='opacity .25s';img.style.opacity=0;setTimeout(function(){img.src='assets/img/aisha_'+pose+'.webp';img.onload=function(){img.style.opacity=1;};},220);};
// ---- completion / nav
function setNext(){var s=st(P.i);var last=P.i===C.slides.length-1;var ok=s.done&&!last;
  bNext.setAttribute('aria-disabled',ok?'false':'true');bNext.classList.toggle('ready',ok&&P.i>0);
  bBack.setAttribute('aria-disabled',P.i===0?'true':'false');
  hint.textContent=last?'Course complete':(s.done?'':(P.defs[P.i]&&P.defs[P.i].hint)||'Complete the activity to unlock Next');
}
P.complete=function(opts){var s=st(P.i);s.done=true;setNext();buildMenu();
  if(opts&&opts.cue){P.showCue();}
};
P.showCue=function(){cue.classList.add('on');hint.classList.add('hide');};
P.allDone=function(){var tk=P.token;(P.demo?new Promise(function(r){setTimeout(r,900);}):P.idle()).then(function(){if(tk!==P.token)return;P.complete();P.showCue();P.play('next');});};
// tracker for click-to-reveal sets
P.track=function(ids,onMark){var s=st(P.i);
  return {mark:function(id){var first=!s.visited[id];s.visited[id]=true;var n=ids.filter(function(x){return s.visited[x];}).length;if(onMark)onMark(n,ids.length);if(first&&n===ids.length&&!s.done)P.allDone();return first;},
    count:function(){return ids.filter(function(x){return s.visited[x];}).length;},seen:function(id){return !!s.visited[id];}};};
P.go=function(i,opts){
  if(i<0||i>=C.slides.length)return;
  P.token++;clearTimers();P.stop();cue.classList.remove('on');hint.classList.remove('hide');closeMenu();
  P.i=i;var s=C.slides[i];
  $('#snum').textContent=i+1;$('#stot').textContent=C.slides.length;$('#ctitle').textContent=C.title;
  $('#pbar').style.width=((i+1)/C.slides.length*100)+'%';
  slideEl.innerHTML='';var root=document.createElement('div');root.className='sl s-'+s.id;slideEl.appendChild(root);
  setNext();
  P.defs[i].render(root,s,st(i));
  setNext();buildMenu();
  if(!(opts&&opts.silent)) P.intro=P.play(s.id+'_intro');
  if(st(i).done&&P.defs[i].type!=='info')P.showCue();
  slideEl.focus({preventScroll:true});
};
P.next=function(){if(bNext.getAttribute('aria-disabled')==='true'){bNext.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});hint.classList.add('warn');return;}P.go(P.i+1);};
P.back=function(){if(P.i>0)P.go(P.i-1);};
bNext.onclick=P.next;bBack.onclick=P.back;
$('#bReplay').onclick=function(){P.go(P.i);};
$('#bCC').onclick=function(){P.ccOn=!P.ccOn;this.setAttribute('aria-pressed',P.ccOn);cc.classList.toggle('on',P.ccOn&&!!curPlay);};
// ---- menu
var drawer=$('#drawer'),scrim=$('#scrim');drawer.inert=true;
function maxReach(){for(var k=0;k<C.slides.length;k++){if(!st(k).done)return k;}return C.slides.length-1;}
function buildMenu(){var m=$('#mlist');m.innerHTML='';var mr=maxReach();
  C.slides.forEach(function(s,k){var li=document.createElement('li');var b=document.createElement('button');
    var d=st(k).done;if(d)li.className='done';if(k===P.i)b.className='cur';if(k>mr)b.disabled=true;
    b.innerHTML='<span class="n">'+(d?'✓':(k+1))+'</span><span>'+s.menu+'</span>';
    b.setAttribute('aria-label','Slide '+(k+1)+': '+s.menu+(d?' (completed)':'')+(k>mr?' (locked)':''));
    b.onclick=function(){P.go(k);};li.appendChild(b);m.appendChild(li);});}
function openMenu(){drawer.inert=false;drawer.classList.add('open');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');$('#bMenu').setAttribute('aria-expanded','true');var f=drawer.querySelector('button.cur')||$('#bClose');f.focus();}
function closeMenu(){if(!drawer.classList.contains('open'))return;drawer.inert=true;drawer.classList.remove('open');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true');$('#bMenu').setAttribute('aria-expanded','false');}
$('#bMenu').onclick=function(){drawer.classList.contains('open')?closeMenu():openMenu();};
$('#bClose').onclick=closeMenu;scrim.onclick=closeMenu;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();
  var tag=(e.target&&e.target.tagName)||'';if(drawer.classList.contains('open'))return;
  if(e.key==='ArrowRight'&&tag!=='INPUT'){P.next();}if(e.key==='ArrowLeft'&&tag!=='INPUT'){P.back();}});
// ---- icons
var I={
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
 ear:'<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.2-1.5 1.6-1.5 3"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>',
 star:'<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
 bank:'<path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
 atm:'<rect x="4" y="3" width="16" height="18" rx="2"/><rect x="7" y="6" width="10" height="6" rx="1"/><path d="M8 16h8M10 19h4"/>',
 laptop:'<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18l-2-4H5z"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
 unlock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 x:'<path d="M7 7l10 10M17 7L7 17"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
P.icon=function(n,size,cls){return '<svg class="ico '+(cls||'')+'" width="'+(size||24)+'" height="'+(size||24)+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';};
P.register=function(def){P.defs.push(def);};
P.start=function(){P.go(0);};
})();
