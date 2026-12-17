(function(){
'use strict';
var T=window.THREE,A=window.AIR={};
A.ok=(function(){try{var c=document.createElement('canvas');return !!(T&&(c.getContext('webgl2')||c.getContext('webgl')));}catch(e){return false;}})();
function M(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.1},o||{}));}
function L(c,o){return new T.MeshLambertMaterial(Object.assign({color:c},o||{}));}
A.M=M;A.L=L;
function bx(g,x0,x1,y0,y1,z0,z1,m){var b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.add(b);return b;}
function cyl(g,r,len,m,x,y,z,axis,seg,r2,open){var c=new T.Mesh(new T.CylinderGeometry(r2==null?r:r2,r,len,seg||24,1,!!open),m);if(axis==='z')c.rotation.x=Math.PI/2;if(axis==='x')c.rotation.z=Math.PI/2;c.position.set(x,y,z);g.add(c);return c;}
A.bx=bx;A.cyl=cyl;
function tex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=8;return t;}
A.tex=tex;
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();}
A.ease=function(t){t=Math.max(0,Math.min(1,t));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;};
A.seg=function(t,a,b){return A.ease((t-a)/(b-a));};
/* ---------- renderer context ---------- */
A.ctx=function(host,o){o=o||{};var ctx={ok:false,host:host,loops:[],running:true};var w=host.offsetWidth,h=host.offsetHeight;ctx.w=w;ctx.h=h;
  var fb='<div class="no3d">'+(o.fallback||'This 3D view needs WebGL. Use the list to explore instead.')+'</div>';
  if(!A.ok){host.insertAdjacentHTML('beforeend',fb);return ctx;}
  var r;try{r=new T.WebGLRenderer({antialias:true,alpha:!!o.alpha,powerPreference:'high-performance',preserveDrawingBuffer:!!o.preserve});}catch(e){host.insertAdjacentHTML('beforeend',fb);return ctx;}
  ctx.ok=true;r.setPixelRatio(Math.min(window.devicePixelRatio||1,P.demo?1:1.5));r.setSize(w,h,false);r.domElement.style.width=w+'px';r.domElement.style.height=h+'px';
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure||1.0;
  if(o.shadows&&!P.demo){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;}
  host.appendChild(r.domElement);r.domElement.className='gl';
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(o.fov||40,w/h,.3,3000);scene.add(cam);
  ctx.renderer=r;ctx.scene=scene;ctx.camera=cam;ctx.el=r.domElement;ctx.clock=new T.Clock();
  var raf;function loop(){if(!ctx.running)return;raf=requestAnimationFrame(loop);var raw=Math.min(ctx.clock.getDelta(),.25),dt=Math.min(raw,.05),t=ctx.clock.elapsedTime;ctx.loops.forEach(function(f){f(dt,t,raw);});r.render(scene,cam);}
  ctx.tick=function(f){ctx.loops.push(f);};ctx.start=function(){loop();};
  ctx.project=function(obj){var v=new T.Vector3();if(obj.isVector3)v.copy(obj);else obj.getWorldPosition(v);var c=v.clone().applyMatrix4(cam.matrixWorldInverse);v.project(cam);return {x:(v.x+1)/2*w,y:(1-v.y)/2*h,front:c.z<0,inView:c.z<0&&Math.abs(v.x)<1&&Math.abs(v.y)<1};};
  ctx.dispose=function(){ctx.running=false;cancelAnimationFrame(raf);scene.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){[].concat(o.material).forEach(function(m){if(m.map)m.map.dispose();m.dispose();});}});r.dispose();try{r.forceContextLoss();}catch(e){}};
  P.onLeave(ctx.dispose);return ctx;};
/* ---------- orbit ---------- */
A.orbit=function(ctx,o){o=o||{};var tgt=(o.target||new T.Vector3()).clone(),sp={r:o.r||60,th:o.th||0.8,ph:o.ph||1.1},goal=null,el=ctx.el,drag=null;
  function apply(){var c=ctx.camera;c.position.set(tgt.x+sp.r*Math.sin(sp.ph)*Math.sin(sp.th),tgt.y+sp.r*Math.cos(sp.ph),tgt.z+sp.r*Math.sin(sp.ph)*Math.cos(sp.th));c.lookAt(tgt);}
  el.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};goal=null;el.setPointerCapture(e.pointerId);});
  el.addEventListener('pointermove',function(e){if(!drag)return;var s=P.scale||1;sp.th-=(e.clientX-drag.x)/s*0.006;sp.ph=Math.max(o.minPh||0.35,Math.min(o.maxPh||1.42,sp.ph-(e.clientY-drag.y)/s*0.004));drag={x:e.clientX,y:e.clientY};});
  el.addEventListener('pointerup',function(){drag=null;});
  el.addEventListener('wheel',function(e){e.preventDefault();goal=null;sp.r=Math.max(o.minR||15,Math.min(o.maxR||120,sp.r*(e.deltaY>0?1.1:0.9)));},{passive:false});
  var api={sp:sp,target:tgt,auto:o.auto||0,apply:apply,
    to:function(t,r,th,ph,dur){goal={t0:performance.now(),d:dur||1200,a:{x:tgt.x,y:tgt.y,z:tgt.z,r:sp.r,th:sp.th,ph:sp.ph},b:{x:t.x,y:t.y,z:t.z,r:r,th:th==null?sp.th:th,ph:ph==null?sp.ph:ph}};},
    nudge:function(dth,dph,dr){goal=null;sp.th+=dth||0;sp.ph=Math.max(o.minPh||0.35,Math.min(o.maxPh||1.42,sp.ph+(dph||0)));sp.r=Math.max(o.minR||15,Math.min(o.maxR||120,sp.r*(dr||1)));}};
  ctx.tick(function(dt){if(goal){var k=A.ease((performance.now()-goal.t0)/goal.d),a=goal.a,b=goal.b;var dth=b.th-a.th;tgt.set(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,a.z+(b.z-a.z)*k);sp.r=a.r+(b.r-a.r)*k;sp.th=a.th+dth*k;sp.ph=a.ph+(b.ph-a.ph)*k;if(k>=1)goal=null;}else if(api.auto&&!drag)sp.th+=api.auto*dt;apply();});
  apply();return api;};
/* ---------- world ---------- */
A.world=function(scene,o){o=o||{};var W={};
  var sky=new T.Mesh(new T.SphereGeometry(1500,32,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false,map:tex(16,256,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f8fdc');g.addColorStop(.42,'#8fcdf7');g.addColorStop(.5,'#e6f4ff');g.addColorStop(.52,'#cfe3d0');g.addColorStop(1,'#9fb98f');x.fillStyle=g;x.fillRect(0,0,w,h);})}));scene.add(sky);
  scene.fog=new T.Fog(0xd4ebfb,180,900);
  scene.add(new T.HemisphereLight(0xcfe9ff,0x6f7a5c,1.2));
  var sun=new T.DirectionalLight(0xfff3dc,2.6);sun.position.set(-40,70,35);scene.add(sun);scene.add(sun.target);W.sun=sun;
  if(o.shadows){sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);var sc=sun.shadow.camera;sc.left=-50;sc.right=50;sc.top=50;sc.bottom=-50;sc.near=10;sc.far=200;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;}
  var grass=new T.Mesh(new T.PlaneGeometry(3000,3000),L(0xa3b98c,{map:tex(256,256,function(x,w,h){x.fillStyle='#93ad7a';x.fillRect(0,0,w,h);for(var i=0;i<2500;i++){x.fillStyle='rgba('+(Math.random()<.5?'60,90,40':'190,210,140')+','+(Math.random()*.25)+')';x.fillRect(Math.random()*w,Math.random()*h,3,3);}},[300,300])}));
  grass.rotation.x=-Math.PI/2;grass.position.y=-.05;grass.receiveShadow=true;scene.add(grass);
  // apron concrete with stand markings: covers x -70..70, z -40..40
  var apron=new T.Mesh(new T.PlaneGeometry(140,84),L(0xffffff,{map:tex(2048,1229,function(x,w,h){var s=w/140;function X(v){return (v+70)*s;}function Z(v){return (v+44)*s;}
    x.fillStyle='#b9bec3';x.fillRect(0,0,w,h);for(var i=0;i<9000;i++){x.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+(Math.random()*.05)+')';x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*6,2+Math.random()*6);}
    x.strokeStyle='rgba(90,95,100,.35)';x.lineWidth=2;for(var gx=-70;gx<=70;gx+=7.5){x.beginPath();x.moveTo(X(gx),0);x.lineTo(X(gx),h);x.stroke();}for(var gz=-44;gz<=40;gz+=7.5){x.beginPath();x.moveTo(0,Z(gz));x.lineTo(w,Z(gz));x.stroke();}
    [-46,0,46].forEach(function(cx,k){x.strokeStyle='#f2c200';x.lineWidth=.35*s;x.beginPath();x.moveTo(X(cx),Z(40));x.lineTo(X(cx),Z(-17));x.stroke();
      x.lineWidth=.6*s;x.beginPath();x.moveTo(X(cx-2.2),Z(-17));x.lineTo(X(cx+2.2),Z(-17));x.stroke();
      x.strokeStyle='#d8322c';x.lineWidth=.3*s;x.setLineDash([1.2*s,.8*s]);x.strokeRect(X(cx-20),Z(-26),40*s,52*s);x.setLineDash([]);
      x.fillStyle='#f2c200';x.font='700 '+(3.2*s)+'px sans-serif';x.textAlign='center';x.fillText(String(11+k),X(cx+5),Z(-20));});
    x.fillStyle='#d8322c';x.globalAlpha=.25;x.fillRect(X(-70),Z(-30),140*s,1.2*s);x.globalAlpha=1;
    x.strokeStyle='#ffffff';x.lineWidth=.25*s;for(var sx=12;sx<36;sx+=4.5){x.strokeRect(X(sx),Z(-24),3.6*s,9*s);}
  })}));apron.rotation.x=-Math.PI/2;apron.position.set(0,0,-4);apron.receiveShadow=true;scene.add(apron);W.apron=apron;
  // taxiway (z=30) and connector + runway (z=70)
  var asph=function(len,wid,rep){return L(0xffffff,{map:tex(256,256,function(x,w,h){x.fillStyle='#4a4f55';x.fillRect(0,0,w,h);for(var i=0;i<1600;i++){x.fillStyle='rgba(255,255,255,'+(Math.random()*.06)+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}},rep)});};
  var tw=new T.Mesh(new T.PlaneGeometry(320,23),asph(320,23,[24,2]));tw.rotation.x=-Math.PI/2;tw.position.set(-40,.01,30);tw.receiveShadow=true;scene.add(tw);
  var cn=new T.Mesh(new T.PlaneGeometry(23,40),asph(23,40,[2,3]));cn.rotation.x=-Math.PI/2;cn.position.set(-100,.012,50);cn.receiveShadow=true;scene.add(cn);
  var ylw=new T.MeshBasicMaterial({color:0xf2c200});
  function line(pts){for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);var m=new T.Mesh(new T.PlaneGeometry(.35,l),ylw);m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(dx,dz);m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,0,-Math.atan2(dx,dz));m.position.set((a[0]+b[0])/2,.03,(a[1]+b[1])/2);scene.add(m);}}
  line([[-200,30],[120,30]]);line([[-90,30],[-96,34],[-100,42],[-100,66]]);line([[0,-4],[0,8],[3,20],[12,28]]);
  var hb=new T.Mesh(new T.PlaneGeometry(23,1.2),new T.MeshBasicMaterial({map:tex(256,16,function(x,w,h){x.fillStyle='#f2c200';x.fillRect(0,0,w,h);x.fillStyle='#4a4f55';for(var i=0;i<w;i+=16)x.fillRect(i,h/2-1,8,2);})}));hb.rotation.x=-Math.PI/2;hb.position.set(-100,.035,58);scene.add(hb);
  var rwy=new T.Mesh(new T.PlaneGeometry(700,45),L(0xffffff,{map:tex(4096,264,function(x,w,h){var s=w/700;x.fillStyle='#3c4046';x.fillRect(0,0,w,h);for(var i=0;i<14000;i++){x.fillStyle='rgba(255,255,255,'+(Math.random()*.05)+')';x.fillRect(Math.random()*w,Math.random()*h,3,2);}
    x.fillStyle='#f4f4f4';for(var cx=-330;cx<330;cx+=20)x.fillRect((cx+350)*s,h/2-.45*s,12*s,.9*s);x.fillRect(0,1.2*s,w,.7*s);x.fillRect(0,h-1.9*s,w,.7*s);
    [-320,320].forEach(function(e,k){for(var j=0;j<12;j++){var zz=3+j*3.3;if(j===6)continue;x.fillRect((e+350+(k?-30:0))*s,zz*s,30*s,1.8*s);}});
    x.save();x.translate((-282+350)*s,h/2);x.rotate(Math.PI/2);x.font='700 '+(9*s)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('09',0,0);x.restore();
    x.save();x.translate((282+350)*s,h/2);x.rotate(-Math.PI/2);x.font='700 '+(9*s)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('27',0,0);x.restore();
    x.fillStyle='#f4f4f4';[-250,250].forEach(function(e){x.fillRect((e+350-23)*s,h/2-8*s,46*s,2.2*s);x.fillRect((e+350-23)*s,h/2+6*s,46*s,2.2*s);});})}));
  rwy.rotation.x=-Math.PI/2;rwy.position.set(-30,.015,74);rwy.receiveShadow=true;scene.add(rwy);W.rwyZ=74;
  // runway edge lights (instanced)
  var lg=new T.InstancedMesh(new T.SphereGeometry(.16,8,6),new T.MeshBasicMaterial({color:0xfff6d8}),140),d=new T.Object3D();for(var i=0;i<70;i++){[51.5,96.5].forEach(function(zz,k){d.position.set(-380+i*10,.3,zz);d.updateMatrix();lg.setMatrixAt(i*2+k,d.matrix);});}scene.add(lg);
  // terminal
  var term=new T.Group();term.position.set(0,0,-44);scene.add(term);W.terminal=term;
  var glass=M(0xffffff,{roughness:.15,metalness:.4,map:tex(512,256,function(x,w,h){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fc3ee');g.addColorStop(1,'#2d6f9e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.18)';for(var i=0;i<20;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40+60,0);x.lineTo(i*40-20,h);x.lineTo(i*40-80,h);x.fill();}x.strokeStyle='#e9f1f7';x.lineWidth=4;for(var vx=0;vx<=w;vx+=32){x.beginPath();x.moveTo(vx,0);x.lineTo(vx,h);x.stroke();}x.lineWidth=6;[h*.5].forEach(function(y){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();});},[6,1])});
  var white=M(0xf3f6f9,{roughness:.5}),grey=M(0x9aa6b2,{roughness:.6});
  bx(term,-90,90,0,14,-30,0,glass);bx(term,-92,92,14,15.4,-32,1.6,white);
  var roof=new T.Mesh(new T.CylinderGeometry(40,40,184,48,1,false,-.42,.84),white);roof.rotation.z=Math.PI/2;roof.position.set(0,-22.5,-14);roof.scale.set(1,1,0.55);term.add(roof);
  for(var px=-88;px<=88;px+=11){bx(term,px-.35,px+.35,0,15,1,1.7,grey);}
  var sign=new T.Mesh(new T.PlaneGeometry(36,4.4),new T.MeshBasicMaterial({transparent:true,map:tex(1024,128,function(x,w,h){x.fillStyle='#ffcc00';rr(x,0,0,w,h,20);x.fill();x.fillStyle='#111';x.font='800 70px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('NORTHBAY INTERNATIONAL  NBX',w/2,h/2+4);})}));sign.position.set(0,17.6,1.7);term.add(sign);
  // control tower
  var tw2=new T.Group();tw2.position.set(-70,0,-60);scene.add(tw2);W.tower=tw2;
  cyl(tw2,3,40,white,0,20,0,null,32,2.2);var cab=cyl(tw2,6.5,5,M(0x2d6f9e,{roughness:.1,metalness:.6}),0,43,0,null,12,7.5);cyl(tw2,8,1,white,0,40.2,0,null,12);cyl(tw2,7,1.2,white,0,46,0,null,12);cyl(tw2,.25,6,grey,0,50,0,null,8);
  // distant hangars
  [[150,-60],[200,-50]].forEach(function(p){var hg=new T.Mesh(new T.CylinderGeometry(25,25,50,24,1,false,-Math.PI/2,Math.PI),M(0xdfe6ec));hg.rotation.x=Math.PI/2;hg.rotation.z=Math.PI/2;hg.position.set(p[0],0,p[1]);hg.scale.set(1,1,.5);scene.add(hg);});
  scene.traverse(function(m){if(m.isMesh&&m!==sky){m.receiveShadow=true;}});
  term.traverse(function(m){if(m.isMesh)m.castShadow=true;});
  return W;};
/* ---------- aircraft ---------- */
A.aircraft=function(){var root=new T.Group(),body=new T.Group();root.add(body);var anchors={};
  function anchor(n,x,y,z){var a=new T.Object3D();a.position.set(x,y,z);body.add(a);anchors[n]=a;}
  var N=90,S0=-18,S1=19,pts=[];
  function rad(s){if(s<-13){var u=(-13-s)/5;return 2*Math.pow(Math.max(0,1-u*u),.5)*(1-.08*u);}if(s<9)return 2;var v=(s-9)/10;return 2-1.5*Math.pow(v,1.25);}
  for(var i=0;i<=N;i++){var s=S0+(S1-S0)*i/N;pts.push(new T.Vector2(Math.max(rad(s),i===0?0:0.001),s));}
  var g=new T.LatheGeometry(pts,72);g.rotateX(Math.PI/2);
  var pa=g.attributes.position;for(var k=0;k<pa.count;k++){var z=pa.getZ(k);if(z>9){var v=(z-9)/10;pa.setY(k,pa.getY(k)+1.45*Math.pow(v,1.7));}if(z<-13){var u=(-13-z)/5;pa.setY(k,pa.getY(k)-0.35*u*u);}}g.computeVertexNormals();
  var livery=tex(1024,1024,function(x,w,h){
    function H(u){return -Math.cos(2*Math.PI*u);}function Y(s){return (1-(s-S0)/(S1-S0))*h;}
    for(var px=0;px<w;px++){var hh=H(px/w),c='#ffffff';if(hh<-0.62)c='#d9e2ea';else if(hh<-0.34)c='#0a84d6';else if(hh<-0.27)c='#ffcc00';x.fillStyle=c;x.fillRect(px,0,1,h);}
    x.fillStyle='#ffffff';x.fillRect(0,Y(19),w,Y(9)-Y(19));var gt=x.createLinearGradient(0,Y(9),0,Y(19));
    // tail sky-blue wrap
    x.fillStyle='#0a84d6';x.beginPath();x.moveTo(0,Y(11.5));x.lineTo(w,Y(11.5));x.lineTo(w,0);x.lineTo(0,0);x.fill();
    var ua=[0.29,0.71];
    ua.forEach(function(u){x.fillStyle='#1d2a38';for(var s=-11;s<10.5;s+=0.86){if(Math.abs(s-(-2.4))<0.5||Math.abs(s-(1.8))<0.5)continue;rr(x,u*w-15,Y(s)-5,30,10,4);x.fill();}
      x.strokeStyle='#9fb0c0';x.lineWidth=2;[-12.6,13.4,-2.0,2.2].forEach(function(s,k){var dw=k>1?26:34,dh=k>1?22:30;rr(x,u*w-dw/2,Y(s)-dh,dw,dh*1.6,6);x.stroke();});
      x.fillStyle='#16212c';var sgn=u<.5?1:-1;x.beginPath();x.moveTo(u*w-10*sgn,Y(-15.7));x.lineTo(u*w+30*sgn,Y(-15.6));x.lineTo(u*w+34*sgn,Y(-14.9));x.lineTo(u*w-12*sgn,Y(-14.9));x.fill();});
    x.fillStyle='#16212c';x.beginPath();x.moveTo(.5*w-50,Y(-16.1));x.lineTo(.5*w+50,Y(-16.1));x.lineTo(.5*w+60,Y(-15.3));x.lineTo(.5*w-60,Y(-15.3));x.fill();
    // titles: rotate text along fuselage
    [[0.39,1],[0.61,-1]].forEach(function(q){x.save();x.translate(q[0]*w,Y(-4));x.rotate(q[1]*Math.PI/2);x.fillStyle='#0d2a4a';x.font='800 30px sans-serif';x.textAlign='center';x.textBaseline='middle';x.scale(1,1.15);x.fillText('NORTHBAY',0,0);x.restore();});
  });
  livery.wrapS=T.RepeatWrapping;
  var skin=M(0xffffff,{map:livery,roughness:.35,metalness:.15});
  var fus=new T.Mesh(g,skin);fus.position.y=3;body.add(fus);
  var navy=M(0x0d2a4a,{roughness:.4,metalness:.3}),sky=M(0x0a84d6,{roughness:.4,metalness:.2}),wingM=M(0xe8edf2,{roughness:.45,metalness:.25}),dark=M(0x1b232c,{roughness:.6}),tyre=M(0x15181c,{roughness:.9}),steel=M(0xaab4be,{roughness:.3,metalness:.9}),yel=M(0xffcc00,{roughness:.4});
  function plan(ptsXZ,th,m){var sh=new T.Shape();ptsXZ.forEach(function(p,i){if(i)sh.lineTo(p[0],p[1]);else sh.moveTo(p[0],p[1]);});var ge=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelThickness:th*.4,bevelSize:th*.4,bevelSegments:2});ge.rotateX(Math.PI/2);ge.translate(0,th/2,0);return new T.Mesh(ge,m);}
  [1,-1].forEach(function(sg){
    var wp=[[1.2,-3],[6.5,0.2],[17,6.4],[17,7.9],[7,7.2],[1.2,6.2]].map(function(p){return [p[0]*sg,p[1]];});
    var wg=new T.Group();wg.position.set(0,1.75,0);wg.rotation.z=sg*0.08;body.add(wg);
    var wm=plan(wp,.32,wingM);wg.add(wm);
    var wl=plan([[0,0],[0.9,0],[2.0,2.3],[1.5,2.3]],.12,sky);wl.rotation.set(0,0,0);wl.geometry.rotateX(-Math.PI/2);wl.geometry.rotateY(sg>0?Math.PI/2:-Math.PI/2);wl.position.set(17*sg,0.1,6.4+ (sg>0?0:0.9));wg.add(wl);
    // engine
    var eg=new T.Group();eg.position.set(5.8*sg,-0.85,-1.6);wg.add(eg);
    cyl(eg,.98,4.2,navy,0,0,0,'z',36,.82,true);var lip=new T.Mesh(new T.TorusGeometry(.92,.12,10,36),steel);lip.position.z=-2.1;eg.add(lip);
    var fan=cyl(eg,.88,.1,dark,0,0,-1.6,'z',36);var sp=new T.Mesh(new T.ConeGeometry(.3,.6,20),steel);sp.rotation.x=-Math.PI/2;sp.position.z=-1.9;eg.add(sp);
    var cone=new T.Mesh(new T.ConeGeometry(.5,1.2,20),dark);cone.rotation.x=Math.PI/2;cone.position.z=2.6;eg.add(cone);
    var inner=cyl(eg,.84,4.1,dark,0,0,0,'z',36,.84,true);inner.material=M(0x10161c,{side:T.BackSide});
    bx(eg,-.18,.18,.8,1.3,-.8,2.4,wingM);
    root.userData['fan'+(sg>0?'R':'L')]=fan;
    // main gear
    var mg=new T.Group();mg.position.set(3.1*sg,0,2.6);body.add(mg);bx(mg,-.12,.12,.6,1.9,-.12,.12,steel);[-.45,.45].forEach(function(dz){cyl(mg,.56,.42,tyre,0,.56,dz,'x',22);cyl(mg,.3,.44,steel,0,.56,dz,'x',14);});
    // tailplane
    var tp=plan([[0.6*sg,13.4],[6.2*sg,16.6],[6.2*sg,17.8],[0.6*sg,17.4]],.18,wingM);tp.position.y=4.55;tp.rotation.z=sg*0.1;body.add(tp);
  });
  // nose gear
  var ng=new T.Group();ng.position.set(0,0,-14.2);body.add(ng);bx(ng,-.08,.08,.4,1.6,-.08,.08,steel);[-.22,.22].forEach(function(dx){cyl(ng,.38,.22,tyre,dx,.38,0,'x',18);});
  // fin
  var fin=new T.Mesh((function(){var sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(4.6,0);sh.lineTo(7.4,6.6);sh.lineTo(5.7,6.6);sh.lineTo(0,0);var ge=new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:2});ge.translate(0,0,-.15);ge.rotateY(-Math.PI/2);return ge;})(),sky);
  fin.position.set(0,4.3,11.8);body.add(fin);
  var logoT=tex(256,256,function(x,w,h){x.fillStyle='#ffcc00';x.beginPath();x.arc(128,128,112,0,7);x.fill();x.fillStyle='#0d2a4a';x.translate(128,128);x.rotate(-0.5);x.scale(9,9);x.translate(-12,-12);x.fill(new Path2D('M3 13l7-1 5-7h2l-2 7h4l2-2h1l-1 3 1 3h-1l-2-2h-4l2 7h-2l-5-7-7-1z'));});
  [1,-1].forEach(function(sg){var lg=new T.Mesh(new T.CircleGeometry(1.25,32),new T.MeshBasicMaterial({map:logoT,transparent:true}));lg.position.set(sg*.27,7.7,15.6);lg.rotation.y=sg*Math.PI/2;body.add(lg);});
  // beacon + nav lights
  var red=new T.MeshBasicMaterial({color:0xff2a2a}),grn=new T.MeshBasicMaterial({color:0x22ff66});
  var bc=new T.Mesh(new T.SphereGeometry(.16,10,8),red.clone());bc.position.set(0,5.05,-2);body.add(bc);root.userData.beacon=bc;
  var nl=new T.Mesh(new T.SphereGeometry(.18,8,6),red);nl.position.set(-17.2,2.4,7.2);body.add(nl);var nr=new T.Mesh(new T.SphereGeometry(.18,8,6),grn);nr.position.set(17.2,2.4,7.2);body.add(nr);
  // door / service anchors (port = -x)
  anchor('doorL1',-1.95,3.55,-12.6);anchor('cargoAft',2.0,2.0,8.5);anchor('doorR2',1.75,3.55,13.4);anchor('wingR',8,2.2,4.0);anchor('nose',0,1.2,-17.5);anchor('top',0,6,0);
  root.traverse(function(m){if(m.isMesh){m.castShadow=true;}});
  return {root:root,body:body,anchors:anchors,spin:function(dt,rate){['fanL','fanR'].forEach(function(k){root.userData[k].rotation.y+=dt*(rate||0);});},
    beacon:function(t){bc.material.color.setHex(Math.sin(t*6)>0.6?0xff2a2a:0x551111);}};};
/* ---------- vehicles ---------- */
function wheels(g,pos,r,w){var tm=M(0x15181c,{roughness:.9}),hm=M(0x9aa4ae,{metalness:.8,roughness:.3});pos.forEach(function(p){cyl(g,r,w,tm,p[0],r,p[1],'x',18);cyl(g,r*.5,w+.02,hm,p[0],r,p[1],'x',10);});}
function cab(g,x0,x1,y0,y1,z0,z1,col){var b=M(col,{roughness:.45,metalness:.2});bx(g,x0,x1,y0,y1,z0,z1,b);var gl=M(0x223344,{roughness:.1,metalness:.6});bx(g,x0+.08,x1-.08,y0+(y1-y0)*.45,y1-.12,z0-.02,z0+.05,gl);bx(g,x0-.02,x1+.02,y0+(y1-y0)*.45,y1-.12,z0+.15,z1-.2,gl);var bcn=new T.Mesh(new T.CylinderGeometry(.12,.12,.16,10),new T.MeshBasicMaterial({color:0xffa000}));bcn.position.set((x0+x1)/2,y1+.08,(z0+z1)/2);g.add(bcn);return b;}
A.vehicle=function(kind){var g=new T.Group(),parts={};var Y=0xffcc00,W=0xf3f6f9,NV=0x0d2a4a;
  if(kind==='belt'){bx(g,-1,1,.5,.9,-3,3,M(Y));cab(g,-1,0,.9,2.2,-3,-1.6,Y);wheels(g,[[-1,-2.2],[1,-2.2],[-1,2.2],[1,2.2]],.42,.3);
    var bt=new T.Group();bt.position.set(.3,1,-1);g.add(bt);parts.belt=bt;var arm=new T.Group();bt.add(arm);parts.arm=arm;
    bx(arm,-.55,.55,0,.22,0,8.5,M(0x2a3038,{roughness:.7}));bx(arm,-.62,-.55,0,.6,0,8.5,M(Y));bx(arm,.55,.62,0,.6,0,8.5,M(Y));
    var bags=new T.Group();arm.add(bags);parts.bags=bags;var cols=[0x1aa6d9,0xe2574c,0x3a3f8f,0xf2b33d,0x2f9e6e];for(var i=0;i<5;i++){var b=bx(bags,-.3,.3,.22,.62,-.42,.42,M(cols[i],{roughness:.6}));b.userData.i=i;}}
  else if(kind==='fuel'){bx(g,-1.2,1.2,.6,1.0,-4,4.2,M(0x3a4048));cab(g,-1.2,1.2,1.0,2.7,-4,-2.4,W);var tk=cyl(g,1.15,5.8,M(W,{metalness:.5,roughness:.25}),0,2.05,1.1,'z',28);bx(g,-1.21,1.21,1.6,2.2,-1.7,3.9,M(0x0a84d6));
    wheels(g,[[-1.2,-3],[1.2,-3],[-1.2,2],[1.2,2],[-1.2,3.2],[1.2,3.2]],.5,.36);var hose=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-1.2,1.2,1),new T.Vector3(-2.2,.3,1),new T.Vector3(-3.5,1.4,1.5),new T.Vector3(-4.2,2.0,1.2)]),24,.09,8),M(0x111111));g.add(hose);parts.hose=hose;hose.visible=false;}
  else if(kind==='cater'){bx(g,-1.2,1.2,.55,1.0,-3.4,3.4,M(0x3a4048));cab(g,-1.2,1.2,1.0,2.6,-3.4,-1.9,W);wheels(g,[[-1.2,-2.6],[1.2,-2.6],[-1.2,2.4],[1.2,2.4]],.48,.34);
    var lift=new T.Group();lift.position.set(0,1,0);g.add(lift);parts.lift=lift;var scis=new T.Group();g.add(scis);parts.scis=scis;
    var boxM=M(W,{map:tex(256,128,function(x,w,h){x.fillStyle='#f3f6f9';x.fillRect(0,0,w,h);x.fillStyle='#0a84d6';x.fillRect(0,h*.62,w,h*.16);x.fillStyle='#ffcc00';x.fillRect(0,h*.78,w,h*.05);x.fillStyle='#0d2a4a';x.font='800 30px sans-serif';x.textAlign='center';x.fillText('NBX CATERING',w/2,h*.45);})});
    bx(lift,-1.25,1.25,0,2.4,-1.4,3.5,boxM);bx(lift,-1.4,1.4,2.4,2.55,-1.8,3.6,M(0xd0d6dc));
    for(var k=0;k<2;k++){var a=bx(scis,-.9,.9,0,.12,-1.5,3.2,M(0x7a8592));a.userData.k=k;}}
  else if(kind==='tug'){bx(g,-1.5,1.5,.35,1.3,-2.4,2.4,M(Y));bx(g,-1.55,1.55,.3,.5,-2.5,2.5,M(0x2a3038));cab(g,-1.1,1.1,1.3,2.3,1.0,2.3,Y);wheels(g,[[-1.5,-1.6],[1.5,-1.6],[-1.5,1.6],[1.5,1.6]],.55,.42);
    var bar=bx(g,-.1,.1,.6,.75,-6,-2.4,M(0xd8322c));parts.bar=bar;
    var st=bx(g,-1.52,1.52,.55,.75,-2.45,-2.2,M(0x111111));}
  else if(kind==='bridge'){/* built separately */}
  g.traverse(function(m){if(m.isMesh){m.castShadow=true;}});g.userData.parts=parts;return g;};
/* ---------- jet bridge ---------- */
A.bridge=function(){var root=new T.Group(),pv=new T.Group();root.add(pv);var parts={};
  var gm=M(0xdfe5ea,{roughness:.45,metalness:.35}),gl=M(0x2d6f9e,{roughness:.1,metalness:.6}),dk=M(0x3a4048);
  cyl(root,2.2,4.2,gm,0,3.6,0,null,20);cyl(root,.7,3.6,dk,0,1.8,0,null,14);
  var tun=new T.Group();pv.add(tun);parts.tun=tun;
  var seg1=bx(tun,-1.5,1.5,2.4,5.2,0,1,gm);var stripe=bx(tun,-1.52,1.52,4.3,4.9,0,1,gl);parts.seg=[seg1,stripe];
  var head=new T.Group();pv.add(head);parts.head=head;bx(head,-1.9,1.9,2.2,5.4,-1.8,1.8,gm);bx(head,-1.92,1.92,4.2,5.0,-1.6,1.6,gl);
  var leg=new T.Group();head.add(leg);bx(leg,-.25,.25,0,2.2,-.25,.25,dk);cyl(leg,.5,.4,M(0x15181c),-.7,.5,0,'x',14);cyl(leg,.5,.4,M(0x15181c),.7,.5,0,'x',14);
  var lbl=new T.Mesh(new T.PlaneGeometry(2.4,.6),new T.MeshBasicMaterial({map:tex(256,64,function(x,w,h){x.fillStyle='#ffcc00';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='800 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GATE 12',w/2,h/2+2);})}));lbl.position.set(0,5.6,0);head.add(lbl);parts.lbl=lbl;
  root.traverse(function(m){if(m.isMesh)m.castShadow=true;});
  var api={root:root,parts:parts,set:function(len,yaw){pv.rotation.y=yaw;tun.scale.z=len;tun.position.z=0;head.position.set(0,0,len+1.6);lbl.rotation.y=Math.PI;}};
  return api;};
/* ---------- people (photo-real billboards) ---------- */
A.person=function(key,H){var PP=window.PEOPLE||{},info=PP[key]||{w:1,h:2},g=new T.Group();var img=new Image(),t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;img.onload=function(){t.needsUpdate=true;};if(info.src)img.src=info.src;
  H=H||1.78;var geo=new T.PlaneGeometry(1,1);geo.translate(0,.5,0);var mat=new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,side:T.DoubleSide,color:0xe4e8ee});var m=new T.Mesh(geo,mat);m.scale.set(H*info.w/info.h,H,1);g.add(m);
  var sh=new T.Mesh(new T.CircleGeometry(.5,24),new T.MeshBasicMaterial({map:tex(64,64,function(x){var gr=x.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);}),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(1,.6,1);sh.position.y=.04;g.add(sh);
  var wp=new T.Vector3(),cp=new T.Vector3();m.onBeforeRender=function(r,sc,cam){g.getWorldPosition(wp);cam.getWorldPosition(cp);m.rotation.y=Math.atan2(cp.x-wp.x,cp.z-wp.z)-g.rotation.y;m.updateMatrix();m.matrixWorld.multiplyMatrices(g.matrixWorld,m.matrix);};
  return g;};
/* ---------- cones / chocks ---------- */
A.cone=function(){var g=new T.Group();var c=new T.Mesh(new T.ConeGeometry(.22,.7,14),M(0xff6a00));c.position.y=.35;g.add(c);var b=new T.Mesh(new T.CylinderGeometry(.22,.22,.12,14),M(0xffffff));b.position.y=.4;g.add(b);bx(g,-.3,.3,0,.05,-.3,.3,M(0x222222));g.traverse(function(m){if(m.isMesh)m.castShadow=true;});return g;};
/* ---------- path follow ---------- */
A.path=function(pts){var c=new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],0,p[1]);}),false,'catmullrom',.2);c.arcLengthDivisions=400;return c;};
A.place=function(obj,curve,u,reverse){u=Math.max(0,Math.min(1,u));var p=curve.getPointAt(u),tg=curve.getTangentAt(Math.min(u,0.999));obj.position.x=p.x;obj.position.z=p.z;obj.rotation.y=reverse?Math.atan2(tg.x,tg.z):Math.atan2(-tg.x,-tg.z);};
})();
