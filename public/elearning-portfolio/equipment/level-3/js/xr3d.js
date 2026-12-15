(function(){
'use strict';
var T=window.THREE,XR=window.XR={};
XR.ok=(function(){try{var c=document.createElement('canvas');return !!(T&&(c.getContext('webgl2')||c.getContext('webgl')));}catch(e){return false;}})();
function M(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.2},o||{}));}
function L(c,o){return new T.MeshLambertMaterial(Object.assign({color:c},o||{}));}
XR.M=M;XR.L=L;
function bx(g,x0,x1,y0,y1,z0,z1,m){var b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.add(b);return b;}
function cyl(g,r,len,m,x,y,z,axis,seg,r2){var c=new T.Mesh(new T.CylinderGeometry(r,r2==null?r:r2,len,seg||24),m);if(axis==='z')c.rotation.x=Math.PI/2;if(axis==='x')c.rotation.z=Math.PI/2;c.position.set(x,y,z);g.add(c);return c;}
XR.bx=bx;XR.cyl=cyl;
function canvasTex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
XR.canvasTex=canvasTex;
XR.stripeTex=function(rep){return canvasTex(128,128,function(x){x.fillStyle='#16191f';x.fillRect(0,0,128,128);x.fillStyle='#FFC72C';for(var i=-128;i<256;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+16,0);x.lineTo(i+16-128,128);x.lineTo(i-128,128);x.fill();}},rep||[2,2]);};
/* ---------- context ---------- */
XR.ctx=function(host,o){o=o||{};var ctx={ok:false,host:host,loops:[],running:true};
  var w=host.offsetWidth,h=host.offsetHeight;ctx.w=w;ctx.h=h;
  if(!XR.ok){host.insertAdjacentHTML('beforeend','<div class="no3d">'+(o.fallback||'This interactive 3D view needs WebGL. Use the list to explore instead.')+'</div>');P.onLeave(function(){});return ctx;}
  var r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.preserve});}catch(e){host.insertAdjacentHTML('beforeend','<div class="no3d">'+(o.fallback||'This interactive 3D view needs WebGL. Use the list to explore instead.')+'</div>');return ctx;}
  ctx.ok=true;r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));r.setSize(w,h,false);r.domElement.style.width=w+'px';r.domElement.style.height=h+'px';
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure||1.1;
  if(o.shadows&&!P.demo){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;}
  host.appendChild(r.domElement);r.domElement.className='gl';
  var scene=new T.Scene(),cam=new T.PerspectiveCamera(o.fov||40,w/h,.05,200);scene.add(cam);
  ctx.renderer=r;ctx.scene=scene;ctx.camera=cam;ctx.el=r.domElement;ctx.stereo=false;ctx.clock=new T.Clock();
  ctx.renderOnce=function(){if(ctx.stereo)XR.renderStereo(ctx);else r.render(scene,cam);};
  var raf;function loop(){if(!ctx.running)return;raf=requestAnimationFrame(loop);if(r.xr&&r.xr.isPresenting)return;var dt=Math.min(ctx.clock.getDelta(),.05),t=ctx.clock.elapsedTime;ctx.loops.forEach(function(f){f(dt,t);});ctx.renderOnce();}
  ctx.tick=function(f){ctx.loops.push(f);};
  ctx.start=function(){loop();};
  ctx.local=function(e){var b=r.domElement.getBoundingClientRect();var s=b.width/w;return {x:(e.clientX-b.left)/s,y:(e.clientY-b.top)/s};};
  ctx.ndc=function(p){return new T.Vector2(p.x/w*2-1,-(p.y/h)*2+1);};
  ctx.project=function(obj,off){var v=new T.Vector3();if(obj.isVector3)v.copy(obj);else obj.getWorldPosition(v);if(off)v.add(off);var c=v.clone().applyMatrix4(cam.matrixWorldInverse);v.project(cam);return {x:(v.x+1)/2*w,y:(1-v.y)/2*h,front:c.z<0,inView:c.z<0&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05};};
  ctx.screenBox=function(obj){var b=new T.Box3().setFromObject(obj),pts=[],x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(var i=0;i<8;i++){var p=new T.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);var s=ctx.project(p);x0=Math.min(x0,s.x);y0=Math.min(y0,s.y);x1=Math.max(x1,s.x);y1=Math.max(y1,s.y);}return {x:x0,y:y0,w:x1-x0,h:y1-y0};};
  ctx.dispose=function(){ctx.running=false;cancelAnimationFrame(raf);try{if(r.xr&&r.xr.getSession&&r.xr.getSession())r.xr.getSession().end();}catch(e){}
    scene.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){[].concat(o.material).forEach(function(m){if(m.map)m.map.dispose();m.dispose();});}});r.dispose();try{r.forceContextLoss();}catch(e){}};
  P.onLeave(ctx.dispose);
  return ctx;};
XR.lights=function(scene,o){o=o||{};scene.add(new T.HemisphereLight(0xbfe6ff,0x1a2233,o.hemi||1.1));var d=new T.DirectionalLight(0xffffff,o.key||2.2);d.position.set(4,7,5);scene.add(d);
  if(o.shadow){d.castShadow=true;d.shadow.mapSize.set(1024,1024);var sc=d.shadow.camera;sc.left=-4;sc.right=4;sc.top=4;sc.bottom=-4;sc.near=1;sc.far=20;d.shadow.bias=-.0005;}
  var rim=new T.DirectionalLight(0x9fe6ff,o.rim||0.7);rim.position.set(-5,3,-4);scene.add(rim);var y=new T.PointLight(0xffc72c,o.warm||6,12,2);y.position.set(2,2.5,3);scene.add(y);return d;};
XR.holoFloor=function(scene,o){o=o||{};var g=new T.Group();var grid=new T.GridHelper(o.size||14,o.div||28,0x38e8ff,0x1c5f7a);grid.material.transparent=true;grid.material.opacity=.35;g.add(grid);
  var disc=new T.Mesh(new T.CircleGeometry(o.r||2.6,64),new T.MeshBasicMaterial({map:canvasTex(256,256,function(x){var gr=x.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'rgba(56,232,255,.45)');gr.addColorStop(.7,'rgba(56,232,255,.08)');gr.addColorStop(1,'rgba(56,232,255,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);x.strokeStyle='rgba(56,232,255,.9)';x.lineWidth=2;x.beginPath();x.arc(128,128,122,0,7);x.stroke();x.setLineDash([6,8]);x.beginPath();x.arc(128,128,108,0,7);x.stroke();}),transparent:true,depthWrite:false}));
  disc.rotation.x=-Math.PI/2;disc.position.y=.004;g.add(disc);g.userData.disc=disc;scene.add(g);return g;};
XR.shadowCatcher=function(scene,s){var m=new T.Mesh(new T.PlaneGeometry(s||12,s||12),new T.ShadowMaterial({opacity:.45}));m.rotation.x=-Math.PI/2;m.position.y=.002;m.receiveShadow=true;scene.add(m);return m;};
/* ---------- forklift ---------- */
XR.forklift=function(o){o=o||{};
  var paint=M(0xF2B705,{roughness:.4,metalness:.3}),dark=M(0x2a313d,{roughness:.55,metalness:.55}),black=M(0x121417,{roughness:.92,metalness:0}),
      steel=M(0x7d8794,{roughness:.38,metalness:.85}),chrome=M(0xdfe7ee,{roughness:.12,metalness:1}),seatM=M(0x1b1e24,{roughness:.8}),
      stripe=M(0xffffff,{map:XR.stripeTex([1.5,1]),roughness:.5}),glass=M(0xffffff,{emissive:0xfff3c4,emissiveIntensity:2.2}),amber=M(0xff9a1f,{emissive:0xff8a00,emissiveIntensity:2.5});
  var root=new T.Group(),body=new T.Group();root.add(body);var parts={},anchors={};
  function part(n,parent){var g=new T.Group();g.name=n;(parent||body).add(g);parts[n]=g;return g;}
  function anchor(n,g,x,y,z){var a=new T.Object3D();a.position.set(x,y,z);g.add(a);anchors[n]=a;}
  var ch=part('chassis');
  bx(ch,-0.95,0.62,0.22,1.0,-0.56,0.56,paint);
  bx(ch,-0.95,-0.25,1.0,1.2,-0.5,0.5,paint);
  bx(ch,0.22,0.62,1.0,1.32,-0.5,0.5,paint);
  bx(ch,0.5,0.66,0.22,0.5,-0.58,0.58,dark);
  bx(ch,-0.6,-0.22,1.2,1.3,-0.26,0.26,seatM);bx(ch,-0.66,-0.54,1.25,1.78,-0.26,0.26,seatM);
  var col=cyl(ch,.035,.42,dark,.28,1.5,0,null,12);col.rotation.z=.55;
  var wheel=new T.Mesh(new T.TorusGeometry(.17,.025,10,32),black);wheel.position.set(.17,1.68,0);wheel.rotation.y=Math.PI/2;wheel.rotation.x=.55;ch.add(wheel);
  bx(ch,-0.95,0.62,0.98,1.0,-0.57,0.57,dark);
  var cw=part('counterweight');bx(cw,-1.32,-0.92,0.18,1.16,-0.6,0.6,dark);var st=bx(cw,-1.335,-1.32,0.4,0.95,-0.5,0.5,stripe);
  cyl(cw,.04,.03,amber,-1.0,1.18,0,null,12);
  var ty=part('tyres');[[0.4,0.32,0.6,0.26],[0.4,0.32,-0.6,0.26],[-0.85,0.26,0.56,0.2],[-0.85,0.26,-0.56,0.2]].forEach(function(t){cyl(ty,t[1],t[3],black,t[0],t[1],t[2],'z',28);cyl(ty,t[1]*.55,t[3]+.02,steel,t[0],t[1],t[2],'z',18);cyl(ty,t[1]*.18,t[3]+.04,dark,t[0],t[1],t[2],'z',10);});
  var gd=part('guard');[[0.44,0.5],[0.44,-0.5],[-0.78,0.5],[-0.78,-0.5]].forEach(function(p){bx(gd,p[0]-.035,p[0]+.035,p[0]>0?1.3:1.18,2.22,p[1]-.035,p[1]+.035,dark);});
  bx(gd,-0.82,0.5,2.2,2.26,0.46,0.54,dark);bx(gd,-0.82,0.5,2.2,2.26,-0.54,-0.46,dark);for(var i=0;i<8;i++){var x=-0.74+i*0.165;bx(gd,x-.022,x+.022,2.21,2.25,-0.5,0.5,dark);}
  var lt=part('lights',gd);bx(lt,0.48,0.54,1.9,1.98,0.42,0.52,glass);bx(lt,0.48,0.54,1.9,1.98,-0.52,-0.42,glass);cyl(lt,.05,.08,amber,-0.7,2.3,0,null,14);
  var ct=part('controls');[0.24,0.32,0.4].forEach(function(z,k){var rod=cyl(ct,.012,.22,chrome,.46,1.42,z,null,8);rod.rotation.z=-.2;var kn=new T.Mesh(new T.SphereGeometry(.032,12,10),M(k==0?0xd8282f:0x111111,{roughness:.4}));kn.position.set(.44,1.53,z);ct.add(kn);});
  var mast=part('mast',root);mast.position.set(0.72,0.35,0);
  [0.36,-0.36].forEach(function(z){bx(mast,0,0.1,-0.27,1.98,z-.05,z+.05,steel);bx(mast,0.02,0.09,-0.2,2.05,z*0.82-.03,z*0.82+.03,dark);});
  bx(mast,0,0.1,1.9,1.98,-0.4,0.4,steel);bx(mast,0,0.1,0.6,0.66,-0.4,0.4,steel);bx(mast,0,0.1,-0.27,-0.2,-0.4,0.4,steel);
  cyl(mast,.06,1.5,chrome,-0.06,0.55,0,null,18);cyl(mast,.075,.5,dark,-0.06,-0.05,0,null,18);
  var chains=[];[0.2,-0.2].forEach(function(z){var c=bx(mast,0.1,0.13,0,1,z-.02,z+.02,M(0x3b3f45,{metalness:.8,roughness:.5}));chains.push(c);});
  var hs=part('hoses',mast);var pts=[new T.Vector3(-0.3,0.55,0.18),new T.Vector3(-0.1,0.4,0.25),new T.Vector3(0.05,0.9,0.28),new T.Vector3(0.05,1.85,0.28)];
  [0.28,-0.28].forEach(function(z){var p=pts.map(function(v){return new T.Vector3(v.x,v.y,v.z*Math.sign(z));});hs.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),24,.018,8),black));});
  var car=part('carriage',mast);car.position.set(0.12,0,0);
  bx(car,0,0.07,0,0.42,-0.52,0.52,dark);bx(car,0,0.07,0.08,0.14,-0.54,0.54,steel);bx(car,0,0.07,0.3,0.36,-0.54,0.54,steel);
  var br=part('backrest',car);[-0.48,-0.24,0,0.24,0.48].forEach(function(z){bx(br,0.01,0.05,0.42,1.25,z-.02,z+.02,dark);});bx(br,0.0,0.06,1.2,1.26,-0.5,0.5,dark);bx(br,0.0,0.06,0.8,0.84,-0.5,0.5,dark);
  var fk=part('forks',car);[0.3,-0.3].forEach(function(z){bx(fk,0.07,0.13,0,0.5,z-.06,z+.06,steel);var b=bx(fk,0.07,1.17,0,0.05,z-.06,z+.06,steel);b.scale.y=1;bx(fk,1.12,1.18,0,0.02,z-.06,z+.06,steel);});
  if(o.defect){var cr=M(0x2a0606,{roughness:1,emissive:0x330000});var g=new T.Group();fk.add(g);[[0.13,0.18,0.03,0.045],[0.17,0.22,0.02,0.035],[0.2,0.26,0.03,0.04]].forEach(function(c){bx(g,c[0],c[1],c[2],c[3],0.355,0.364,cr);});bx(g,0.12,0.135,0.05,0.16,0.355,0.364,cr);parts.crack=g;}
  anchor('mast',mast,0.05,1.75,0.42);anchor('forks',fk,0.95,0.05,0.36);anchor('guard',gd,-0.15,2.27,0.3);anchor('backrest',br,0.03,1.12,-0.3);anchor('controls',ct,0.44,1.56,0.4);anchor('tyres',ty,0.4,0.42,0.74);anchor('counterweight',cw,-1.32,0.85,0.3);
  anchor('hoses',hs,0.05,1.3,0.3);anchor('lights',lt,0.52,1.94,0.47);anchor('chains',mast,0.12,1.2,0.2);anchor('heel',fk,0.13,0.08,0.36);
  root.traverse(function(m){if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});
  var api={root:root,parts:parts,anchors:anchors,forkH:0.05,tilt:0,
    setFork:function(h){api.forkH=h;car.position.y=h-0.35;var top=1.98-(h-0.35)-0.42;chains.forEach(function(c){var y0=h-0.35+0.42,y1=1.98;c.scale.y=Math.max(.05,y1-y0);c.position.y=(y0+y1)/2;});},
    setTilt:function(d){api.tilt=d;mast.rotation.z=d*Math.PI/180;}};
  api.setFork(0.05);return api;};
XR.holoify=function(group,col){var lm=new T.LineBasicMaterial({color:col||0x38e8ff,transparent:true,opacity:.85}),fm=new T.MeshBasicMaterial({color:col||0x38e8ff,transparent:true,opacity:.07,depthWrite:false});
  var meshes=[];group.traverse(function(m){if(m.isMesh)meshes.push(m);});meshes.forEach(function(m){m.material=fm;m.castShadow=false;var e=new T.LineSegments(new T.EdgesGeometry(m.geometry,30),lm);m.add(e);});return {line:lm,fill:fm};};
/* ---------- pallet + loads ---------- */
XR.pallet=function(kind){var g=new T.Group(),wood=L(0xb98a55),wood2=L(0x9c7444);
  for(var i=0;i<5;i++){var z=-0.45+i*0.225;bx(g,0,1.2,0.122,0.144,z-.05,z+.05,wood);}
  [-0.45,0,0.45].forEach(function(z){[0.05,0.6,1.15].forEach(function(x){bx(g,x-.05,x+.05,0.022,0.122,z-.05,z+.05,wood2);});bx(g,0,1.2,0,0.022,z-.05,z+.05,wood);});
  var load=new T.Group();load.position.y=0.144;g.add(load);
  if(kind==='heavy'){var steel=M(0x5b6470,{metalness:.9,roughness:.35});[[0.3,-0.25],[0.3,0.25],[0.9,-0.25],[0.9,0.25]].forEach(function(p){cyl(load,.26,.9,steel,p[0],.45,p[1],null,24);cyl(load,.262,.04,M(0xd02a2a,{roughness:.5}),p[0],.88,p[1],null,24);});}
  else if(kind){var card=L(0xc89b62),card2=L(0xb7895a),tape=L(0xe6d3a6);for(var a=0;a<2;a++)for(var b=0;b<2;b++)for(var c=0;c<2;c++){var bb=bx(load,0.04+a*0.57,0.04+a*0.57+0.54,c*0.4,c*0.4+0.39,-0.46+b*0.47,-0.46+b*0.47+0.44,(a+b+c)%2?card:card2);}
    var wrap=new T.Mesh(new T.BoxGeometry(1.16,0.8,0.96),new T.MeshPhysicalMaterial({color:0xddeeff,transparent:true,opacity:.18,roughness:.15,metalness:0}));wrap.position.set(0.6,0.4,0);load.add(wrap);}
  g.traverse(function(m){if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});return g;};
/* ---------- person (photo-real billboard) ---------- */
XR.person=function(o){o=o||{};var PP=window.PEOPLE||{},g=new T.Group(),tex={};
  ['walk','front'].forEach(function(k){var img=new Image(),t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;img.onload=function(){t.needsUpdate=true;};if(PP[k])img.src=PP[k].src;tex[k]=t;});
  var H=1.76,geo=new T.PlaneGeometry(1,1);geo.translate(0,0.5,0);
  var mat=new T.MeshBasicMaterial({map:tex.walk,transparent:true,alphaTest:0.4,color:o.tint||0xd6dde8,side:T.DoubleSide});
  var m=new T.Mesh(geo,mat);m.renderOrder=2;g.add(m);
  var sh=new T.Mesh(new T.CircleGeometry(0.42,32),new T.MeshBasicMaterial({map:XR.canvasTex(128,128,function(x){var gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(.6,'rgba(0,0,0,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);}),transparent:true,depthWrite:false}));
  sh.rotation.x=-Math.PI/2;sh.scale.set(1,0.55,1);sh.position.y=0.008;g.add(sh);
  var bob=0,wp=new T.Vector3(),cp=new T.Vector3();
  m.onBeforeRender=function(r,sc,cam){g.getWorldPosition(wp);cam.getWorldPosition(cp);var dx=cp.x-wp.x,dz=cp.z-wp.z,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
    var ry=g.rotation.y,fx=Math.cos(ry),fz=-Math.sin(ry),dot=fx*dx+fz*dz,key=dot>0.55?'front':'walk',info=PP[key]||{w:1,h:2};
    if(mat.map!==tex[key]){mat.map=tex[key];mat.needsUpdate=true;}
    var rx=dz,rz=-dx;var flip=(key==='walk'&&(fx*rx+fz*rz)<0)?-1:1;
    m.rotation.set(0,Math.atan2(dx,dz)-ry,0);m.scale.set(H*info.w/info.h*flip,H,1);m.position.y=bob;m.updateMatrix();m.matrixWorld.multiplyMatrices(g.matrixWorld,m.matrix);};
  g.userData.walk=function(t,amp){amp=amp==null?.5:amp;bob=Math.abs(Math.sin(t*6))*0.035*(amp/0.5);};
  return g;};
/* ---------- warehouse ---------- */
function rng(seed){return function(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};}
XR.warehouse=function(scene,o){o=o||{};var R=rng(7),W={hazards:{}};
  scene.background=new T.Color(0x070d1a);scene.fog=new T.Fog(0x070d1a,9,34);
  scene.add(new T.HemisphereLight(0xcfe6ff,0x2a2a33,1.25));var d=new T.DirectionalLight(0xffffff,1.1);d.position.set(3,10,4);scene.add(d);
  var floor=new T.Mesh(new T.PlaneGeometry(70,40),new T.MeshLambertMaterial({map:canvasTex(1024,512,function(x,w,h){x.fillStyle='#3a3f48';x.fillRect(0,0,w,h);for(var i=0;i<5000;i++){x.fillStyle='rgba('+(R()<.5?'0,0,0':'255,255,255')+','+(R()*.05)+')';x.fillRect(R()*w,R()*h,2+R()*5,2+R()*5);}
    var sx=w/70,sz=h/40;function rect(c,x0,x1,z0,z1){x.fillStyle=c;x.fillRect((x0+35)*sx,(z0+20)*sz,(x1-x0)*sx,(z1-z0)*sz);}
    rect('#f5c518',-35,35,-1.95,-1.85);rect('#f5c518',-35,35,1.85,1.95);
    rect('#2fae66',-35,35,-1.8,-1.25);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(var k=-35;k<35;k+=1.2){x.beginPath();x.moveTo((k+35)*sx,(-1.8+20)*sz);x.lineTo((k+35.5)*sx,(-1.25+20)*sz);x.stroke();}
    rect('#f5c518',3.9,4.05,-12,-1.95);rect('#f5c518',6.95,7.1,-12,-1.95);rect('#f5c518',3.9,4.05,1.95,12);rect('#f5c518',6.95,7.1,1.95,12);
  })}));floor.rotation.x=-Math.PI/2;scene.add(floor);
  var ceil=new T.Mesh(new T.PlaneGeometry(70,40),L(0x0c1220));ceil.rotation.x=Math.PI/2;ceil.position.y=8;scene.add(ceil);
  var lamp=new T.MeshBasicMaterial({color:0xeaf6ff});for(var lx=-30;lx<=30;lx+=5){bx(scene,lx-1.2,lx+1.2,7.8,7.9,-0.2,0.2,lamp);}
  // instanced racks
  var buckets={};function add(key,mat,x0,x1,y0,y1,z0,z1){(buckets[key]=buckets[key]||{m:mat,l:[]}).l.push([x0,x1,y0,y1,z0,z1]);}
  var up=L(0x2b62c9),beam=L(0xf06a1c),woodM=L(0xa77b4b),cards=[L(0xc89b62),L(0xb98d5a),L(0xd4ad78)],wrapM=L(0x8fa6b8);
  var levels=[0.12,1.7,3.3,4.9];
  function rackRun(x0,x1,zf,dir){var zb=zf+dir*1.1;for(var x=x0;x<=x1+0.01;x+=2.8){[zf,zb].forEach(function(z){add('up',up,x-.05,x+.05,0,6.2,z-.05,z+.05);});}
    for(x=x0;x<x1-0.1;x+=2.8){levels.forEach(function(y,li){if(li>0){add('beam',beam,x,x+2.8,y-.12,y,zf-.04,zf+.04);add('beam',beam,x,x+2.8,y-.12,y,zb-.04,zb+.04);}
      for(var p=0;p<2;p++){if(R()<.12)continue;if(o.skip&&o.skip(x,y,zf))continue;var px=x+0.2+p*1.3;add('wood',woodM,px,px+1.15,y,y+0.14,Math.min(zf,zb)+.05,Math.max(zf,zb)-.05);
        var hh=0.5+R()*0.8;var ci=Math.floor(R()*3);add('c'+ci,cards[ci],px+.05,px+1.1,y+.14,y+.14+hh,Math.min(zf,zb)+.1,Math.max(zf,zb)-.1);}});}}
  var skip=function(x,y,zf){return zf>0&&x>-3.1&&x<-0.2&&y>1&&y<2;};o.skip=skip;
  rackRun(-30,3.6,2.2,1);rackRun(7.4,30,2.2,1);rackRun(-30,3.6,-2.2,-1);rackRun(7.4,30,-2.2,-1);
  var dummy=new T.Object3D();Object.keys(buckets).forEach(function(k){var b=buckets[k];var im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),b.m,b.l.length);b.l.forEach(function(q,i){dummy.position.set((q[0]+q[1])/2,(q[2]+q[3])/2,(q[4]+q[5])/2);dummy.scale.set(q[1]-q[0],q[3]-q[2],q[5]-q[4]);dummy.updateMatrix();im.setMatrixAt(i,dummy.matrix);});scene.add(im);});
  function hit(name,x,y,z,sx,sy,sz){var m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.position.set(x,y,z);m.name=name;scene.add(m);W.hazards[name]={hit:m,center:m.position};return m;}
  // 1 pedestrian in aisle ahead
  var ped=XR.person({shirt:0x6b4fa8,buds:true,skin:0xc68e6b});ped.position.set(9.5,0,0.4);ped.rotation.y=Math.PI/2;scene.add(ped);W.ped=ped;
  var hp=hit('walk',9.5,0.9,0.4,0.9,1.9,0.9);W.hazards.walk.follow=ped;
  // 2 blind corner at x=7.4 left run end (z<0)
  var post=cyl(scene,.04,3,L(0x9aa3ad),7.25,1.5,-2.1,null,10);var arm=bx(scene,7.1,7.28,2.9,2.96,-2.12,-2.08,L(0x9aa3ad));
  bx(scene,7.3,7.5,0,1.0,-2.3,-2.1,new T.MeshLambertMaterial({map:XR.stripeTex([1,2])}));
  var mirror=new T.Mesh(new T.SphereGeometry(.35,24,16,0,Math.PI*2,0,.6),M(0xdde8f0,{metalness:1,roughness:.05}));mirror.rotation.z=Math.PI/2;mirror.position.set(7.05,2.95,-2.1);mirror.visible=false;scene.add(mirror);W.mirror=mirror;
  hit('corner',7.4,1.6,-2.4,1.0,3.2,1.0);
  // 3 overloaded rack bay x -3..-0.2 right side level 2
  var bent=L(0xf06a1c);var b1=bx(scene,-3.0,-1.6,1.52,1.64,2.16,2.24,bent);b1.rotation.z=-0.07;var b2=bx(scene,-1.6,-0.2,1.52,1.64,2.16,2.24,bent);b2.rotation.z=0.07;b1.position.y-=.05;b2.position.y-=.05;
  for(var bi=0;bi<3;bi++){for(var bj=0;bj<3;bj++){var bxm=bx(scene,-2.9+bi*0.9,-2.1+bi*0.9,1.62+bj*0.42,2.0+bj*0.42,1.8+(bj%2)*0.1,3.2,cards[(bi+bj)%3]);if(bj==2&&bi==1){bxm.rotation.z=0.25;bxm.position.x+=0.1;}}}
  hit('rack',-1.6,2.3,2.4,3.0,1.8,1.4);
  // 4 spill behind
  var puddle=new T.Mesh(new T.CircleGeometry(0.9,40),new T.MeshStandardMaterial({color:0x0a0a0c,metalness:.6,roughness:.08,transparent:true,opacity:.92}));puddle.rotation.x=-Math.PI/2;puddle.scale.set(1.4,0.8,1);puddle.position.set(-4.0,0.006,-0.4);scene.add(puddle);
  var drum=cyl(scene,.3,.88,M(0x1f5fbf,{metalness:.5,roughness:.4}),-5.1,0.3,-1.1,'z',20);drum.rotation.y=.6;
  var cone=new T.Mesh(new T.ConeGeometry(.0001,.0001,4),L(0));scene.add(cone);
  hit('spill',-4.2,0.35,-0.6,2.9,0.8,1.8);
  return W;};
/* ---------- look-around + stereo ---------- */
XR.look=function(ctx,o){o=o||{};var cam=ctx.camera,yaw=o.yaw||0,pitch=o.pitch||0,dn=null,moved=0,api={};cam.rotation.order='YXZ';
  function apply(){pitch=Math.max(-0.9,Math.min(0.7,pitch));cam.rotation.y=yaw;cam.rotation.x=pitch;}apply();
  ctx.el.addEventListener('pointerdown',function(e){dn=ctx.local(e);moved=0;ctx.el.setPointerCapture(e.pointerId);ctx.el.classList.add('grab');});
  ctx.el.addEventListener('pointermove',function(e){if(!dn)return;var p=ctx.local(e);var dx=p.x-dn.x,dy=p.y-dn.y;moved+=Math.abs(dx)+Math.abs(dy);yaw+=dx*0.0045*(o.sens||1);pitch+=dy*0.0035*(o.sens||1);dn=p;apply();if(api.onMove)api.onMove();});
  ctx.el.addEventListener('pointerup',function(e){var p=ctx.local(e);ctx.el.classList.remove('grab');var wasClick=moved<6;dn=null;if(wasClick&&api.onClick)api.onClick(p);});
  api.turn=function(dy,dp){yaw+=dy;pitch+=dp||0;apply();if(api.onMove)api.onMove();};
  api.get=function(){return {yaw:yaw,pitch:pitch};};api.set=function(y,p){yaw=y;pitch=p;apply();};
  api.tween=function(y,p,ms){var y0=yaw,p0=pitch,t0=performance.now();ms=ms||900;(function f(){var k=Math.min(1,(performance.now()-t0)/ms);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;yaw=y0+(y-y0)*k;pitch=p0+(p-p0)*k;apply();if(k<1)requestAnimationFrame(f);})();};
  return api;};
XR.renderStereo=function(ctx){var r=ctx.renderer,cam=ctx.camera,w=ctx.w,h=ctx.h;if(!ctx._eyes){ctx._eyes=[new T.PerspectiveCamera(),new T.PerspectiveCamera()];}
  cam.updateMatrixWorld();var right=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion);
  r.setScissorTest(true);ctx._eyes.forEach(function(e,i){e.fov=cam.fov*1.15;e.aspect=(w/2)/h;e.near=cam.near;e.far=cam.far;e.position.copy(cam.getWorldPosition(new T.Vector3())).addScaledVector(right,(i?1:-1)*0.032);e.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion()));e.updateProjectionMatrix();e.updateMatrixWorld();
    r.setViewport(i*w/2,0,w/2,h);r.setScissor(i*w/2,0,w/2,h);r.render(ctx.scene,e);});r.setScissorTest(false);r.setViewport(0,0,w,h);};
XR.raycast=function(ctx,p,objs){var rc=new T.Raycaster();var cam=ctx.camera;if(ctx.stereo){var half=ctx.w/2,lx=(p.x%half)/half*2-1,ly=-(p.y/ctx.h)*2+1;cam=ctx._eyes?ctx._eyes[p.x<half?0:1]:cam;rc.setFromCamera(new T.Vector2(lx,ly),cam);}else rc.setFromCamera(ctx.ndc(p),cam);return rc.intersectObjects(objs,false);};
/* ---------- orbit ---------- */
XR.orbit=function(ctx,o){var cam=ctx.camera,tg=o.target.clone(),r=o.r,th=o.theta,ph=o.phi,dn=null,api={auto:o.auto||0,moved:0};
  function apply(){ph=Math.max(0.25,Math.min(1.5,ph));r=Math.max(o.rMin||2,Math.min(o.rMax||12,r));cam.position.set(tg.x+r*Math.sin(ph)*Math.sin(th),tg.y+r*Math.cos(ph),tg.z+r*Math.sin(ph)*Math.cos(th));cam.lookAt(tg);}apply();
  ctx.el.addEventListener('pointerdown',function(e){dn=ctx.local(e);api.moved=0;api.auto=0;ctx.el.setPointerCapture(e.pointerId);ctx.el.classList.add('grab');});
  ctx.el.addEventListener('pointermove',function(e){if(!dn)return;var p=ctx.local(e);th-=(p.x-dn.x)*0.008;ph-=(p.y-dn.y)*0.006;api.moved+=Math.abs(p.x-dn.x)+Math.abs(p.y-dn.y);dn=p;apply();if(api.onUser)api.onUser();});
  ctx.el.addEventListener('pointerup',function(){dn=null;ctx.el.classList.remove('grab');});
  ctx.el.addEventListener('wheel',function(e){e.preventDefault();r*=e.deltaY>0?1.1:0.9;apply();if(api.onUser)api.onUser();},{passive:false});
  api.zoom=function(f){r*=f;apply();if(api.onUser)api.onUser();};api.rotate=function(dt,dp){th+=dt;ph+=dp||0;apply();if(api.onUser)api.onUser();};
  api.update=function(dt){if(api.auto){th+=api.auto*dt;apply();}};
  api.tweenTo=function(t2,r2,th2,ph2,ms){var a={x:tg.x,y:tg.y,z:tg.z,r:r,th:th,ph:ph},t0=performance.now();ms=ms||900;while(th2-th>Math.PI)th2-=2*Math.PI;while(th2-th<-Math.PI)th2+=2*Math.PI;
    (function f(){var k=Math.min(1,(performance.now()-t0)/ms);k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;tg.set(a.x+(t2.x-a.x)*k,a.y+(t2.y-a.y)*k,a.z+(t2.z-a.z)*k);r=a.r+(r2-a.r)*k;th=a.th+(th2-a.th)*k;ph=a.ph+(ph2-a.ph)*k;apply();if(k<1)requestAnimationFrame(f);})();};
  api.state=function(){return {r:r,th:th,ph:ph,tg:tg.clone()};};
  return api;};
})();
