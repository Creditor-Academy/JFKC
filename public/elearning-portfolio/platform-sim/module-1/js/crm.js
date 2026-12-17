(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function money(v){return '$'+Math.round(v).toLocaleString('en-US');}
function kmoney(v){return v>=1e6?'$'+(v/1e6).toFixed(2)+'M':v>=1e3?'$'+Math.round(v/1e3)+'K':'$'+v;}
function ini(n){return n.split(' ').map(function(x){return x[0];}).join('').slice(0,2).toUpperCase();}
var HUES=['#6D4AFF','#0EA5E9','#18C29C','#F5A524','#FF6B57','#C81E5B','#2563EB','#8B5CF6'];
function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;return HUES[h%HUES.length];}
function av(n,cls){return '<span class="av '+(cls||'')+'" style="background:'+hue(n)+'">'+ini(n)+'</span>';}
var I={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 lead:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M19 3v4M17 5h4"/>',
 contact:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17a4 4 0 0 1 8 0"/>',
 deal:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
 act:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l2 2 4-4"/>',
 rep:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="M6 9l6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 meet:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 note:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',
 swap:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
 up:'<path d="M7 14l5-5 5 5"/>',down:'<path d="M7 10l5 5 5-5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 task:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
 flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>'
};
function ic(n,s){return '<svg class="ci" width="'+(s||16)+'" height="'+(s||16)+'" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||'')+'</svg>';}
var STAGES=[['qual','Qualification'],['demo','Demo'],['prop','Proposal'],['nego','Negotiation'],['won','Won']];
var STAGE_NAME={};STAGES.forEach(function(s){STAGE_NAME[s[0]]=s[1];});
var STATUS=['New','Contacted','Qualified','Unqualified'];
var SOURCES=['Website','Webinar','Trade show','Referral','Cold call','LinkedIn'];
function baseLeads(){return [
 {id:'ananya',first:'Ananya',last:'Iyer',company:'Nova Retail',title:'VP Operations',email:'ananya.iyer@novaretail.example',phone:'+1 415 555 0142',status:'Contacted',source:'Webinar',owner:'Riya Kapoor',created:'12 Dec'},
 {id:'marcus',first:'Marcus',last:'Bell',company:'Bluepeak Haulage',title:'Fleet Director',email:'m.bell@bluepeak.example',phone:'+1 312 555 0190',status:'New',source:'Referral',owner:'Dev Malhotra',created:'11 Dec'},
 {id:'sofia',first:'Sofia',last:'Laurent',company:'Sunridge Dairy',title:'Supply Chain Lead',email:'sofia@sunridgedairy.example',phone:'+1 503 555 0117',status:'Qualified',source:'Website',owner:'Riya Kapoor',created:'10 Dec'},
 {id:'kenji',first:'Kenji',last:'Watanabe',company:'Kestrel Couriers',title:'Operations Manager',email:'kenji.w@kestrel.example',phone:'+1 206 555 0163',status:'Contacted',source:'Trade show',owner:'Sara Lindqvist',created:'9 Dec'},
 {id:'leah',first:'Leah',last:'Okonkwo',company:'Orchard & Vine Grocers',title:'Head of Logistics',email:'leah@orchardvine.example',phone:'+1 617 555 0108',status:'New',source:'Webinar',owner:'Omar Haddad',created:'8 Dec'},
 {id:'daniel',first:'Daniel',last:'Price',company:'Metroline Movers',title:'Owner',email:'dan@metroline.example',phone:'+1 702 555 0175',status:'Unqualified',source:'Cold call',owner:'Dev Malhotra',created:'5 Dec'},
 {id:'hannah',first:'Hannah',last:'Weiss',company:'Tidewater Supplies',title:'Procurement Manager',email:'h.weiss@tidewater.example',phone:'+1 305 555 0131',status:'Qualified',source:'Referral',owner:'Riya Kapoor',created:'3 Dec'}];}
var ROHAN={id:'rohan',first:'Rohan',last:'Mehta',company:'Greenleaf Logistics',title:'Head of Operations',email:'rohan.mehta@greenleaf.example',phone:'+1 646 555 0129',status:'New',source:'Trade show',owner:'Riya Kapoor',created:'Today'};
function baseDeals(){return [
 {id:'nova',name:'POS fleet rollout',company:'Nova Retail',value:62000,stage:'qual',owner:'Riya Kapoor',days:4,hot:1},
 {id:'kes',name:'Route optimiser',company:'Kestrel Couriers',value:27500,stage:'qual',owner:'Sara Lindqvist',days:9},
 {id:'blue',name:'120-truck telematics',company:'Bluepeak Haulage',value:96500,stage:'demo',owner:'Dev Malhotra',days:6,hot:1},
 {id:'metro',name:'Dashcam bundle',company:'Metroline Movers',value:21000,stage:'demo',owner:'Dev Malhotra',days:12},
 {id:'sun',name:'Cold-chain sensors',company:'Sunridge Dairy',value:38000,stage:'prop',owner:'Riya Kapoor',days:3},
 {id:'tide',name:'Annual renewal',company:'Tidewater Supplies',value:44000,stage:'nego',owner:'Riya Kapoor',days:2},
 {id:'orch',name:'Pilot, 15 vans',company:'Orchard & Vine Grocers',value:15000,stage:'won',owner:'Omar Haddad',days:1}];}
/* report dataset */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
var REP=(function(){var r=rng(42),out=[],owners=['Riya Kapoor','Dev Malhotra','Sara Lindqvist','Omar Haddad'],src=[['Referral',1.7],['Webinar',1.3],['Website',1],['Trade show',.9],['LinkedIn',.6],['Cold call',.45]],co=['Atlas','Brightline','Cobalt','Driftwood','Evergreen','Foxglove','Granite','Horizon','Ironwood','Juniper','Keystone','Lakeside','Meridian','Northgate','Oakridge','Pinecrest','Quarry','Redwood','Silverline','Trailhead','Upland','Vantage','Westbrook','Yellowfin'],suf=['Logistics','Freight','Foods','Couriers','Movers','Supply','Transport','Distribution'];
 for(var i=0;i<170;i++){var s=src[Math.floor(r()*src.length)];var m=1+Math.min(11,Math.floor(12*Math.sqrt(r())));var stg=STAGES[Math.floor(r()*5)][0];var v=Math.round((5000+r()*42000)*s[1]/500)*500;
  out.push({id:'r'+i,company:co[i%co.length]+' '+suf[Math.floor(r()*suf.length)],source:s[0],owner:owners[Math.floor(r()*4)],month:m,stage:stg,value:v});}
 return out;})();
window.CRMDATA={REP:REP,STAGES:STAGES,money:money,kmoney:kmoney};

window.CRM=function(host,opts){
 opts=opts||{};
 var A={host:host,listeners:{},S:{view:opts.view||'dashboard',lead:opts.lead||null,leads:baseLeads(),deals:baseDeals(),form:{},acts:{},tasks:{},notes:{},report:{group:'stage',period:'year',filter:'all',drill:null},drawer:null,newIds:{}},canDrop:null};
 var S=A.S;if(opts.withRohan){S.leads.unshift(JSON.parse(JSON.stringify(ROHAN)));}
 if(opts.withGreen){S.deals.unshift({id:'green',name:'Fleet telematics',company:'Greenleaf Logistics',value:48000,stage:opts.withGreen,owner:'Riya Kapoor',days:0,hot:1});}
 S.acts.rohan=[{type:'note',title:'Met at FleetTech Expo, booth 14',sub:'Interested in telematics for about 40 vehicles',when:'Today, 9:10 AM'}];
 S.acts.ananya=[{type:'mail',title:'Email received: budget approved',sub:'"Our budget is approved. Can we book a demo next week?"',when:'Today, 8:42 AM'},{type:'meet',title:'Attended webinar: Smarter fleets 2027',sub:'Watched 52 of 60 minutes',when:'12 Dec'}];
 host.innerHTML='<div class="appframe" data-keys><div class="win"><i></i><i></i><i></i><div class="url">'+ic('lock',11)+'<span>app.pipelyra.example/</span><b class="path">dashboard</b></div></div>'+
  '<div class="crm"><nav class="side" data-zone="nav"><div class="plogo"><span class="pm"></span><b>Pipelyra</b></div>'+
  [['dashboard','home','Dashboard'],['leads','lead','Leads'],['contacts','contact','Contacts'],['deals','deal','Deals'],['activities','act','Activities'],['reports','rep','Reports']].map(function(n){return '<button class="nv" data-t="nav-'+n[0]+'" data-nav="'+n[0]+'">'+ic(n[1],17)+'<span>'+n[2]+'</span>'+(n[0]==='activities'?'<em>3</em>':'')+'</button>';}).join('')+
  '<div class="sfoot"><button class="nv" data-t="nav-settings">'+ic('gear',17)+'<span>Settings</span></button><div class="ws"><span class="wl">AF</span><span><b>Arcadia Fleet Tech</b><small>Sales workspace</small></span></div></div></nav>'+
  '<div class="mainc"><div class="tb"><div class="sbox" data-zone="search" data-t="search">'+ic('search',15)+'<span>Search leads, contacts, deals…</span><kbd>/</kbd></div><div class="sp"></div>'+
  '<button class="tbn" data-t="btn-quick">'+ic('plus',15)+'New</button><button class="bell" data-zone="notif" data-t="bell" aria-label="Notifications">'+ic('bell',18)+'<em>3</em></button><span class="me">'+av('Riya Kapoor')+'<span><b>Riya Kapoor</b><small>Account Executive</small></span></span></div>'+
  '<div class="view"></div></div></div><div class="ov"></div><div class="toast" role="status"></div></div>';
 var root=host.firstChild,view=root.querySelector('.view'),ov=root.querySelector('.ov'),toastEl=root.querySelector('.toast');A.root=root;A.view=view;A.ov=ov;
 A.on=function(ev,fn){(A.listeners[ev]=A.listeners[ev]||[]).push(fn);};
 function emit(ev,d){(A.listeners[ev]||[]).forEach(function(f){f(d);});}
 A.toast=function(msg){toastEl.innerHTML=ic('check',15)+esc(msg);toastEl.classList.remove('on');void toastEl.offsetWidth;toastEl.classList.add('on');clearTimeout(A._tt);A._tt=setTimeout(function(){toastEl.classList.remove('on');},2600);};
 function lead(id){return S.leads.filter(function(l){return l.id===id;})[0];}
 function deal(id){return S.deals.filter(function(d){return d.id===id;})[0];}
 A.lead=lead;A.deal=deal;
 function pill(s){return '<span class="pill st-'+s.toLowerCase().replace(/\s/g,'')+'">'+esc(s)+'</span>';}
 function dd(key,val,options,ph){return '<div class="dd" data-t="dd-'+key+'" data-dd="'+key+'"><span class="dv'+(val?'':' ph')+'">'+esc(val||ph||'Select…')+'</span>'+ic('chev',14)+'<div class="ddm">'+options.map(function(o){return '<div class="opt'+(o===val?' sel':'')+'" data-t="opt-'+key+'" data-v="'+esc(o)+'">'+esc(o)+(o===val?ic('check',13):'')+'</div>';}).join('')+'</div></div>';}
 A.dd=dd;
 function field(lbl,key,val,req,ph,cls){return '<label class="fld '+(cls||'')+'"><span>'+lbl+(req?' <i>*</i>':'')+'</span><input data-t="f-'+key+'" data-f="'+key+'" value="'+esc(val||'')+'" placeholder="'+esc(ph||'')+'" autocomplete="off" spellcheck="false"></label>';}
 /* ---------- views ---------- */
 var V={};
 V.dashboard=function(){var stg=[['Qualification',412000],['Demo',318500],['Proposal',276000],['Negotiation',164000],['Won',98500]],mx=412000;
  return '<div class="vh"><div><h3>Good morning, Riya</h3><small>Tuesday, 15 December 2026 · You have 3 tasks due today</small></div><span class="chip">'+ic('cal',13)+'This month'+ic('chev',12)+'</span></div>'+
  '<div class="kpis" data-zone="kpi">'+[['New leads','128','+12%',1,'lead'],['Open deals','46','+4%',1,'deal'],['Pipeline value','$1.24M','+8%',1,'rep'],['Win rate','31%','−2%',0,'flame']].map(function(k,i){return '<div class="kpi k'+i+'"><span class="kic">'+ic(k[4],15)+'</span><small>'+k[0]+'</small><b>'+k[1]+'</b><em class="'+(k[3]?'up':'dn')+'">'+ic(k[3]?'up':'down',12)+k[2]+' <span>vs last month</span></em></div>';}).join('')+'</div>'+
  '<div class="dgrid"><div class="card chart" data-zone="chart"><div class="ch"><b>Pipeline by stage</b><small>Open value · '+'$1.27M'+'</small></div><div class="bars">'+stg.map(function(s,i){return '<div class="br"><span class="bl">'+s[0]+'</span><span class="bt"><i style="width:'+Math.round(s[1]/mx*100)+'%;--d:'+i+'"></i></span><b>'+kmoney(s[1])+'</b></div>';}).join('')+'</div><div class="spark"><svg viewBox="0 0 400 46" preserveAspectRatio="none"><path d="M0 38 L40 34 L80 36 L120 28 L160 30 L200 22 L240 24 L280 16 L320 18 L360 9 L400 6" fill="none" stroke="#3D5AFE" stroke-width="2.2"/><path d="M0 38 L40 34 L80 36 L120 28 L160 30 L200 22 L240 24 L280 16 L320 18 L360 9 L400 6 L400 46 L0 46z" fill="rgba(61,90,254,.1)"/></svg><small>Pipeline trend, last 12 weeks</small></div></div>'+
  '<div class="dcol"><div class="card tasks"><div class="ch"><b>Today\'s tasks</b><small>3 due</small></div>'+[['phone','Call Kenji Watanabe','Kestrel Couriers · 11:00 AM'],['mail','Send proposal','Sunridge Dairy · 2:00 PM'],['meet','Demo prep','Bluepeak Haulage · 4:30 PM']].map(function(t){return '<div class="ti"><span class="tic">'+ic(t[0],13)+'</span><span><b>'+t[1]+'</b><small>'+t[2]+'</small></span></div>';}).join('')+'</div>'+
  '<div class="card feed"><div class="ch"><b>Recent activity</b></div>'+[['Hannah Weiss','moved Tidewater to Negotiation','12m'],['Omar Haddad','won the Orchard & Vine pilot','1h']].map(function(f){return '<div class="fi">'+av(f[0],'sm')+'<span><b>'+f[0]+'</b> '+f[1]+'</span><small>'+f[2]+'</small></div>';}).join('')+'</div></div></div>';};
 V.leads=function(){return '<div class="vh"><div><h3>Leads</h3><small>'+(121+S.leads.length)+' leads · '+S.leads.filter(function(l){return l.status==='New';}).length+' new this week</small></div><button class="pbtn" data-t="btn-newlead">'+ic('plus',15)+'New lead</button></div>'+
  '<div class="tbar"><div class="tsearch">'+ic('search',14)+'<span>Search leads</span></div><span class="chip">'+ic('filter',12)+'Status: All'+ic('chev',12)+'</span><span class="chip">Source: All'+ic('chev',12)+'</span><span class="chip">Owner: Anyone'+ic('chev',12)+'</span><span class="sp"></span><small class="mut">Sorted by: Created</small></div>'+
  '<div class="tbl"><div class="tr th"><span>Name</span><span>Company</span><span>Status</span><span>Source</span><span>Owner</span><span>Created</span></div>'+
  S.leads.map(function(l){return '<div class="tr'+(S.newIds[l.id]?' fresh':'')+'" data-t="row-'+l.id+'">'+'<span class="nm">'+av(l.first+' '+l.last,'sm')+'<b>'+esc(l.first+' '+l.last)+'</b></span><span>'+esc(l.company)+'</span><span>'+pill(l.status)+'</span><span>'+esc(l.source)+'</span><span class="ow">'+av(l.owner,'xs')+esc(l.owner.split(' ')[0])+'</span><span class="mut">'+esc(l.created)+'</span></div>';}).join('')+'</div>';};
 V.lead=function(){var l=lead(S.lead)||S.leads[0],acts=S.acts[l.id]||[],tasks=S.tasks[l.id]||[];
  return '<div class="crumb"><span data-t="crumb-leads">Leads</span> / <b>'+esc(l.first+' '+l.last)+'</b></div>'+
  '<div class="lhead card">'+av(l.first+' '+l.last,'lg')+'<div class="lt"><h3>'+esc(l.first+' '+l.last)+'</h3><small>'+esc(l.title)+' · '+esc(l.company)+'</small></div><div class="lst"><small>Status</small>'+dd('status',l.status,STATUS)+'</div><span class="sp"></span><button class="sbtn" data-t="btn-log">'+ic('phone',14)+'Log activity</button><button class="pbtn" data-t="btn-convert">'+ic('swap',14)+'Convert to deal</button></div>'+
  '<div class="lgrid"><div class="card det"><div class="ch"><b>Details</b></div>'+[['mail','Email',l.email],['phone','Phone',l.phone],['flame','Source',l.source],['lead','Owner',l.owner],['cal','Created',l.created]].map(function(d){return '<div class="dr">'+ic(d[0],13)+'<small>'+d[1]+'</small><span>'+esc(d[2])+'</span></div>';}).join('')+'</div>'+
  '<div class="card tl"><div class="ch"><b>Timeline</b><span class="tabs"><i class="on">All</i><i>Calls</i><i>Emails</i><i>Notes</i></span></div><div class="tli">'+acts.map(function(a,i){return '<div class="te'+(a.fresh?' fresh':'')+'"><span class="tdot t-'+a.type+'">'+ic(a.type==='call'?'phone':a.type==='mail'?'mail':a.type==='meet'?'meet':'note',12)+'</span><span><b>'+esc(a.title)+'</b><small>'+esc(a.sub)+'</small></span><em>'+esc(a.when)+'</em></div>';}).join('')+'</div>'+
  '<div class="up"><b>Upcoming tasks</b>'+(tasks.length?tasks.map(function(t){return '<div class="tk'+(t.fresh?' fresh':'')+'">'+ic('task',14)+'<span>'+esc(t.title)+'</span><em class="pr-'+t.pr.toLowerCase()+'">'+esc(t.pr)+'</em><small>'+esc(t.due)+'</small></div>';}).join(''):'<small class="mut">No upcoming tasks</small>')+'</div></div></div>';};
 V.deals=function(){var tot=S.deals.filter(function(d){return d.stage!=='won';}).reduce(function(a,d){return a+d.value;},0);
  return '<div class="vh"><div><h3>Deals pipeline</h3><small>'+S.deals.length+' deals · '+money(tot)+' open</small></div><span class="chip">'+ic('filter',12)+'My team'+ic('chev',12)+'</span></div><div class="board">'+
  STAGES.map(function(s){var ds=S.deals.filter(function(d){return d.stage===s[0];}),t=ds.reduce(function(a,d){return a+d.value;},0);return '<div class="col c-'+s[0]+'" data-col="'+s[0]+'" data-t="col-'+s[0]+'"><div class="colh"><b>'+s[1]+'</b><em>'+ds.length+'</em><small>'+kmoney(t)+'</small></div><div class="cards">'+
   ds.map(function(d){return '<div class="kcard'+(d.hot?' hot':'')+(S.newIds[d.id]?' fresh':'')+'" data-t="card-'+d.id+'" data-card="'+d.id+'"><b>'+esc(d.company)+'</b><small>'+esc(d.name)+'</small><div class="kf"><span>'+money(d.value)+'</span>'+av(d.owner,'xs')+'</div></div>';}).join('')+'</div></div>';}).join('')+'</div>'+(S.drawer?drawer():'');};
 function drawer(){var d=deal(S.drawer),notes=S.notes[d.id]||[];return '<div class="drw"><div class="dh"><div><small>Deal</small><h4>'+esc(d.company)+'</h4><span>'+esc(d.name)+'</span></div><button class="xb" data-t="btn-close-drawer" aria-label="Close">'+ic('x',16)+'</button></div>'+
  '<div class="dm"><div><small>Value</small><b>'+money(d.value)+'</b></div><div><small>Stage</small><span class="pill stg">'+STAGE_NAME[d.stage]+'</span></div><div><small>Owner</small><span>'+esc(d.owner)+'</span></div></div>'+
  '<div class="nt"><b>Notes</b><textarea data-t="f-note" data-f="note" placeholder="Add a note…" spellcheck="false">'+esc(S.form.note||'')+'</textarea><button class="pbtn sm" data-t="btn-save-note">Save note</button>'+notes.map(function(n){return '<div class="nn'+(n.fresh?' fresh':'')+'">'+ic('note',13)+'<span>'+esc(n.text)+'<small>Riya Kapoor · just now</small></span></div>';}).join('')+'<div class="nn old">'+ic('mail',13)+'<span>Discovery call completed<small>Riya Kapoor · 10 Dec</small></span></div></div></div>';}
 V.contacts=function(){return '<div class="vh"><div><h3>Contacts</h3><small>412 contacts</small></div></div><div class="tbl"><div class="tr th c4"><span>Name</span><span>Company</span><span>Email</span><span>Phone</span></div>'+S.leads.map(function(l){return '<div class="tr c4"><span class="nm">'+av(l.first+' '+l.last,'sm')+'<b>'+esc(l.first+' '+l.last)+'</b></span><span>'+esc(l.company)+'</span><span class="mut">'+esc(l.email)+'</span><span class="mut">'+esc(l.phone)+'</span></div>';}).join('')+'</div>';};
 V.activities=function(){return '<div class="vh"><div><h3>Activities</h3><small>3 due today</small></div></div><div class="card tasks big">'+[['phone','Call Kenji Watanabe','Kestrel Couriers · Today 11:00 AM'],['mail','Send proposal','Sunridge Dairy · Today 2:00 PM'],['meet','Demo prep','Bluepeak Haulage · Today 4:30 PM'],['phone','Renewal check-in','Tidewater Supplies · Thu 17 Dec']].map(function(t){return '<div class="ti"><span class="tic">'+ic(t[0],13)+'</span><span><b>'+t[1]+'</b><small>'+t[2]+'</small></span></div>';}).join('')+'</div>';};
 /* reports */
 A.reportData=function(){var r=S.report,m={year:[1,12],quarter:[10,12],month:[12,12]}[r.period];var rows=REP.filter(function(d){return d.month>=m[0]&&d.month<=m[1]&&(r.filter==='all'||(r.filter==='won'?d.stage==='won':d.stage!=='won'));});
  var keys=r.group==='stage'?STAGES.map(function(s){return s[1];}):r.group==='source'?SOURCES:['Riya Kapoor','Dev Malhotra','Sara Lindqvist','Omar Haddad'];
  var g=keys.map(function(k){var rs=rows.filter(function(d){return (r.group==='stage'?STAGE_NAME[d.stage]:d[r.group])===k;});return {k:k,v:rs.reduce(function(a,d){return a+d.value;},0),n:rs.length,rows:rs};});
  if(r.filter==='won'&&r.group==='stage')g=g.filter(function(x){return x.k==='Won';});if(r.filter==='open'&&r.group==='stage')g=g.filter(function(x){return x.k!=='Won';});
  return {groups:g,rows:rows,total:rows.reduce(function(a,d){return a+d.value;},0)};};
 A.tallest=function(){var g=A.reportData().groups,b=null;g.forEach(function(x){if(!b||x.v>b.v)b=x;});return b&&b.k;};
 V.reports=function(){var r=S.report,D=A.reportData(),mx=Math.max.apply(null,D.groups.map(function(x){return x.v;}).concat([1])),W=430,H=200,bw=Math.min(54,(W-20)/D.groups.length-16);
  function seg(key,val,opts){return '<div class="seg">'+opts.map(function(o){return '<button data-t="seg-'+key+'" data-v="'+o[0]+'" class="'+(o[0]===val?'on':'')+'">'+o[1]+'</button>';}).join('')+'</div>';}
  var bars=D.groups.map(function(x,i){var h=Math.max(2,Math.round(x.v/mx*H)),step=(W-20)/D.groups.length,cx=10+step*i+step/2;return '<g class="bar'+(r.drill===x.k?' on':'')+'" data-t="bar" data-v="'+esc(x.k)+'"><rect class="hit" x="'+(cx-step/2+2)+'" y="0" width="'+(step-4)+'" height="'+(H+34)+'" fill="transparent"/><rect class="b" x="'+(cx-bw/2)+'" y="'+(H-h)+'" width="'+bw+'" height="'+h+'" rx="6"/><text class="rbv" x="'+cx+'" y="'+(H-h-6)+'">'+kmoney(x.v)+'</text><text class="rbk" x="'+cx+'" y="'+(H+16)+'">'+esc(x.k.replace(' Kapoor','').replace(' Malhotra','').replace(' Lindqvist','').replace(' Haddad',''))+'</text><text class="rbn" x="'+cx+'" y="'+(H+29)+'">'+x.n+(x.n===1?' deal':' deals')+'</text></g>';}).join('');
  var dr=r.drill&&D.groups.filter(function(x){return x.k===r.drill;})[0];
  return '<div class="vh"><div><h3>Reports</h3><small>Pipeline analysis · Arcadia Fleet Tech sales team</small></div><span class="chip">'+ic('rep',12)+'Saved: Pipeline analysis</span></div>'+
  '<div class="rctl"><div class="rc"><small>Group by</small>'+seg('group',r.group,[['stage','Stage'],['source','Lead source'],['owner','Owner']])+'</div><div class="rc"><small>Period</small>'+dd('period',{year:'This year',quarter:'This quarter',month:'This month'}[r.period],['This month','This quarter','This year'])+'</div><div class="rc"><small>Deals</small>'+seg('filter',r.filter,[['all','All'],['open','Open'],['won','Won']])+'</div></div>'+
  '<div class="rgrid"><div class="card rch"><div class="ch"><b>Deal value by '+{stage:'stage',source:'lead source',owner:'owner'}[r.group]+'</b><small>Select a bar to drill down</small></div><svg class="rsvg" viewBox="0 0 '+W+' '+(H+54)+'" width="'+W+'" height="'+(H+54)+'"><g transform="translate(0,18)"><line x1="0" x2="'+W+'" y1="'+H+'" y2="'+H+'" class="ax"/>'+bars+'</g></svg></div>'+
  '<div class="rside"><div class="card rk"><small>Total value</small><b>'+kmoney(D.total)+'</b></div><div class="card rk"><small>Deals</small><b>'+D.rows.length+'</b></div><div class="card rk"><small>Average deal</small><b>'+kmoney(D.rows.length?D.total/D.rows.length:0)+'</b></div>'+
  (dr?'<div class="card drill"><div class="ch"><b>'+esc(dr.k)+'</b><small>'+dr.n+' deals</small></div>'+dr.rows.slice().sort(function(a,b){return b.value-a.value;}).slice(0,4).map(function(d){return '<div class="dl"><span>'+esc(d.company)+'</span><b>'+kmoney(d.value)+'</b></div>';}).join('')+'</div>':'<div class="card drill ph">'+ic('filter',16)+'<small>Select a bar to see the deals behind it</small></div>')+'</div></div>';};
 /* ---------- modals ---------- */
 var M={};
 M.newlead=function(){var f=S.form;return '<div class="modal ml"><div class="mh"><b>New lead</b><button class="xb" data-t="btn-cancel" aria-label="Close">'+ic('x',16)+'</button></div><div class="mb g2">'+
  field('First name','first',f.first,1)+field('Last name','last',f.last,1)+field('Company','company',f.company,1)+field('Job title','title',f.title,0)+field('Email','email',f.email,1,'',' w2')+field('Phone','phone',f.phone,0)+
  '<label class="fld"><span>Lead source <i>*</i></span>'+dd('source',f.source,SOURCES,'Select a source')+'</label><label class="fld"><span>Status</span>'+dd('lstatus',f.lstatus||'New',STATUS)+'</label><label class="fld"><span>Owner</span><div class="ro">'+av('Riya Kapoor','xs')+'Riya Kapoor (you)</div></label></div>'+
  '<div class="mf"><small class="mut"><i>*</i> Required</small><span class="sp"></span><button class="sbtn" data-t="btn-cancel">Cancel</button><button class="pbtn" data-t="btn-save-lead">'+ic('check',14)+'Save lead</button></div></div>';};
 M.convert=function(){var l=lead(S.lead),f=S.form;return '<div class="modal mc"><div class="mh"><b>Convert lead to deal</b><button class="xb" data-t="btn-cancel" aria-label="Close">'+ic('x',16)+'</button></div><div class="mb g2">'+
  '<div class="cvh w2">'+av(l.first+' '+l.last)+'<span><b>'+esc(l.first+' '+l.last)+'</b><small>'+esc(l.company)+' · lead becomes a contact and a deal</small></span></div>'+
  field('Deal name','dname',f.dname||(l.company+' – Fleet telematics'),1,'',' w2')+field('Deal value (USD)','value',f.value,1,'0')+'<label class="fld"><span>Stage</span>'+dd('stage',f.stage||'Qualification',STAGES.map(function(s){return s[1];}))+'</label>'+
  '<label class="fld"><span>Expected close</span><div class="ro">'+ic('cal',13)+'29 January 2027</div></label><label class="fld"><span>Create contact</span><div class="ro ok">'+ic('check',13)+'Yes, '+esc(l.first+' '+l.last)+'</div></label></div>'+
  '<div class="mf"><span class="sp"></span><button class="sbtn" data-t="btn-cancel">Cancel</button><button class="pbtn" data-t="btn-create-deal">'+ic('swap',14)+'Create deal</button></div></div>';};
 M.log=function(){var l=lead(S.lead),f=S.form;var type=f.type||'';return '<div class="modal mg"><div class="mh"><b>Log activity · '+esc(l.first+' '+l.last)+'</b><button class="xb" data-t="btn-cancel" aria-label="Close">'+ic('x',16)+'</button></div><div class="mb">'+
  '<div class="seg big">'+[['Call','phone'],['Email','mail'],['Meeting','meet']].map(function(o){return '<button data-t="seg-type" data-v="'+o[0]+'" class="'+(type===o[0]?'on':'')+'">'+ic(o[1],14)+o[0]+'</button>';}).join('')+'</div>'+
  '<div class="g2"><label class="fld"><span>Outcome</span>'+dd('outcome',f.outcome,['Connected: interested','Connected: not now','Left voicemail','No answer'],'Select an outcome')+'</label><label class="fld"><span>Duration</span><div class="ro">'+ic('phone',13)+'12 min</div></label>'+
  '<label class="fld w2"><span>Call notes</span><textarea data-t="f-notes" data-f="notes" rows="2" placeholder="What did you discuss?" spellcheck="false">'+esc(f.notes||'')+'</textarea></label></div>'+
  '<div class="tgrow" data-t="tg-follow"><span class="tg'+(f.follow?' on':'')+'"><i></i></span><b>Create a follow-up task</b></div>'+
  (f.follow?'<div class="g3 fup"><label class="fld"><span>Task</span><div class="ro">'+ic('task',13)+'Send pricing proposal</div></label><label class="fld"><span>Due date</span><div class="dd cal" data-t="dd-due" data-dd="due"><span class="dv'+(f.due?'':' ph')+'">'+esc(f.due?f.dueLabel:'Pick a date')+'</span>'+ic('cal',14)+'<div class="ddm calm">'+calendar(f.due)+'</div></div></label><label class="fld"><span>Priority</span>'+dd('priority',f.priority,['Low','Medium','High'],'Select')+'</label></div>':'')+
  '</div><div class="mf"><span class="sp"></span><button class="sbtn" data-t="btn-cancel">Cancel</button><button class="pbtn" data-t="btn-save-act">'+ic('check',14)+'Save activity</button></div></div>';};
 function calendar(sel){var h='<div class="calh"><b>December 2026</b></div><div class="calg">'+['Mo','Tu','We','Th','Fr','Sa','Su'].map(function(d){return '<i>'+d+'</i>';}).join('')+'<i></i>';
  for(var d=1;d<=31;d++){var v='2026-12-'+(d<10?'0':'')+d,dow=(d+0)%7;h+='<span class="day'+(d<15?' past':'')+(d===15?' today':'')+(v===sel?' sel':'')+((d%7===5||d%7===6)?' we':'')+'" data-t="opt-due" data-v="'+v+'">'+d+'</span>';}
  return h+'</div>';}
 A.go=function(v,arg){S.view=v;if(arg)S.lead=arg;if(v!=='deals')S.drawer=null;render();emit('view',v);};
 function render(){view.innerHTML=V[S.view]();view.className='view v-'+S.view;root.querySelector('.path').textContent=S.view==='lead'?'leads/'+S.lead:S.view;
  root.querySelectorAll('.nv').forEach(function(n){n.classList.toggle('on',n.dataset.nav===(S.view==='lead'?'leads':S.view));});}
 A.render=render;
 A.modal=function(name){S.modalName=name;if(!name){ov.innerHTML='';ov.classList.remove('on');return;}ov.innerHTML=M[name]();ov.classList.add('on');};
 A.closeModal=function(){A.modal(null);};
 function closeDDs(except){root.querySelectorAll('.dd.open').forEach(function(d){if(d!==except)d.classList.remove('open');});}
 A.closeDDs=closeDDs;
 A.setField=function(k,v){S.form[k]=v;};
 /* actions */
 A.act=function(t,el){var v=el&&el.dataset.v;
  if(t.indexOf('nav-')===0){var n=t.slice(4);if(V[n])A.go(n);return;}
  if(t.indexOf('row-')===0){A.go('lead',t.slice(4));return;}
  if(t==='crumb-leads'){A.go('leads');return;}
  if(t==='btn-newlead'){S.form={};A.modal('newlead');return;}
  if(t==='btn-cancel'){A.closeModal();return;}
  if(t==='btn-save-lead'){A.saveLead();return;}
  if(t==='btn-convert'){S.form={};A.modal('convert');return;}
  if(t==='btn-create-deal'){A.createDeal();return;}
  if(t==='btn-log'){S.form={};A.modal('log');return;}
  if(t==='btn-save-act'){A.saveAct();return;}
  if(t==='tg-follow'){S.form.follow=!S.form.follow;A.modal('log');return;}
  if(t.indexOf('card-')===0){S.drawer=t.slice(5);S.form.note='';render();return;}
  if(t==='btn-close-drawer'){S.drawer=null;render();return;}
  if(t==='btn-save-note'){A.saveNote();return;}
  if(t.indexOf('dd-')===0){var was=el.classList.contains('open');closeDDs(el);el.classList.toggle('open',!was);return;}
  if(t.indexOf('opt-')===0){var key=t.slice(4);A.choose(key,v);return;}
  if(t.indexOf('seg-')===0){var k=t.slice(4);if(k==='type'){S.form.type=v;A.modal('log');}else{S.report[k]=v;S.report.drill=null;render();}emit('change',{key:k,v:v});return;}
  if(t==='bar'){S.report.drill=v;render();emit('drill',v);return;}
 };
 A.choose=function(key,v){closeDDs();
  if(key==='status'){lead(S.lead).status=v;render();A.toast('Status updated to '+v);}
  else if(key==='period'){S.report.period={'This year':'year','This quarter':'quarter','This month':'month'}[v];S.report.drill=null;render();}
  else if(key==='due'){var d=+v.slice(8);S.form.due=v;S.form.dueLabel=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(d+0)%7]+' '+d+' Dec 2026';A.modal('log');}
  else{S.form[key]=v;A.modal(S.modalName);}
  emit('change',{key:key,v:v});};
 A.saveLead=function(){var f=S.form,id=(f.first||'new').toLowerCase();S.leads.unshift({id:id,first:f.first,last:f.last,company:f.company,title:f.title||'—',email:f.email,phone:f.phone||'—',status:f.lstatus||'New',source:f.source||'Website',owner:'Riya Kapoor',created:'Today'});S.newIds[id]=1;A.closeModal();A.go('leads');A.toast('Lead created: '+f.first+' '+f.last);emit('saved',id);};
 A.createDeal=function(){var l=lead(S.lead),f=S.form,val=parseInt(String(f.value||'0').replace(/[^0-9]/g,''),10)||0;S.deals.unshift({id:'green',name:'Fleet telematics',company:l.company,value:val,stage:'qual',owner:'Riya Kapoor',days:0,hot:1});S.newIds.green=1;l.status='Qualified';A.closeModal();A.go('deals');A.toast('Deal created in Qualification');};
 A.saveAct=function(){var l=lead(S.lead),f=S.form;(S.acts[l.id]=S.acts[l.id]||[]).unshift({type:'call',title:'Call: '+(f.outcome||'logged'),sub:f.notes||'',when:'Just now',fresh:1});
  if(f.follow){(S.tasks[l.id]=S.tasks[l.id]||[]).unshift({title:'Send pricing proposal',due:f.dueLabel||'',pr:f.priority||'Medium',fresh:1});}A.closeModal();render();A.toast('Call logged'+(f.follow?' and follow-up scheduled':''));};
 A.saveNote=function(){var d=deal(S.drawer),t=(S.form.note||'').trim();if(!t)return;(S.notes[d.id]=S.notes[d.id]||[]).unshift({text:t,fresh:1});S.form.note='';render();A.toast('Note saved');};
 A.moveDeal=function(id,col){var d=deal(id);if(!d)return;d.stage=col;S.newIds={};S.newIds[id]=1;render();A.toast(d.company+' moved to '+STAGE_NAME[col]);};
 root.addEventListener('click',function(e){if(A.frozen)return;var el=e.target.closest('[data-t]');if(!el||!root.contains(el)){closeDDs();return;}var t=el.dataset.t;
  if(t.indexOf('f-')===0)return;if(t.indexOf('dd-')!==0&&t.indexOf('opt-')!==0)closeDDs();A.act(t,el);emit('click',t);});
 root.addEventListener('input',function(e){var f=e.target.dataset&&e.target.dataset.f;if(f){S.form[f]=e.target.value;emit('input',{key:f,v:e.target.value,el:e.target});}});
 /* drag and drop on kanban (pointer events, works with mouse and touch) */
 var drag=null;
 root.addEventListener('pointerdown',function(e){var c=e.target.closest('.kcard');if(!c||A.frozen||A.noDrag)return;var r=c.getBoundingClientRect();drag={id:c.dataset.card,el:c,x0:e.clientX,y0:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,on:false};});
 window.addEventListener('pointermove',function(e){if(!drag)return;var sc=window.P?P.scale:1;if(!drag.on){if(Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)<6)return;drag.on=true;drag.ghost=drag.el.cloneNode(true);drag.ghost.classList.add('ghost');drag.el.classList.add('lifting');root.appendChild(drag.ghost);}
  var fr=root.getBoundingClientRect();drag.ghost.style.left=((e.clientX-fr.left-drag.dx)/sc)+'px';drag.ghost.style.top=((e.clientY-fr.top-drag.dy)/sc)+'px';
  var col=colAt(e.clientX,e.clientY);root.querySelectorAll('.col').forEach(function(c){c.classList.toggle('over',c===col);});});
 function colAt(x,y){var cols=root.querySelectorAll('.col'),hit=null;cols.forEach(function(c){var r=c.getBoundingClientRect();if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)hit=c;});return hit;}
 window.addEventListener('pointerup',function(e){if(!drag)return;var d=drag;drag=null;if(!d.on)return;A.justDragged=Date.now();var col=colAt(e.clientX,e.clientY);if(d.ghost)d.ghost.remove();d.el.classList.remove('lifting');root.querySelectorAll('.col.over').forEach(function(c){c.classList.remove('over');});
  if(!col)return;var to=col.dataset.col;var dl=deal(d.id);if(dl.stage===to)return;var ok=A.canDrop?A.canDrop(d.id,to):true;if(ok)A.moveDeal(d.id,to);else{d.el.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:260});}emit('drop',{id:d.id,col:to,ok:ok});});
 root.addEventListener('click',function(e){if(A.justDragged&&Date.now()-A.justDragged<80){e.stopPropagation();e.preventDefault();}},true);
 render();
 return A;
};
window.CRM.ic=ic;window.CRM.av=av;
})();
