(function(){
'use strict';
var C=window.CONTENT,T=window.THREE,$=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var ic=P.icon;window.SX={$:$,$$:$$};
function hd(kick,title,icon,cls){return '<div class="hd '+(cls||'')+'"><span class="sgn">'+ic(icon,26)+'</span><div class="fbw"><span class="kick">'+kick+'</span><h2 class="flip" data-t="'+title+'"></h2></div></div>';}
function flipAll(root){$$('.flip[data-t]',root).forEach(function(h){P.flip(h,h.getAttribute('data-t'));});}
SX.hd=hd;SX.flipAll=flipAll;
function cnt(el,n,t){if(el)el.innerHTML='<b>'+n+'</b> / '+t;}SX.cnt=cnt;
/* ===== S1 TITLE ===== */
P.register({type:'info',cue:false,render:function(root,s,stt){
  stt.done=true;
  root.innerHTML='<div class="gl3" id="g1"></div>'+
   '<div class="t-card"><div class="t-main"><div class="t-chips"><span class="chip y">Module 1</span><span class="chip">Aviation</span><span class="chip n">2D + 3D</span></div>'+
   '<h1 aria-label="Airport Operations: From Check-in to Take-off"><span class="ln"><span>Airport Operations</span></span><span class="ln"><span>From Check-in</span></span><span class="ln"><span>to Take-off</span></span></h1>'+
   '<div class="t-route" aria-hidden="true"><div>NBX<small>Northbay</small></div><div class="dash"><svg viewBox="0 0 24 24"><path d="'+D2.PL+'"/></svg></div><div>SIN<small>Singapore</small></div></div>'+
   '<p class="t-lede">Follow a passenger through the terminal, then step onto the apron to see the aircraft turnaround and departure in 3D.</p>'+
   '<div class="t-meta"><span>'+ic('clock',17)+'12 minutes</span><span>'+ic('layers',17)+'10 slides</span><span>'+ic('target',17)+'80% to pass</span></div>'+
   '<div class="t-btns"><button id="start" class="btn y">Start your journey '+ic('fwd',18)+'</button><button id="watch" class="btn ghost" aria-haspopup="dialog">'+ic('play',16)+'Watch the 3D animation</button></div></div>'+
   '<div class="t-stub" aria-hidden="true"><div>Flight<b>NB 318</b></div><div>Gate<b>12</b></div><div>Seat<b>14C</b></div><div>Boards<b>09:40</b></div></div></div>'+
   '<div class="dboard" aria-label="Departures board"><div class="dh"><span>DEPARTURES</span><span>NBX</span></div>'+
   [['NB 318','SINGAPORE','BOARDING'],['NB 502','DUBAI','GATE OPEN'],['NB 117','LONDON','ON TIME']].map(function(r){return '<div class="row"><h3 class="flip y" data-t="'+r[0]+'"></h3><h3 class="flip" data-t="'+r[1]+'"></h3><h3 class="flip y" data-t="'+r[2]+'"></h3></div>';}).join('')+'</div>'+
   P.avatar('wave','t-av')+'<div class="bubble t-bub"><b>Hi, I\'m Daniel!</b><span>Airport Operations Supervisor at '+C.company+'</span></div>';
  $('#start',root).onclick=function(){P.go(1);};flipAll(root);
  var wb=$('#watch',root);var openV=function(rt){P.stop();var m=document.createElement('div');m.className='vmodal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Airport Operations 3D animation');m.setAttribute('data-keys','');
    m.innerHTML='<div class="vbox"><div class="vhead"><b>Airport Operations: From Check-in to Take-off</b><button class="x" aria-label="Close video"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><video controls playsinline preload="metadata" src="assets/video/airport_3d_animation.mp4"></video></div>';
    document.getElementById('stage').appendChild(m);var v=m.querySelector('video'),x=m.querySelector('.x');
    function close(){try{v.pause();}catch(e){}m.remove();document.removeEventListener('keydown',esc,true);try{rt.focus();}catch(e){}}
    function esc(e){if(e.key==='Escape'){e.stopPropagation();close();}if(e.key==='Tab'){e.preventDefault();(document.activeElement===x?v:x).focus();}}
    document.addEventListener('keydown',esc,true);x.onclick=close;m.onclick=function(e){if(e.target===m)close();};x.focus();var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
    P.onLeave(function(){if(m.parentNode)close();});};P.openVideo=openV;wb.onclick=function(){openV(wb);};
  var ctx=AIR.ctx($('#g1',root),{fov:38,fallback:'&nbsp;'});if(!ctx.ok)return;
  var sc=ctx.scene,W=AIR.world(sc,{});var ac=AIR.aircraft();sc.add(ac.root);ac.root.rotation.y=-Math.PI/2;
  var cam=ctx.camera;cam.position.set(16,3.4,101);var look=new T.Vector3(40,9,74);cam.lookAt(look);
  var LOOP=11.5;
  ctx.tick(function(dt,t){var u=(t%LOOP)/LOOP,x;var d=u*LOOP;x=-62+0.5*3.4*d*d;var air=Math.max(0,x-10);ac.root.position.set(x,Math.pow(air,1.35)*0.06,74);ac.body.rotation.x=Math.min(0.2,air*0.004);ac.spin(dt,30);ac.beacon(t);
    var tgt=new T.Vector3(Math.min(Math.max(x,10),120),6+ac.root.position.y*0.6,74);look.lerp(tgt,0.04);cam.lookAt(look);});
  ctx.start();
}});
/* ===== S2 OBJECTIVES ===== */
P.register({type:'gate',hint:'Tear off each boarding-pass stub.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML=hd('Flight plan','YOUR OBJECTIVES','target')+'<div class="hd2"><span class="cntb" id="c2"></span></div>'+
   '<div class="bps">'+s.items.map(function(it,i){return '<button class="bp'+(stt.visited[it.id]?' seen':'')+'" data-id="'+it.id+'" aria-label="Objective '+(i+1)+': '+it.label+'. '+s.objectives[i]+'"><span class="tickb">✓</span><span class="bm"><span class="bt"><i>0'+(i+1)+'</i>Objective</span><span class="bl">'+it.label+'</span><span class="obj">'+s.objectives[i]+'</span><span class="ph2">'+ic('hand',16)+'Select to tear the stub</span></span><span class="stub" aria-hidden="true">'+it.code+'<small>Tear</small></span></button>';}).join('')+'</div>'+
   P.avatar('point','o-av');
  flipAll(root);var c2=$('#c2',root);
  var tr=P.track(ids,function(n,t){cnt(c2,n,t);});cnt(c2,tr.count(),ids.length);
  $$('.bp',root).forEach(function(b){b.onclick=function(){var id=b.getAttribute('data-id');b.classList.add('seen');P.play('s2_'+id);tr.mark(id);};});
}});
/* ===== S3 JOURNEY MAP ===== */
P.register({type:'gate',hint:'Select each stop on the map.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML=hd('Terminal 1 · passenger flow','THE PASSENGER JOURNEY','route')+
   '<div class="map" id="map">'+D2.mapSVG()+
   s.items.map(function(it,i){var p=D2.STOPS[it.id];return '<button class="stop'+(stt.visited[it.id]?' seen':'')+'" data-id="'+it.id+'" style="left:'+p[0]+'px;top:'+(p[1]-8)+'px" aria-label="Stop '+(i+1)+': '+it.label+'"><span class="pic">'+ic(it.icon,28)+'<span class="tickb">✓</span></span><span class="nm">'+(i+1)+'. '+it.label+'</span></button>';}).join('')+
   '<div class="maya" id="maya"><img src="assets/img/maya_walk.webp" alt="Maya, the passenger"></div></div>'+
   '<div class="info" id="info" aria-live="polite"><div class="ik">Journey progress</div><div class="prog">'+ids.map(function(id){return '<i data-id="'+id+'" class="'+(stt.visited[id]?'on':'')+'"></i>';}).join('')+'</div><div class="empty"><img src="assets/img/maya_front.webp" alt="">Select a stop to walk Maya through the terminal.</div></div>';
  flipAll(root);
  var path=$('#jpath',root),done=$('#jdone',root),L=path.getTotalLength(),maya=$('#maya',root),info=$('#info',root);
  var stopL={};ids.forEach(function(id){var p=D2.STOPS[id],best=0,bd=1e9;for(var k=0;k<=600;k++){var q=path.getPointAtLength(L*k/600),d=Math.hypot(q.x-p[0],q.y-p[1]);if(d<bd){bd=d;best=L*k/600;}}stopL[id]=best;});
  var cur=stt.data.cur||0,anim=null;
  function put(l){var q=path.getPointAtLength(l);maya.style.left=q.x+'px';maya.style.top=q.y+'px';done.setAttribute('stroke-dasharray',l+' 3000');}
  put(cur);
  var tr=P.track(ids,function(n){});
  function show(it,i){var m=/^([\d,.]+)\s*(.*)$/.exec(it.stat);
    info.innerHTML='<div class="ik">Stop '+(i+1)+' of 6</div><div class="prog">'+ids.map(function(id){return '<i class="'+(stt.visited[id]?'on':'')+'"></i>';}).join('')+'</div><h3>'+it.label+'</h3><p>'+D2.kin(it.fact,.1)+'</p><div class="stat"><b id="sv">0</b><span>'+it.statL+'</span></div>';
    D2.count($('#sv',info),parseFloat(m[1].replace(',','')),{suf:m[2]?' '+m[2]:'',dur:1200});}
  $$('.stop',root).forEach(function(b){b.onclick=function(){var id=b.getAttribute('data-id'),i=ids.indexOf(id),it=s.items[i];$$('.stop',root).forEach(function(x){x.classList.toggle('cur',x===b);});
    var from=cur,to=stopL[id],dur=Math.max(700,Math.abs(to-from)/L*(P.demo?3500:6000)),t0=performance.now(),tk=P.token;maya.classList.add('walk');maya.querySelector('img').style.transform=to<from?'scaleX(-1)':'';
    if(anim)cancelAnimationFrame(anim);P.play('s3_'+id);
    (function f(){if(tk!==P.token)return;var k=Math.min(1,(performance.now()-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cur=from+(to-from)*e;put(cur);stt.data.cur=cur;if(k<1)anim=requestAnimationFrame(f);else{maya.classList.remove('walk');maya.querySelector('img').style.transform='';b.classList.add('seen');tr.mark(id);show(it,i);}})();
    };});
}});
/* ===== S4 EXPLAINERS ===== */
P.register({type:'gate',hint:'Select each tab to play its animation.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  var K={kiosk:[['4,000+','passengers checked in per hour at peak',''],['2 min','average self check-in time','y'],['78%','of passengers use self-service','g',78]],
         xray:[['2,400','cabin bags screened per hour',''],['12','security lanes open at peak','y'],['95%','of bags cleared without a hand search','g',95]],
         board:[['180','passengers boarded on NB 318',''],['25 min','to board a full aircraft','y'],['100%','of passengers counted before doors close','g',100]]};
  root.innerHTML=hd('Inside the terminal','CHECK-IN AND SECURITY','shield')+
   '<div class="tabs" role="tablist" aria-label="Explainer animations">'+s.items.map(function(it,i){return '<button class="tab'+(stt.visited[it.id]?' seen':'')+'" role="tab" id="tab-'+it.id+'" aria-selected="false" aria-controls="scene" data-id="'+it.id+'" tabindex="'+(i?-1:0)+'">'+ic(['desk','scan','gate'][i],20)+it.label+'<span class="tickb">✓</span></button>';}).join('')+'</div>'+
   '<div class="scene" id="scene" role="tabpanel" aria-live="polite"><div class="s4ph"><div><img src="assets/img/daniel_tablet.webp" alt="Daniel holding a tablet">Select a tab above to play an animation.</div></div></div><div class="side" id="side"></div>';
  flipAll(root);var tr=P.track(ids,function(){});var tabs=$$('.tab',root);
  function sel(i,focus){var it=s.items[i],id=it.id;tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i?'true':'false');t.tabIndex=k===i?0:-1;});if(focus)tabs[i].focus();
    var sc=$('#scene',root);sc.setAttribute('aria-labelledby','tab-'+id);sc.setAttribute('aria-label',it.label+' animation');sc.innerHTML=id==='kiosk'?D2.kioskSVG():id==='xray'?D2.xraySVG():D2.gateSVG();
    var side=$('#side',root);side.innerHTML=K[id].map(function(k,j){return '<div class="kpi '+k[2]+'" style="animation:pin .5s '+(j*.12)+'s both"><b data-v="'+k[0]+'">0</b><span>'+k[1]+'</span>'+(k[3]?'<div class="bar"><i></i></div>':'')+'</div>';}).join('');
    $$('.kpi b',side).forEach(function(b){var v=b.getAttribute('data-v'),m=/^([\d,]+)(.*)$/.exec(v);D2.count(b,parseFloat(m[1].replace(/,/g,'')),{suf:m[2],dur:1500});});
    P.later(function(){$$('.bar i',side).forEach(function(x,j){x.style.width=K[id][2][3]+'%';});},100);
    P.play('s4_'+id);tabs[i].classList.add('seen');tr.mark(id);}
  tabs.forEach(function(t,i){t.onclick=function(){sel(i);};t.onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();sel((i+(e.key==='ArrowRight'?1:2))%3,true);}};});
}});
/* ===== S5 BAGGAGE ===== */
P.register({type:'gate',hint:'Drag each bag to the cart for its destination.',render:function(root,s,stt){
  var ids=s.bags.map(function(b){return b.id;});stt.data.placed=stt.data.placed||{};
  root.innerHTML=hd('Behind the scenes','BAGGAGE HANDLING','bag')+
   '<div class="flow" id="flow"></div>'+
   '<div class="sort"><div class="tray"><h4><span>Sort the bags</span><span id="c5"></span></h4><div class="bags" data-keys>'+s.bags.map(function(b){return '<button class="bagx'+(stt.data.placed[b.id]?' done':'')+'" data-id="'+b.id+'" aria-label="Bag tagged '+b.dest+'"><div class="bb" style="background:'+b.col+'"></div><span class="tg">'+b.dest+'</span></button>';}).join('')+'</div></div>'+
   '<div class="carts">'+s.carts.map(function(c){return '<button class="cart" data-id="'+c.id+'" aria-label="Cart for '+c.city+', '+c.id+', flight '+c.flight+'"><span class="fln">'+c.flight+'</span><span class="cnt">0</span><div class="dolly"></div><span class="code">'+c.id+'</span><span class="city">'+c.city+'</span></button>';}).join('')+'</div></div>';
  flipAll(root);
  // ---- flow animation ----
  var fw=$('#flow',root),NS='http://www.w3.org/2000/svg';
  fw.innerHTML='<svg viewBox="0 0 1232 220" width="1232" height="220" aria-hidden="true">'+
   '<rect x="0" y="0" width="1232" height="220" fill="#f6f9fc"/>'+
   '<rect x="20" y="96" width="860" height="22" rx="11" fill="#47607a"/><rect x="24" y="100" width="852" height="14" rx="7" fill="#2b3440"/>'+
   '<g><rect x="170" y="36" width="70" height="86" rx="10" fill="none" stroke="#0d2a4a" stroke-width="8"/><rect id="laser" x="174" y="40" width="4" height="78" fill="#ff3b30" opacity=".2"/><text x="205" y="26" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="14" fill="#0d2a4a">1 · Tag reader</text></g>'+
   '<g><rect x="340" y="40" width="170" height="80" rx="12" fill="#0d2a4a"/>'+[0,1,2,3,4,5,6].map(function(i){return '<rect x="'+(350+i*22)+'" y="54" width="18" height="60" fill="#2b3440"/>';}).join('')+'<text x="425" y="26" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="14" fill="#0d2a4a">2 · X-ray screening</text><circle id="xok" cx="498" cy="50" r="6" fill="#18a058" opacity=".2"/></g>'+
   '<text x="760" y="26" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="14" fill="#0d2a4a">3 · Sorter diverts to the right chute</text>'+
   s.carts.map(function(c,i){var x=640+i*120;return '<rect id="pad'+c.id+'" x="'+(x-4)+'" y="70" width="8" height="30" rx="3" fill="#ffcc00" transform="rotate(0 '+x+' 70)"/>'+
     '<path d="M'+(x-22)+' 118 L'+(x-22+40)+' 200 L'+(x+40+18)+' 200 L'+(x+18)+' 118 Z" fill="#cfe3f3"/>'+
     '<rect x="'+(x+8)+'" y="178" width="66" height="30" rx="6" fill="#141c26"/><text x="'+(x+41)+'" y="199" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="15" fill="#ffcc00">'+c.id+'</text>';}).join('')+
   '<g transform="translate(940 40)"><rect width="270" height="150" rx="14" fill="#fff" stroke="#cfe3f3" stroke-width="2"/><text x="16" y="30" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#0a84d6" letter-spacing="1.5">SYSTEM LIVE</text>'+
   '<text x="16" y="74" font-family="Outfit" font-weight="800" font-size="34" fill="#0d2a4a" id="kb">1,284</text><text x="16" y="94" font-family="Figtree" font-weight="600" font-size="12" fill="#47607a">bags sorted this session</text>'+
   '<text x="150" y="74" font-family="Outfit" font-weight="800" font-size="34" fill="#18a058">99.6%</text><text x="150" y="94" font-family="Figtree" font-weight="600" font-size="12" fill="#47607a">first-time read rate</text>'+
   '<rect x="16" y="112" width="238" height="10" rx="5" fill="#d9efff"/><rect id="kbar" x="16" y="112" width="120" height="10" rx="5" fill="#0a84d6"/></g>'+
   '<g id="fbags"></g></svg>';
  var gb=$('#fbags',fw),las=$('#laser',fw),xok=$('#xok',fw),kb=$('#kb',fw),kbar=$('#kbar',fw),bags=[],last=0,sorted=1284,cols=['#1aa6d9','#e2574c','#3a3f8f','#f2b33d','#2f9e6e','#8a5cc2'],tk=P.token,raf;
  function spawn(){var d=s.carts[Math.floor(Math.random()*3)].id,g=document.createElementNS(NS,'g');g.innerHTML='<rect x="-22" y="-26" width="44" height="28" rx="6" fill="'+cols[Math.floor(Math.random()*6)]+'"/><rect x="-8" y="-32" width="16" height="7" rx="2" fill="none" stroke="#2b3440" stroke-width="3"/><rect x="8" y="-14" width="26" height="14" rx="3" fill="#fff"/><text x="21" y="-3" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="9" fill="#111">'+d+'</text>';gb.appendChild(g);bags.push({g:g,x:-30,y:98,d:d,st:0});}
  function frame(ts){if(tk!==P.token)return;raf=requestAnimationFrame(frame);if(!last||ts-last>(P.demo?1100:1500)){if(!last||ts-last>100)spawn();last=ts;}
    var lz=false,xz=false;bags.forEach(function(b){var tx=640+s.carts.findIndex(function(c){return c.id===b.d;})*120;
      if(b.st===0){b.x+=1.6;if(b.x>175&&b.x<235)lz=true;if(b.x>350&&b.x<500){b.g.style.opacity=.15;xz=true;}else b.g.style.opacity=1;if(b.x>=tx){b.st=1;var pd=$('#pad'+b.d,fw);pd.setAttribute('transform','rotate(-55 '+tx+' 70)');P.later(function(){pd.setAttribute('transform','rotate(0 '+tx+' 70)');},450);}}
      else{b.x+=0.9;b.y+=1.6;if(b.y>175){b.dead=true;sorted++;kb.textContent=sorted.toLocaleString('en-US');kbar.setAttribute('width',Math.min(238,120+(sorted-1284)*4));}}
      b.g.setAttribute('transform','translate('+b.x+' '+b.y+')');});
    bags=bags.filter(function(b){if(b.dead)b.g.remove();return !b.dead;});las.setAttribute('opacity',lz?1:.2);xok.setAttribute('opacity',xz?1:.2);}
  raf=requestAnimationFrame(frame);P.onLeave(function(){cancelAnimationFrame(raf);});
  P.play('s5_intro').then(function(r){if(r==='ended'&&tk===P.token&&!stt.done)P.play('s5_flow');});
  // ---- drag & drop ----
  var c5=$('#c5',root),tr=P.track(ids,function(n,t){cnt(c5,n,t);});cnt(c5,tr.count(),ids.length);
  var carts=$$('.cart',root),sel=null;
  function addToCart(cid,b){var c=$('.cart[data-id="'+cid+'"]',root),d=$('.dolly',c);var i=document.createElement('i');i.style.background=b.col;d.appendChild(i);var n=$$('i',d).length;$('.cnt',c).textContent=n;}
  Object.keys(stt.data.placed).forEach(function(bid){var b=s.bags.find(function(x){return x.id===bid;});addToCart(b.dest,b);});
  function drop(bid,cid){var b=s.bags.find(function(x){return x.id===bid;}),el=$('.bagx[data-id="'+bid+'"]',root),c=$('.cart[data-id="'+cid+'"]',root);
    if(b.dest===cid){stt.data.placed[bid]=1;el.classList.add('done');el.classList.remove('sel');addToCart(cid,b);c.classList.add('okf');P.later(function(){c.classList.remove('okf');},600);
      if(tr.count()===ids.length-1&&!tr.seen(bid))P.play('s5_end');tr.mark(bid);var nx=$('.bagx:not(.done)',root);if(nx)nx.focus();}
    else{c.classList.remove('bad');void c.offsetWidth;c.classList.add('bad');P.play('s5_wrong');}
    sel=null;$$('.bagx',root).forEach(function(x){x.classList.remove('sel');});}
  $$('.bagx',root).forEach(function(el){var id=el.getAttribute('data-id'),st=null,gh=null;
    el.addEventListener('pointerdown',function(e){if(el.classList.contains('done'))return;st={x:e.clientX,y:e.clientY,drag:false};el.setPointerCapture(e.pointerId);});
    el.addEventListener('pointermove',function(e){if(!st)return;if(!st.drag&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>6){st.drag=true;el.classList.add('drag');gh=el.cloneNode(true);gh.className='bagx dragghost';gh.style.width=(el.offsetWidth*P.scale)+'px';gh.style.transform='scale(1)';document.body.appendChild(gh);}
      if(st.drag){gh.style.left=(e.clientX-40*P.scale)+'px';gh.style.top=(e.clientY-40*P.scale)+'px';var t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest('.cart');carts.forEach(function(x){x.classList.toggle('hov',x===c);});}});
    el.addEventListener('pointerup',function(e){if(!st)return;var was=st.drag;st=null;el.classList.remove('drag');carts.forEach(function(x){x.classList.remove('hov');});if(gh){gh.remove();gh=null;}
      if(was){var t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest('.cart');if(c)drop(id,c.getAttribute('data-id'));}else{selB(id);}});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();selB(id);}});
  });
  function selB(id){sel=id;$$('.bagx',root).forEach(function(x){x.classList.toggle('sel',x.getAttribute('data-id')===id);});var c=carts[0];if(c)c.focus();}
  carts.forEach(function(c){c.onclick=function(){if(sel)drop(sel,c.getAttribute('data-id'));};});
  P.onLeave(function(){$('.dragghost').forEach(function(g){g.remove();});});
}});
})();

(function(){
'use strict';
var C=window.CONTENT,T=window.THREE,$=SX.$,$$=SX.$$,ic=P.icon,hd=SX.hd,flipAll=SX.flipAll,cnt=SX.cnt;
function staging(sc){var g=new T.Group();sc.add(g);return g;}
/* ===== S6 3D TURNAROUND ===== */
P.register({type:'gate',up:true,hint:'Play the timeline to the end and select every hotspot.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;}).concat(['tl']);
  var PH=[[0,'Arrive'],[.07,'Dock'],[.25,'Unload'],[.33,'Fuel'],[.45,'Cater'],[.6,'Load + board'],[.86,'Doors close'],[.95,'Tug on']];
  root.innerHTML='<div class="v3"><div class="gl3" id="g6"></div>'+hd('Stand 12 · live turnaround','THE APRON TURNAROUND','plane')+
   '<div class="legend"><h4><span>Hotspots</span><span id="c6"></span></h4>'+s.items.map(function(it,i){return '<button data-id="'+it.id+'" class="'+(stt.visited[it.id]?'seen':'')+'"><span class="n">'+(stt.visited[it.id]?'✓':i+1)+'</span>'+it.label+'</button>';}).join('')+'<div class="tl-req'+(stt.visited.tl?' ok':'')+'" id="tlreq"><span class="n">✓</span>Watch the timeline to the end</div></div>'+
   '<div class="call" id="call" aria-live="polite"><span class="ck">Ground support</span><h3></h3><p></p></div>'+
   '<div class="tl" data-keys><button class="pp" id="pp" aria-label="Pause turnaround">'+ic('pause',22)+'</button><div class="trk"><input type="range" id="rng" min="0" max="1000" value="0" aria-label="Turnaround timeline" aria-valuetext="T plus 0 minutes"><div class="phs">'+PH.map(function(p){return '<span style="left:'+(p[0]*100)+'%">'+p[1]+'</span>';}).join('')+'</div></div><div class="clk"><small>Turnaround clock</small><span id="clk">T+00:00</span></div></div></div>';
  flipAll(root);
  var c6=$('#c6',root),tr=P.track(ids,function(n,t){cnt(c6,n,t);});cnt(c6,tr.count(),ids.length);
  var host=$('#g6',root),ctx=AIR.ctx(host,{shadows:true,fov:36,fallback:'This 3D view needs WebGL. Use the hotspot list to explore the turnaround.'});
  var V={},hsEls={},t=stt.data.t||0,playing=true,rng=$('#rng',root),pp=$('#pp',root),clk=$('#clk',root),call=$('#call',root);
  function setPP(){pp.innerHTML=ic(playing?'pause':'play',22);pp.setAttribute('aria-label',(playing?'Pause':'Play')+' turnaround');}
  function setT(v){t=Math.max(0,Math.min(1,v));stt.data.t=t;rng.value=Math.round(t*1000);rng.style.setProperty('--p',(t*100)+'%');var m=t*45,mm=Math.floor(m),ss=Math.floor((m-mm)*60);clk.textContent='T+'+(mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss;rng.setAttribute('aria-valuetext','T plus '+mm+' minutes');
    $$('.phs span',root).forEach(function(sp,k){sp.classList.toggle('on',t>=PH[k][0]&&(k===PH.length-1||t<PH[k+1][0]));});
    if(t>=0.995&&!tr.seen('tl')){$('#tlreq',root).classList.add('ok');if(tr.count()===ids.length-1)P.play('s6_end');tr.mark('tl');}
    if(ctx.ok)pose();}
  function show(id){var it=s.items.find(function(x){return x.id===id;});$('h3',call).textContent=it.label;$('p',call).textContent=it.clip;call.classList.add('on');P.play('s6_'+id);
    var b=$('.legend button[data-id="'+id+'"]',root);b.classList.add('seen');$('.n',b).textContent='✓';if(hsEls[id])hsEls[id].classList.add('seen');
    if(ctx.ok&&V[id]){var p=new T.Vector3();V[id].getWorldPosition(p);orb.to(new T.Vector3(p.x,2,p.z),26,null,1.05,1100);}
    if(tr.count()===ids.length-1&&!tr.seen(id)&&tr.seen('tl')){}
    tr.mark(id);}
  $$('.legend button',root).forEach(function(b){b.onclick=function(){show(b.getAttribute('data-id'));};});
  rng.addEventListener('input',function(){playing=false;setPP();setT(rng.value/1000);});
  pp.onclick=function(){if(t>=1)setT(0);playing=!playing;setPP();};
  setPP();
  if(!ctx.ok){setT(t);var ti=setInterval(function(){if(playing){setT(t+0.01);if(t>=1){playing=false;setPP();}}},300);P.onLeave(function(){clearInterval(ti);});return;}
  var sc=ctx.scene,W=AIR.world(sc,{shadows:true});
  var ac=AIR.aircraft();sc.add(ac.root);
  var br=AIR.bridge();br.root.position.set(-14,0,-30);sc.add(br.root);
  var door=new T.Vector3(-1.95,0,-12.6),bdx=door.x+14,bdz=door.z+30,bL=Math.hypot(bdx,bdz)-3.5,bY=Math.atan2(bdx,bdz);
  var belt=AIR.vehicle('belt'),fuel=AIR.vehicle('fuel'),cat=AIR.vehicle('cater'),tug=AIR.vehicle('tug');[belt,fuel,cat,tug].forEach(function(v){sc.add(v);});
  var pBelt=AIR.path([[26,20],[17,12],[9.9,8.5]]),pFuel=AIR.path([[32,-8],[21,-5],[11.5,-4.5]]),pCat=AIR.path([[28,24],[15,15],[6,13.4]]),pTug=AIR.path([[16,-31],[7,-28.5],[1.2,-25],[0,-20.6]]);
  var hose=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(13,1.3,-3.4),new T.Vector3(12,.25,-1.5),new T.Vector3(10,1.0,2),new T.Vector3(8.6,1.9,3.6)]),30,.1,8),AIR.M(0x111111));hose.visible=false;sc.add(hose);
  var mar=AIR.person('marshal'),han=AIR.person('handler');sc.add(mar);sc.add(han);han.position.set(7.2,0,11.8);
  [[-2.2,-17],[2.2,-17],[-18,8.5],[18,8.5],[0,22]].forEach(function(p){var c=AIR.cone();c.position.set(p[0],0,p[1]);sc.add(c);});
  [[3.1,2.6],[-3.1,2.6]].forEach(function(p){AIR.bx(sc,p[0]-.4,p[0]+.4,0,.3,p[1]+1.05,p[1]+1.35,AIR.M(0xffcc00));});
  var anchors={bridge:br.parts.head,belt:belt,fuel:fuel,cater:cat,tug:tug,crew:han};V=anchors;
  var off={bridge:6.4,belt:3.4,fuel:4,cater:5.6,tug:3,crew:2.3};
  var hsL=$('.v3',root);s.items.forEach(function(it,i){var b=document.createElement('button');b.className='hs'+(stt.visited[it.id]?' seen':'');b.setAttribute('aria-label','Hotspot: '+it.label);b.innerHTML=ic('plus',18)+'<span class="hl">'+it.label+'</span>';b.tabIndex=-1;b.onclick=function(){show(it.id);};hsL.appendChild(b);hsEls[it.id]=b;});
  function pose(){var k;
    k=AIR.seg(t,.02,.12)-AIR.seg(t,.86,.93);br.set(10+(bL-10)*k,bY-0.42*(1-k));
    var ub=AIR.seg(t,.12,.22)-AIR.seg(t,.82,.9);AIR.place(belt,pBelt,ub);var arm=belt.userData.parts.arm;arm.rotation.x=-0.13*(AIR.seg(t,.2,.25)-AIR.seg(t,.78,.82));
    var bags=belt.userData.parts.bags;var un=t>.25&&t<.45,ld=t>.6&&t<.8;bags.visible=un||ld;bags.children.forEach(function(b,i){var f=((t*(un?60:50))+i/5)%1;b.position.z=(un?1-f:f)*8.2+.2;});
    var uf=AIR.seg(t,.2,.3)-AIR.seg(t,.72,.8);AIR.place(fuel,pFuel,uf);hose.visible=t>.32&&t<.72;
    var uc=AIR.seg(t,.3,.4)-AIR.seg(t,.72,.8);AIR.place(cat,pCat,uc);var lk=AIR.seg(t,.42,.5)-AIR.seg(t,.66,.72);var lf=cat.userData.parts.lift;lf.position.y=1+1.65*lk;lf.position.z=-2.3*Math.min(1,lk*1.6);cat.userData.parts.scis.children.forEach(function(b,i){b.position.y=1+(lf.position.y-1)*(i+1)/3;b.position.z=lf.position.z*.5;});
    AIR.place(tug,pTug,AIR.seg(t,.88,.97));
    var mk=AIR.seg(t,0,.06);mar.position.set(2.6+6*mk,0,-23-1*mk);
    ac.beacon(t>.9?performance.now()/1000:0);}
  var orb=AIR.orbit(ctx,{target:new T.Vector3(3,2,-2),r:64,th:.85,ph:1.06,minR:14,maxR:110});
  if(P.demo)orb.auto=0.05;
  setT(t);
  ctx.tick(function(dt,tt,raw){if(playing){setT(t+raw/(P.demo?22:32));if(t>=1){playing=false;setPP();}}
    s.items.forEach(function(it){var o=anchors[it.id],p=new T.Vector3();o.getWorldPosition(p);p.y+=off[it.id];var q=ctx.project(p),el=hsEls[it.id];el.classList.toggle('off',!q.inView);el.style.left=q.x+'px';el.style.top=q.y+'px';});});
  ctx.start();
  var hk=function(e){if(e.target.closest&&e.target.closest('input,.tl'))return;};
}});
/* ===== S7 PUSHBACK TO TAKE-OFF ===== */
P.register({type:'gate',up:true,hint:'Select each phase in order.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="v3"><div class="gl3" id="g7"></div>'+hd('Air Traffic Control (ATC)','PUSHBACK TO TAKE-OFF','tower')+
   '<div class="ph-tag" id="ptag"></div>'+
   '<div class="atc" id="atc" aria-live="polite"><div class="ah">'+ic('radio',16)+'<span>ATC radio · 121.9 / 118.3</span><span class="lv" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="idle">Select Pushback to request clearance from the tower.</div></div>'+
   '<div class="phbar" id="phbar">'+s.items.map(function(it,i){return '<button class="phb'+(stt.visited[it.id]?' seen':'')+'" data-i="'+i+'" aria-label="Phase '+(i+1)+': '+it.label+'"><span class="n">'+(stt.visited[it.id]?'✓':i+1)+'</span>'+it.label+'</button>';}).join('')+'</div></div>';
  flipAll(root);
  var tr=P.track(ids,function(){});var btns=$$('.phb',root),atc=$('#atc',root),ptag=$('#ptag',root),busy=false;
  function enable(){var n=tr.count();btns.forEach(function(b,i){b.disabled=busy||i>n;});}enable();
  var ctx=AIR.ctx($('#g7',root),{shadows:true,fov:40,fallback:'This 3D view needs WebGL. The radio calls still play for each phase.'});
  var DUR=P.demo?[9.5,6,5.5,7.5]:[9,12,7,12];
  var cur=-1,u=0,ac,tug,cam,look,scn;
  var pPush=AIR.path([[0,0],[0,10],[2.5,22],[14,30]]),pTaxi=AIR.path([[14,30],[-40,30],[-82,30],[-94,34],[-100,44],[-100,57]]),pLine=AIR.path([[-100,57],[-100,66],[-97,72],[-88,74],[-80,74]]);
  function msgs(i){var it=s.items[i],pil=i===0;atc.innerHTML='<div class="ah">'+ic('radio',16)+'<span>'+(i===0||i===1?'Ground · 121.9':'Tower · 118.3')+'</span><span class="lv" aria-hidden="true"><i></i><i></i><i></i></span></div>'+
    '<div class="msg '+(pil?'pil':'twr')+'"><span class="who">'+(pil?'NB 318':(i<2?'GND':'TWR'))+'</span><span>'+it.atc+'</span></div><div class="msg '+(pil?'twr':'pil')+'"><span class="who">'+(pil?'GND':'NB 318')+'</span><span>'+it.reply+'</span></div>';
    var m=$$('.msg',atc);P.later(function(){m[0].classList.add('in');},150);P.later(function(){m[1].classList.add('in');},P.demo?4000:2200);}
  function state(p,k){if(!ctx.ok)return;
    if(p<=0){if(tug.parent!==ac.root){ac.root.attach(tug);}tug.position.set(0,0,-20.6);tug.rotation.set(0,Math.PI,0);AIR.place(ac.root,pPush,p<0?0:k,true);ac.root.position.y=0;ac.body.rotation.x=0;
      if(p===0&&k>.82){var d=(k-.82)/.18;sc().attach(tug);tug.rotation.y=Math.PI/2;tug.position.set(ac.root.position.x-6-10*d,0,30-20*d);}}
    else{if(tug.parent===ac.root)sc().attach(tug);tug.visible=false;ac.body.rotation.x=0;
      if(p===1)AIR.place(ac.root,pTaxi,k);
      if(p===2)AIR.place(ac.root,pLine,k);
      if(p===3){var d2=k*DUR[3],x=-80+0.5*5.2*d2*d2,air=Math.max(0,x-15);ac.root.position.set(x,Math.pow(air,1.3)*0.05,74);ac.root.rotation.y=-Math.PI/2;ac.body.rotation.x=Math.min(.21,air*.004);}}}
  function sc(){return scn;}
  function play(i){busy=true;enable();cur=i;u=0;btns.forEach(function(b,k){b.classList.toggle('cur',k===i);});ptag.textContent='Phase '+(i+1)+' · '+s.items[i].label;ptag.classList.add('on');msgs(i);
    var cl=P.play('s7_'+s.items[i].id),t0=performance.now(),tk=P.token;
    var fin=function(){if(tk!==P.token)return;busy=false;btns[i].classList.add('seen');$('.n',btns[i]).textContent='✓';btns[i].classList.remove('cur');tr.mark(s.items[i].id);enable();if(tr.count()<ids.length&&btns[i+1])btns[i+1].focus();};
    if(!ctx.ok){P.later(fin,DUR[i]*1000);}else{P.later(fin,DUR[i]*1000+200);}}
  btns.forEach(function(b,i){b.onclick=function(){if(!busy)play(i);};});
  if(!ctx.ok)return;
  scn=ctx.scene;var W=AIR.world(scn,{shadows:true});ac=AIR.aircraft();scn.add(ac.root);tug=AIR.vehicle('tug');
  var br=AIR.bridge();br.root.position.set(-14,0,-30);scn.add(br.root);br.set(10,Math.atan2(12.05,17.4)-0.42);
  var mar=AIR.person('marshal');mar.position.set(9,0,22);scn.add(mar);
  [[46,0],[-46,0]].forEach(function(p){var o=AIR.aircraft();o.root.position.set(p[0],0,p[1]);o.root.scale.setScalar(.92);scn.add(o.root);});
  cam=ctx.camera;look=new T.Vector3(0,3,5);cam.position.set(42,30,-14);cam.lookAt(look);
  var startDone=tr.count();state(startDone===0?-1:Math.min(startDone,3),startDone>=4?1:0);if(startDone>0&&startDone<4){state(startDone-1,1);}
  var cp=new T.Vector3(),tmp=new T.Vector3();
  ctx.tick(function(dt,t,raw){if(cur>=0&&u<1){u=Math.min(1,u+raw/DUR[cur]);state(cur,cur===3?u:AIR.ease(u)*0.999+0.001*u);}
    var spin=cur<0?0:(cur===0?(u>.6?8:0):cur===3?40:14);ac.spin(dt,spin);ac.beacon(t);
    var P0=ac.root.position,ry=ac.root.rotation.y,fx=-Math.sin(ry),fz=-Math.cos(ry);
    if(cur<=0){cp.set(P0.x+40,30,P0.z-12);tmp.set(P0.x,3,P0.z);}
    else if(cur===1){cp.set(P0.x-fx*38+fz*22,16,P0.z-fz*38-fx*22);tmp.set(P0.x+fx*10,3,P0.z+fz*10);}
    else if(cur===2){cp.set(-60,7,98);tmp.set(P0.x,3,P0.z);}
    else{if(P0.x<70){cp.set(10,4,104);}else{cp.set(P0.x-70,P0.y+14,P0.z+38);}tmp.set(P0.x,P0.y+3,P0.z);}
    cam.position.lerp(cp,cur===3&&P0.x>=70?0.06:0.035);look.lerp(tmp,0.08);cam.lookAt(look);});
  ctx.start();
}});
/* ===== S8 GATE SCENARIO ===== */
P.register({type:'gate',hint:'Make the right call in each situation.',render:function(root,s,stt){
  var ids=s.decisions.map(function(d){return d.id;});var di=stt.data.di||0;if(di>=ids.length)di=ids.length-1;
  var BOARD=['NB 318 BOARDING','FINAL CALL 179/180','DELAYED 40 MIN'];
  root.innerHTML=hd('Gate 12 · you decide','THE GATE SCENARIO','gate')+
   '<div class="gatebg" aria-hidden="true"><svg viewBox="0 0 520 508" width="520" height="508"><rect x="250" y="40" width="250" height="160" rx="14" fill="#bfe4ff"/><g transform="translate(380 130) scale(5)"><path d="'+D2.PL+'" fill="#fff" stroke="#0a84d6" stroke-width=".5" transform="translate(-12 -12)"/></g>'+
    '<rect x="20" y="40" width="296" height="64" rx="10" fill="#141c26"/><text x="34" y="64" font-family="Overpass Mono" font-weight="700" font-size="13" fill="#ffcc00">GATE 12 · SINGAPORE</text>'+
    '<rect x="40" y="250" width="200" height="56" rx="10" fill="#0d2a4a"/><rect x="40" y="250" width="200" height="12" rx="6" fill="#0a84d6"/><rect x="200" y="226" width="26" height="26" rx="4" fill="#2fa8f0"/>'+
    [0,1,2,3,4].map(function(i){return '<rect x="'+(260+i*46)+'" y="330" width="38" height="24" rx="6" fill="#9cc6e6"/>';}).join('')+'</svg>'+
    '<h3 class="flip" id="gboard" style="position:absolute;left:30px;top:74px"></h3>'+
    P.avatar('think','g-av')+'<img class="pax" id="pax" src="assets/img/maya_worried.webp" alt=""></div>'+
   '<div class="dec"><div class="dsteps">'+ids.map(function(id,i){return '<i data-i="'+i+'"></i>';}).join('')+'</div><div class="dq"><div class="dk" id="dk"></div><p id="dqt"></p></div><div class="opts" role="group" aria-label="Choices" id="opts"></div><div class="fb" id="fb8" aria-live="polite"></div></div>';
  flipAll(root);var tr=P.track(ids,function(){steps();});
  function steps(){$$('.dsteps i',root).forEach(function(x,i){x.className=tr.seen(ids[i])?'ok':(i===di?'on':'');});}
  var gb=$('#gboard',root),av=$('.g-av',root),pax=$('#pax',root);
  function render(i){di=i;stt.data.di=i;var d=s.decisions[i];steps();P.flip(gb,BOARD[i]);$('.flip .fl',gb);
    gb.querySelectorAll('.fl').forEach(function(f){f.style.width=f.classList.contains('sp')?'5px':'13px';f.style.height='20px';f.style.fontSize='12px';});
    pax.style.display=i===0?'block':'none';P.pose(av,'think');
    $('#dk',root).textContent='Situation '+(i+1)+' of 3';$('#dqt',root).textContent=d.q;var fb=$('#fb8',root);fb.className='fb';fb.innerHTML='';
    var o=$('#opts',root);o.innerHTML=d.options.map(function(op,k){return '<button class="opt" data-k="'+k+'"><span class="l">'+'ABC'[k]+'</span><span>'+op.t+'</span></button>';}).join('');
    var solved=tr.seen(d.id);
    $$('.opt',o).forEach(function(b){var k=+b.getAttribute('data-k'),op=d.options[k];if(solved){b.disabled=true;if(op.ok)b.classList.add('ok');}
      b.onclick=function(){P.play('s8_'+d.id+'abc'[k]);if(op.ok){b.classList.add('ok');$$('.opt',o).forEach(function(x){x.disabled=true;});P.pose(av,'thumbs');
          fb.className='fb ok on';fb.innerHTML='<span class="fi">✓</span><span>'+op.out+'</span>'+(i<2?'<button class="btn" id="nx8">Next situation '+ic('fwd',16)+'</button>':'');
          var nx=$('#nx8',fb);if(nx){nx.onclick=function(){render(i+1);var f=$('.opt',root);if(f)f.focus();};nx.focus();}
          if(i===2){var tk=P.token;P.idle().then(function(){});} tr.mark(d.id);}
        else{b.classList.add('no');b.disabled=true;fb.className='fb no on';fb.innerHTML='<span class="fi">✕</span><span>'+op.out+' Try another option.</span>';}};});
    if(solved&&i<2){fb.className='fb ok on';fb.innerHTML='<span class="fi">✓</span><span>'+d.options.find(function(x){return x.ok;}).out+'</span><button class="btn" id="nx8">Next situation '+ic('fwd',16)+'</button>';$('#nx8',fb).onclick=function(){render(i+1);};}}
  render(di);P.play('s8_intro').then(function(r){if(r==='ended'&&!tr.seen(ids[di]))P.play('s8_'+ids[di]);});
}});
/* ===== S9 QUIZ ===== */
P.register({type:'gate',hint:'Answer all five questions.',render:function(root,s,stt){
  var Q=s.questions,ids=Q.map(function(q,i){return 'q'+(i+1);});var D=stt.data;D.ans=D.ans||[];D.qi=D.qi||0;if(D.qi>=Q.length)D.qi=Q.length-1;
  root.innerHTML=hd('Final check','CLEARANCE QUIZ','award')+'<div class="qz" id="qz"></div><div class="scorec"><div class="qdots" id="qd">'+Q.map(function(q,i){return '<i>'+(i+1)+'</i>';}).join('')+'</div><div class="kpi"><b id="qs">0 / 5</b><span>Correct so far · 4 needed to pass</span></div></div>'+P.avatar('tablet','q-av');
  flipAll(root);var tr=P.track(ids,function(){});var qz=$('#qz',root);
  function dots(){$$('#qd i',root).forEach(function(x,i){x.className=D.ans[i]==null?(i===D.qi?'cur':''):(D.ans[i]?'ok':'no');});var sc=D.ans.filter(Boolean).length;$('#qs',root).textContent=sc+' / 5';D.score=sc;}
  function render(i){D.qi=i;dots();var q=Q[i],answered=D.ans[i]!=null;
    qz.innerHTML='<div class="qk"><span>Question '+(i+1)+' of 5</span><span>'+(q.type==='seq'?'Sequencing':'Multiple choice')+'</span></div><h3 id="qh">'+q.q+'</h3>'+(q.type==='seq'?'<ol class="seq" id="seq" data-keys aria-labelledby="qh"></ol>':'<div class="qopts" role="radiogroup" aria-labelledby="qh" id="qo">'+q.opts.map(function(o,k){return '<button class="qo" role="radio" aria-checked="false" tabindex="'+(k?-1:0)+'" data-k="'+k+'"><span class="rd"></span>'+o+'</button>';}).join('')+'</div>')+
      '<div class="qa"><button class="btn" id="sub" disabled>Submit</button><div class="fb" id="fb9"></div></div>';
    var sub=$('#sub',qz),fb=$('#fb9',qz),choice=null,order;
    if(q.type==='seq'){order=D.order||[2,0,4,1,5,3];var ol=$('#seq',qz);
      function draw(){ol.innerHTML=order.map(function(k,p){return '<li data-k="'+k+'"><span class="gr" aria-hidden="true">⋮⋮</span><span class="n">'+(p+1)+'</span><span class="t">'+q.items[k]+'</span><button aria-label="Move up: '+q.items[k]+'" data-d="-1" '+(p===0||answered?'disabled':'')+'>'+ic('up',16)+'</button><button aria-label="Move down: '+q.items[k]+'" data-d="1" '+(p===order.length-1||answered?'disabled':'')+'>'+ic('down',16)+'</button></li>';}).join('');
        $$('li',ol).forEach(function(li,p){$$('button',li).forEach(function(b){b.onclick=function(){var d=+b.getAttribute('data-d'),np=p+d;var x=order[p];order[p]=order[np];order[np]=x;D.order=order;draw();var nb=$$('li',ol)[np].querySelector('button[data-d="'+d+'"]:not([disabled])')||$$('li',ol)[np].querySelector('button:not([disabled])');if(nb)nb.focus();};});
          var gr=$('.gr',li);gr.addEventListener('pointerdown',function(e){if(answered)return;e.preventDefault();li.classList.add('dragging');var y0=e.clientY,h=li.offsetHeight+6,from=p;gr.setPointerCapture(e.pointerId);
            gr.onpointermove=function(ev){li.style.transform='translateY('+((ev.clientY-y0)/P.scale)+'px)';};
            gr.onpointerup=function(ev){gr.onpointermove=gr.onpointerup=null;var to=Math.max(0,Math.min(order.length-1,from+Math.round((ev.clientY-y0)/P.scale/h)));var x=order.splice(from,1)[0];order.splice(to,0,x);D.order=order;draw();};});});
        if(answered)$$('li',ol).forEach(function(li,p){li.classList.add(order[p]===p?'ok':'no');});}
      draw();sub.disabled=answered;
      sub.onclick=function(){var ok=order.every(function(k,p){return k===p;});finish(ok,function(){if(!ok){order=[0,1,2,3,4,5];D.order=order;}answered=true;draw();});};}
    else{var bs=$$('.qo',qz);function pick(k,f){choice=k;bs.forEach(function(b,j){b.setAttribute('aria-checked',j===k?'true':'false');b.tabIndex=j===k?0:-1;});if(f)bs[k].focus();sub.disabled=false;}
      bs.forEach(function(b,k){b.onclick=function(){if(!answered)pick(k);};b.onkeydown=function(e){if(answered)return;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick((k+1)%bs.length,true);}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick((k+bs.length-1)%bs.length,true);}};});
      if(answered){bs.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add('ok');});}
      sub.onclick=function(){var ok=choice===q.a;bs.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add('ok');else if(k===choice)b.classList.add('no');});finish(ok);};}
    function finish(ok,after){answered=true;D.ans[i]=ok;sub.disabled=true;if(after)after();dots();P.play('s9_q'+(i+1)+'_'+(ok?'ok':'no'));
      var last=i===Q.length-1;fb.className='fb on '+(ok?'ok':'no');fb.innerHTML='<span class="fi">'+(ok?'✓':'✕')+'</span><span>'+(ok?'Correct! ':'Not quite. ')+q.why+'</span>'+(last?'':'<button class="btn" id="nq">Next question '+ic('fwd',16)+'</button>');
      var nq=$('#nq',fb);if(nq){nq.onclick=function(){render(i+1);var f=$('.qo,.seq button:not([disabled])',qz);if(f)f.focus();};nq.focus();}
      tr.mark(ids[i]);}
    if(answered){var ok=D.ans[i];fb.className='fb on '+(ok?'ok':'no');fb.innerHTML='<span class="fi">'+(ok?'✓':'✕')+'</span><span>'+(ok?'Correct! ':'Not quite. ')+q.why+'</span>'+(i<Q.length-1?'<button class="btn" id="nq">Next question '+ic('fwd',16)+'</button>':'');var nq=$('#nq',fb);if(nq)nq.onclick=function(){render(i+1);};}}
  render(D.qi);
}});
/* ===== S10 RESULTS ===== */
P.register({type:'info',cue:false,render:function(root,s,stt){
  stt.done=true;var q=P.state.s9&&P.state.s9.data||{},sc=q.score||0,pct=Math.round(sc/5*100),pass=pct>=80,R=56,CI=2*Math.PI*R;
  root.innerHTML=hd('Results','JOURNEY COMPLETE','award')+'<div class="planes" id="planes"></div>'+
   '<div class="rpass" role="group" aria-label="Your boarding pass result: '+pct+' percent, '+(pass?'cleared for take-off':'not yet cleared')+'"><div class="rp-main"><div class="rp-top"><span>NBX Academy · Boarding pass</span><span>Module 1</span></div>'+
   '<div class="rp-route"><div>NBX<small>Check-in</small></div><div class="dash"></div><svg viewBox="0 0 24 24" width="34" height="34" style="fill:#0a84d6"><path d="'+D2.PL+'"/></svg><div class="dash"></div><div>SIN<small>Take-off</small></div></div>'+
   '<div class="rp-grid"><div>Passenger<b>Learner</b></div><div>Flight<b>NB 318</b></div><div>Score<b>'+sc+' / 5</b></div><div>Pass mark<b>80%</b></div></div>'+
   '<div class="rp-grid"><div>Journey<b>6 stops</b></div><div>Bags sorted<b>6 / 6</b></div><div>Turnaround<b>45 min</b></div><div>Status<b style="color:'+(pass?'var(--ok)':'var(--bad)')+'">'+(pass?'Cleared':'Retry')+'</b></div></div>'+
   '<div class="stamp'+(pass?'':' no')+'">'+(pass?'Cleared for<br>take-off':'Not yet<br>cleared')+'</div></div>'+
   '<div class="rp-stub"><div class="ring"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="'+R+'" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="12"/><circle id="arc" cx="65" cy="65" r="'+R+'" fill="none" stroke="'+(pass?'#ffcc00':'#e2463c')+'" stroke-width="12" stroke-linecap="round" stroke-dasharray="0 '+CI+'" style="transition:stroke-dasharray 1.4s cubic-bezier(.2,.8,.2,1)"/></svg><b id="pc">0%</b></div><span>'+(pass?'Great work. You know the journey from check-in to take-off.':'Review the feedback and retake the quiz to get cleared.')+'</span></div></div>'+
   '<div class="ract"><button class="btn y" id="rq">'+ic('reset',18)+'Retake quiz</button><button class="btn ghost" id="rv">'+ic('plane',18)+'Review the module</button><button class="btn ghost" id="rw">'+ic('play',16)+'Watch the 3D animation again</button></div>'+
   P.avatar(pass?'thumbs':'tablet','r-av')+'<div class="bubble r-bub"><b>'+(pass?'Cleared for take-off!':'Almost there!')+'</b><span>'+(pass?'Thanks for flying with Northbay.':'You need 4 out of 5 to pass.')+'</span></div>';
  flipAll(root);P.later(function(){$('#arc',root).setAttribute('stroke-dasharray',(CI*pct/100)+' '+CI);D2.count($('#pc',root),pct,{suf:'%',dur:1400});},300);
  $('#rq',root).onclick=function(){delete P.state.s9;P.go(8);};$('#rv',root).onclick=function(){P.go(0);};$('#rw',root).onclick=function(){var b=$('#rw',root);if(P.openVideo)P.openVideo(b);};
  if(pass){var pl=$('#planes',root);for(var i=0;i<14;i++){(function(i){P.later(function(){var e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.innerHTML='<path d="'+D2.PL+'"/>';e.style.left=(-40-Math.random()*200)+'px';e.style.top=(200+Math.random()*450)+'px';e.style.animationDuration=(3+Math.random()*2)+'s';pl.appendChild(e);},200+i*180);})(i);}}
  P.play('s10_intro').then(function(r){if(r==='ended')P.play(pass?'s9_pass':'s9_fail');});
}});
P.start();
})();
