(function(){
'use strict';
var P=window.P,C=P.C,ic=P.icon;
function h(el,html){el.innerHTML=html;return el;}
function q(r,s){return r.querySelector(s);} function qa(r,s){return Array.prototype.slice.call(r.querySelectorAll(s));}
function hdr(eb,title,lead,delay){return '<div class="in" style="animation-delay:'+(delay||0)+'s"><div class="eyebrow">'+eb+'</div><h2 class="h1">'+title+'</h2>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>';}

// 1 Title
P.register({type:'info',hint:'Select Start course to begin',render:function(r,s){
  h(r,'<div class="t-bg" role="img" aria-label="Illustrated modern bank branch lobby"></div><div class="t-ov"></div>'+
  '<div class="t-ring"></div><div class="t-ring2"></div>'+
  P.avatar('wave','inR','right:120px;height:560px;animation-delay:.5s')+
  '<div class="t-name pop" style="animation-delay:1.4s"><b>Hi, I\'m Aisha!</b>Your guide for this course</div>'+
  '<div class="t-copy"><div class="badges in" style="animation-delay:.2s"><span class="lvl">Level 1</span><span class="chip">Banking Academy</span><span class="chip">Retail Banking</span></div>'+
  '<h1 class="in" style="animation-delay:.35s">Customer Service <em>Excellence</em> in Retail Banking</h1>'+
  '<p class="in" style="animation-delay:.55s">Create trusted, memorable moments at every customer touchpoint, from the branch counter to the mobile app.</p>'+
  '<div class="meta in" style="animation-delay:.7s"><span>'+ic('clock',20)+'10 minutes</span><span>'+ic('layers',20)+'10 slides</span><span>'+ic('target',20)+'Interactive</span></div>'+
  '<button class="btn-cta in" id="start" style="animation-delay:.9s">Start course '+ic('spark',20)+'</button></div>');
  q(r,'#start').onclick=function(){P.go(1);};
  P.complete();
}});

// 2 Guide + objectives
P.register({type:'info',render:function(r,s){
  var objs=s.objectives.map(function(o,k){var icn=['target','check','layers','shield'][k];return '<div class="obj" style="animation:slideX .7s cubic-bezier(.2,.8,.2,1) '+(.5+k*.15)+'s backwards"><div class="num">'+ic(icn,24)+'</div><p>'+o+'</p></div>';}).join('');
  h(r,'<div class="g-dots"></div><div class="g-circle pop"></div>'+P.avatar('wave','inL','left:92px;height:520px;animation-delay:.2s')+
  '<div class="g-card in" style="animation-delay:.9s"><b>Aisha Rao</b><span>Senior Relationship Manager, Novabay Bank</span></div>'+
  '<div class="g-right">'+hdr('Meet your guide','What you\'ll learn','',.3)+'<div class="objs">'+objs+'</div></div>');
  var av=q(r,'.avatar');P.later(function(){P.pose(av,'explain');},3500);
  var clip=C.clips.s2_intro,d=P.dur('s2_intro');
  qa(r,'.obj').forEach(function(el,k){var pos=clip.indexOf(s.objectives[k].slice(0,30));P.later(function(){el.classList.add('show');},P.demo?1500+k*1100:Math.max(600+k*250,pos/clip.length*d-300));});
  P.complete();
}});

// 3 Journey hotspots
P.register({hint:'Explore all five touchpoints to unlock Next',render:function(r,s,stt){
  var icons={branch:'bank',atm:'atm',online:'laptop',mobile:'phone',contact:'headset'};
  var short={branch:'Branch',atm:'ATM',online:'Online banking',mobile:'Mobile app',contact:'Contact centre'};
  var ids=s.items.map(function(i){return i.id;});
  h(r,hdr('Touchpoints','The customer journey','Select each glowing point to explore what great service looks like there.')+
   '<div class="j-map in" style="animation-delay:.2s"><img src="assets/img/journey.webp" alt="Illustrated map of a customer journey connecting a bank branch, an ATM, online banking on a laptop, a mobile app and a contact centre">'+
   s.items.map(function(it,k){return '<button class="hs pop" style="left:'+it.x+'%;top:'+it.y+'%;animation-delay:'+(.6+k*.15)+'s" data-id="'+it.id+'" aria-label="Touchpoint '+(k+1)+': '+it.label+'"><span class="n">'+(k+1)+'</span><span class="lab">'+short[it.id]+'</span></button>';}).join('')+'</div>'+
   '<div class="j-panel inR" style="animation-delay:.35s" aria-live="polite"><div class="pc j-empty"><div class="pi">'+ic('target',30)+'</div><h3>Five touchpoints, one experience</h3><p>Select a numbered point on the map to begin.</p>'+P.avatar('think','', '')+'</div>'+
   '<div class="j-prog"><span class="ct">0 of 5 explored</span><div class="bar"><i></i></div></div></div>');
  var tr=P.track(ids,function(n,t){q(r,'.ct').textContent=n+' of '+t+' explored';q(r,'.bar i').style.width=(n/t*100)+'%';});
  qa(r,'.hs').forEach(function(b){var id=b.dataset.id;if(tr.seen(id)){b.classList.add('visited');b.querySelector('.n').textContent='✓';}
    b.onclick=function(){var it=s.items.filter(function(x){return x.id===id;})[0];
      qa(r,'.hs').forEach(function(x){x.classList.remove('active');});b.classList.add('active','visited');b.querySelector('.n').textContent='✓';
      h(q(r,'.pc'),'<div class="swap"><div class="pi">'+ic(icons[id],30)+'</div><h3>'+it.label+'</h3><p>'+it.text+'</p></div>');q(r,'.pc').className='pc';
      P.play('s3_'+id);tr.mark(id);};});
  tr.mark('__none');
}});

// 4 CARE flip cards
P.register({hint:'Flip all four cards to unlock Next',render:function(r,s){
  var ids=s.items.map(function(i){return i.id;});
  h(r,hdr('Service model','The four CARE habits','Select each card to flip it and discover the habit behind great service.')+
   '<div class="cards">'+s.items.map(function(it,k){return '<button class="fc in" style="animation-delay:'+(.3+k*.15)+'s" data-id="'+it.id+'" aria-pressed="false" aria-label="'+it.word+' card. Select to flip."><div class="inner">'+
   '<div class="face front"><div class="big">'+it.letter+'</div><div class="lt">'+it.letter+' &middot; HABIT '+(k+1)+'</div><div class="ic">'+ic(it.icon,34)+'</div><div class="wd">'+it.word+'</div><div class="tap">'+ic('spark',16)+'Select to flip</div></div>'+
   '<div class="face back"><span class="lt">'+it.letter+'</span><h3>'+it.word+'</h3><p>'+it.text+'</p></div></div><span class="vtick">✓</span></button>';}).join('')+'</div>'+
   P.avatar('explain','inR','right:6px;height:480px;animation-delay:.4s'));
  var av=q(r,'.avatar');
  var tr=P.track(ids,function(n,t){if(n===t)P.pose(av,'thumbs');});
  qa(r,'.fc').forEach(function(b){var id=b.dataset.id,it=s.items.filter(function(x){return x.id===id;})[0];
    if(tr.seen(id)){b.classList.add('visited');}
    b.onclick=function(){var f=!b.classList.contains('flipped');b.classList.toggle('flipped',f);b.setAttribute('aria-pressed',f);
      b.setAttribute('aria-label',f?(it.word+': '+it.text):(it.word+' card. Select to flip.'));
      if(f){b.classList.add('visited');P.play('s4_'+id);tr.mark(id);} };});
  if(tr.count()===ids.length)P.pose(av,'thumbs');
}});

// 5 Products shelf
P.register({hint:'Explore all five products to unlock Next',render:function(r,s){
  var ids=s.items.map(function(i){return i.id;});
  h(r,hdr('Product knowledge','Know your products','Select each product on the shelf to learn what it is and how to explain it simply.')+
   '<div class="shelfbar in" style="animation-delay:.2s"></div><div class="shelf">'+s.items.map(function(it,k){return '<button class="pt in" style="animation-delay:'+(.3+k*.12)+'s" data-id="'+it.id+'"><img src="assets/img/prod_'+it.id+'.webp" alt=""><span>'+it.label+'</span><span class="vtick">✓</span></button>';}).join('')+'</div>'+
   P.avatar('explain','inL','left:40px;height:300px;animation-delay:.6s')+
   '<div class="p-panel p-empty in" style="animation-delay:.7s" aria-live="polite">'+ic('spark',30)+' Select a product above to see how to describe it to a customer.</div>');
  var tr=P.track(ids,function(n,t){if(n===t)P.pose(q(r,'.avatar'),'thumbs');});
  qa(r,'.pt').forEach(function(b){var id=b.dataset.id,it=s.items.filter(function(x){return x.id===id;})[0];if(tr.seen(id))b.classList.add('visited');
    b.onclick=function(){qa(r,'.pt').forEach(function(x){x.classList.remove('active');});b.classList.add('active','visited');
      var p=q(r,'.p-panel');p.className='p-panel';h(p,'<div class="col swap"><div class="k">What it is</div><h3>'+it.label+'</h3><p>'+it.what+'</p></div><div class="col swap" style="animation-delay:.12s"><div class="k">Explain it like this</div><div class="quote">'+it.say+'</div></div>');
      P.play('s5_'+id);tr.mark(id);};});
}});

// 6 Greeting conversation
P.register({hint:'Build all four steps of the conversation to unlock Next',render:function(r,s,stt){
  var ids=s.items.map(function(i){return i.id;});
  var desc=['Warm welcome, eye contact','Share your name and role','Open question about their needs','Repeat the need back'];
  h(r,hdr('Conversation skills','The perfect greeting','Priya Nair has just walked into the branch. Build the conversation one step at a time.')+
   P.avatar('explain','inL','left:24px;height:470px;animation-delay:.3s')+
   '<div class="chat in" style="animation-delay:.35s"><div class="ch"><span><i class="live"></i>Novabay Bank &middot; Main branch &middot; 10:02 AM</span></div><div class="msgs" aria-live="polite"><div class="empty">'+ic('chat',34)+'<span>Select <b>Show next step</b> to start the conversation.</span></div></div></div>'+
   '<div class="steps inR" style="animation-delay:.5s"><ol>'+s.items.map(function(it,k){return '<li data-k="'+k+'"><span class="dot">'+(k+1)+'</span><span><span class="sname">'+it.step+'</span><br><span class="sdesc">'+desc[k]+'</span></span></li>';}).join('')+'</ol><button class="btn-cta" id="nxt">Show next step '+ic('chat',20)+'</button></div>');
  var msgs=q(r,'.msgs'),btn=q(r,'#nxt'),tr=P.track(ids);
  var n=stt.data.n||0;
  function bubble(who,txt,tag){var e=msgs.querySelector('.empty');if(e)e.remove();var d=document.createElement('div');d.className='m '+who;d.innerHTML=(who==='a'?'<span class="face" role="img" aria-label="Aisha"></span>':'<span class="face" aria-label="Priya">PN</span>')+'<div class="bub">'+(tag?'<span class="tag">'+tag+'</span>':'')+txt+'</div>';msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
  function marks(){qa(r,'.steps li').forEach(function(li,k){li.className=k<n?'done':(k===n?'cur':'');li.querySelector('.dot').textContent=k<n?'✓':(k+1);});
    if(n>=ids.length){btn.disabled=true;btn.innerHTML='Conversation complete ✓';}}
  for(var k=0;k<n;k++){bubble('a',s.items[k].aisha,s.items[k].step);bubble('c',s.items[k].cust);}
  marks();
  btn.onclick=function(){if(n>=ids.length||btn.dataset.busy)return;var it=s.items[n];btn.dataset.busy=1;
    bubble('a',it.aisha,it.step);P.play('s6_'+it.id);
    var t=document.createElement('div');t.className='m c';t.innerHTML='<span class="face">PN</span><div class="bub typing"><i></i><i></i><i></i></div>';
    P.later(function(){msgs.appendChild(t);msgs.scrollTop=msgs.scrollHeight;},700);
    P.later(function(){t.remove();bubble('c',it.cust);delete btn.dataset.busy;},1900);
    n++;stt.data.n=n;marks();tr.mark(it.id);};
}});

// 7 Words that build trust
P.register({hint:'Reveal all four phrases to unlock Next',render:function(r,s){
  var ids=s.items.map(function(i){return i.id;});
  h(r,hdr('Language','Words that build trust','Select each phrase to reveal a better way to say it.')+
   '<div class="wgrid">'+s.items.map(function(it,k){return '<button class="wc in" style="animation-delay:'+(.3+k*.12)+'s" data-id="'+it.id+'" aria-label="Instead of: '+it.bad+' Select to reveal a better phrase."><div class="lbl"><i>'+ic('x',14)+'</i>Instead of</div><div class="bad">&ldquo;'+it.bad+'&rdquo;</div><div class="more">'+ic('spark',16)+'Select to reveal a better phrase</div><div class="good"><div class="lbl"><i>'+ic('check',14)+'</i>Try saying</div><p>&ldquo;'+it.good+'&rdquo;</p></div><span class="vtick">✓</span></button>';}).join('')+'</div>'+
   P.avatar('think','inR','right:20px;height:470px;animation-delay:.4s'));
  var av=q(r,'.avatar'),tr=P.track(ids,function(n,t){P.pose(av,n===t?'thumbs':'explain');});
  qa(r,'.wc').forEach(function(b){var id=b.dataset.id,it=s.items.filter(function(x){return x.id===id;})[0];
    if(tr.seen(id)){b.classList.add('rev','visited');}
    b.onclick=function(){b.classList.add('rev','visited');b.setAttribute('aria-label','Instead of: '+it.bad+' Try saying: '+it.good);P.play('s7_'+id);tr.mark(id);};});
  if(tr.count()===ids.length)P.pose(av,'thumbs');
}});

// 8 Security rules
P.register({hint:'Unlock all three golden rules to unlock Next',render:function(r,s){
  var ids=s.items.map(function(i){return i.id;});
  var shield='<svg class="s" viewBox="0 0 24 24"><path d="M12 1.5l9.5 3.6v6.9c0 5.4-4 9.6-9.5 10.8C6.5 21.6 2.5 17.4 2.5 12V5.1z"/></svg>';
  h(r,hdr('Security','Protecting customer information','Select each shield to reveal a golden rule.')+
   '<div class="sec-ill in" style="animation-delay:.25s"><img src="assets/img/security.webp" alt="Illustration of a security shield and padlock in front of a smartphone and bank card">'+
   '<span class="orb" style="left:20px;top:70px;animation-delay:.5s">'+ic('lock',20)+'</span><span class="orb" style="right:10px;top:40px;animation-delay:1.2s">'+ic('check',20)+'</span><span class="orb" style="right:0;bottom:70px;animation-delay:2s">'+ic('shield',20)+'</span></div>'+
   '<div class="rules">'+s.items.map(function(it,k){return '<button class="rule inR" style="animation-delay:'+(.35+k*.15)+'s" data-id="'+it.id+'" aria-label="Golden rule '+(k+1)+'. Select to reveal."><span class="sh">'+shield+'<span class="l">'+ic('lock',28)+'</span></span><span class="tx"><span class="rn">Golden rule '+(k+1)+'</span><span class="body"><span class="hid">Select to unlock this rule</span></span></span><span class="vtick">✓</span></button>';}).join('')+'</div>');
  var tr=P.track(ids);
  function open(b,it,anim){b.classList.add('open','visited');q(b,'.l').innerHTML=ic('unlock',28);h(q(b,'.body'),'<h3>'+it.title+'</h3><p>'+it.text+'</p>');b.setAttribute('aria-label','Golden rule: '+it.title+'. '+it.text);}
  qa(r,'.rule').forEach(function(b){var id=b.dataset.id,it=s.items.filter(function(x){return x.id===id;})[0];if(tr.seen(id))open(b,it);
    b.onclick=function(){open(b,it,true);P.play('s8_'+id);tr.mark(id);};});
}});

// 9 Knowledge check
P.register({hint:'Answer the question to unlock Next',render:function(r,s,stt){
  var L='ABCD';
  h(r,hdr('Knowledge check','Scenario: the hurried caller','')+
   '<div class="kc in" style="animation-delay:.2s"><div class="q"><div class="qi">'+ic('headset',26)+'</div><p id="qtext">'+s.question+'</p></div>'+
   '<div class="opts" role="radiogroup" aria-labelledby="qtext">'+s.options.map(function(o,k){return '<button class="opt" role="radio" aria-checked="false" data-k="'+k+'"><span class="rad">'+L[k]+'</span><span>'+o.text+'</span></button>';}).join('')+'</div>'+
   '<button class="btn-cta" id="sub" disabled>Submit</button><span class="att" id="att">2 attempts</span></div>'+
   '<div class="bubble" id="fb" role="status"></div>'+P.avatar('think','inR','right:30px;height:330px;animation-delay:.4s'));
  var sel=-1,att=stt.data.att||0,opts=qa(r,'.opt'),sub=q(r,'#sub'),fb=q(r,'#fb'),av=q(r,'.avatar');
  var ci=s.options.findIndex(function(o){return o.correct;});
  function lock(){opts.forEach(function(o){o.disabled=true;});sub.disabled=true;}
  function showFb(ok,title,txt){fb.className='bubble on '+(ok?'ok':'no');fb.innerHTML='<b>'+(ok?ic('check',22):ic('x',22))+title+'</b>'+txt;}
  function finish(ok,anim){lock();opts[ci].classList.add('right');opts[ci].setAttribute('aria-checked','true');P.pose(av,ok?'thumbs':'explain');
    showFb(ok,ok?'Correct!':'Here\'s the answer',ok?'Verifying identity protects the customer, and offering secure alternatives keeps the experience helpful.':'Always verify identity first, then offer secure options such as the mobile app or a branch visit.');
    q(r,'#att').textContent='';stt.data.res=ok?'ok':'shown';
    if(anim){var tk=P.token;var pp=P.play(ok?'s9_correct':'s9_reveal');(P.demo?new Promise(function(r){setTimeout(r,1500);}):pp).then(function(){if(tk!==P.token)return;P.complete();P.showCue();});}else{P.complete();}}
  if(stt.data.res){finish(stt.data.res==='ok',false);return;}
  opts.forEach(function(o){o.onclick=function(){sel=+o.dataset.k;opts.forEach(function(x){x.setAttribute('aria-checked',x===o?'true':'false');x.classList.remove('wrong');});sub.disabled=false;};
    o.onkeydown=function(e){var k=+o.dataset.k;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();var n=(k+(e.key==='ArrowDown'?1:3))%4;opts[n].focus();opts[n].click();}};});
  sub.onclick=function(){if(sel<0)return;if(sel===ci){finish(true,true);return;}
    att++;stt.data.att=att;opts[sel].classList.add('wrong');
    if(att>=2){P.later(function(){opts[sel].classList.remove('wrong');opts[sel].setAttribute('aria-checked','false');finish(false,true);},700);return;}
    showFb(false,'Not quite','Think about protecting the customer while still being helpful. Try again.');P.pose(av,'think');P.play('s9_wrong');
    q(r,'#att').textContent='1 attempt left';sub.disabled=true;};
}});

// 10 Summary
P.register({type:'info',render:function(r,s){
  var medal='<svg class="medal pop" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 4h14l8 26H38zM70 4H56l-8 26h14z" fill="#0FA3A3"/><circle cx="50" cy="60" r="34" fill="#E0B04B"/><circle cx="50" cy="60" r="26" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M38 60l8 8 16-17" fill="none" stroke="#0B1F3A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  h(r,medal+'<div class="s10ring"></div>'+P.avatar('thumbs','inR','right:120px;height:540px;animation-delay:.4s')+
   '<div class="s10c"><div class="eyebrow in" style="animation-delay:.2s">Course complete</div><h1 class="in" style="animation-delay:.3s">Well done!</h1><p class="sub in" style="animation-delay:.45s">You\'ve completed Customer Service Excellence in Retail Banking. Here\'s what to take back to your desk:</p>'+
   '<div class="recap">'+s.recap.map(function(t,k){return '<div class="rc in" style="animation-delay:'+(.7+k*.18)+'s"><span class="ck">✓</span>'+t+'</div>';}).join('')+'</div>'+
   '<div class="in" style="animation-delay:1.5s"><button class="btn-cta" id="restart">Restart course '+ic('spark',20)+'</button><button class="ghost" id="rmenu">Review menu</button></div></div>');
  q(r,'#restart').onclick=function(){P.state={};P.go(0);};q(r,'#rmenu').onclick=function(){document.getElementById('bMenu').click();};
  var cols=['#E0B04B','#0FA3A3','#ffffff','#7FE0DA','#F3D48C'];
  for(var k=0;k<60;k++){var c=document.createElement('i');c.className='conf';c.style.left=(Math.random()*100)+'%';c.style.background=cols[k%5];c.style.animationDuration=(2.5+Math.random()*2.5)+'s';c.style.animationDelay=(Math.random()*1.2)+'s';c.style.transform='rotate('+(Math.random()*180)+'deg)';r.appendChild(c);}
  P.complete();
}});
P.start();
})();
