(function(){
'use strict';
var C=window.CONTENT,$=function(s,r){return (r||document).querySelector(s);};
var stage=$('#stage'),slideEl=$('#slide'),cc=$('#cc'),cctx=$('#cctx'),cue=$('#cue'),bNext=$('#bNext'),bBack=$('#bBack'),hint=$('#hint');
var au=new Audio();au.preload='auto';window.__alog=[];
var P=window.P={C:C,defs:[],i:0,state:{},ccOn:true,timers:[],token:0,demo:/[?&]demo/.test(location.search)};
if(P.demo){au.muted=true;P.ccOn=false;$('#bCC').setAttribute('aria-pressed','false');}
function st(i){var id=C.slides[i].id;return P.state[id]||(P.state[id]={visited:{},done:false,data:{}});}P.st=st;
function fit(){var s=Math.min(window.innerWidth/1280,window.innerHeight/720);stage.style.transform='scale('+s+')';P.scale=s;}
window.addEventListener('resize',fit);fit();
P.later=function(fn,ms){var t=setTimeout(fn,ms);P.timers.push(t);return t;};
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
var POSE={wave:'waving hello',point:'pointing to the content',think:'thinking',thumbs:'giving a thumbs-up'};
P.avatar=function(pose,cls,style){return '<div class="avatar '+(cls||'')+'" style="'+(style||'')+'"><img class="float" src="assets/img/rafa_'+pose+'.webp" alt="Rafa Costa, your trainer, '+POSE[pose]+'"></div>';};
P.pose=function(el,pose){var img=el&&el.querySelector('img');if(!img||img.src.indexOf('rafa_'+pose)>-1)return;img.style.transition='opacity .22s';img.style.opacity=0;setTimeout(function(){img.src='assets/img/rafa_'+pose+'.webp';img.alt='Rafa Costa, your trainer, '+POSE[pose];img.onload=function(){img.style.opacity=1;};},220);};
function setNext(){var s=st(P.i),last=P.i===C.slides.length-1,ok=s.done&&!last;
  bNext.setAttribute('aria-disabled',ok?'false':'true');bNext.classList.toggle('ready',ok&&P.i>0);
  bNext.setAttribute('aria-label',ok?'Next':'Next (locked)');
  bBack.setAttribute('aria-disabled',P.i===0?'true':'false');
  hint.textContent=last?'':(s.done?'':(P.defs[P.i]&&P.defs[P.i].hint)||'');}
P.showCue=function(){cue.classList.add('on');cc.classList.add('up');};
P.complete=function(){st(P.i).done=true;setNext();buildMenu();};
P.allDone=function(){var tk=P.token;(P.demo?new Promise(function(r){setTimeout(r,900);}):P.idle()).then(function(){if(tk!==P.token)return;P.complete();P.showCue();P.play('next');});};
P.track=function(ids,onMark){var s=st(P.i);return{mark:function(id){var first=!s.visited[id];s.visited[id]=true;var n=ids.filter(function(x){return s.visited[x];}).length;if(onMark)onMark(n,ids.length);if(first&&n===ids.length&&!s.done)P.allDone();return first;},count:function(){return ids.filter(function(x){return s.visited[x];}).length;},seen:function(id){return !!s.visited[id];}};};
P.go=function(i){if(i<0||i>=C.slides.length)return;P.token++;P.timers.forEach(clearTimeout);P.timers=[];P.stop();cue.classList.remove('on');cc.classList.remove('up');closeMenu();
  P.i=i;var s=C.slides[i];$('#snum').textContent=i+1;$('#stot').textContent=C.slides.length;$('#ctitle').textContent=C.title;
  $('#ringval').style.strokeDashoffset=169.6*(1-(i+1)/C.slides.length);
  var sg=$('#segs');sg.innerHTML='';C.slides.forEach(function(x,k){var e=document.createElement('i');if(k<i)e.className='on';if(k===i)e.className='cur';sg.appendChild(e);});
  slideEl.innerHTML='';var root=document.createElement('div');root.className='sl s-'+s.id;slideEl.appendChild(root);
  setNext();var def=P.defs[i];def.render(root,s,st(i));setNext();buildMenu();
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
  b.innerHTML='<span class="n">'+(d?'✓':(k+1))+'</span><span>'+s.menu+'</span>';b.setAttribute('aria-label','Slide '+(k+1)+': '+s.menu+(d?' (completed)':'')+(k>mr?' (locked)':''));b.onclick=function(){P.go(k);};li.appendChild(b);m.appendChild(li);});}
function openMenu(){drawer.inert=false;drawer.classList.add('open');scrim.classList.add('on');$('#bMenu').setAttribute('aria-expanded','true');(drawer.querySelector('button.cur')||$('#bClose')).focus();}
function closeMenu(){if(!drawer.classList.contains('open'))return;drawer.inert=true;drawer.classList.remove('open');scrim.classList.remove('on');$('#bMenu').setAttribute('aria-expanded','false');}
$('#bMenu').onclick=function(){drawer.classList.contains('open')?closeMenu():openMenu();};$('#bClose').onclick=closeMenu;scrim.onclick=closeMenu;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();if(drawer.classList.contains('open'))return;var t=e.target&&e.target.getAttribute&&e.target.getAttribute('role');if(t==='radio'||t==='tab')return;if(e.key==='ArrowRight')P.next();if(e.key==='ArrowLeft')P.back();});
var I={
 door:'<path d="M5 21V4a1 1 0 0 1 1-1h9l4 2v16"/><path d="M3 21h18M12 12h.01"/>',
 table:'<path d="M3 9h18l-2 3H5zM6 12v8M18 12v8M8 9V6h8v3"/>',
 wall:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M9 3v18"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>',
 hanger:'<path d="M12 7a2 2 0 1 1 2-2c0 1-2 1.5-2 3L3 16h18L12 8"/>',
 till:'<rect x="3" y="11" width="18" height="9" rx="1.5"/><path d="M6 11V5h12v6M9 8h6M7 15h2M11 15h2M15 15h2"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 pyramid:'<path d="M12 3l9 17H3z"/><path d="M7.5 12h9"/>',
 three:'<rect x="3" y="12" width="4.5" height="8" rx="1"/><rect x="9.75" y="6" width="4.5" height="14" rx="1"/><rect x="16.5" y="9" width="4.5" height="11" rx="1"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-2 0-1.5-1.5-1.8-1.5-3s1-2 2.5-2H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 truck:'<path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
 walk:'<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M8 12l3-4 3 1 2 3M12 15l-1-4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3 15.5a1.5 1.5 0 0 1 2.3-2l2.7 2.5"/>',
 grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',
 cam:'<path d="M3 6h11l3 3-3 3H3z"/><path d="M8 12v4H5M17 9h4"/>'
};
P.icon=function(n,s,cls){return '<svg class="ico '+(cls||'')+'" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';};
P.register=function(d){P.defs.push(d);};
P.start=function(){P.go(0);};
})();
