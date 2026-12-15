(function(){
'use strict';
var C=window.CONTENT,$=function(s,r){return (r||document).querySelector(s);};
var stage=$('#stage'),slideEl=$('#slide'),cc=$('#cc'),cctx=$('#cctx'),cue=$('#cue'),bNext=$('#bNext'),bBack=$('#bBack'),hint=$('#hint');
var au=new Audio();au.preload='auto';window.__alog=[];
var P=window.P={C:C,defs:[],i:0,state:{},ccOn:true,timers:[],token:0,cleanups:[],demo:/[?&]demo/.test(location.search)};
if(P.demo){au.muted=true;P.ccOn=false;$('#bCC').setAttribute('aria-pressed','false');}
function st(i){var id=C.slides[i].id;return P.state[id]||(P.state[id]={visited:{},done:false,data:{}});}P.st=st;
function fit(){var s=Math.min(window.innerWidth/1280,window.innerHeight/720);stage.style.transform='scale('+s+')';P.scale=s;}
window.addEventListener('resize',fit);fit();
P.later=function(fn,ms){var t=setTimeout(fn,ms);P.timers.push(t);return t;};
P.onLeave=function(fn){P.cleanups.push(fn);};
var curPlay=null;
function chunks(t){var ss=t.match(/[^.!?]+[.!?]+["\u201d]?\s*|[^.!?]+$/g)||[t];var out=[],cur='';ss.forEach(function(x){if((cur+x).length>110&&cur){out.push(cur.trim());cur=x;}else cur+=x;});if(cur.trim())out.push(cur.trim());return out;}
function showCC(t){cctx.textContent=t||'';cc.classList.toggle('on',!!t&&P.ccOn);}
P.stop=function(){if(curPlay){var c=curPlay;curPlay=null;au.pause();clearTimeout(c.fb);clearTimeout(c.iv);window.__alog.push({k:c.k,ev:'stop',t:Date.now()});c.resolve('stopped');}showCC('');};
P.play=function(k){P.stop();var text=C.clips[k];if(!text)return Promise.resolve('none');
  return new Promise(function(resolve){var c={k:k,resolve:resolve};curPlay=c;var ch=chunks(text),t0=Date.now(),ci=-1;
    var tick=function(){if(curPlay!==c)return;var fr=(au.duration&&!au.paused)?au.currentTime/au.duration:(Date.now()-t0)/((C.durations[k]||3)*1000);var acc=0,idx=ch.length-1;for(var j=0;j<ch.length;j++){acc+=ch[j].length;if(fr<=acc/text.length){idx=j;break;}}if(idx!==ci){ci=idx;showCC(ch[idx]);}c.iv=setTimeout(tick,150);};
    tick();
    var finish=function(){if(curPlay!==c)return;clearTimeout(c.iv);curPlay=null;window.__alog.push({k:k,ev:'end',t:Date.now()});P.later(function(){if(!curPlay)showCC('');},500);resolve('ended');};
    au.onended=finish;au.src='assets/audio/'+k+'.mp3';window.__alog.push({k:k,ev:'play',t:Date.now()});
    var pr=au.play();if(pr&&pr.catch)pr.catch(function(){if(curPlay!==c)return;c.fb=setTimeout(finish,(C.durations[k]||3)*1000+200);});});};
P.idle=function(){return new Promise(function(res){(function chk(){if(!curPlay)res();else setTimeout(chk,150);})();});};
P.dur=function(k){return (C.durations[k]||3)*1000;};
var POSE={wave:'waving hello',point:'pointing to the content',think:'thinking',thumbs:'giving a thumbs-up',tablet:'holding a tablet'};
P.avatar=function(pose,cls,style){return '<div class="avatar '+(cls||'')+'" style="'+(style||'')+'"><img class="float" src="assets/img/daniel_'+pose+'.webp" alt="Daniel Reyes, your airport operations supervisor, '+POSE[pose]+'"></div>';};
P.pose=function(el,pose){var img=el&&el.querySelector('img');if(!img||img.src.indexOf('daniel_'+pose)>-1)return;img.style.transition='opacity .22s';img.style.opacity=0;setTimeout(function(){img.src='assets/img/daniel_'+pose+'.webp';img.alt='Daniel Reyes, your airport operations supervisor, '+POSE[pose];img.onload=function(){img.style.opacity=1;};},220);};
function setNext(){var s=st(P.i),last=P.i===C.slides.length-1,ok=s.done&&!last;
  bNext.setAttribute('aria-disabled',ok?'false':'true');bNext.classList.toggle('ready',ok&&P.i>0);
  bNext.setAttribute('aria-label',ok?'Next':'Next (locked)');
  bBack.setAttribute('aria-disabled',P.i===0?'true':'false');
  hint.textContent=last?'':(s.done?'':(P.defs[P.i]&&P.defs[P.i].hint)||'');}
P.showCue=function(){cue.classList.add('on');cc.classList.add('up');};
P.complete=function(){st(P.i).done=true;setNext();buildMenu();};
P.allDone=function(){var tk=P.token;(P.demo?new Promise(function(r){setTimeout(r,900);}):P.idle()).then(function(){if(tk!==P.token)return;P.complete();P.showCue();P.play('next');});};
P.track=function(ids,onMark){var s=st(P.i);return{mark:function(id){var first=!s.visited[id];s.visited[id]=true;var n=ids.filter(function(x){return s.visited[x];}).length;if(onMark)onMark(n,ids.length,id);if(first&&n===ids.length&&!s.done)P.allDone();return first;},count:function(){return ids.filter(function(x){return s.visited[x];}).length;},seen:function(id){return !!s.visited[id];}};};
function pad(n){return (n<10?'0':'')+n;}
P.go=function(i){if(i<0||i>=C.slides.length)return;P.token++;P.timers.forEach(clearTimeout);P.timers=[];P.stop();
  var cl=P.cleanups;P.cleanups=[];cl.forEach(function(f){try{f();}catch(e){}});
  cue.classList.remove('on');cc.classList.remove('up');closeMenu();
  P.i=i;var s=C.slides[i];$('#snum').textContent=pad(i+1);$('#stot').textContent=pad(C.slides.length);$('#ctitle').textContent=C.title;
  var sg=$('#segs');sg.innerHTML='';C.slides.forEach(function(x,k){var e=document.createElement('i');if(k<i)e.className='on';if(k===i)e.className='cur';sg.appendChild(e);});var pc=(i/(C.slides.length-1)*100)+'%';$('#rfill').style.width=pc;$('#rplane').style.left=pc;
  slideEl.innerHTML='';var root=document.createElement('div');root.className='sl s-'+s.id;slideEl.appendChild(root);
  setNext();var def=P.defs[i];stage.classList.toggle('hint-up',!!def.up);def.render(root,s,st(i));setNext();buildMenu();
  if(!def.noIntro)P.play(s.id+'_intro');
  if(st(i).done&&def.type!=='info'&&def.cue!==false)P.showCue();
  slideEl.focus({preventScroll:true});};
P.next=function(){if(bNext.getAttribute('aria-disabled')==='true'){bNext.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:300});return;}P.go(P.i+1);};
P.back=function(){if(P.i>0)P.go(P.i-1);};
bNext.onclick=P.next;bBack.onclick=P.back;$('#bReplay').onclick=function(){P.go(P.i);};
$('#bCC').onclick=function(){P.ccOn=!P.ccOn;this.setAttribute('aria-pressed',P.ccOn);cc.classList.toggle('on',P.ccOn&&!!curPlay&&!!cctx.textContent);};
var drawer=$('#drawer'),scrim=$('#scrim');drawer.inert=true;
function maxReach(){for(var k=0;k<C.slides.length;k++){if(!st(k).done)return k;}return C.slides.length-1;}
function buildMenu(){var m=$('#mlist');m.innerHTML='';var mr=maxReach();C.slides.forEach(function(s,k){var li=document.createElement('li'),b=document.createElement('button'),d=st(k).done;if(d)li.className='done';if(k===P.i)b.className='cur';if(k>mr)b.disabled=true;
  b.innerHTML='<span class="n">'+(d?'✓':pad(k+1))+'</span><span>'+s.menu+'</span>';b.setAttribute('aria-label','Slide '+(k+1)+': '+s.menu+(d?' (completed)':'')+(k>mr?' (locked)':''));b.onclick=function(){P.go(k);};li.appendChild(b);m.appendChild(li);});}
function openMenu(){drawer.inert=false;drawer.classList.add('open');scrim.classList.add('on');$('#bMenu').setAttribute('aria-expanded','true');(drawer.querySelector('button.cur')||$('#bClose')).focus();}
function closeMenu(){if(!drawer.classList.contains('open'))return;drawer.inert=true;drawer.classList.remove('open');scrim.classList.remove('on');$('#bMenu').setAttribute('aria-expanded','false');}
$('#bMenu').onclick=function(){drawer.classList.contains('open')?closeMenu():openMenu();};$('#bClose').onclick=closeMenu;scrim.onclick=closeMenu;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();if(drawer.classList.contains('open'))return;var t=e.target;if(t&&t.closest&&t.closest('[data-keys],input,[role=radio],[role=tab]'))return;if(e.key==='ArrowRight')P.next();if(e.key==='ArrowLeft')P.back();});
var I={
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 desk:'<path d="M3 10h18v3H3z"/><path d="M5 13v8M19 13v8M8 10V5h8v5"/><path d="M10 7h4"/>',
 bag:'<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/><circle cx="8" cy="21" r=".6"/><circle cx="16" cy="21" r=".6"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M8.8 10h6.4M12 6.8c1.2 1 1.2 5.4 0 6.4M12 6.8c-1.2 1-1.2 5.4 0 6.4M9 17h6"/>',
 gate:'<path d="M3 21V5h18v16"/><path d="M8 21v-8h8v8"/><path d="M7 9h3M14 9h3"/>',
 plane:'<path d="M3 13l7-1 5-7h2l-2 7h4l2-2h1l-1 3 1 3h-1l-2-2h-4l2 7h-2l-5-7-7-1z"/>',
 tower:'<path d="M9 21l1-10h4l1 10M7 8h10l-1.5 3h-7zM9 8V5h6v3M12 5V2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
 play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z"/>',
 reset:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
 fwd:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 radio:'<rect x="5" y="8" width="14" height="13" rx="2"/><path d="M8 8l8-5M9 13h6M9 16.5h6"/>',
 truck:'<path d="M2 16V7h11v9M13 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.5"/>',
 route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3 15.5a1.5 1.5 0 0 1 2.3-2l2.7 2.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 scan:'<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><path d="M7 12h10"/>'
};
P.icon=function(n,s,cls){return '<svg class="ico '+(cls||'')+'" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';};
P.register=function(d){P.defs.push(d);};
var FL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
P.flip=function(el,text,o){o=o||{};el.setAttribute('aria-label',text);el.innerHTML='';var spans=[];text.split('').forEach(function(ch){var s=document.createElement('span');s.className='fl'+(ch===' '?' sp':'');s.setAttribute('aria-hidden','true');s.textContent=ch===' '?'\u00a0':FL[Math.floor(Math.random()*FL.length)];el.appendChild(s);spans.push([s,ch]);});
  var tk=P.token;spans.forEach(function(x,k){if(x[1]===' ')return;var n=P.demo?2:4+Math.floor(Math.random()*5)+Math.floor(k/3),c=0;(function step(){if(tk!==P.token)return;c++;if(c>=n){x[0].textContent=x[1];x[0].classList.add('set');return;}x[0].textContent=FL[Math.floor(Math.random()*FL.length)];x[0].classList.remove('f');void x[0].offsetWidth;x[0].classList.add('f');P.later(step,o.speed||55);})();});};
P.start=function(){P.go(0);};
})();
