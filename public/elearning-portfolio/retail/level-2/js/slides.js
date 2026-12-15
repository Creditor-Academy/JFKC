(function(){
'use strict';
var P=window.P,C=P.C,ic=P.icon;
function h(el,s){el.innerHTML=s;return el;}function q(r,s){return r.querySelector(s);}function qa(r,s){return Array.prototype.slice.call(r.querySelectorAll(s));}
function find(a,id){return a.filter(function(x){return x.id===id;})[0];}
function hd(tag,title,p,cls){return '<div class="hd in"><span class="tagc '+(cls||'')+'">'+tag+'</span><h2>'+title+'</h2>'+(p?'<p>'+p+'</p>':'')+'</div>';}
function deco(){return '<div class="blob" style="right:-160px;top:-180px;width:460px;height:460px;background:rgba(255,122,89,.16)"></div><div class="blob" style="left:-160px;bottom:-200px;width:420px;height:420px;background:rgba(181,211,52,.2)"></div>';}

// 1 Title
P.register({type:'info',hint:'',render:function(r){
  h(r,deco()+'<div class="dots" style="left:560px;top:40px"></div>'+
  '<div class="arch inR" style="animation-delay:.15s"><img src="assets/img/hero_store.webp" alt="Illustrated Brightwell store interior with a front table, clothing rails and a feature wall"></div>'+
  P.avatar('wave','inR','right:300px;height:500px;animation-delay:.55s')+
  '<div class="s1-name pop" style="animation-delay:1.3s"><b>Hi, I\'m Rafa!</b>Your trainer today</div>'+
  '<div class="s1-l"><div class="row in" style="animation-delay:.1s"><span class="tagc lime">Level 2</span><span class="chipw">Retail Academy</span><span class="chipw">Brightwell Home &amp; Style</span></div>'+
  '<h1 class="in" style="animation-delay:.25s">Visual Merchandising <span class="amp">&amp;</span> <em>Loss Prevention</em> Essentials</h1>'+
  '<p class="in" style="animation-delay:.4s">Design displays that sell, and protect the stock that makes them possible.</p>'+
  '<div class="meta in" style="animation-delay:.55s"><span>'+ic('clock',18)+'15 minutes</span><span>'+ic('layers',18)+'10 slides</span><span>'+ic('target',18)+'Scored quiz</span></div>'+
  '<button class="btn in" id="start" style="animation-delay:.7s">Start course '+ic('spark',20)+'</button></div>');
  q(r,'#start').onclick=function(){P.go(1);};P.complete();}});

// 2 Objectives
P.register({type:'info',render:function(r,s){
  h(r,deco()+'<div class="s2-circ pop" style="animation-delay:.1s"></div>'+P.avatar('point','inR','right:70px;height:560px;animation-delay:.3s')+
  '<div class="s2-name pop" style="animation-delay:1s"><b>Rafa Costa</b>Store Manager, Brightwell Home &amp; Style</div>'+
  hd('Meet your trainer','Here\'s what you\'ll be <em>able to do</em>')+
  '<div class="tags">'+s.objectives.map(function(o,k){return '<div class="ptag c'+k+'"><div class="n">0'+(k+1)+'</div><p>'+o+'</p></div>';}).join('')+'</div>');
  var clip=C.clips.s2_intro,d=P.dur('s2_intro');
  qa(r,'.ptag').forEach(function(el,k){var pos=clip.indexOf(s.objectives[k].slice(0,32));P.later(function(){el.classList.add('show');},P.demo?1200+k*1000:Math.max(800+k*300,pos/clip.length*d-300));});
  P.complete();}});

// 3 Store floor hotspots
P.register({hint:'Explore all 7 zones to unlock Next',render:function(r,s){
  var icons={decomp:'door',front:'table',power:'wall',promo:'tag',fitting:'hanger',tills:'till',stock:'box'};
  var ids=s.items.map(function(i){return i.id;});
  h(r,deco()+hd('Store layout','Walk the <em>shop floor</em>','Select each pin to explore the seven key zones of a Brightwell store.')+
  '<div class="map stk in" style="animation-delay:.15s"><img src="assets/img/floorplan.webp" alt="Illustrated floor plan of a Brightwell store showing the entrance, front table, power wall, promotional units, fitting rooms, tills and stockroom">'+
  s.items.map(function(it,k){return '<button class="pin pop" style="left:'+it.x+'%;top:'+it.y+'%;animation-delay:'+(.5+k*.1)+'s" data-id="'+it.id+'" aria-label="Zone '+(k+1)+': '+it.label+'"><span class="dr"></span><span class="n">'+(k+1)+'</span></button>';}).join('')+'</div>'+
  '<div class="zpanel stk inR" style="animation-delay:.3s" aria-live="polite"><div class="zc"><span class="tagc berry">7 zones</span><h3>Every zone has a job</h3><p>Select a numbered pin on the floor plan to find out what each zone does and how to look after it.</p></div>'+
  '<div class="zlbl">ZONES EXPLORED: <span class="ct">0</span>/7</div><div class="zlist">'+ids.map(function(id){return '<i data-z="'+id+'" title="'+find(s.items,id).label+'">'+ic(icons[id],18)+'</i>';}).join('')+'</div></div>');
  var tr=P.track(ids,function(n){q(r,'.ct').textContent=n;});q(r,'.ct').textContent=tr.count();
  qa(r,'.pin').forEach(function(b,k){var id=b.dataset.id,it=find(s.items,id);
    function vis(){b.classList.add('visited');b.querySelector('.n').textContent='✓';q(r,'.zlist i[data-z="'+id+'"]').classList.add('v');}
    if(tr.seen(id))vis();
    b.onclick=function(){qa(r,'.pin').forEach(function(x){x.classList.remove('active');});qa(r,'.zlist i').forEach(function(x){x.classList.remove('a');});b.classList.add('active');vis();q(r,'.zlist i[data-z="'+id+'"]').classList.add('a');
      h(q(r,'.zc'),'<div class="swap"><span class="tagc">Zone '+(k+1)+' of 7</span><h3>'+it.label+'</h3><p>'+it.text+'</p></div>');P.play('s3_'+id);tr.mark(id);};});}});

// 4 Tabs
P.register({hint:'Open all 4 tabs to unlock Next',render:function(r,s,stt){
  var icons={pyramid:'pyramid',three:'three',colour:'palette',eye:'eye'};var ids=s.items.map(function(i){return i.id;});
  h(r,deco()+hd('Visual merchandising','Four techniques <em>that sell</em>','Select each tab to explore a technique.')+
  '<div class="tabs in" role="tablist" aria-label="Visual merchandising techniques" style="animation-delay:.15s">'+s.items.map(function(it,k){return '<button class="tab" role="tab" id="tab-'+it.id+'" aria-selected="false" aria-controls="tpanel" tabindex="'+(k?-1:0)+'" data-id="'+it.id+'">'+ic(icons[it.id],18)+it.label+'<span class="ok">✓</span></button>';}).join('')+'</div>'+
  '<div class="tpanel stk in" id="tpanel" role="tabpanel" style="animation-delay:.3s"><div class="im"><img src="assets/img/tab_pyramid.webp" alt=""></div><div class="tx"><span class="tagc lime">Technique</span><h3>Select a tab above</h3><p>Each technique comes with an example display and a quick pro tip you can use on the shop floor today.</p></div></div>'+
  P.avatar('point','inR','right:0;height:520px;animation-delay:.4s'));
  var av=q(r,'.avatar'),tabs=qa(r,'.tab');var tr=P.track(ids,function(n,t){if(n===t)P.pose(av,'thumbs');});
  function sel(b,speak){var it=find(s.items,b.dataset.id);tabs.forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');x.tabIndex=x===b?0:-1;});b.classList.add('visited');
    var p=q(r,'#tpanel');p.setAttribute('aria-labelledby',b.id);h(p,'<div class="im swap"><img src="assets/img/tab_'+it.id+'.webp" alt="Example display using the '+it.label+' technique"></div><div class="tx swap"><span class="tagc lime">Technique '+(ids.indexOf(it.id)+1)+' of 4</span><h3>'+it.label+'</h3><p>'+it.text+'</p><span class="tip">'+ic('spark',18)+'Pro tip: '+it.tip+'</span></div>');
    if(speak){P.play('s4_'+it.id);}tr.mark(it.id);}
  tabs.forEach(function(b,k){if(tr.seen(b.dataset.id))b.classList.add('visited');b.onclick=function(){sel(b,true);};
    b.onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=tabs[(k+(e.key==='ArrowRight'?1:3))%4];n.focus();sel(n,true);}};});
  if(tr.count()===ids.length)P.pose(av,'thumbs');}});

// 5 Labelled graphic
P.register({hint:'Explore all 6 labels to unlock Next',render:function(r,s){
  var ids=s.items.map(function(i){return i.id;});
  h(r,deco()+hd('Labelled graphic','Anatomy of a <em>promotional display</em>','Select a number on the display, or a label, to explore each part.')+
  '<div class="ec stk in" style="animation-delay:.15s"><img src="assets/img/endcap.webp" alt="Illustrated promotional display unit with a header sign, spotlights, a hero candle gift set, supporting products, a price ticket and a wooden plinth">'+
  s.items.map(function(it,k){return '<button class="mk pop" style="left:'+it.x+'%;top:'+it.y+'%;animation-delay:'+(.5+k*.1)+'s" data-id="'+it.id+'" aria-label="Label '+(k+1)+': '+it.label+'">'+(k+1)+'</button>';}).join('')+'</div>'+
  '<div class="chips in" style="animation-delay:.3s">'+s.items.map(function(it,k){return '<button class="chipb" data-id="'+it.id+'"><span class="nb">'+(k+1)+'</span>'+it.label+'<span class="ok">✓</span></button>';}).join('')+'</div>'+
  '<div class="ldet stk in" style="animation-delay:.45s" aria-live="polite"><span class="tagc berry">6 parts</span><h3>Built to sell</h3><p>Every part of this display has a job. Explore them all to see how they work together.</p></div><svg class="lead" aria-hidden="true"></svg>');
  var tr=P.track(ids),svg=q(r,'svg.lead');
  function rc(el){var a=el.getBoundingClientRect(),b=r.getBoundingClientRect(),sc=P.scale||1;return{x:(a.left-b.left)/sc,y:(a.top-b.top)/sc,w:a.width/sc,h:a.height/sc};}
  function pick(id,speak){var it=find(s.items,id),k=ids.indexOf(id),mk=q(r,'.mk[data-id="'+id+'"]'),ch=q(r,'.chipb[data-id="'+id+'"]');
    qa(r,'.mk,.chipb').forEach(function(x){x.classList.remove('active');});mk.classList.add('active','visited');ch.classList.add('active','visited');
    h(q(r,'.ldet'),'<div class="swap"><span class="tagc">Part '+(k+1)+' of 6</span><h3>'+it.label+'</h3><p>'+it.text+'</p></div>');
    var a=rc(mk),b=rc(ch),x1=a.x+a.w/2,y1=a.y+a.h/2,x2=b.x,y2=b.y+b.h/2,mx=(x1+x2)/2;
    svg.innerHTML='<path d="M'+x1+' '+y1+' C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2+'"/><circle cx="'+x2+'" cy="'+y2+'" r="4"/>';
    if(speak)P.play('s5_'+id);tr.mark(id);}
  qa(r,'.mk,.chipb').forEach(function(b){if(tr.seen(b.dataset.id))b.classList.add('visited');b.onclick=function(){pick(b.dataset.id,true);};});}});

// 6 Drag and drop
P.register({hint:'Place every product in the right zone to unlock Next',render:function(r,s,stt){
  var zi={front:'table',promo:'tag',till:'till',back:'wall'};
  h(r,deco()+hd('Drag and drop','Sort the <em>stock</em>','Drag each product to the zone where it will sell best, or select a product and then a zone.')+
  '<div class="tray in" style="animation-delay:.15s" aria-label="Product tray"><span class="lbl">Product tray</span></div>'+
  '<div class="ddbtns in" style="animation-delay:.3s"><button class="btn" id="chk" disabled>'+ic('check',18)+'Check answers</button><button class="btn ghost" id="rst">Reset</button></div>'+
  '<div class="zones in" style="animation-delay:.35s">'+s.zones.map(function(z,k){return '<div class="zone z'+k+'" data-z="'+z.id+'" role="button" tabindex="0" aria-label="Drop zone: '+z.label+', '+z.sub+'"><div class="zh"><span class="zi">'+ic(zi[z.id],22)+'</span><span><span class="zt">'+z.label+'</span><br><span class="zs">'+z.sub+'</span></span></div><div class="zb"></div></div>';}).join('')+'</div>');
  var tray=q(r,'.tray'),chk=q(r,'#chk'),rst=q(r,'#rst'),place=stt.data.place||(stt.data.place={}),locked=stt.data.locked||(stt.data.locked={}),selected=null;
  var cards={};
  s.items.forEach(function(it){var c=document.createElement('button');c.className='card';c.dataset.id=it.id;c.setAttribute('aria-label',it.label+'. Select, then choose a zone.');c.innerHTML='<span class="gr">'+ic('grip',14)+'</span><img src="assets/img/p_'+it.id+'.webp" alt=""><span>'+it.label+'</span><span class="ok">✓</span>';cards[it.id]=c;});
  function zoneEl(z){return q(r,'.zone[data-z="'+z+'"] .zb');}
  function layout(){s.items.forEach(function(it){var c=cards[it.id],z=place[it.id];if(z){c.classList.add('mini');zoneEl(z).appendChild(c);}else{c.classList.remove('mini');tray.appendChild(c);}c.classList.toggle('locked',!!locked[it.id]);c.classList.toggle('visited',!!locked[it.id]);if(locked[it.id])c.setAttribute('aria-label',it.label+': correct, placed in '+find(s.zones,z).label+'.');});
    chk.disabled=stt.done||Object.keys(place).length<s.items.length;rst.disabled=stt.done;}
  function drop(id,z){if(locked[id]||stt.done)return;place[id]=z;selected=null;qa(r,'.card').forEach(function(x){x.classList.remove('sel');});qa(r,'.zone').forEach(function(x){x.classList.remove('target');});layout();}
  layout();
  // pointer drag
  var drag=null;
  s.items.forEach(function(it){var c=cards[it.id];
    c.addEventListener('pointerdown',function(e){if(locked[it.id]||stt.done)return;var sc=P.scale||1,rr=r.getBoundingClientRect(),cr=c.getBoundingClientRect();drag={id:it.id,sx:e.clientX,sy:e.clientY,ox:(e.clientX-cr.left)/sc,oy:(e.clientY-cr.top)/sc,moved:false,g:null};c.setPointerCapture(e.pointerId);});
    c.addEventListener('pointermove',function(e){if(!drag||drag.id!==it.id)return;var sc=P.scale||1,rr=r.getBoundingClientRect();
      if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>6){drag.moved=true;var g=c.cloneNode(true);g.classList.remove('mini','sel');g.classList.add('ghost');r.appendChild(g);drag.g=g;c.classList.add('hide');}
      if(drag.moved){drag.g.style.left=((e.clientX-rr.left)/sc-68)+'px';drag.g.style.top=((e.clientY-rr.top)/sc-70)+'px';
        qa(r,'.zone').forEach(function(z){var b=z.getBoundingClientRect();z.classList.toggle('over',e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom);});}});
    c.addEventListener('pointerup',function(e){if(!drag||drag.id!==it.id)return;var d=drag;drag=null;c.classList.remove('hide');
      if(d.moved){d.g.remove();var hit=null;qa(r,'.zone').forEach(function(z){if(z.classList.contains('over'))hit=z.dataset.z;z.classList.remove('over');});if(hit)drop(it.id,hit);else if(place[it.id]){delete place[it.id];layout();}c._skip=true;setTimeout(function(){c._skip=false;},50);}});
    c.addEventListener('click',function(e){e.stopPropagation();if(c._skip){c._skip=false;return;}if(locked[it.id]||stt.done)return;
      if(selected===it.id){selected=null;c.classList.remove('sel');qa(r,'.zone').forEach(function(x){x.classList.remove('target');});return;}
      selected=it.id;qa(r,'.card').forEach(function(x){x.classList.toggle('sel',x===c);});qa(r,'.zone').forEach(function(x){x.classList.add('target');});});});
  qa(r,'.zone').forEach(function(z){function act(){if(selected)drop(selected,z.dataset.z);}z.addEventListener('click',act);z.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}});});
  tray.addEventListener('click',function(){if(selected&&place[selected]&&!locked[selected]){delete place[selected];selected=null;layout();qa(r,'.card').forEach(function(x){x.classList.remove('sel');});qa(r,'.zone').forEach(function(x){x.classList.remove('target');});}});
  rst.onclick=function(){Object.keys(place).forEach(function(k){if(!locked[k])delete place[k];});layout();};
  chk.onclick=function(){var wrong=[];s.items.forEach(function(it){if(place[it.id]===it.zone)locked[it.id]=true;else wrong.push(it.id);});
    wrong.forEach(function(id){cards[id].classList.add('bad');});
    if(!wrong.length){var pp=P.play('s6_correct');P.complete();layout();P.later(function(){P.showCue();},P.demo?900:P.dur('s6_correct')-1200);return;}
    P.play('s6_wrong');layout();P.later(function(){wrong.forEach(function(id){delete place[id];cards[id].classList.remove('bad');});layout();},700);};}});

// 7 Accordion
P.register({hint:'Open all 4 panels to unlock Next',render:function(r,s){
  var icons={external:'user',internal:'shield',admin:'doc',supplier:'truck'};var ids=s.items.map(function(i){return i.id;});
  h(r,deco()+hd('Loss Prevention (LP)','Where does <em>stock go?</em>','Open each panel to discover the four main causes of shrinkage.')+
  '<div class="lpimg pop" style="animation-delay:.15s"><img src="assets/img/lp_scene.webp" alt="Illustration of store security gates, a ceiling camera, a security-tagged garment and a checklist"></div>'+
  '<div class="defn in" style="animation-delay:.6s"><b>Shrinkage</b>Stock that\'s recorded in the system but is no longer there to sell.</div>'+
  '<div class="accs">'+s.items.map(function(it,k){return '<div class="acc in" style="animation-delay:'+(.3+k*.12)+'s" data-id="'+it.id+'"><button aria-expanded="false" aria-controls="ab-'+it.id+'" id="ah-'+it.id+'"><span class="ai">'+ic(icons[it.id],22)+'</span><span class="at">'+it.label+'</span>'+ic('chev',22,'cv')+'</button><div class="ab" id="ab-'+it.id+'" role="region" aria-labelledby="ah-'+it.id+'"><div><p>'+it.text+'</p></div></div><span class="ok">✓</span></div>';}).join('')+'</div>');
  var tr=P.track(ids);
  qa(r,'.acc').forEach(function(a){var id=a.dataset.id,b=q(a,'button');if(tr.seen(id))a.classList.add('visited');
    b.onclick=function(){var open=!a.classList.contains('open');qa(r,'.acc').forEach(function(x){x.classList.remove('open');q(x,'button').setAttribute('aria-expanded','false');});
      if(open){a.classList.add('open','visited');b.setAttribute('aria-expanded','true');P.play('s7_'+id);tr.mark(id);}};});}});

// 8 Timeline
P.register({hint:'Visit all 5 points on the timeline to unlock Next',render:function(r,s){
  var icons={t1:'sun',t2:'truck',t3:'walk',t4:'hanger',t5:'moon'};var ids=s.items.map(function(i){return i.id;});
  h(r,deco()+hd('Interactive timeline','A day of <em>loss prevention</em>','Select each point on the timeline to follow a Brightwell shift.')+
  '<div class="tl in" style="animation-delay:.15s"><div class="ln"></div><div class="fill"></div>'+s.items.map(function(it,k){return '<button class="node" style="left:'+(60+k*(1036-120)/4)+'px" data-id="'+it.id+'" aria-label="'+it.time+', '+it.label+'"><span class="tm">'+it.time+'</span><span class="nc">'+ic(icons[it.id],28)+'<span class="ok">✓</span></span><span class="nl">'+it.label+'</span></button>';}).join('')+'</div>'+
  '<div class="tdet stk in" style="animation-delay:.3s" aria-live="polite"><div class="big">'+ic('clock',54)+'</div><div><h3>One shift, five moments</h3><p>Loss prevention isn\'t a separate job. It\'s built into the routines you follow from opening to closing.</p></div></div>'+
  P.avatar('think','inR','right:24px;height:380px;animation-delay:.4s'));
  var av=q(r,'.avatar'),tr=P.track(ids,function(n,t){if(n===t)P.pose(av,'thumbs');});var far=-1;
  qa(r,'.node').forEach(function(b,k){var id=b.dataset.id,it=find(s.items,id);if(tr.seen(id)){b.classList.add('visited');far=Math.max(far,k);}
    b.onclick=function(){qa(r,'.node').forEach(function(x){x.classList.remove('active');});b.classList.add('active','visited');far=Math.max(far,k);q(r,'.fill').style.width=(far*(1036-120)/4)+'px';
      h(q(r,'.tdet'),'<div class="big swap">'+it.time+'</div><div class="swap"><h3>'+it.label+'</h3><p>'+it.text+'</p></div>');P.pose(av,'point');P.play('s8_'+id);tr.mark(id);};});
  if(far>=0)q(r,'.fill').style.width=(far*(1036-120)/4)+'px';if(tr.count()===ids.length)P.pose(av,'thumbs');}});

// 9 Quiz
P.register({hint:'Answer all 4 questions to unlock Next',render:function(r,s,stt){
  var L='ABCD',qs=s.questions,ans=stt.data.ans||(stt.data.ans=[]);
  h(r,deco()+hd('Scored quiz','Check your <em>knowledge</em>','')+'<div class="qcard stk"></div>'+P.avatar('think','inR','right:30px;height:470px;animation-delay:.3s'));
  var card=q(r,'.qcard'),av=q(r,'.avatar');
  function score(){return ans.filter(function(a,i){return a===qs[i].a;}).length;}
  function dots(cur){return qs.map(function(x,i){return '<i class="'+(i<ans.length?(ans[i]===qs[i].a?'ok2':'no2'):(i===cur?'cur':''))+'"></i>';}).join('');}
  function show(i){if(i>=qs.length){summary();return;}var Q=qs[i],sel=-1;
    h(card,'<div class="qtop"><span class="qnum">Question '+(i+1)+' of '+qs.length+'</span><span class="qdots">'+dots(i)+'</span><span class="qscore">Score '+score()+'/'+qs.length+'</span></div><p class="qtext" id="qt'+i+'">'+Q.q+'</p>'+
     '<div class="qopts" role="radiogroup" aria-labelledby="qt'+i+'">'+Q.options.map(function(o,k){return '<button class="qo" role="radio" aria-checked="false" tabindex="'+(k?-1:0)+'" data-k="'+k+'"><span class="lt">'+L[k]+'</span><span>'+o+'</span></button>';}).join('')+'</div>'+
     '<div class="qfoot"><div class="qfb" role="status"></div><button class="btn" id="qsub" disabled>Submit</button></div>');
    card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');P.pose(av,'think');
    var opts=qa(card,'.qo'),sub=q(card,'#qsub'),fb=q(card,'.qfb');
    opts.forEach(function(o,k){o.onclick=function(){if(o.disabled)return;sel=k;opts.forEach(function(x){x.setAttribute('aria-checked',x===o?'true':'false');x.tabIndex=x===o?0:-1;});sub.disabled=false;};
      o.onkeydown=function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=opts[(k+(e.key==='ArrowDown'?1:3))%4];n.focus();n.click();}};});
    sub.onclick=function(){if(sub.dataset.st==='next'){show(i+1);return;}if(sel<0)return;ans[i]=sel;var ok=sel===Q.a;
      opts.forEach(function(o,k){o.disabled=true;if(k===Q.a)o.classList.add('right');else if(k===sel)o.classList.add('wrong');});
      fb.className='qfb on '+(ok?'good':'bad');fb.innerHTML='<span class="fi">'+ic(ok?'check':'x',18)+'</span><span><b>'+(ok?'Correct!':'Not quite.')+'</b>'+Q.why+'</span>';
      q(card,'.qdots').innerHTML=dots(i+1);q(card,'.qscore').textContent='Score '+score()+'/'+qs.length;
      P.pose(av,ok?'thumbs':'think');P.play('s9_q'+(i+1)+(ok?'_ok':'_no'));
      if(i===qs.length-1){sub.textContent='See your results';sub.onclick=function(){P.complete();P.go(P.i+1);};var tk=P.token;(P.demo?new Promise(function(x){setTimeout(x,900);}):P.idle()).then(function(){if(tk!==P.token)return;P.complete();P.showCue();P.play('next');});}
      else{sub.dataset.st='next';sub.innerHTML='Next question '+ic('chev',16);}};}
  function summary(){P.pose(av,score()>=3?'thumbs':'think');h(card,'<div class="qtop"><span class="qnum">Quiz complete</span><span class="qdots">'+dots(-1)+'</span><span class="qscore">Score '+score()+'/'+qs.length+'</span></div><p class="qtext">You\'ve answered all four questions.</p><p style="margin:0 0 16px;color:var(--mute)">Select Next to see your results and feedback.</p>');}
  show(ans.length);}});

// 10 Results
P.register({type:'info',noIntro:true,render:function(r,s){
  var qs=C.slides[8].questions,ans=(P.st(8).data.ans||[]),sc=ans.filter(function(a,i){return a===qs[i].a;}).length,pass=sc>=3,pct=Math.round(sc/qs.length*100);
  var topics=['Store zones','Display techniques','Delivery checks','Responding to theft'];
  h(r,deco()+'<div class="res"><span class="tagc '+(pass?'lime':'')+' in">Your results</span><div class="score in '+(pass?'pass':'')+'" style="animation-delay:.15s;margin-top:18px"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="85" class="trk"/><circle cx="100" cy="100" r="85" class="val"/></svg><div class="num"><b>'+sc+'/'+qs.length+'</b><span>'+pct+'%</span><span class="pm">Pass mark 75%</span></div></div>'+
  '<h2 class="in" style="animation-delay:.3s">'+(pass?'You <em>passed!</em>':'Almost <em>there</em>')+'</h2><p class="sub in" style="animation-delay:.4s">'+(pass?'You\'ve completed Visual Merchandising &amp; Loss Prevention Essentials. Displays that sell and stock that\'s protected: that\'s the Brightwell way.':'You need 3 correct answers to pass. Review the topics below, then retake the quiz.')+'</p>'+
  '<div class="rev">'+qs.map(function(x,i){var y=ans[i]===x.a;return '<div class="rv in '+(y?'y':'n')+'" style="animation-delay:'+(.55+i*.12)+'s"><span class="ri">'+ic(y?'check':'x',15)+'</span>Q'+(i+1)+' &middot; '+topics[i]+'</div>';}).join('')+'</div>'+
  '<div class="resb in" style="animation-delay:1.1s"><button class="btn" id="retake">Retake quiz</button><button class="btn ghost" id="rmenu">Review menu</button></div></div>'+
  P.avatar(pass?'thumbs':'think','inR','right:40px;height:560px;animation-delay:.3s'));
  P.later(function(){q(r,'.score .val').style.strokeDashoffset=534*(1-sc/qs.length);},400);
  q(r,'#retake').onclick=function(){P.st(8).data.ans=[];P.st(8).done=false;P.go(8);};q(r,'#rmenu').onclick=function(){document.getElementById('bMenu').click();};
  P.play(pass?'s10_pass':'s10_fail');P.complete();
  if(pass){var cols=['#D6336C','#FF7A59','#B5D334','#7A1E4B','#FFC857'];for(var k=0;k<60;k++){var c=document.createElement('i');c.className='conf';c.style.left=(Math.random()*100)+'%';c.style.background=cols[k%5];c.style.animationDuration=(2.5+Math.random()*2.5)+'s';c.style.animationDelay=(Math.random()*1.2)+'s';r.appendChild(c);}}}});
P.start();
})();
