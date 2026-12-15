(function(){
'use strict';
var C=window.CONTENT,T=window.THREE,$=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var ic=P.icon;
window.SX={$:$,$$:$$};
function vpFrame(label,extra){return '<div class="vpf" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span class="vpl">'+label+'</span>'+(extra||'')+'</div>';}
SX.vpFrame=vpFrame;
function tickRow(id,label,seen,n){return '<li data-id="'+id+'" class="'+(seen?'seen':'')+'"><span class="tb">'+(seen?'✓':(n<10?'0':'')+n)+'</span><span>'+label+'</span></li>';}
SX.tickRow=tickRow;
function setTick(root,id){var li=root.querySelector('.ticks li[data-id="'+id+'"]');if(li&&!li.classList.contains('seen')){li.classList.add('seen');li.querySelector('.tb').textContent='✓';}}
SX.setTick=setTick;
function counter(root,n,t){var c=root.querySelector('.cnt');if(c)c.innerHTML='<b>'+n+'</b>/'+t;}
SX.counter=counter;
/* ===== S1 TITLE ===== */
P.register({type:'info',cue:false,render:function(root,s,stt){
  stt.done=true;
  root.innerHTML='<div class="t-copy"><div class="chips"><span class="chip y">Level 3</span><span class="chip">Equipment training</span><span class="chip c">3D · AR · VR</span></div>'+
   '<h1>Forklift Operation <span>&amp; Safety</span></h1><p class="kick">Immersive Equipment Training</p>'+
   '<p class="lede">Inspect, load and drive a counterbalance forklift using augmented reality (AR) and virtual reality (VR), then prove your judgement in a branching scenario.</p>'+
   '<div class="meta"><span>'+ic('clock',18)+'15 minutes</span><span>'+ic('layers',18)+'10 modules</span><span>'+ic('target',18)+'Scored, 80% to pass</span></div>'+
   '<button id="start" class="cta"><span>Start training</span>'+ic('fwd',20)+'</button></div>'+
   '<div class="t-holo" id="holo"></div>'+
   '<div class="t-read" aria-hidden="true"><div><span>UNIT</span>VD-20 COUNTERBALANCE</div><div><span>RATED</span>2,000 kg @ 500 mm</div><div><span>STATUS</span><b>● READY FOR TRAINING</b></div></div>'+
   P.avatar('wave','t-av')+'<div class="bubble t-bub"><b>Hi, I\'m Tessa!</b><span>Your safety trainer at '+C.company+'</span></div>';
  $('#start',root).onclick=function(){P.go(1);};
  var host=$('#holo',root),ctx=XR.ctx(host,{fov:32,fallback:'&nbsp;'});if(!ctx.ok)return;
  var sc=ctx.scene;XR.lights(sc,{});var fl=XR.forklift();XR.holoify(fl.root,0x38e8ff);fl.root.position.set(-0.3,0,0);
  var spin=new T.Group();spin.add(fl.root);sc.add(spin);var fl2=XR.forklift();fl2.root.position.set(-0.3,0,0);var solid=new T.Group();solid.add(fl2.root);spin.add(solid);
  var clipPlane=new T.Plane(new T.Vector3(0,-1,0),0);ctx.renderer.localClippingEnabled=true;fl2.root.traverse(function(m){if(m.isMesh){m.material=m.material.clone();m.material.clippingPlanes=[clipPlane];}});
  var fl3=fl.root;var flo=XR.holoFloor(sc,{size:10,div:20,r:2.4});
  var scanM=new T.Mesh(new T.PlaneGeometry(4.4,4.4),new T.MeshBasicMaterial({color:0x38e8ff,transparent:true,opacity:.12,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));scanM.rotation.x=-Math.PI/2;sc.add(scanM);
  ctx.camera.position.set(5.6,2.9,6.0);ctx.camera.lookAt(0.1,0.95,0);
  ctx.tick(function(dt,t){spin.rotation.y=t*0.35;var y=(Math.sin(t*0.9)*0.5+0.5)*2.5;scanM.position.y=y;clipPlane.constant=y;flo.userData.disc.rotation.z=t*0.4;});
  ctx.start();
}});
/* ===== S2 BRIEFING + PPE ===== */
P.register({type:'gate',hint:'Select each PPE item to put it on.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="brief"><div class="ph"><span class="tag">Mission briefing</span><h2>Your training objectives</h2></div><ol class="objs">'+s.objectives.map(function(o,i){return '<li style="--d:'+i+'"><span class="on">0'+(i+1)+'</span><span>'+o+'</span></li>';}).join('')+'</ol></div>'+
   '<div class="ppe"><div class="ph"><span class="tag y">Personal protective equipment (PPE)</span><h2>Suit up <span class="cnt"></span></h2></div><div class="lock" id="plock">'+ic('clock',16)+'Locker opens after the briefing</div><div class="pgrid">'+
   s.items.map(function(it){return '<button class="pp" data-id="'+it.id+'" disabled aria-label="Put on: '+it.label+'">'+ic(it.icon,40)+'<b>'+it.label+'</b><small>'+it.tip+'</small><span class="eq">Equipped ✓</span></button>';}).join('')+'</div></div>'+
   P.avatar('point','b-av');
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);
  var lis=$$('.objs li',root),dur=P.dur('s2_intro'),txt=C.clips.s2_intro;
  s.objectives.forEach(function(o,i){var at=txt.indexOf(o.slice(0,40));var ms=P.demo?600+i*700:Math.max(0,at/txt.length*dur-300);P.later(function(){lis[i].classList.add('in');},ms);});
  function unlock(){$$('.pp',root).forEach(function(b){b.disabled=false;});var l=$('#plock',root);l.classList.add('open');l.innerHTML=ic('check',16)+'Locker open: select each item';}
  if(stt.done||tr.count()){lis.forEach(function(l){l.classList.add('in');});unlock();}
  else{var tk=P.token;P.later(function(){(P.demo?Promise.resolve():P.idle()).then(function(){if(tk===P.token)unlock();});},P.demo?3500:800);}
  $$('.pp',root).forEach(function(b){var id=b.dataset.id;if(tr.seen(id))b.classList.add('on');b.onclick=function(){b.classList.add('on');P.play('s2_'+id);tr.mark(id);};});
}});
/* ===== S3 3D ANATOMY ===== */
P.register({type:'gate',hint:'Select all seven hotspots on the 3D model.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="vp" id="vp3">'+vpFrame('3D MODEL // VD-20','<span class="vpr">DRAG TO ORBIT · SCROLL TO ZOOM</span>')+'<svg class="lead" id="lead3"><polyline points=""/><circle r="5"/></svg><div class="hsl" id="hsl3"></div>'+
    '<div class="callout" id="co3" role="region" aria-live="polite"></div><div class="vctl"><button data-a="zi" aria-label="Zoom in">'+ic('plus',18)+'</button><button data-a="zo" aria-label="Zoom out">'+ic('minus',18)+'</button><button data-a="rl" aria-label="Rotate left">'+ic('rev',18)+'</button><button data-a="rr" aria-label="Rotate right">'+ic('fwd',18)+'</button><button data-a="rs" aria-label="Reset view">'+ic('reset',18)+'</button></div></div>'+
    '<aside class="side"><div class="ph"><span class="tag c">Component explorer</span><h2>Forklift anatomy <span class="cnt"></span></h2></div><ul class="ticks">'+s.items.map(function(it,i){return tickRow(it.id,it.label,false,i+1);}).join('')+'</ul><p class="tipx">'+ic('cube',16)+'Tip: you can also select a part name in this list.</p></aside>';
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);ids.forEach(function(id){if(tr.seen(id))setTick(root,id);});
  var vp=$('#vp3',root),ctx=XR.ctx(vp,{fov:36,shadows:true}),hsl=$('#hsl3',root),co=$('#co3',root),lead=$('#lead3',root),cur=null,fl,orb;
  var focus={mast:[0.6,1.4,0.2,5.2,0.6,1.15],forks:[1.0,0.5,0.2,5.0,0.5,1.2],guard:[0,1.6,0,5.6,-0.4,0.8],backrest:[0.7,1.3,0,5.0,-0.9,1.1],controls:[0.2,1.3,0.2,4.4,0.9,0.95],tyres:[0.3,0.6,0.4,4.6,0.35,1.2],counterweight:[-0.8,0.8,0,5.0,-1.9,1.15]};
  function select(id){var it=s.items.filter(function(x){return x.id===id;})[0],k=ids.indexOf(id);cur=id;
    $$('.hs',hsl).forEach(function(b){b.classList.toggle('act',b.dataset.id===id);});
    co.innerHTML='<div class="ch"><span>PART '+(k<9?'0':'')+(k+1)+' // '+it.label.toUpperCase()+'</span><b>'+it.spec+'</b></div><p>'+C.clips['s3_'+id]+'</p>';co.classList.add('on');
    var f=focus[id];if(orb)orb.tweenTo(new T.Vector3(f[0],f[1],f[2]),f[3],f[4],f[5],1000);
    P.play('s3_'+id);if(tr.mark(id))setTick(root,id);var b=hsl.querySelector('.hs[data-id="'+id+'"]');if(b)b.classList.add('seen');}
  hsl.innerHTML=s.items.map(function(it){return '<button class="hs'+(tr.seen(it.id)?' seen':'')+'" data-id="'+it.id+'" aria-label="Hotspot: '+it.label+'"><i></i><span>'+it.label+'</span></button>';}).join('');
  $$('.hs',hsl).forEach(function(b){b.onclick=function(){select(b.dataset.id);};});
  $$('.ticks li',root).forEach(function(li){li.tabIndex=0;li.setAttribute('role','button');li.onclick=function(){select(li.dataset.id);};li.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(li.dataset.id);}};});
  if(!ctx.ok){hsl.style.display='none';return;}
  var sc=ctx.scene;XR.lights(sc,{shadow:true});XR.holoFloor(sc,{size:16,div:32,r:2.8});XR.shadowCatcher(sc,10);fl=XR.forklift();sc.add(fl.root);fl.setFork(0.25);
  orb=XR.orbit(ctx,{target:new T.Vector3(0,1.0,0),r:6.6,theta:0.75,phi:1.18,rMin:2.6,rMax:10,auto:0.12});
  $$('.vctl button',root).forEach(function(b){b.onclick=function(){var a=b.dataset.a;orb.auto=0;if(a==='zi')orb.zoom(0.85);if(a==='zo')orb.zoom(1.18);if(a==='rl')orb.rotate(-0.35);if(a==='rr')orb.rotate(0.35);if(a==='rs')orb.tweenTo(new T.Vector3(0,1.0,0),6.6,0.75,1.18,800);};});
  var pl=lead.querySelector('polyline'),dot=lead.querySelector('circle');
  ctx.tick(function(dt,t){orb.update(dt);
    $$('.hs',hsl).forEach(function(b){var p=ctx.project(fl.anchors[b.dataset.id]);b.style.transform='translate('+p.x+'px,'+p.y+'px)';b.style.opacity=p.inView?1:0;});
    if(cur&&co.classList.contains('on')){var p=ctx.project(fl.anchors[cur]);var cx=co.offsetLeft,cy=co.offsetTop+22;var mx=cx-40;pl.setAttribute('points',p.x+','+p.y+' '+mx+','+cy+' '+cx+','+cy);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);lead.classList.add('on');}else lead.classList.remove('on');});
  ctx.start();
}});
/* ===== S4 AR INSPECTION ===== */
P.register({type:'gate',hint:'Scan all six points and mark each OK or Defect.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="vp ar" id="vp4">'+vpFrame('AUGMENTED REALITY (AR) SCANNER','<span class="rec"><i></i>LIVE</span><span class="vpr" id="arcoord">TRACKING · VD-20</span>')+'<div class="argrid" aria-hidden="true"></div><div class="boxes" id="bx4"></div><div class="hsl" id="hsl4"></div>'+
    '<div class="reticle" id="ret4" aria-hidden="true"><i></i><b></b></div><div class="inset" id="ins4" aria-hidden="true"><span>ZOOM ×4</span></div><div class="tagout" id="tag4" aria-hidden="true"><b>DANGER</b><span>DO NOT OPERATE</span><small>Defect: cracked fork</small></div></div>'+
    '<aside class="side"><div class="ph"><span class="tag c">Pre-use inspection</span><h2>Scan points <span class="cnt"></span></h2></div><ul class="ticks">'+s.items.map(function(it,i){return tickRow(it.id,it.label,false,i+1);}).join('')+'</ul>'+
    '<div class="readout" id="ro4"><p class="idle">'+ic('scan',18)+'Select a scan point on the forklift to begin.</p></div></aside>';
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);ids.forEach(function(id){if(tr.seen(id))setTick(root,id);});
  var vp=$('#vp4',root),ctx=XR.ctx(vp,{fov:34,shadows:true}),hsl=$('#hsl4',root),bxl=$('#bx4',root),ro=$('#ro4',root),ret=$('#ret4',root),ins=$('#ins4',root),cur=null,fl;
  var partOf={tyres:'tyres',forks:'forks',chains:'mast',hoses:'hoses',guard:'guard',lights:'lights'},anc={tyres:'tyres',forks:'heel',chains:'chains',hoses:'hoses',guard:'guard',lights:'lights'};
  hsl.innerHTML=s.items.map(function(it){return '<button class="sp'+(tr.seen(it.id)?' seen':'')+'" data-id="'+it.id+'" aria-label="Scan point: '+it.label+'"><i></i></button>';}).join('');
  if(tr.count()===ids.length)$('#tag4',root).classList.add('on');
  function scan(id){var it=s.items.filter(function(x){return x.id===id;})[0];cur=id;ro.innerHTML='<div class="scanning">'+ic('scan',18)+'Scanning '+it.label.toLowerCase()+'…<i></i></div>';
    $$('.sp',hsl).forEach(function(b){b.classList.toggle('act',b.dataset.id===id);});ret.classList.add('lock');ins.classList.add('on');
    var tk=P.token;P.later(function(){if(tk!==P.token)return;ret.classList.remove('lock');
      ro.innerHTML='<div class="rh"><span>RESULT // '+it.label.toUpperCase()+'</span></div><ul class="rl">'+it.read.map(function(r){return '<li>'+r+'</li>';}).join('')+'</ul>'+(tr.seen(id)?'<p class="done">'+ic('check',16)+'Marked '+(it.ok?'OK':'Defect')+'</p>':'<div class="rb"><button class="okb" data-v="ok">'+ic('check',18)+'OK</button><button class="dfb" data-v="df">'+ic('warn',18)+'Defect</button></div>')+'<p class="fb" aria-live="polite"></p>';
      $$('.rb button',ro).forEach(function(b){b.onclick=function(){var said=b.dataset.v==='ok';var fb=$('.fb',ro);
        if(said===it.ok){$('.rb',ro).outerHTML='<p class="done '+(it.ok?'':'bad')+'">'+ic(it.ok?'check':'warn',16)+(it.ok?'Marked OK':'Defect logged: truck tagged out')+'</p>';fb.textContent='';
          var bx=bxl.querySelector('[data-id="'+id+'"]');if(bx)bx.classList.add(it.ok?'ok':'bad');var sp=hsl.querySelector('[data-id="'+id+'"]');sp.classList.add('seen');if(!it.ok)sp.classList.add('bad');
          if(!it.ok){$('#tag4',root).classList.add('on');P.play('s4_defect');}else P.play('s4_ok');if(tr.mark(id))setTick(root,id);}
        else{fb.textContent='Not quite. Read the result again.';fb.className='fb no';P.play('s4_wrong');b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:260});}};});
    },P.demo?700:1100);
    if(!bxl.querySelector('[data-id="'+id+'"]'))bxl.insertAdjacentHTML('beforeend','<div class="bb" data-id="'+id+'"><span>'+it.label+'</span></div>');}
  $$('.sp',hsl).forEach(function(b){b.onclick=function(){scan(b.dataset.id);};});
  $$('.ticks li',root).forEach(function(li){li.tabIndex=0;li.setAttribute('role','button');li.onclick=function(){scan(li.dataset.id);};li.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();scan(li.dataset.id);}};});
  vp.addEventListener('pointermove',function(e){var b=vp.getBoundingClientRect(),k=b.width/vp.offsetWidth;ret.style.transform='translate('+((e.clientX-b.left)/k)+'px,'+((e.clientY-b.top)/k)+'px)';});
  ids.forEach(function(id){if(tr.seen(id)){var it=s.items.filter(function(x){return x.id===id;})[0];bxl.insertAdjacentHTML('beforeend','<div class="bb '+(it.ok?'ok':'bad')+'" data-id="'+id+'"><span>'+it.label+'</span></div>');}});
  if(!ctx.ok)return;
  var sc=ctx.scene;sc.background=null;XR.lights(sc,{shadow:true,warm:3});var fl=XR.forklift({defect:true});sc.add(fl.root);fl.setFork(0.05);XR.shadowCatcher(sc,10);
  var floor=new T.Mesh(new T.PlaneGeometry(30,30),XR.L(0x2a2f38,{map:XR.canvasTex(512,512,function(x){x.fillStyle='#30353e';x.fillRect(0,0,512,512);for(var i=0;i<3000;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.08+')';x.fillRect(Math.random()*512,Math.random()*512,3,3);}x.fillStyle='#d9a91a';x.fillRect(0,300,512,10);},[6,6])}));floor.rotation.x=-Math.PI/2;floor.position.y=-0.001;sc.add(floor);
  sc.fog=new T.Fog(0x0b1220,8,22);var wall=new T.Mesh(new T.PlaneGeometry(30,10),XR.L(0x1a2232));wall.position.set(0,5,-6);sc.add(wall);
  var cam=ctx.camera,base=new T.Vector3(3.6,1.75,4.1),tgt=new T.Vector3(0.55,0.85,0);var icam=new T.PerspectiveCamera(22,1.4,.05,50);var torch=new T.PointLight(0xffffff,6,4,1.2);torch.visible=false;sc.add(torch);
  var r=ctx.renderer;
  ctx.tick(function(dt,t){cam.position.set(base.x+Math.sin(t*.6)*.06,base.y+Math.sin(t*.9)*.03,base.z+Math.cos(t*.5)*.05);cam.lookAt(tgt);
    $$('.sp',hsl).forEach(function(b){var p=ctx.project(fl.anchors[anc[b.dataset.id]]);b.style.transform='translate('+p.x+'px,'+p.y+'px)';});
    $$('.bb',bxl).forEach(function(d){var q=ctx.screenBox(fl.parts[partOf[d.dataset.id]]);d.style.transform='translate('+(q.x-6)+'px,'+(q.y-6)+'px)';d.style.width=(q.w+12)+'px';d.style.height=(q.h+12)+'px';});
    $('#arcoord',root).textContent='TRACKING · X '+cam.position.x.toFixed(2)+' Y '+cam.position.y.toFixed(2)+' Z '+cam.position.z.toFixed(2);});
  var orig=ctx.renderOnce;ctx.renderOnce=function(){orig();if(cur&&ins.classList.contains('on')){var a=new T.Vector3();fl.anchors[anc[cur]].getWorldPosition(a);icam.position.copy(a).add(new T.Vector3(0.9,0.45,1.2));icam.lookAt(a);
    var W=220,H=150,x=ctx.w-W-16,y=44;torch.visible=true;torch.position.copy(icam.position);r.setScissorTest(true);r.setViewport(x,ctx.h-y-H,W,H);r.setScissor(x,ctx.h-y-H,W,H);icam.aspect=W/H;icam.updateProjectionMatrix();r.render(sc,icam);torch.visible=false;r.setScissorTest(false);r.setViewport(0,0,ctx.w,ctx.h);}};
  ctx.start();
}});
/* ===== S5 STABILITY ===== */
P.register({type:'gate',hint:'Read the plate, move the load centre, then overload the truck.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="vp st5" id="vp5">'+vpFrame('LOAD PHYSICS // SIDE VIEW','<span class="vpr" id="st5s">STABLE</span>')+'<div class="alarm" id="al5" aria-hidden="true">'+ic('warn',20)+'TIP-OVER RISK</div></div>'+
   '<aside class="side wide"><div class="ph"><span class="tag c">Capacity lab</span><h2>Stay inside the triangle <span class="cnt"></span></h2></div>'+
   '<div class="row5"><button class="plate" id="plate5" aria-label="Read the data plate"><span class="pt">VANTAGE · VD-20</span><span class="pr"><i>CAPACITY</i><b>2,000 kg</b></span><span class="pr"><i>LOAD CENTRE</i><b>500 mm</b></span><span class="pr"><i>LIFT HEIGHT</i><b>4,500 mm</b></span><span class="scr"></span></button>'+
   '<svg class="tri" id="tri5" viewBox="0 0 220 210" role="img" aria-label="Stability triangle, top view"><polygon points="30,30 190,30 110,190" class="tp"/><line x1="30" y1="30" x2="190" y2="30" class="ax"/><circle cx="30" cy="30" r="9" class="wh"/><circle cx="190" cy="30" r="9" class="wh"/><circle cx="110" cy="190" r="7" class="wh"/><text x="110" y="20">FRONT AXLE</text><text x="110" y="206">REAR PIVOT</text><g id="cog5"><circle r="14" class="halo"/><circle r="7" class="cg"/></g></svg></div>'+
   '<label class="sld"><span>Load weight <b id="wv5">1,200 kg</b></span><input type="range" id="w5" min="200" max="3000" step="50" value="1200"></label>'+
   '<label class="sld"><span>Load centre <b id="cv5">500 mm</b></span><input type="range" id="c5" min="400" max="1000" step="25" value="500"></label>'+
   '<div class="meter"><div><i>Capacity at this load centre</i><b id="cap5">2,000 kg</b></div><div><i>Load vs capacity</i><b id="pct5">60%</b></div></div>'+
   '<ul class="ticks mini">'+s.items.map(function(it,i){return tickRow(it.id,it.label,false,i+1);}).join('')+'</ul></aside>';
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);ids.forEach(function(id){if(tr.seen(id))setTick(root,id);});
  function hit(id){P.play('s5_'+id);if(tr.mark(id))setTick(root,id);}
  $('#plate5',root).onclick=function(){this.classList.add('read');hit('plate');};
  var w=$('#w5',root),c=$('#c5',root),cog=$('#cog5',root),tri=$('#tri5',root),vp=$('#vp5',root),tip=0,tipT=0,loadG=null,fl=null;
  function fmt(n){return n.toLocaleString('en-GB');}
  function upd(user){var W=+w.value,LC=+c.value,cap=Math.round(2000*500/LC/10)*10,r=W*LC/1e6,pct=Math.round(W/cap*100);
    $('#wv5',root).textContent=fmt(W)+' kg';$('#cv5',root).textContent=fmt(LC)+' mm';$('#cap5',root).textContent=fmt(cap)+' kg';$('#pct5',root).textContent=pct+'%';
    var y=150-r*120;cog.setAttribute('transform','translate(110,'+y.toFixed(1)+')');var over=r>1;tri.classList.toggle('over',over);tri.classList.toggle('warn',!over&&r>0.85);vp.classList.toggle('over',over);
    $('#st5s',root).textContent=over?'UNSTABLE':(r>0.85?'NEAR LIMIT':'STABLE');$('#pct5',root).className=over?'bad':(r>0.85?'amb':'');tipT=over?-0.11:0;
    if(loadG){loadG.position.x=0.13+LC/1000;var sz=0.55+W/3000*0.7;loadG.scale.set(1,sz,1);}
    if(user==='c'&&LC>=700&&!tr.seen('centre'))hit('centre');if(over&&user&&!tr.seen('limit'))hit('limit');}
  w.oninput=function(){upd('w');};c.oninput=function(){upd('c');};
  var ctx=XR.ctx(vp,{fov:30,shadows:true});
  if(ctx.ok){var sc=ctx.scene;XR.lights(sc,{shadow:true});XR.holoFloor(sc,{size:16,div:32,r:3});XR.shadowCatcher(sc,12);
    var piv=new T.Group();piv.position.set(0.4,0,0);sc.add(piv);fl=XR.forklift();fl.root.position.x=-0.4;piv.add(fl.root);fl.setFork(0.25);fl.setTilt(2);
    loadG=new T.Group();var crate=new T.Mesh(new T.BoxGeometry(1.0,1.0,0.9),XR.M(0xc89b62,{roughness:.85}));crate.position.y=0.5;crate.castShadow=true;loadG.add(crate);var band=new T.Mesh(new T.BoxGeometry(1.02,0.08,0.92),XR.M(0x2a313d));band.position.y=0.7;loadG.add(band);
    var mk=new T.Mesh(new T.SphereGeometry(.06,16,12),new T.MeshBasicMaterial({color:0xff4d5e}));mk.position.y=0.5;loadG.add(mk);
    loadG.position.y=0.05;fl.parts.forks.add(loadG);
    ctx.camera.position.set(0.3,1.5,8.4);ctx.camera.lookAt(0.3,1.1,0);
    ctx.tick(function(dt,t){tip+=(tipT-tip)*Math.min(1,dt*4);piv.rotation.z=tip+(tipT?Math.sin(t*14)*0.004:0);});ctx.start();}
  upd();
}});
})();

(function(){
'use strict';
var C=window.CONTENT,T=window.THREE,$=SX.$,$$=SX.$$,ic=P.icon,vpFrame=SX.vpFrame,tickRow=SX.tickRow,setTick=SX.setTick,counter=SX.counter;
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function anim(ctx){var list=[];ctx.tick(function(){var now=performance.now();list=list.filter(function(a){var k=clamp((now-a.t0)/a.d,0,1);var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;a.f(e,k);if(k>=1&&a.done)a.done();return k<1;});});
  return function(d,f,done,delay){list.push({t0:performance.now()+(delay||0),d:d,f:f,done:done});};}
function arcPath(cx,cy,r,v0,v1){var a0=Math.PI*(1-v0/150),a1=Math.PI*(1-v1/150);return 'M'+(cx+r*Math.cos(a0)).toFixed(1)+' '+(cy-r*Math.sin(a0)).toFixed(1)+' A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy-r*Math.sin(a1)).toFixed(1);}
/* ===== S6 SIMULATION ===== */
P.register({type:'gate',hint:'Try Load B, then lift Load A into the travel position.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  function grp(n,bs){return '<div class="cg"><span>'+n+'</span>'+bs.map(function(b){return '<button class="hold" data-a="'+b[0]+'" aria-label="'+n+' '+b[3]+'">'+ic(b[1],20)+'<kbd>'+b[2]+'</kbd></button>';}).join('')+'</div>';}
  root.innerHTML='<div class="vp sim" id="vp6">'+vpFrame('SIMULATION // LOAD HANDLING','<span class="vpr" id="msg6">ENGINE ON · PARKING BRAKE OFF</span>')+
   '<div class="ctl6" data-keys>'+grp('Drive',[['rev','rev','A / ←','reverse'],['fwd','fwd','D / →','forward']])+grp('Lift',[['down','down','S / ↓','lower'],['up','up','W / ↑','raise']])+grp('Tilt',[['tiltb','tiltb','Q','back'],['tiltf','tiltf','E','forward']])+'<button class="rst" id="rs6" aria-label="Reset simulation">'+ic('reset',18)+'</button></div>'+
   '<div class="toast6" id="t6" role="status"></div><div class="tri6" id="tri6" aria-hidden="true"><svg viewBox="0 0 100 92"><polygon points="12,10 88,10 50,84"/><circle id="cg6" cx="50" cy="62" r="6"/></svg><span>STABILITY</span></div></div>'+
   '<aside class="side"><div class="ph"><span class="tag c">Operator console</span><h2>Load handling <span class="cnt"></span></h2></div>'+
   '<div class="loadsel" role="radiogroup" aria-label="Choose a load"><button role="radio" data-k="A" aria-checked="true"><b>Load A</b><small>850 kg · cartons</small></button><button role="radio" data-k="B" aria-checked="false"><b>Load B</b><small>2,600 kg · steel drums</small></button></div>'+
   '<div class="gauge"><svg viewBox="0 0 200 116" aria-hidden="true"><path d="'+arcPath(100,100,78,0,80)+'" class="gz g"/><path d="'+arcPath(100,100,78,80,100)+'" class="gz a"/><path d="'+arcPath(100,100,78,100,150)+'" class="gz r"/>'+
   '<g id="nd6"><line x1="100" y1="100" x2="34" y2="100"/><circle cx="100" cy="100" r="7"/></g><text x="22" y="114">0</text><text x="141" y="30">100%</text><text x="172" y="114">150</text></svg><div class="gv"><b id="g6">0%</b><i>load vs rated capacity</i></div></div>'+
   '<div class="tele"><div><i>Fork height</i><b id="h6">0.35 m</b></div><div><i>Mast tilt</i><b id="a6">0°</b></div><div><i>Status</i><b id="sb6">STABLE</b></div></div>'+
   '<ul class="ticks mini">'+s.items.map(function(it,i){return tickRow(it.id,it.label,false,i+1);}).join('')+'</ul></aside>';
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);ids.forEach(function(id){if(tr.seen(id))setTick(root,id);});
  var held={},S={px:-1.4,h:0.35,tilt:0,kind:'A',lift:false,palX:2.4,tip:0,tipT:0,okT:0,over:false,said:{}};P.sim=S;P.simHeld=held;
  var toastT=0;function toast(t,cls,clip){var el=$('#t6',root);el.textContent=t;el.className='toast6 on '+(cls||'');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.remove('on');},3200);
    if(clip){var now=Date.now();if(!S.said[clip]||now-S.said[clip]>7000){S.said[clip]=now;P.play(clip);}}}
  $$('.hold',root).forEach(function(b){var a=b.dataset.a;b.addEventListener('pointerdown',function(e){held[a]=true;b.classList.add('on');b.setPointerCapture(e.pointerId);});['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){b.addEventListener(ev,function(){held[a]=false;b.classList.remove('on');});});
    b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();held[a]=true;b.classList.add('on');}});b.addEventListener('keyup',function(e){if(e.key==='Enter'||e.key===' '){held[a]=false;b.classList.remove('on');}});});
  var km={arrowleft:'rev',a:'rev',arrowright:'fwd',d:'fwd',arrowup:'up',w:'up',arrowdown:'down',s:'down',q:'tiltb',e:'tiltf'};
  function kd(e){if(e.target&&e.target.tagName==='INPUT')return;var a=km[e.key.toLowerCase()];if(!a)return;e.preventDefault();e.stopPropagation();held[a]=e.type==='keydown';var b=root.querySelector('.hold[data-a="'+a+'"]');if(b)b.classList.toggle('on',held[a]);}
  window.addEventListener('keydown',kd,true);window.addEventListener('keyup',kd,true);P.onLeave(function(){window.removeEventListener('keydown',kd,true);window.removeEventListener('keyup',kd,true);});
  var vp=$('#vp6',root),ctx=XR.ctx(vp,{fov:36,shadows:true}),sc,fl,piv,pal;
  function makePal(){if(pal){pal.parent.remove(pal);}pal=XR.pallet(S.kind==='B'?'heavy':'boxes');pal.position.set(S.palX,0,-0.6);if(sc)sc.add(pal);}
  $$('.loadsel button',root).forEach(function(b){b.onclick=function(){if(S.lift||S.px+2.01>S.palX){toast('Back away from the pallet before you change loads.','amb');return;}S.kind=b.dataset.k;$$('.loadsel button',root).forEach(function(x){x.setAttribute('aria-checked',x===b?'true':'false');});makePal();toast(S.kind==='B'?'Load B: 2,600 kg steel drums':'Load A: 850 kg cartons','');};
    b.onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();var o=b.nextElementSibling||b.previousElementSibling;o.focus();o.click();}};});
  function reset(){if(S.lift&&pal){sc.attach(pal);}S.px=-1.4;S.h=0.35;S.tilt=0;S.lift=false;S.palX=2.4;S.tipT=0;S.over=false;if(sc)makePal();}
  $('#rs6',root).onclick=reset;
  if(!ctx.ok){toast('This simulation needs WebGL.','');return;}
  sc=ctx.scene;XR.lights(sc,{shadow:true});XR.holoFloor(sc,{size:20,div:40,r:0.01});XR.shadowCatcher(sc,14);
  var lane=new T.Mesh(new T.PlaneGeometry(8,0.06),new T.MeshBasicMaterial({color:0xffc72c}));lane.rotation.x=-Math.PI/2;lane.position.set(0.8,0.005,0.5);sc.add(lane);var lane2=lane.clone();lane2.position.z=-1.7;sc.add(lane2);
  piv=new T.Group();sc.add(piv);fl=XR.forklift();fl.root.position.x=-0.4;fl.root.position.z=-0.6;piv.add(fl.root);makePal();
  ctx.camera.position.set(0.7,1.75,6.4);ctx.camera.lookAt(0.8,0.7,-0.6);
  var nd=$('#nd6',root),gv=$('#g6',root),gval=0,cg=$('#cg6',root),tri=$('#tri6',root);
  ctx.tick(function(dt){var drive=(held.fwd?1:0)-(held.rev?1:0),lift=(held.up?1:0)-(held.down?1:0),tl=(held.tiltb?1:0)-(held.tiltf?1:0);
    S.tilt=clamp(S.tilt+tl*5*dt,-3,6);var nh=clamp(S.h+lift*0.42*dt,0,1.6);var tips=S.px+2.01,d=tips-S.palX;
    if(!S.lift&&d>0&&nh>0.072&&S.h<=0.0721){if(d<1.0){nh=0.072;if(lift>0)toast('Drive the forks fully under the pallet first.','amb','s6_deep');}else{pal.position.y=0;fl.parts.carriage.attach(pal);S.lift=true;}}
    if(S.lift&&nh<=0.072){sc.attach(pal);pal.position.y=0;pal.rotation.set(0,0,0);S.palX=pal.position.x;S.lift=false;}
    if(S.lift&&S.kind==='B'&&nh>0.11){nh=Math.min(nh,0.125);if(!S.over){S.over=true;toast('OVERLOAD: rear wheels lifting. Lower the load now!','bad','s6_over');if(tr.mark('over'))setTick(root,'over');}}
    if(S.over&&nh<0.1){S.over=false;}
    S.tipT=S.over?-0.065:0;S.h=nh;
    var npx=S.px+drive*1.0*dt;
    if(!S.lift){var nt=npx+2.01;if(nt>S.palX&&S.h>0.0721&&tips<=S.palX+0.001){npx=S.palX-2.01;if(drive>0)toast('Forks too high. Lower them to the pallet entry height.','amb','s6_high');}npx=Math.min(npx,S.palX-0.97);}
    S.px=clamp(npx,-2.4,3.0);
    if(S.lift&&S.h>0.6&&drive!==0)toast('Keep the load low while you travel.','amb');
    piv.position.x=S.px+0.4;S.tip+=(S.tipT-S.tip)*Math.min(1,dt*5);piv.rotation.z=S.tip+(S.over?Math.sin(performance.now()/40)*0.004:0);fl.setFork(S.h);fl.setTilt(S.tilt);
    var engaged=S.lift||(d>=1.0&&!S.lift),cap=2000*500/600,w=S.kind==='B'?2600:850,pct=engaged?Math.round(w/cap*100):0;gval+=(pct-gval)*Math.min(1,dt*6);
    nd.setAttribute('transform','rotate('+(clamp(gval,0,150)/150*180)+' 100 100)');gv.textContent=Math.round(gval)+'%';gv.className=gval>100?'bad':(gval>80?'amb':'');
    cg.setAttribute('cy',(62-clamp(gval,0,160)/100*52).toFixed(1));tri.classList.toggle('over',gval>100);
    $('#h6',root).textContent=S.h.toFixed(2)+' m';$('#a6',root).textContent=(S.tilt>0.05?S.tilt.toFixed(1)+'° back':(S.tilt<-0.05?(-S.tilt).toFixed(1)+'° fwd':'0°'));
    var sb=$('#sb6',root);sb.textContent=S.over?'TIPPING':(S.lift?'LOAD ON':'STABLE');sb.className=S.over?'bad':'';
    $('#msg6',root).textContent=S.over?'⚠ OVERLOAD ALARM':(S.lift?'LOAD SECURED ON FORKS':'ENGINE ON · PARKING BRAKE OFF');vp.classList.toggle('over',S.over);
    if(S.kind==='A'&&S.lift&&S.h>=0.13&&S.h<=0.45&&S.tilt>=3){S.okT+=dt;if(S.okT>0.6&&!tr.seen('travel')){toast('Travel position achieved: low, secure and tilted back.','ok','s6_ok');if(tr.mark('travel'))setTick(root,'travel');}}else S.okT=0;});
  ctx.start();
}});
/* ===== S7 VR HAZARD HUNT ===== */
P.register({type:'gate',hint:'Find all four hazards. Drag to look around.',render:function(root,s,stt){
  var ids=s.items.map(function(x){return x.id;});
  root.innerHTML='<div class="vp vr" id="vp7">'+vpFrame('VIRTUAL REALITY (VR) // AISLE 6','<span class="vpr" id="hd7">HEADING 090°</span>')+'<div class="mk7" id="mk7"></div><div class="kb7" id="kb7"></div>'+
   '<div class="lens" aria-hidden="true"><i></i><i></i></div><div class="gz" id="gz7" aria-hidden="true"><i></i><i></i></div><div class="ping" id="pg7" aria-hidden="true">No hazard here</div><div class="crossh" aria-hidden="true"></div>'+
   '<div class="vrbar"><button id="tl7" aria-label="Look left">'+ic('rev',18)+'</button><button id="tr7" aria-label="Look right">'+ic('fwd',18)+'</button><button id="vr7" class="vrb" aria-pressed="false">'+ic('vr',20)+'<span>VR mode</span></button><button id="xr7" class="vrb" hidden>'+ic('headset',20)+'<span>Enter headset VR</span></button></div></div>'+
   '<aside class="side"><div class="ph"><span class="tag c">Hazard hunt</span><h2>Hazards found <span class="cnt"></span></h2></div><ul class="slots" id="sl7">'+s.items.map(function(it,i){return '<li data-id="'+it.id+'"><span class="tb">?</span><span class="lb">Hazard '+(i+1)+'</span></li>';}).join('')+'</ul>'+
   '<p class="tipx">'+ic('vr',16)+'In VR mode, hold the centre dot on a hazard to select it.</p></aside>';
  var tr=P.track(ids,function(n,t){counter(root,n,t);});counter(root,tr.count(),ids.length);
  var vp=$('#vp7',root),ctx=XR.ctx(vp,{fov:62}),mk=$('#mk7',root),kb=$('#kb7',root),W,look,sprites={},dwell=0,dwellId=null;
  function slot(id){var it=s.items.filter(function(x){return x.id===id;})[0];var li=$('#sl7 li[data-id="'+id+'"]',root);li.classList.add('seen');li.querySelector('.tb').textContent='✓';li.querySelector('.lb').textContent=it.label;}
  ids.forEach(function(id){if(tr.seen(id))slot(id);});
  function ringTex(){return XR.canvasTex(128,128,function(x){x.strokeStyle='#3DFFA2';x.lineWidth=7;x.beginPath();x.arc(64,64,52,0,7);x.stroke();x.fillStyle='rgba(61,255,162,.18)';x.fill();x.strokeStyle='#3DFFA2';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(40,66);x.lineTo(57,82);x.lineTo(88,48);x.stroke();});}
  function found(id){if(tr.seen(id))return;slot(id);P.play('s7_'+id);tr.mark(id);addMarker(id);if(id==='corner'&&W)W.mirror.visible=true;}
  function addMarker(id){if(!W)return;var sp=new T.Sprite(new T.SpriteMaterial({map:ringTex(),depthTest:false,transparent:true}));sp.scale.set(.6,.6,.6);sp.renderOrder=10;ctx.scene.add(sp);sprites[id]=sp;
    var it=s.items.filter(function(x){return x.id===id;})[0];mk.insertAdjacentHTML('beforeend','<div class="hzl" data-id="'+id+'"><b>✓</b>'+it.label+'</div>');}
  function hzPos(id){var h=W.hazards[id];var v=h.hit.position.clone();if(id==='walk')v.y=2.05;else if(id==='spill')v.y=0.9;else v.y+=0.4;return v;}
  if(!ctx.ok)return;
  W=XR.warehouse(ctx.scene);var cam=ctx.camera;cam.position.set(0,1.65,0);look=XR.look(ctx,{yaw:-Math.PI/2,pitch:-0.05});
  ids.forEach(function(id){if(tr.seen(id))addMarker(id);});
  kb.innerHTML=ids.map(function(id){return '<button data-id="'+id+'" aria-label="Inspect this area"></button>';}).join('');
  $$('button',kb).forEach(function(b){b.onclick=function(){found(b.dataset.id);};});
  var hits=ids.map(function(id){return W.hazards[id].hit;});
  look.onClick=function(p){var r=XR.raycast(ctx,p,hits.filter(function(h){return !tr.seen(h.name);}));if(r.length)found(r[0].object.name);else{var pg=$('#pg7',root);pg.style.left=p.x+'px';pg.style.top=p.y+'px';pg.classList.remove('on');void pg.offsetWidth;pg.classList.add('on');}};
  $('#tl7',root).onclick=function(){var g=look.get();look.tween(g.yaw+0.5,g.pitch,500);};$('#tr7',root).onclick=function(){var g=look.get();look.tween(g.yaw-0.5,g.pitch,500);};
  var vrb=$('#vr7',root);vrb.onclick=function(){ctx.stereo=!ctx.stereo;vp.classList.toggle('stereo',ctx.stereo);vrb.setAttribute('aria-pressed',ctx.stereo);vrb.querySelector('span').textContent=ctx.stereo?'Exit VR mode':'VR mode';};
  var xb=$('#xr7',root);try{if(navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported('immersive-vr').then(function(ok){if(ok)xb.hidden=false;}).catch(function(){});}}catch(e){}
  xb.onclick=function(){var r=ctx.renderer;navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']}).then(function(se){r.xr.enabled=true;r.xr.setSession(se);r.setAnimationLoop(function(){r.render(ctx.scene,cam);});se.addEventListener('end',function(){r.setAnimationLoop(null);r.xr.enabled=false;});}).catch(function(){xb.hidden=true;});};
  var ped=W.ped,gz=$('#gz7',root),rc=new T.Raycaster();
  ctx.tick(function(dt,t){var z=Math.sin(t*0.35)*1.1;var vz=Math.cos(t*0.35);ped.position.z=z;ped.rotation.y=vz>0?-Math.PI/2:Math.PI/2;ped.userData.walk(t,0.45);W.hazards.walk.hit.position.z=z;
    ids.forEach(function(id){if(sprites[id])sprites[id].position.copy(hzPos(id)).add(new T.Vector3(0,0.35,0));});
    var g=look.get(),hd=Math.round(((-g.yaw*180/Math.PI)%360+360)%360);$('#hd7',root).textContent='HEADING '+('00'+hd).slice(-3)+'°';
    if(!ctx.stereo){$$('.hzl',mk).forEach(function(d){var p=ctx.project(hzPos(d.dataset.id));d.style.transform='translate('+p.x+'px,'+p.y+'px)';d.style.display=p.inView?'':'none';});
      $$('button',kb).forEach(function(b){var p=ctx.project(W.hazards[b.dataset.id].hit.position);b.style.transform='translate('+p.x+'px,'+p.y+'px)';b.hidden=!p.inView||tr.seen(b.dataset.id);});}
    else{cam.updateMatrixWorld();rc.setFromCamera(new T.Vector2(0,0),cam);var r=rc.intersectObjects(hits.filter(function(h){return !tr.seen(h.name);}),false);var id=r.length?r[0].object.name:null;
      if(id&&id===dwellId){dwell+=dt;if(dwell>1.3){found(id);dwell=0;dwellId=null;}}else{dwellId=id;dwell=0;}gz.style.setProperty('--p',Math.min(1,dwell/1.3));gz.classList.toggle('hot',!!id);}});
  ctx.start();
}});
/* ===== S8 BRANCHING SCENARIO ===== */
P.register({type:'gate',noIntro:true,hint:'Make all three decisions.',render:function(root,s,stt){
  var D=s.decisions;stt.data.choices=stt.data.choices||[];
  root.innerHTML='<div class="vp pov" id="vp8">'+vpFrame('SCENARIO // AISLE 6 · CARRYING 900 kg','<span class="vpr" id="sp8">SPEED 6 km/h</span>')+'<div class="flash" id="fl8" aria-hidden="true"></div>'+
   '<div class="score8"><span>SAFETY SCORE</span><b id="sc8">00</b><i>/ 30</i><span class="path" id="pt8">'+D.map(function(){return '<i></i>';}).join('')+'</span></div></div>'+
   '<aside class="dec" id="dec8" aria-live="polite"></aside>';
  var dec=$('#dec8',root),vp=$('#vp8',root),ctx=XR.ctx(vp,{fov:60}),A,cam,ped,load,rig,W,tok=P.token;
  function pts(){return stt.data.choices.reduce(function(a,c){return a+c.pts;},0);}
  function upScore(){$('#sc8',root).textContent=('0'+pts()).slice(-2);$$('#pt8 i',root).forEach(function(e,i){var c=stt.data.choices[i];e.className=c?(c.pts===10?'g':(c.pts===5?'a':'r')):'';});}
  function flash(cls){var f=$('#fl8',root);f.className='flash '+cls;void f.offsetWidth;f.classList.add('go');}
  function intro(){dec.innerHTML='<span class="tag y">Branching scenario</span><h2>Aisle 6: delivery run</h2><p>You\'re carrying a 900 kg load along aisle 6 to the dispatch bay. Three moments will test your judgement. Every choice has a consequence.</p><div class="waitbar"><i></i></div>';}
  function showD(i){var d=D[i];dec.innerHTML='<span class="tag '+(i===0?'r':'y')+'">Decision '+(i+1)+' of 3 · '+d.tag+'</span><h2>'+d.prompt+'</h2><div class="opts">'+d.options.map(function(o,k){return '<button class="op" data-k="'+k+'"><span class="ok">'+String.fromCharCode(65+k)+'</span>'+o.t+'</button>';}).join('')+'</div>';
    setup(i);P.play('s8_'+d.id);$$('.op',dec).forEach(function(b){b.onclick=function(){choose(i,+b.dataset.k);};});var f=dec.querySelector('.op');if(f)f.focus({preventScroll:true});}
  function choose(i,k){var d=D[i],o=d.options[k];stt.data.choices[i]={k:k,pts:o.pts};upScore();
    $$('.op',dec).forEach(function(b){b.disabled=true;if(+b.dataset.k===k)b.classList.add('sel');});
    var cls=o.pts===10?'g':(o.pts===5?'a':'r'),lbl=o.pts===10?'SAFE':(o.pts===5?'CAUTION':'UNSAFE');
    dec.insertAdjacentHTML('beforeend','<div class="out '+cls+'"><div class="oh"><b>'+lbl+'</b><span>+'+o.pts+' pts</span></div><p>'+o.out+'</p><button class="cont" id="ct8">'+(i<2?'Continue':'See my safety rating')+ic('fwd',18)+'</button></div>');
    if(o.pts<10)flash(cls);play(i,k);P.play('s8_'+d.id+String.fromCharCode(97+k));
    $('#ct8',root).onclick=function(){if(i<2)showD(i+1);else end();};}
  function end(){var p=pts(),r=p>=25?['Safe operator','g']:(p>=15?['Needs more care','a']:['High risk','r']);
    dec.innerHTML='<span class="tag c">Scenario complete</span><h2>Safety rating: <span class="'+r[1]+'">'+r[0]+'</span></h2><div class="big8"><b>'+p+'</b><i>/ 30</i></div><ol class="recap">'+D.map(function(d,i){var c=stt.data.choices[i],o=d.options[c.k];return '<li class="'+(c.pts===10?'g':(c.pts===5?'a':'r'))+'"><span>'+d.tag+'</span>'+o.t+'</li>';}).join('')+'</ol><button class="cont ghost" id="rp8">'+ic('reset',18)+'Replay scenario</button>';
    $('#rp8',root).onclick=function(){stt.data.choices=[];P.go(P.i);};
    var tk=P.token;P.play('s8_end').then(function(){if(tk!==P.token)return;if(!stt.done)P.allDone();});}
  upScore();
  if(stt.done&&stt.data.choices.length===3){end();}else{stt.data.choices=[];intro();var tk=P.token,pr=P.play('s8_intro');(P.demo?new Promise(function(r){setTimeout(r,2200);}):pr).then(function(){if(tk!==P.token)return;showD(0);});}
  if(!ctx.ok)return;
  W=XR.warehouse(ctx.scene);cam=ctx.camera;ped=W.ped;A=anim(ctx);cam.rotation.order='YXZ';
  rig=new T.Group();cam.add(rig);var steel=XR.M(0x9aa4b0,{metalness:.6,roughness:.45}),dark=XR.M(0x22272f,{metalness:.5,roughness:.6});
  [-0.5,0.5].forEach(function(x){XR.bx(rig,x-.035,x+.035,-2.2,0.9,-1.65,-1.58,steel);});
  [-1.05,1.05].forEach(function(x){XR.bx(rig,x-.05,x+.05,-1.2,1.2,-0.5,-0.42,dark);});XR.bx(rig,-1.1,1.1,0.95,1.02,-0.6,-0.3,dark);
  load=new T.Group();load.position.set(0,-1.45,-2.2);rig.add(load);var pl=XR.pallet('boxes');pl.position.set(-0.6,0,0.5);pl.rotation.y=Math.PI/2;pl.scale.set(0.9,0.9,0.9);load.add(pl);
  ctx.scene.add(new T.AmbientLight(0xffffff,.5));
  var base={x:-10};function camAt(x,z,yaw){cam.position.set(x,2.05,z||0);cam.rotation.set(0,yaw==null?-Math.PI/2:yaw,0);}
  camAt(-10);ped.position.set(6,0,-1.55);ped.rotation.y=-Math.PI/2;
  var walking=false;ctx.tick(function(dt,t){if(walking)ped.userData.walk(t,0.45);else ped.userData.walk(0,0);});
  function sp(v){$('#sp8',root).textContent='SPEED '+v+' km/h';}
  A(P.demo?3000:Math.max(3000,P.dur('s8_intro')),function(e){cam.position.x=-10+e*9;});sp(6);
  function setup(i){if(!A)return;if(i===0){walking=true;A(1400,function(e){ped.position.z=-1.55+e*1.35;},function(){walking=false;});ped.rotation.y=-Math.PI/2;}
    if(i===1){camAt(1.2);ped.position.set(5,0,-1.55);ped.rotation.y=Math.PI;load.position.y=-1.45;load.scale.y=1;A(900,function(e){load.rotation.x=e*0.2;});sp(0);}
    if(i===2){camAt(1.2);load.rotation.x=0;load.position.y=-1.45;A(900,function(e){load.scale.y=1+e*0.9;load.position.y=-1.45+e*0.15;});ped.position.set(5,0,-1.55);sp(0);}}
  function play(i,k){if(!A)return;var x0=cam.position.x;
    if(i===0){if(k===0){A(1600,function(e){cam.position.x=x0+e*1.4;});sp(0);ped.rotation.y=Math.PI;walking=true;A(1400,function(e){ped.position.z=-0.2-e*1.35;},function(){walking=false;},700);}
      if(k===1){A(1800,function(e,r){cam.position.x=x0+e*3.6;cam.position.y=2.05+Math.sin(r*40)*0.02*(r>.6?1:0);});walking=true;A(500,function(e){ped.position.z=-0.2-e*1.3;},function(){walking=false;},900);sp(4);}
      if(k===2){A(1500,function(e){cam.position.x=x0+e*3;cam.position.z=Math.sin(e*Math.PI)*1.1;cam.rotation.y=-Math.PI/2+Math.sin(e*Math.PI)*0.35;cam.rotation.z=Math.sin(e*Math.PI)*0.06;});sp(9);}}
    if(i===1){var lr=load.rotation.x;if(k===1){A(900,function(e){load.position.y=-1.45-e*0.6;});A(900,function(e){load.rotation.x=lr*(1-e);},null,1000);A(900,function(e){load.position.y=-2.05+e*0.6;},null,2100);}
      if(k===0){A(900,function(e){load.rotation.x=lr-0.08*e;});}
      if(k===2){A(1400,function(e,r){load.position.y=-1.45+e*0.9;load.rotation.x=lr+e*0.18+Math.sin(r*30)*0.02;});}}
    if(i===2){if(k===2){A(1600,function(e){cam.rotation.y=-Math.PI/2+e*Math.PI;});A(1800,function(e){cam.position.x=x0-e*3;},null,1600);sp(5);}
      if(k===1){walking=true;ped.rotation.y=-Math.PI/2;A(1500,function(e){ped.position.z=-1.55+e*1.0;ped.position.x=5-e*1.2;},function(){walking=false;ped.rotation.y=Math.PI;});}
      if(k===0){A(900,function(e){cam.position.z=e*0.5;cam.rotation.z=-e*0.1;});}}}
  ctx.start();
}});
/* ===== S9 ASSESSMENT ===== */
P.register({type:'gate',hint:'Answer all five questions.',render:function(root,s,stt){
  var Q=s.questions;stt.data.ans=stt.data.ans||[];var qi=0;
  root.innerHTML='<div class="quiz"><div class="qh"><span class="tag c">Final assessment</span><div class="qdots" id="qd9">'+Q.map(function(){return '<i></i>';}).join('')+'</div><span class="pm">Pass mark 80%</span></div><div class="qc" id="qc9"></div></div>'+P.avatar('think','q-av');
  var qc=$('#qc9',root);
  function dots(){$$('#qd9 i',root).forEach(function(e,i){var a=stt.data.ans[i];e.className=i===qi?'cur':(a==null?'':(a===Q[i].a?'g':'r'));});}
  function show(i){qi=i;dots();var q=Q[i],sel=null;
    qc.innerHTML='<span class="qn">QUESTION '+(i+1)+' / '+Q.length+'</span><h2 id="qt9">'+q.q+'</h2><div class="qo" role="radiogroup" aria-labelledby="qt9">'+q.o.map(function(o,k){return '<button role="radio" aria-checked="false" tabindex="'+(k?-1:0)+'" data-k="'+k+'"><span class="rk">'+String.fromCharCode(65+k)+'</span><span>'+o+'</span></button>';}).join('')+'</div><div class="qf" id="qf9" aria-live="polite"></div><button class="cont" id="qsub" disabled>Submit</button>';
    var opts=$$('.qo button',qc),sub=$('#qsub',qc),answered=false;
    opts.forEach(function(b,k){b.onclick=function(){if(answered)return;sel=k;opts.forEach(function(x,j){x.setAttribute('aria-checked',j===k?'true':'false');x.tabIndex=j===k?0:-1;});sub.disabled=false;};
      b.onkeydown=function(e){var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:((e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:0);if(!d)return;e.preventDefault();var n=opts[(k+d+opts.length)%opts.length];n.focus();n.click();};});
    sub.onclick=function(){if(!answered){answered=true;var ok=sel===q.a;stt.data.ans[i]=sel;dots();opts.forEach(function(x,j){x.disabled=true;if(j===q.a)x.classList.add('right');else if(j===sel)x.classList.add('wrong');});
        $('#qf9',qc).innerHTML='<b class="'+(ok?'g':'r')+'">'+(ok?'Correct!':'Not quite.')+'</b> '+q.why;$('#qf9',qc).className='qf on '+(ok?'g':'r');P.play('s9_q'+(i+1)+'_'+(ok?'ok':'no'));
        sub.innerHTML=i<Q.length-1?'Next question':'Finish assessment';sub.focus();}
      else if(i<Q.length-1)show(i+1);else finish();};}
  function finish(){var c=Q.filter(function(q,i){return stt.data.ans[i]===q.a;}).length,pc=Math.round(c/Q.length*100);qi=-1;dots();
    qc.innerHTML='<span class="qn">ASSESSMENT COMPLETE</span><h2>You answered '+c+' of '+Q.length+' correctly.</h2><div class="big8"><b>'+pc+'%</b><i>'+(pc>=80?'Pass':'Below pass mark')+'</i></div><p class="pm2">Your full results and certificate are on the next screen.</p>';
    if(!stt.done)P.allDone();}
  if(stt.done&&stt.data.ans.length===Q.length)finish();else{stt.data.ans=[];show(0);}
}});
/* ===== S10 RESULTS ===== */
P.register({type:'info',noIntro:true,cue:false,render:function(root,s,stt){
  var Q=C.slides[8].questions,ans=P.st(8).data.ans||[],c=Q.filter(function(q,i){return ans[i]===q.a;}).length,pc=Math.round(c/Q.length*100),pass=pc>=80;
  var ch=P.st(7).data.choices||[],sp=ch.reduce(function(a,x){return a+(x?x.pts:0);},0),hz=Object.keys(P.st(6).visited).length;
  var d=new Date(),ds=d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear();
  root.innerHTML='<div class="cert '+(pass?'pass':'fail')+'"><div class="ch10"><span class="hex"></span><div><b>JFKnowledge · '+C.company+'</b><i>XR Equipment Training</i></div><span class="stamp">'+(pass?'PASSED':'NOT YET')+'</span></div>'+
   '<p class="cl">'+(pass?'Certificate of completion':'Assessment result')+'</p><h1>Forklift Operation &amp; Safety</h1><p class="cs">Immersive Equipment Training · Level 3</p>'+
   '<label class="nm"><span>Awarded to</span><input id="nm10" type="text" maxlength="40" placeholder="Type your name" aria-label="Your name for the certificate"></label>'+
   '<div class="sc10"><div><b>'+pc+'%</b><i>Assessment</i></div><div><b>'+sp+'/30</b><i>Scenario safety</i></div><div><b>'+hz+'/4</b><i>Hazards found</i></div><div><b>'+(P.st(3).visited.forks?'Yes':'No')+'</b><i>Defect found</i></div></div>'+
   '<div class="ft10"><span>'+ds+'</span><span>Pass mark 80%</span><span class="sig">T. Okafor</span></div></div>'+
   '<aside class="sum10"><span class="tag '+(pass?'g':'r')+'">'+(pass?'Ready for practical training':'Retake recommended')+'</span><h2>'+(pass?'Great work, operator.':'Almost there.')+'</h2><ul class="kt">'+
   ['Check every part before each shift, and tag out defects.','Know your capacity at the actual load centre.','Keep the centre of gravity inside the stability triangle.','Travel low and tilted back, and in reverse if your view is blocked.','Stop and make eye contact with pedestrians.'].map(function(t){return '<li>'+ic('check',16)+t+'</li>';}).join('')+'</ul>'+
   '<div class="bt10">'+(pass?'':'<button class="cont" id="rt10">'+ic('reset',18)+'Retake assessment</button>')+'<button class="cont ghost" id="rv10">'+ic('layers',18)+'Review modules</button></div></aside>'+P.avatar(pass?'thumbs':'think','r-av');
  if(pass)$('.cert',root).insertAdjacentHTML('beforeend','<div class="conf" aria-hidden="true">'+Array.apply(null,Array(26)).map(function(_,i){return '<i style="--x:'+(Math.random()*100)+'%;--d:'+(Math.random()*1.5)+'s;--c:'+(['#FFC72C','#38E8FF','#3DFFA2'][i%3])+'"></i>';}).join('')+'</div>');
  var rt=$('#rt10',root);if(rt)rt.onclick=function(){var x=P.st(8);x.done=false;x.data={};P.go(8);};
  $('#rv10',root).onclick=function(){$('#bMenu').click();};
  P.play(pass?'s10_pass':'s10_fail');stt.done=true;
}});
P.start();
})();
