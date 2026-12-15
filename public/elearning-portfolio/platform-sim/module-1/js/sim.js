(function(){
'use strict';
var SIM=window.SIM={};
function rel(app,el){var r=el.getBoundingClientRect(),f=app.root.getBoundingClientRect(),s=P.scale||1;return {x:(r.left-f.left)/s,y:(r.top-f.top)/s,w:r.width/s,h:r.height/s};}
SIM.rel=rel;
function q(app,t,v){var sel='[data-t="'+t+'"]'+(v!=null?'[data-v="'+v+'"]':'');return app.root.querySelector(sel);}
SIM.q=q;
/* pulse ring that sits over a target */
SIM.pulse=function(app,el,cls){if(!el)return null;var b=rel(app,el),d=document.createElement('div');d.className='pring '+(cls||'');d.style.cssText='left:'+(b.x-4)+'px;top:'+(b.y-4)+'px;width:'+(b.w+8)+'px;height:'+(b.h+8)+'px';app.root.appendChild(d);return d;};
SIM.clearPulse=function(app){app.root.querySelectorAll('.pring').forEach(function(x){x.remove();});};
/* animated cursor for Watch it */
SIM.cursor=function(app){var c=document.createElement('div');c.className='fcur';c.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.3L16 20l-2.8 1.3-3.6-7.2L4 19z" fill="#fff" stroke="#141A3C" stroke-width="1.6" stroke-linejoin="round"/></svg>';app.root.appendChild(c);
 var pos={x:520,y:300};c.style.transform='translate('+pos.x+'px,'+pos.y+'px)';
 var o={el:c,
  to:function(el,ms){if(typeof el==='string')el=q(app,el);if(!el)return P.wait(10);var b=rel(app,el);var x=b.x+Math.min(b.w/2,b.w-10),y=b.y+b.h/2;if(b.w>120)x=b.x+Math.min(60,b.w/2);
   var dist=Math.hypot(x-pos.x,y-pos.y);ms=ms||Math.max(380,Math.min(900,dist*1.4));c.style.transition='transform '+ms+'ms cubic-bezier(.45,.05,.3,1)';c.style.transform='translate('+x+'px,'+y+'px)';pos={x:x,y:y};return P.wait(ms+60);},
  click:function(el){if(typeof el==='string')el=q(app,el);var r=document.createElement('div');r.className='fclick';r.style.left=(pos.x-18)+'px';r.style.top=(pos.y-18)+'px';app.root.appendChild(r);setTimeout(function(){r.remove();},650);
   c.classList.add('down');setTimeout(function(){c.classList.remove('down');},160);if(el)el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return P.wait(260);},
  tap:function(t,v,ms){var el=q(app,t,v);var ring=SIM.pulse(app,el,'demo');var self=this;return self.to(el,ms).then(function(){return P.wait(P.demo?150:280);}).then(function(){if(ring)ring.remove();return self.click(q(app,t,v));});},
  type:function(t,text,cps){var el=q(app,t),self=this;return self.tap(t).then(function(){el=q(app,t);el.focus({preventScroll:true});var i=0;return new Promise(function(res,rej){var tk=P.token;(function nx(){if(tk!==P.token){rej('left');return;}if(i>=text.length){res();return;}el.value+=text[i++];el.dispatchEvent(new Event('input',{bubbles:true}));setTimeout(nx,cps||55);})();});}).then(function(){return P.wait(200);});},
  drag:function(cardId,colId){var card=app.root.querySelector('[data-card="'+cardId+'"]'),col=app.root.querySelector('[data-col="'+colId+'"]');var self=this;
   return self.to(card,600).then(function(){return P.wait(200);}).then(function(){var b=rel(app,card),cb=rel(app,col);var g=card.cloneNode(true);g.classList.add('ghost');g.style.left=b.x+'px';g.style.top=b.y+'px';app.root.appendChild(g);card.classList.add('lifting');col.classList.add('over');
    var tx=cb.x+(cb.w-130)/2,ty=cb.y+44,dx=tx-b.x,dy=ty-b.y;g.animate([{transform:'rotate(0)'},{transform:'translate('+dx+'px,'+dy+'px) rotate(3deg)'}],{duration:1000,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});
    c.style.transition='transform 1000ms cubic-bezier(.45,.05,.3,1)';pos={x:pos.x+dx,y:pos.y+dy};c.style.transform='translate('+pos.x+'px,'+pos.y+'px)';
    return P.wait(1050).then(function(){g.remove();col.classList.remove('over');app.moveDeal(cardId,colId);});});},
  hide:function(){c.style.opacity=0;},show:function(){c.style.opacity=1;}};
 return o;};
/* Watch it runner: plays each step's clip while the cursor acts */
SIM.demo=function(script,onStep){var tk=P.token,i=0;
 return new Promise(function(resolve){
  (function nx(){if(tk!==P.token)return;if(i>=script.length){resolve();return;}var s=script[i];onStep&&onStep(i);if(s.clip)P.play(s.clip);var t0=Date.now();
   P.wait(s.delay||350).then(function(){return s.run();}).then(function(){if(tk!==P.token)return;
     var w=P.demo?P.wait(350):P.idle().then(function(){return P.wait(250);});return w.then(function(){if(tk!==P.token)return;onStep&&onStep(i,true);i++;nx();});}).catch(function(){});})();});};
/* Guided engine for Try it and Test it */
SIM.guided=function(app,steps,o){o=o||{};var cur=0,wrong=0,done=false,E={steps:steps,results:[]};var test=o.mode==='test';
 function s(){return steps[cur];}
 function tgtEl(){var st=s();if(!st)return null;if(st.type==='choose'){var dd=q(app,'dd-'+st.key);if(dd&&dd.classList.contains('open'))return q(app,'opt-'+st.key,st.val);return dd||q(app,'seg-'+st.key,st.val);}
  if(st.type==='drag')return app.root.querySelector('[data-card="'+st.card+'"]');if(st.pathFirst){var p=st.pathFirst(app);if(p)return q(app,p);}return q(app,st.t);}
 E.target=tgtEl;
 function finishStep(){var st=s();SIM.clearPulse(app);var pts=test?[25,15,10,0][Math.min(wrong,3)]:0;E.results.push({ok:wrong<3,wrong:wrong,pts:pts});o.onStep&&o.onStep(cur,{wrong:wrong,pts:pts,auto:wrong>=3});cur++;wrong=0;if(cur>=steps.length){done=true;o.onDone&&o.onDone(E.results);}else{o.onEnter&&o.onEnter(cur);}}
 E.cur=function(){return cur;};E.isDone=function(){return done;};
 function bad(msg){wrong++;if(test){o.onWrong&&o.onWrong(cur,wrong,3-wrong);if(wrong>=3){var st=s();P.later(function(){try{st.auto&&st.auto(app);}catch(e){}P.later(finishStep,500);},500);}}
  else{o.onWrong&&o.onWrong(cur,wrong,msg||s().hint);if(wrong>=2){SIM.clearPulse(app);SIM.pulse(app,tgtEl(),'help');}}}
 E.hint=function(){SIM.clearPulse(app);SIM.pulse(app,tgtEl(),'help');return s()&&s().hint;};
 app.root.addEventListener('click',function(e){if(done||(test&&wrong>=3))return;if(app.justDragged&&Date.now()-app.justDragged<80)return;var el=e.target.closest('[data-t]');var st=s();if(!st)return;
  if(!el){if(!test&&!e.target.closest('.modal,.ddm,.drw')){o.onWrong&&o.onWrong(cur,wrong,st.hint,true);}return;}
  var t=el.dataset.t,v=el.dataset.v;
  if(st.allow&&st.allow.indexOf(t)>-1)return;
  if(st.type==='click'&&t===st.t){if(st.valid&&!st.valid(app)){e.stopPropagation();e.preventDefault();bad(st.invalid);return;}setTimeout(finishStep,30);return;}
  if(st.type==='type'&&t===st.t)return;
  if(st.type==='choose'){if(t==='dd-'+st.key)return;if(t==='opt-'+st.key||t==='seg-'+st.key){if(v===st.val){setTimeout(finishStep,30);return;}e.stopPropagation();e.preventDefault();app.closeDDs();bad(st.wrongMsg);return;}}
  if(st.type==='drag'&&t==='card-'+st.card){e.stopPropagation();e.preventDefault();if(!test)o.onWrong&&o.onWrong(cur,wrong,st.hint,true);return;}
  if(t.indexOf('f-')===0&&!test){e.stopPropagation();o.onWrong&&o.onWrong(cur,wrong,st.hint,true);return;}
  e.stopPropagation();e.preventDefault();bad();},true);
 app.root.addEventListener('beforeinput',function(e){var st=s(),t=e.target.dataset&&e.target.dataset.t;if(!st||done){e.preventDefault();return;}if(t===st.t||(st.allow&&st.allow.indexOf(t)>-1))return;e.preventDefault();},true);
 app.on('input',function(d){var st=s();if(!st||done||st.type!=='type'||('f-'+d.key)!==st.t)return;var val=d.v.trim().toLowerCase(),want=st.val.toLowerCase();if(st.contains?val.indexOf(want)>-1:val===want){d.el.classList.add('okf');setTimeout(finishStep,250);}});
 app.canDrop=function(id,col){var st=s();if(done)return false;if(st&&st.type==='drag'&&id===st.card&&col===st.col){setTimeout(finishStep,60);return true;}bad(st&&st.type==='drag'?st.wrongMsg:null);return false;};
 o.onEnter&&o.onEnter(0);
 return E;};
})();
