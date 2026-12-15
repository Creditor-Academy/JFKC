(function(){
'use strict';
var D=window.D2={};
D.count=function(el,to,o){o=o||{};var dur=o.dur||1400,t0=performance.now(),dec=o.dec||0,pre=o.pre||'',suf=o.suf||'',tk=P.token;
  (function f(){if(tk!==P.token)return;var k=Math.min(1,(performance.now()-t0)/dur),e=1-Math.pow(1-k,3),v=to*e;el.textContent=pre+(dec?v.toFixed(dec):Math.round(v).toLocaleString('en-US'))+suf;if(k<1)requestAnimationFrame(f);})();};
D.kin=function(text,base){return '<span class="kin">'+text.split(' ').map(function(w,i){return '<span class="w" style="animation-delay:'+((base||0)+i*0.06).toFixed(2)+'s">'+w+'</span>';}).join(' ')+'</span>';};
var PL='M3 13l7-1 5-7h2l-2 7h4l2-2h1l-1 3 1 3h-1l-2-2h-4l2 7h-2l-5-7-7-1z';D.PL=PL;
function person(x,y,c,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="-30" r="7" fill="#3a2a22"/><rect x="-8" y="-22" width="16" height="20" rx="6" fill="'+c+'"/><rect x="-6" y="-3" width="5" height="16" rx="2" fill="#24384f"/><rect x="1" y="-3" width="5" height="16" rx="2" fill="#24384f"/></g>';}
D.person=person;
/* ---------- journey map ---------- */
D.STOPS={checkin:[118,402],bagdrop:[262,292],security:[408,388],immig:[548,250],gate:[690,352],board:[812,170]};
D.PATH='M40 452 C 80 452, 96 420, 118 402 S 200 300, 262 292 S 360 400, 408 388 S 500 262, 548 250 S 650 370, 690 352 S 790 210, 812 170';
D.mapSVG=function(){var s='<svg class="base" viewBox="0 0 880 508" width="880" height="508" aria-hidden="true"><defs><pattern id="tile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f6f9fc"/><path d="M40 0H0V40" fill="none" stroke="#e6eef5" stroke-width="1.5"/></pattern></defs>'+
 '<rect width="880" height="508" fill="url(#tile)"/><rect x="330" y="0" width="550" height="508" fill="#e9f5ff" opacity=".7"/>'+
 '<line x1="330" y1="0" x2="330" y2="508" stroke="#0a84d6" stroke-width="3" stroke-dasharray="10 8"/>'+
 '<text x="300" y="30" text-anchor="end" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#47607a" letter-spacing="2">LANDSIDE</text><text x="360" y="30" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#0a84d6" letter-spacing="2">AIRSIDE</text>'+
 // check-in desks
 '<g>'+[0,1,2,3].map(function(i){return '<rect x="'+(40+i*42)+'" y="440" width="34" height="18" rx="4" fill="#0d2a4a"/><rect x="'+(46+i*42)+'" y="428" width="22" height="12" rx="2" fill="#2fa8f0"/>';}).join('')+'</g>'+
 // bag drop belt
 '<rect x="190" y="200" width="150" height="20" rx="10" fill="#47607a"/><rect x="194" y="204" width="142" height="12" rx="6" fill="#2b3440"><animate attributeName="x" values="194;198;194" dur=".6s" repeatCount="indefinite"/></rect>'+
 '<rect x="210" y="190" width="18" height="14" rx="3" fill="#e2574c"><animate attributeName="x" values="196;320" dur="3s" repeatCount="indefinite"/></rect><rect x="250" y="190" width="18" height="14" rx="3" fill="#1aa6d9"><animate attributeName="x" values="196;320" dur="3s" begin="1.5s" repeatCount="indefinite"/></rect>'+
 // security lanes
 [0,1,2].map(function(i){var y=430+i*-26;return '<rect x="360" y="'+(y-6)+'" width="90" height="12" rx="6" fill="#c9d6e2"/><rect x="460" y="'+(y-14)+'" width="18" height="26" rx="3" fill="none" stroke="#0d2a4a" stroke-width="4"/>';}).join('')+
 // immigration booths
 [0,1,2].map(function(i){return '<rect x="'+(500+i*40)+'" y="160" width="30" height="34" rx="5" fill="#0d2a4a"/><rect x="'+(505+i*40)+'" y="166" width="20" height="8" rx="2" fill="#ffcc00"/>';}).join('')+
 // gate lounge seats
 [0,1,2,3].map(function(r){return [0,1,2,3,4,5].map(function(c){return '<rect x="'+(626+c*20)+'" y="'+(410+r*20)+'" width="14" height="12" rx="3" fill="'+((r*6+c)%5===0?'#ffcc00':'#9cc6e6')+'"/>';}).join('');}).join('')+
 // window + aircraft + jet bridge
 '<rect x="700" y="20" width="170" height="110" rx="12" fill="#bfe4ff"/><path d="M700 100h170v30H700z" fill="#9aa6b2"/>'+
 '<g transform="translate(788 80) scale(3.4) rotate(-90)"><path d="'+PL+'" fill="#fff" stroke="#0a84d6" stroke-width=".8" transform="translate(-12 -12)"/></g>'+
 '<path d="M812 170 L812 120 L790 98" fill="none" stroke="#9aa6b2" stroke-width="12" stroke-linecap="round"/>'+
 // path
 '<path id="jpath" d="'+D.PATH+'" fill="none" stroke="#0a84d6" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" opacity=".55"/>'+
 '<path id="jdone" d="'+D.PATH+'" fill="none" stroke="#ffcc00" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 3000"/>';
 // ambient travellers
 ['#e2574c','#2f9e6e','#8a5cc2'].forEach(function(c,i){s+='<circle r="6" fill="'+c+'" stroke="#fff" stroke-width="2"><animateMotion dur="'+(22+i*5)+'s" begin="-'+(i*7)+'s" repeatCount="indefinite" path="'+D.PATH+'"/></circle>';});
 return s+'</svg>';};
/* ---------- s4 scenes (900x436) ---------- */
D.kioskSVG=function(){return '<svg viewBox="0 0 900 436" aria-hidden="true">'+
 '<rect x="0" y="330" width="900" height="106" fill="#e3e9ef"/><rect x="0" y="0" width="900" height="330" fill="#f2f8fd"/>'+
 '<rect x="60" y="60" width="300" height="80" rx="14" fill="#0d2a4a"/><text x="210" y="96" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="24" fill="#ffcc00">SELF CHECK-IN</text><text x="210" y="122" text-anchor="middle" font-family="Overpass Mono" font-size="13" fill="#fff">ROW A · KIOSKS 1-12</text>'+
 // kiosk
 '<g transform="translate(470 70)"><rect x="0" y="0" width="190" height="300" rx="20" fill="#0d2a4a"/><rect x="18" y="20" width="154" height="120" rx="8" fill="#eaf6ff"/>'+
 '<g opacity="0"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.28;.3;.98;1" dur="8s" repeatCount="indefinite"/><rect x="58" y="40" width="74" height="56" rx="6" fill="#0d2a4a"/><circle cx="95" cy="66" r="12" fill="none" stroke="#ffcc00" stroke-width="3"/><text x="95" y="122" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="13" fill="#0d2a4a">Scan your passport</text></g>'+
 '<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.3;.32;.6;.62;1" dur="8s" repeatCount="indefinite"/><text x="95" y="40" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="12" fill="#0d2a4a">Choose a seat</text>'+
   [0,1,2,3,4].map(function(r){return [0,1,2,3,4,5].map(function(c){var x=38+c*20+(c>2?10:0),y=50+r*16;return '<rect x="'+x+'" y="'+y+'" width="14" height="11" rx="2" fill="'+((r+c)%3?'#9cc6e6':'#c9d6e2')+'"/>';}).join('');}).join('')+
   '<rect x="98" y="98" width="14" height="11" rx="2" fill="#ffcc00"><animate attributeName="fill" values="#9cc6e6;#9cc6e6;#ffcc00" keyTimes="0;.45;.5" dur="8s" repeatCount="indefinite"/></rect></g>'+
 '<g opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.62;.64;1" dur="8s" repeatCount="indefinite"/><circle cx="95" cy="70" r="24" fill="#18a058"/><path d="M83 70l8 8 16-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><text x="95" y="122" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="13" fill="#0d2a4a">Printing your documents</text></g>'+
 '<rect x="40" y="160" width="110" height="14" rx="7" fill="#2b3440"/><rect x="40" y="200" width="110" height="10" rx="5" fill="#2b3440"/><rect x="70" y="250" width="50" height="10" rx="5" fill="#2b3440"/>'+
 // boarding pass printing
 '<g clip-path="url(#kc)"><clipPath id="kc"><rect x="20" y="210" width="150" height="90"/></clipPath><g transform="translate(48 140)"><animateTransform attributeName="transform" type="translate" values="48 140;48 140;48 214;48 214" keyTimes="0;.66;.8;1" dur="8s" repeatCount="indefinite"/><rect width="94" height="60" rx="5" fill="#fff" stroke="#c9d6e2"/><rect width="94" height="14" rx="5" fill="#0a84d6"/><text x="8" y="34" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#0d2a4a">NBX→SIN</text><text x="8" y="50" font-family="Overpass Mono" font-size="10" fill="#47607a">SEAT 14C</text></g></g>'+
 '<g clip-path="url(#kc2)"><clipPath id="kc2"><rect x="60" y="260" width="80" height="80"/></clipPath><rect x="80" y="200" width="30" height="70" rx="4" fill="#ffcc00"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 64;0 64" keyTimes="0;.72;.86;1" dur="8s" repeatCount="indefinite"/></rect></g></g>'+
 // passport moving
 '<g><animateTransform attributeName="transform" type="translate" values="0 0;150 -20;150 -20;0 0;0 0" keyTimes="0;.15;.28;.36;1" dur="8s" repeatCount="indefinite"/><rect x="380" y="250" width="44" height="58" rx="5" fill="#0d2a4a"/><circle cx="402" cy="276" r="10" fill="none" stroke="#ffcc00" stroke-width="2.5"/></g>'+
 '<image href="assets/img/maya_front.webp" x="300" y="130" height="300" width="160" preserveAspectRatio="xMidYMax meet"/>'+
 // step labels
 [['1','Scan passport',.0],['2','Choose seat',.3],['3','Print pass + tag',.62]].map(function(s,i){return '<g transform="translate(690 '+(110+i*70)+')" opacity=".35"><animate attributeName="opacity" values=".35;.35;1;1;.35" keyTimes="0;'+s[2]+';'+(s[2]+.01)+';'+(s[2]+.3)+';1" dur="8s" repeatCount="indefinite"/><circle cx="18" cy="18" r="18" fill="#0a84d6"/><text x="18" y="24" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="17" fill="#fff">'+s[0]+'</text><text x="48" y="24" font-family="Outfit" font-weight="700" font-size="17" fill="#0d2a4a">'+s[1]+'</text></g>';}).join('')+
 '</svg>';};
D.xraySVG=function(){return '<svg viewBox="0 0 900 436" aria-hidden="true">'+
 '<rect x="0" y="330" width="900" height="106" fill="#e3e9ef"/><rect width="900" height="330" fill="#f2f8fd"/>'+
 // monitor
 '<g transform="translate(250 30)"><rect width="220" height="140" rx="12" fill="#0d2a4a"/><rect x="12" y="12" width="196" height="116" rx="6" fill="#101c2a"/>'+
 '<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.3;.36;.62;.68;1" dur="6s" repeatCount="indefinite"/><rect x="50" y="34" width="120" height="74" rx="10" fill="#3a6fd8" opacity=".55"/><rect x="62" y="46" width="40" height="30" rx="6" fill="#ff8a1e" opacity=".85"/><circle cx="135" cy="62" r="14" fill="#2ecc71" opacity=".8"/><rect x="110" y="82" width="46" height="12" rx="4" fill="#ff8a1e" opacity=".7"/><rect x="66" y="84" width="30" height="16" rx="3" fill="#9b59b6" opacity=".8"/></g>'+
 '<rect x="12" y="12" width="4" height="116" fill="#2fa8f0" opacity=".8"><animate attributeName="x" values="12;204;12" dur="2s" repeatCount="indefinite"/></rect>'+
 '<text x="110" y="160" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#47607a">X-RAY IMAGE REVIEW</text></g>'+
 // belt + tunnel
 '<rect x="40" y="280" width="560" height="26" rx="13" fill="#47607a"/><rect x="46" y="286" width="548" height="14" rx="7" fill="#2b3440"/>'+
 '<g><animateTransform attributeName="transform" type="translate" values="0 0;520 0" dur="6s" repeatCount="indefinite"/><rect x="40" y="258" width="90" height="24" rx="6" fill="#c9d6e2"/><rect x="52" y="236" width="64" height="30" rx="7" fill="#e2574c"/><rect x="74" y="228" width="20" height="10" rx="3" fill="none" stroke="#2b3440" stroke-width="3"/></g>'+
 '<rect x="250" y="190" width="200" height="110" rx="14" fill="#0d2a4a"/><rect x="262" y="218" width="176" height="64" rx="6" fill="#16304f"/>'+[0,1,2,3,4,5,6,7].map(function(i){return '<rect x="'+(266+i*21)+'" y="218" width="17" height="60" fill="#2b3440" opacity=".85"/>';}).join('')+
 '<text x="350" y="210" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#ffcc00">X-RAY</text>'+
 // body scanner arch
 '<g transform="translate(660 100)"><rect x="0" y="0" width="170" height="240" rx="18" fill="none" stroke="#0d2a4a" stroke-width="18"/><rect x="10" y="10" width="150" height="6" fill="#2fa8f0"><animate attributeName="y" values="14;224;14" dur="2.4s" repeatCount="indefinite"/></rect><text x="85" y="-10" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#47607a">BODY SCANNER</text></g>'+
 '<image href="assets/img/maya_front.webp" x="600" y="120" height="250" width="140" preserveAspectRatio="xMidYMax meet"><animate attributeName="x" values="560;560;675;675;800;800" keyTimes="0;.1;.4;.65;.95;1" dur="6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;1;1;0" keyTimes="0;.1;.4;.65;.92;1" dur="6s" repeatCount="indefinite"/></image>'+
 '<g transform="translate(40 40)"><rect width="170" height="110" rx="12" fill="#fff" stroke="#cfe3f3" stroke-width="2"/><text x="14" y="28" font-family="Overpass Mono" font-weight="700" font-size="11" fill="#0a84d6">TRAY CHECKLIST</text>'+['Liquids ≤ 100 ml','Laptop out','Coat off'].map(function(t,i){return '<circle cx="24" cy="'+(50+i*20)+'" r="6" fill="#18a058"/><text x="38" y="'+(55+i*20)+'" font-family="Figtree" font-weight="600" font-size="13" fill="#0d2a4a">'+t+'</text>';}).join('')+'</g>'+
 '</svg>';};
D.gateSVG=function(){var pax='';['#e2574c','#2f9e6e','#8a5cc2','#f2b33d','#1aa6d9'].forEach(function(c,i){pax+='<g>'+person(0,0,c,1.6)+'<animateMotion dur="7.5s" begin="-'+(i*1.5)+'s" repeatCount="indefinite" path="M40 320 L330 320 L520 320 L700 250 L820 250"/><animate attributeName="opacity" values="0;1;1;1;0" keyTimes="0;.08;.5;.9;1" dur="7.5s" begin="-'+(i*1.5)+'s" repeatCount="indefinite"/></g>';});
 return '<svg viewBox="0 0 900 436" aria-hidden="true"><rect x="0" y="330" width="900" height="106" fill="#e3e9ef"/><rect width="900" height="330" fill="#f2f8fd"/>'+
 '<rect x="560" y="40" width="320" height="230" rx="14" fill="#bfe4ff"/><g transform="translate(720 150) scale(6)"><path d="'+PL+'" fill="#fff" stroke="#0a84d6" stroke-width=".5" transform="translate(-12 -12)"/></g>'+
 '<path d="M700 330 L700 240 L820 210 L820 300 Z" fill="#9aa6b2"/><text x="760" y="262" text-anchor="middle" font-family="Overpass Mono" font-weight="700" font-size="12" fill="#fff" transform="rotate(-12 760 262)">JET BRIDGE</text>'+
 '<g transform="translate(60 40)"><rect width="300" height="90" rx="12" fill="#141c26"/><text x="16" y="34" font-family="Overpass Mono" font-weight="700" font-size="20" fill="#ffcc00">GATE 12  NB 318</text><text x="16" y="66" font-family="Overpass Mono" font-weight="700" font-size="18" fill="#fff">SINGAPORE <tspan fill="#18a058">BOARDING<animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></tspan></text></g>'+
 '<g transform="translate(380 220)"><rect width="70" height="110" rx="8" fill="#0d2a4a"/><rect x="12" y="14" width="46" height="26" rx="4" fill="#2fa8f0"/><circle cx="35" cy="62" r="10" fill="#18a058"><animate attributeName="opacity" values=".2;.2;1;.2" keyTimes="0;.45;.5;1" dur="1.5s" repeatCount="indefinite"/></circle></g>'+
 pax+'</svg>';};
})();
