(function(){
'use strict';
var C=P.C,$=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
var ic=P.icon;
function coach(o){return '<aside class="coach '+(o.cls||'')+'"><div class="chd">'+P.face()+'<div><b>Anika Rao</b><small>Sales Enablement Coach</small></div><span class="live"><i></i>'+(o.tag||'Coach')+'</span></div>'+(o.body||'')+'</aside>';}
function stepsList(arr,cls){return '<ol class="steps '+(cls||'')+'">'+arr.map(function(x,i){return '<li data-i="'+i+'"><span class="sn"><em>'+(i+1)+'</em>'+ic('check',13)+'</span><span class="stx">'+x+'</span></li>';}).join('')+'</ol>';}
function setStep(root,i,okUpTo){$$('.steps li',root).forEach(function(li,k){li.classList.toggle('cur',k===i);if(okUpTo!=null)li.classList.toggle('ok',k<okUpTo);});var c=$('.steps li.cur',root);if(c&&c.scrollIntoView){var ol=c.parentNode;var top=c.offsetTop-ol.offsetTop-40;ol.scrollTo({top:top,behavior:'smooth'});}}
function okStep(root,i){var li=$('.steps li[data-i="'+i+'"]',root);if(li){li.classList.add('ok');li.classList.remove('cur');}}
function bubble(root,msg,kind){var b=$('.cbub',root);if(!b)return;b.className='cbub on '+(kind||'');b.innerHTML=(kind==='warn'?ic('bulb',16):kind==='ok'?ic('check',16):ic('cursor',16))+'<span>'+msg+'</span>';b.animate(kind==='warn'?[{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}]:[{opacity:.3},{opacity:1}],{duration:300});}
function host(root){var h=document.createElement('div');h.className='apphost';root.appendChild(h);return h;}
/* ===== S1 TITLE ===== */
P.register({type:'title',cue:false,render:function(root,s,stt){
 root.innerHTML='<div class="hero"><span class="kick">'+ic('spark',14)+'JFKnowledge · Software simulation sample</span><h1>Pipelyra Sales Platform <span>Essentials</span></h1><p class="sub">A hands-on simulation and walkthrough of a Customer Relationship Management platform.</p>'+
  '<div class="modes"><span class="mc w">'+ic('eye',15)+'Watch it</span><i>'+ic('arrow',14)+'</i><span class="mc t">'+ic('hand',15)+'Try it</span><i>'+ic('arrow',14)+'</i><span class="mc x">'+ic('target',15)+'Test it</span></div>'+
  '<div class="meta"><span>'+ic('book',14)+'10 screens</span><span>'+ic('cursor',14)+'Live simulations</span><span>'+ic('award',14)+'Scored, with certificate</span></div>'+
  '<button class="start" id="start">'+ic('play',16)+'Start</button></div><div class="mock"><div class="mockin"></div><div class="glow"></div></div>'+P.avatar('wave','av1');
 var app=CRM($('.mockin',root),{view:'dashboard'});app.frozen=true;
 $('#start',root).onclick=function(){P.complete();P.go(1);};
}});
/* ===== S2 OBJECTIVES ===== */
P.register({type:'gate',hint:'Select each card to reveal it.',render:function(root,s,stt){
 var ids=s.objectives.map(function(o){return o.id;});
 root.innerHTML=P.avatar('point','av2')+'<div class="objw"><div class="ph"><span class="tag">Learning objectives</span><h2>What you\'ll learn <span class="cnt"></span></h2></div><div class="ogrid">'+
  s.objectives.map(function(o,i){return '<button class="oc" data-id="'+o.id+'" aria-label="Reveal objective '+(i+1)+': '+o.verb+'"><span class="in"><span class="fr"><span class="on">0'+(i+1)+'</span><span class="oi">'+ic(o.icon,30)+'</span><b>'+o.verb+'</b><small>'+ic('cursor',12)+'Select to reveal</small></span><span class="bk"><span class="on">0'+(i+1)+'</span><p>'+o.text+'</p></span></span><span class="tick">'+ic('check',14)+'</span></button>';}).join('')+'</div>'+
  '<div class="how"><b>How this course works</b><span class="hw w">'+ic('eye',14)+'<span><em>Watch it</em>See each task demonstrated</span></span><span class="hw t">'+ic('hand',14)+'<span><em>Try it</em>Do it yourself, with hints</span></span><span class="hw x">'+ic('target',14)+'<span><em>Test it</em>Prove it, scored</span></span></div></div>';
 function cnt(n,t){$('.cnt',root).textContent=n+'/'+t;}
 var tr=P.track(ids,function(n,t){cnt(n,t);});cnt(tr.count(),ids.length);
 $$('.oc',root).forEach(function(b){var id=b.dataset.id;if(tr.seen(id))b.classList.add('flip','seen');b.onclick=function(){b.classList.add('flip','seen');P.play('s2_'+id);tr.mark(id);};});
}});
/* ===== S3 TOUR ===== */
P.register({type:'gate',hint:'Select each numbered hotspot.',render:function(root,s,stt){
 var ids=s.items.map(function(x){return x.id;});
 var h=host(root);
 root.insertAdjacentHTML('beforeend',coach({tag:'Tour',body:'<div class="ctask"><small>Platform tour</small><h4>Your dashboard at a glance</h4></div><div class="tinfo" id="tinfo"><div class="tph">'+ic('cursor',22)+'<span>Select a numbered hotspot on the dashboard, or an area below.</span></div></div><ul class="tlist">'+
  s.items.map(function(it){return '<li><button data-id="'+it.id+'"><span class="tn"><em>'+it.n+'</em>'+ic('check',12)+'</span>'+it.label+'</button></li>';}).join('')+'</ul>'}));
 var app=CRM(h,{view:'dashboard'});app.frozen=true;
 var spot=document.createElement('div');spot.className='spot';app.root.appendChild(spot);
 var tr=P.track(ids,function(n,t){});
 function place(){s.items.forEach(function(it){var z=app.root.querySelector('[data-zone="'+it.zone+'"]'),b=SIM.rel(app,z);var m=document.createElement('button');m.className='hs'+(tr.seen(it.id)?' seen':'');m.dataset.id=it.id;m.setAttribute('aria-label','Hotspot '+it.n+': '+it.label);
  var x=it.zone==='nav'?b.x+b.w-16:it.zone==='notif'?b.x+b.w/2:it.zone==='search'?b.x+b.w-14:b.x+b.w/2,y=it.zone==='nav'?b.y+24:it.zone==='notif'?b.y+b.h+12:it.zone==='search'?b.y+b.h/2:b.y-2;
  m.style.left=(x-15)+'px';m.style.top=(y-15)+'px';m.innerHTML='<em>'+it.n+'</em>'+ic('check',14);app.root.appendChild(m);m.onclick=function(){sel(it.id);};});}
 function sel(id){var it=s.items.filter(function(x){return x.id===id;})[0];var z=app.root.querySelector('[data-zone="'+it.zone+'"]'),b=SIM.rel(app,z);
  spot.style.cssText='opacity:1;left:'+(b.x-5)+'px;top:'+(b.y-5)+'px;width:'+(b.w+10)+'px;height:'+(b.h+10)+'px';
  $$('.hs',app.root).forEach(function(m){m.classList.toggle('act',m.dataset.id===id);});
  var ti=$('#tinfo',root);ti.innerHTML='<div class="tcard"><span class="tbig">'+it.n+'</span><b>'+it.label+'</b><p>'+it.text+'</p></div>';
  P.play('s3_'+id);tr.mark(id);$$('.hs[data-id="'+id+'"]',app.root).forEach(function(m){m.classList.add('seen');});$$('.tlist button[data-id="'+id+'"]',root).forEach(function(m){m.classList.add('seen');});
  $$('.tlist button',root).forEach(function(m){m.classList.toggle('act',m.dataset.id===id);});}
 P.later(place,60);
 $$('.tlist button',root).forEach(function(b){if(tr.seen(b.dataset.id))b.classList.add('seen');b.onclick=function(){sel(b.dataset.id);};});
}});
/* ===== S4 WATCH: create lead ===== */
var CARD_R='<div class="bcard"><span class="bl">'+'Greenleaf'+'</span><b>Rohan Mehta</b><small>Head of Operations · Greenleaf Logistics</small><small>rohan.mehta@greenleaf.example · +1 646 555 0129</small><em>Met at: FleetTech Expo (trade show)</em></div>';
P.register({type:'watch',noIntro:true,hint:'Watch the demonstration.',render:function(root,s,stt){
 var h=host(root);
 var lbl=['Open <b>Leads</b> in the sidebar','Select <b>New lead</b>','Type name and company','Add email and phone','Set source: <b>Trade show</b>','Select <b>Save lead</b>'];
 root.insertAdjacentHTML('beforeend',coach({tag:'Demo',cls:'watch',body:'<div class="ctask"><small>Watch it</small><h4>Create a new lead</h4></div>'+CARD_R+stepsList(lbl)+'<div class="cact"><button class="cb" id="replay4">'+ic('reset',15)+'Replay demo</button><span class="wstat" id="wstat">'+ic('eye',14)+'Demo playing…</span></div>'}));
 var app=CRM(h,{view:'dashboard'});app.frozen=false;app.noDrag=true;var cur=SIM.cursor(app);
 h.addEventListener('click',function(e){if(!e.isTrusted)return;e.stopPropagation();e.preventDefault();},true);
 $('#replay4',root).onclick=function(){P.go(P.i);};
 var script=[
  {clip:'s4_a',run:function(){return P.wait(P.demo?300:2600).then(function(){return cur.tap('nav-leads');});}},
  {clip:'s4_b',run:function(){return cur.tap('btn-newlead');}},
  {clip:'s4_c',run:function(){return cur.type('f-first','Rohan').then(function(){return cur.type('f-last','Mehta');}).then(function(){return cur.type('f-company','Greenleaf Logistics',45);});}},
  {clip:'s4_d',run:function(){return cur.type('f-email','rohan.mehta@greenleaf.example',38).then(function(){return cur.type('f-phone','+1 646 555 0129',45);});}},
  {clip:'s4_e',run:function(){return cur.tap('dd-source').then(function(){return P.wait(350);}).then(function(){return cur.tap('opt-source','Trade show');});}},
  {clip:'s4_f',run:function(){return cur.tap('btn-save-lead').then(function(){return P.wait(500);}).then(function(){var r=app.root.querySelector('[data-t="row-rohan"]');var p=SIM.pulse(app,r,'ok');P.later(function(){p&&p.remove();},2500);});}}];
 P.later(function(){SIM.demo(script,function(i,end){if(end)okStep(root,i);else setStep(root,i);}).then(function(){var w=$('#wstat',root);w.innerHTML=ic('check',14)+'Demo complete';w.classList.add('ok');P.allDone();});},500);
}});
/* ===== S5 TRY: create lead ===== */
var CARD_P='<div class="bcard p"><span class="bl">Web form</span><b>Priya Desai</b><small>Head of Logistics · Coastline Foods</small><small>priya@coastline.example · Source: Website</small></div>';
function tryPanel(title,card,labels,tag){return coach({tag:tag||'Your turn',cls:'try',body:'<div class="ctask"><small>Try it</small><h4>'+title+'</h4></div>'+(card||'')+stepsList(labels)+'<div class="cbub"></div><div class="cact"><button class="cb" id="hintb">'+ic('bulb',15)+'Hint</button><span class="prog2"><b id="pn">0</b>/'+labels.length+' steps</span></div>'});}
function wireTry(root,app,steps,labels,onAll){
 var E=SIM.guided(app,steps,{mode:'try',
  onEnter:function(i){setStep(root,i);bubble(root,labels[i].replace(/<[^>]+>/g,''),'');},
  onStep:function(i){okStep(root,i);$('#pn',root).textContent=i+1;},
  onWrong:function(i,n,msg,soft){bubble(root,(soft?'':'Not quite. ')+msg,'warn');},
  onDone:function(){bubble(root,'All steps complete!','ok');onAll&&onAll();}});
 $('#hintb',root).onclick=function(){var m=E.hint();if(m)bubble(root,m,'warn');};
 return E;}
P.register({type:'try',hint:'Complete each step in the simulation.',resetOnReplay:true,render:function(root,s,stt){
 var h=host(root);
 var labels=['Select <b>Leads</b> in the sidebar','Select <b>New lead</b>','First name: <b>Priya</b>','Last name: <b>Desai</b>','Company: <b>Coastline Foods</b>','Email: <b>priya@coastline.example</b>','Lead source: <b>Website</b>','Select <b>Save lead</b>'];
 root.insertAdjacentHTML('beforeend',tryPanel('Create a new lead',CARD_P,labels));
 var app=CRM(h,{view:'dashboard'});app.noDrag=true;
 if(stt.done){app.S.leads.unshift({id:'priya',first:'Priya',last:'Desai',company:'Coastline Foods',title:'Head of Logistics',email:'priya@coastline.example',phone:'—',status:'New',source:'Website',owner:'Riya Kapoor',created:'Today'});app.go('leads');$$('.steps li',root).forEach(function(l){l.classList.add('ok');});$('#pn',root).textContent=labels.length;bubble(root,'All steps complete!','ok');app.frozen=true;return;}
 var steps=[
  {type:'click',t:'nav-leads',hint:'The sidebar is the dark menu on the left. Look for Leads.'},
  {type:'click',t:'btn-newlead',hint:'Look for the blue New lead button at the top right of the leads list.'},
  {type:'type',t:'f-first',val:'Priya',hint:'Select the First name field, then type Priya.'},
  {type:'type',t:'f-last',val:'Desai',hint:'Select the Last name field, then type Desai.'},
  {type:'type',t:'f-company',val:'Coastline Foods',hint:'Select the Company field, then type Coastline Foods.'},
  {type:'type',t:'f-email',val:'priya@coastline.example',hint:'Select the Email field, then type priya@coastline.example.'},
  {type:'choose',key:'source',val:'Website',hint:'Open the Lead source dropdown and choose Website.',wrongMsg:'Priya came in through the website form. Choose Website.'},
  {type:'click',t:'btn-save-lead',hint:'Select the blue Save lead button at the bottom of the form.'}];
 wireTry(root,app,steps,labels,function(){P.play('s5_done');P.allDone();});
}});
/* ===== S6 WATCH + TRY: convert and move ===== */
P.register({type:'watchtry',noIntro:true,hint:'Watch, then drag the deal through the pipeline.',resetOnReplay:true,render:function(root,s,stt){
 var h=host(root);
 var labels=['<i class="mt w">Watch</i>Select <b>Convert to deal</b>','<i class="mt w">Watch</i>Add value, then <b>Create deal</b>','<i class="mt t">Try</i>Drag the deal to <b>Proposal</b>','<i class="mt t">Try</i>Drag the deal to <b>Negotiation</b>'];
 root.insertAdjacentHTML('beforeend',coach({tag:'Demo',cls:'watch',body:'<div class="ctask"><small id="ph6">Watch it</small><h4>Convert a lead to a deal</h4></div><div class="dealmini">'+ic('kanban',18)+'<span><b>Greenleaf Logistics</b><small>Rohan Mehta · Fleet telematics · $48,000</small></span></div>'+stepsList(labels)+'<div class="cbub"></div><div class="cact"><button class="cb" id="hintb" disabled>'+ic('bulb',15)+'Hint</button><span class="prog2"><b id="pn">0</b>/4 steps</span></div>'}));
 if(stt.done){var a0=CRM(h,{view:'deals',withRohan:true,withGreen:'nego'});a0.frozen=true;$$('.steps li',root).forEach(function(l){l.classList.add('ok');});$('#pn',root).textContent=4;bubble(root,'All steps complete!','ok');return;}
 var app=CRM(h,{view:'lead',lead:'rohan',withRohan:true});app.noDrag=true;var cur=SIM.cursor(app);
 var block=function(e){if(!e.isTrusted)return;e.stopPropagation();e.preventDefault();};h.addEventListener('click',block,true);
 var script=[
  {clip:'s6_a',run:function(){return P.wait(P.demo?300:3800).then(function(){return cur.tap('btn-convert');});}},
  {clip:'s6_b',run:function(){return P.wait(P.demo?200:1600).then(function(){return cur.type('f-value','48,000',90);}).then(function(){return P.wait(300);}).then(function(){return cur.tap('btn-create-deal');}).then(function(){return P.wait(300);}).then(function(){var c=app.root.querySelector('[data-card="green"]');var p=SIM.pulse(app,c,'ok');P.later(function(){p&&p.remove();},2000);});}}];
 SIM.demo(script,function(i,end){if(end){okStep(root,i);$('#pn',root).textContent=i+1;}else setStep(root,i);}).then(function(){
  h.removeEventListener('click',block,true);cur.hide();app.noDrag=false;
  var co=$('.coach',root);co.classList.remove('watch');co.classList.add('try');$('.live',co).innerHTML='<i></i>Your turn';$('#ph6',root).textContent='Try it';$('#hintb',root).disabled=false;
  P.play('s6_c');
  var steps=[{type:'drag',card:'green',col:'prop',hint:'Press and hold the Greenleaf Logistics card in Qualification, then drag it to the Proposal column.',wrongMsg:'That\'s not the Proposal column. Drop the card on Proposal.'},
   {type:'drag',card:'green',col:'nego',hint:'Now drag the Greenleaf Logistics card from Proposal to Negotiation.',wrongMsg:'Drop the card on the Negotiation column.'}];
  var E=SIM.guided(app,steps,{mode:'try',
   onEnter:function(i){setStep(root,i+2);bubble(root,i===0?'Drag the <b>Greenleaf Logistics</b> card to <b>Proposal</b>.':'Drag it on to <b>Negotiation</b>.','');var c=app.root.querySelector('[data-card="green"]');SIM.clearPulse(app);SIM.pulse(app,c,'help');},
   onStep:function(i){okStep(root,i+2);$('#pn',root).textContent=i+3;if(i===0)P.play('s6_d');},
   onWrong:function(i,n,msg,soft){bubble(root,(soft?'':'Not quite. ')+msg,'warn');},
   onDone:function(){bubble(root,'All steps complete!','ok');P.play('s6_done');P.allDone();}});
  $('#hintb',root).onclick=function(){var m=E.hint();if(m)bubble(root,m,'warn');};
 });
}});
/* ===== S7 TRY: log call + follow-up ===== */
P.register({type:'try',hint:'Complete each step in the simulation.',resetOnReplay:true,render:function(root,s,stt){
 var h=host(root);
 var labels=['Select <b>Log activity</b>','Activity type: <b>Call</b>','Outcome: <b>Connected: interested</b>','Notes: <b>Wants pricing for 40 vehicles</b>','Switch on <b>Create a follow-up task</b>','Due date: <b>Friday 18 December</b>','Priority: <b>High</b>','Select <b>Save activity</b>'];
 root.insertAdjacentHTML('beforeend',tryPanel('Log a call and schedule a follow-up','',labels));
 var app=CRM(h,{view:'lead',lead:'rohan',withRohan:true});app.noDrag=true;
 if(stt.done){app.S.acts.rohan.unshift({type:'call',title:'Call: Connected: interested',sub:'Wants pricing for 40 vehicles',when:'Just now'});app.S.tasks.rohan=[{title:'Send pricing proposal',due:'Fri 18 Dec 2026',pr:'High'}];app.render();app.frozen=true;$$('.steps li',root).forEach(function(l){l.classList.add('ok');});$('#pn',root).textContent=labels.length;bubble(root,'All steps complete!','ok');return;}
 var steps=[
  {type:'click',t:'btn-log',hint:'Log activity is the white button at the top right of Rohan\'s record.'},
  {type:'choose',key:'type',val:'Call',hint:'At the top of the form, choose Call.',wrongMsg:'Rohan phoned you, so choose Call.'},
  {type:'choose',key:'outcome',val:'Connected: interested',hint:'Open the Outcome dropdown and choose Connected: interested.',wrongMsg:'You spoke to Rohan and he is interested. Choose Connected: interested.'},
  {type:'type',t:'f-notes',val:'wants pricing for 40 vehicles',hint:'Select Call notes, then type: Wants pricing for 40 vehicles'},
  {type:'click',t:'tg-follow',hint:'Select the switch next to Create a follow-up task.'},
  {type:'choose',key:'due',val:'2026-12-18',hint:'Open the Due date calendar and choose Friday 18 December.',wrongMsg:'Choose Friday 18 December in the calendar.'},
  {type:'choose',key:'priority',val:'High',hint:'Open the Priority dropdown and choose High.',wrongMsg:'Pricing for 40 vehicles is a big opportunity. Choose High.'},
  {type:'click',t:'btn-save-act',hint:'Select the blue Save activity button.'}];
 wireTry(root,app,steps,labels,function(){P.play('s7_done');P.allDone();});
}});
/* ===== S8 EXPLORE: reports ===== */
P.register({type:'explore',hint:'Complete the four exploration tasks.',render:function(root,s,stt){
 var h=host(root);
 var T=[['t1','Group the chart by <b>Lead source</b>'],['t2','Set the period to <b>This quarter</b>'],['t3','Show <b>Won</b> deals only'],['t4','Select the <b>tallest bar</b> to drill down']];
 root.insertAdjacentHTML('beforeend',coach({tag:'Explore',cls:'explore',body:'<div class="ctask"><small>Explore</small><h4>Where does our pipeline value come from?</h4></div><ul class="xt">'+T.map(function(t,i){return '<li data-id="'+t[0]+'"><span class="sn"><em>'+(i+1)+'</em>'+ic('check',13)+'</span><span>'+t[1]+'</span></li>';}).join('')+'</ul><div class="cbub"></div><div class="insight" id="ins">'+ic('bulb',16)+'<span>Complete the tasks in any order. The chart updates live as you go.</span></div>'}));
 var app=CRM(h,{view:'reports'});app.noDrag=true;
 var tr=P.track(['t1','t2','t3','t4']);
 function tick(id,clip,msg){if(tr.seen(id))return;$('.xt li[data-id="'+id+'"]',root).classList.add('ok');$('#ins',root).innerHTML=ic('bulb',16)+'<span>'+msg+'</span>';$('#ins',root).classList.add('on');P.play(clip);tr.mark(id);}
 ['t1','t2','t3','t4'].forEach(function(id){if(tr.seen(id))$('.xt li[data-id="'+id+'"]',root).classList.add('ok');});
 app.root.addEventListener('click',function(e){var el=e.target.closest('[data-t]');if(!el){return;}var t=el.dataset.t;if(/^(seg-|dd-period|opt-period|bar)/.test(t))return;e.stopPropagation();e.preventDefault();bubble(root,'Stay on the Reports page for these tasks. Use the controls above the chart.','warn');},true);
 var drillPending=null;
 app.root.addEventListener('click',function(e){var el=e.target.closest('[data-t="bar"]');if(el)drillPending=app.tallest()===el.dataset.v;},true);
 app.on('change',function(d){var r=app.S.report;if(r.group==='source')tick('t1','s8_t1','Grouped by lead source: compare which channels bring in the most value.');if(r.period==='quarter')tick('t2','s8_t2','Period set to this quarter: October to December.');if(r.filter==='won')tick('t3','s8_t3','Won deals only: the revenue that has already landed.');});
 app.on('drill',function(v){if(drillPending)tick('t4','s8_t4','Drill-down: the individual deals behind '+v+'.');else bubble(root,'That\'s not the tallest bar. Look for the highest one.','warn');});
}});
/* ===== S9 TEST ===== */
P.register({type:'test',hint:'Complete the four tasks. No hints.',resetOnReplay:true,render:function(root,s,stt){
 var h=host(root);
 var T=['Open <b>Ananya Iyer\'s</b> lead record','Update her lead status to reflect the email','Move the <b>Nova Retail</b> deal to the right stage','Add a deal note: <b>Budget approved</b>'];
 root.insertAdjacentHTML('beforeend',coach({tag:'Test',cls:'test',body:'<div class="mail">'+ic('mail',15)+'<div><small>From: Ananya Iyer, Nova Retail</small><p>"Hi Riya, great news: our budget is approved! Can we book a demo next week?"</p></div></div>'+
  '<ol class="tt">'+T.map(function(t,i){return '<li data-i="'+i+'"><span class="sn"><em>'+(i+1)+'</em>'+ic('check',13)+'</span><span class="ttx">'+t+'<span class="att"><i></i><i></i><i></i></span></span><b class="pts">–</b></li>';}).join('')+'</ol>'+
  '<div class="cbub"></div><div class="score"><span>'+ic('target',15)+'Score</span><b id="sc">0</b><small>/ 100</small></div>'}));
 var app=CRM(h,{view:'dashboard'});
 if(stt.done){app.frozen=true;var R=stt.data.results||[];$$('.tt li',root).forEach(function(li,i){var r=R[i];if(!r)return;li.classList.add(r.pts>0?'ok':'fail');$('.pts',li).textContent='+'+r.pts;});$('#sc',root).textContent=stt.data.score||0;bubble(root,'Test complete.','ok');return;}
 var total=0;
 function setCur(i){$$('.tt li',root).forEach(function(li,k){li.classList.toggle('cur',k===i);});}
 var steps=[
  {type:'click',t:'row-ananya',allow:['nav-leads'],auto:function(a){a.go('lead','ananya');}},
  {type:'choose',key:'status',val:'Qualified',auto:function(a){a.choose('status','Qualified');}},
  {type:'drag',card:'nova',col:'demo',allow:['nav-deals'],auto:function(a){a.go('deals');a.moveDeal('nova','demo');}},
  {type:'click',t:'btn-save-note',allow:['card-nova','f-note','btn-close-drawer'],valid:function(a){return /budget approved/i.test(a.S.form.note||'');},auto:function(a){if(a.S.view!=='deals')a.go('deals');a.S.drawer='nova';a.S.form.note='Budget approved, demo next week';a.render();a.saveNote();}}];
 SIM.guided(app,steps,{mode:'test',
  onEnter:function(i){setCur(i);},
  onWrong:function(i,n,left){var li=$('.tt li[data-i="'+i+'"]',root);var d=$$('.att i',li);for(var k=0;k<n&&k<3;k++)d[k].classList.add('x');bubble(root,left>0?'That\'s not right. '+left+' attempt'+(left>1?'s':'')+' left for this task.':'No attempts left. This task has been completed for you.','warn');},
  onStep:function(i,r){var li=$('.tt li[data-i="'+i+'"]',root);li.classList.add(r.pts>0?'ok':'fail');li.classList.remove('cur');$('.pts',li).textContent='+'+r.pts;total+=r.pts;$('#sc',root).textContent=total;if(r.pts>0)bubble(root,'Task '+(i+1)+' complete: +'+r.pts+' points.','ok');},
  onDone:function(res){stt.data.results=res;stt.data.score=total;P.state.s10=null;P.play('s9_end');P.allDone();}});
}});
/* ===== S10 RESULTS ===== */
P.register({type:'results',noIntro:true,cue:false,render:function(root,s,stt){
 var t=P.st(8).data,score=t.score||0,R=t.results||[],pass=score>=70;
 var SK=['Navigate to the right record','Qualify a lead','Move a deal through the pipeline','Record notes and activity'];
 var circ=2*Math.PI*54,off=circ*(1-score/100);
 root.innerHTML='<div class="res"><div class="ring"><svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="54" class="tr0"/><circle cx="64" cy="64" r="54" class="tr1" style="stroke-dasharray:'+circ+';stroke-dashoffset:'+circ+'"/></svg><div class="rv"><b id="rv">0</b><small>/ 100</small></div></div>'+
  '<h2>'+(pass?'You passed!':'Nearly there')+'</h2><p class="rs">'+(pass?'Pass mark 70. You\'re ready to use Pipelyra with real customers.':'Pass mark 70. Review the course, then retake the test.')+'</p>'+
  '<ul class="sk">'+SK.map(function(k,i){var r=R[i]||{pts:0};return '<li class="'+(r.pts>0?'ok':'no')+'"><span>'+ic(r.pts>0?'check':'x',13)+'</span>'+k+'<b>'+r.pts+'/25</b></li>';}).join('')+'</ul>'+
  '<div class="rb"><button class="cb2" id="retake">'+ic('reset',15)+'Retake test</button><button class="cb2 o" id="review">'+ic('book',15)+'Review course</button></div></div>'+
  '<div class="cert'+(pass?'':' lock')+'"><div class="cin"><span class="seal">'+ic('award',26)+'</span><small>Certificate of completion</small><h3>Pipelyra Sales Platform Essentials</h3><p>This certifies that</p><input id="nm10" placeholder="Type your name" maxlength="32" aria-label="Your name for the certificate" spellcheck="false" '+(pass?'':'disabled')+'><p>has completed the simulation and walkthrough course with a score of <b>'+score+'%</b>.</p><div class="sig"><span><i>Anika Rao</i><small>Anika Rao, Sales Enablement Coach</small></span><span><b>15 December 2026</b><small>Date</small></span></div></div>'+(pass?'':'<div class="lk">'+ic('lock',22)+'<b>Score 70 or more to unlock your certificate</b></div>')+'</div>'+P.avatar(pass?'thumbs':'think','av10');
 P.later(function(){var c=$('.tr1',root);c.style.transition='stroke-dashoffset 1.4s ease-out';c.style.strokeDashoffset=off;var n=0,e=$('#rv',root);var iv=setInterval(function(){n=Math.min(score,n+Math.max(1,Math.ceil(score/30)));e.textContent=n;if(n>=score)clearInterval(iv);},40);P.onLeave(function(){clearInterval(iv);});},250);
 $('#retake',root).onclick=function(){P.state.s9=null;P.state.s10=null;P.go(8);};
 $('#review',root).onclick=function(){P.openMenu();};
 P.complete();P.play(pass?'s10_pass':'s10_fail');
}});
P.start();
})();
