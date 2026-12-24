/* tools.js */

/* --- block 4 --- */
try{
(function(){
  var $=function(s){return document.querySelector(s)};
  var ag=$('#admitgrid');
  function admits(lv){var h='';for(var i=1;i<=6;i++)h+='<div class="ph" style="min-height:180px">'+lv+' admit photo '+i+'</div>';ag.innerHTML=h;}
  document.querySelectorAll('[data-lv]').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('[data-lv]').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');});
    admits(b.getAttribute('data-lv'));});});
  admits('UG');

  $('#testchips').innerHTML=['IELTS','TOEFL','PTE','GRE','GMAT','Duolingo','SAT'].map(function(x){return '<span>'+x+'</span>';}).join('');
  $('#accchips').innerHTML=[1,2,3,4].map(function(n){return '<span>Accreditation logo '+n+'</span>';}).join('');
  var LP=['HDFC Credila','Tata Capital','InCred','Avanse Financial Services','Auxilo','MPOWER Financing','Prodigy Finance','Poonawalla Fincorp'];
  $('#loangrid').innerHTML=[1,2,3,4,5,6,7,8].map(function(n){var t=LP[n-1];return '<div class="card">'+(t?'<div style="min-height:70px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:600;color:var(--ink)">'+t+'</div>':'<div class="ph" style="min-height:70px">Partner '+n+' logo</div>')+'</div>';}).join('');
  var C=[['UK','United Kingdom'],['US','USA'],['CA','Canada'],['AU','Australia'],['DE','Germany'],['IE','Ireland'],['FR','France'],['IT','Italy'],['ES','Spain'],['NL','Netherlands'],['FI','Finland'],['NZ','New Zealand'],['SG','Singapore']];
  $('#ctygrid').innerHTML=C.map(function(c){return '<button type="button" class="card cty" data-pop="counselling"><em>'+c[0]+'</em>'+c[1]+'</button>';}).join('');

  var Q=[1,2,3],qi=0;
  function q(){$('#tq').textContent='Add the student\u2019s feedback here.';$('#tn').innerHTML='<b>Student name '+Q[qi]+'</b><br>University name, Course name';}
  $('#tprev').addEventListener('click',function(){qi=(qi+Q.length-1)%Q.length;q();});
  $('#tnext').addEventListener('click',function(){qi=(qi+1)%Q.length;q();});
  q();

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);
    var el=e.target,to=+el.getAttribute('data-to'),suf=el.getAttribute('data-suf'),t0=null;
    if(reduce)return;
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*p)+(p<1?'':suf);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  });},{threshold:.4});
  document.querySelectorAll('.num').forEach(function(n){io.observe(n);});

  var UJ='<g transform="translate(5 5) scale(.45)"><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="10"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="16"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="9"/></g>';
  var S='<svg viewBox="0 0 60 60" aria-hidden="true">';
  var X=[
    ['USA',S+'<rect width="60" height="60" fill="#fff"/><path fill="#B22234" d="M0 0h60v8.6H0zM0 17.1h60v8.6H0zM0 34.3h60v8.6H0zM0 51.4h60V60H0z"/><rect width="30" height="30" fill="#3C3B6E"/><g fill="#fff"><circle cx="7" cy="7" r="1.7"/><circle cx="15" cy="7" r="1.7"/><circle cx="23" cy="7" r="1.7"/><circle cx="11" cy="15" r="1.7"/><circle cx="19" cy="15" r="1.7"/><circle cx="7" cy="23" r="1.7"/><circle cx="15" cy="23" r="1.7"/><circle cx="23" cy="23" r="1.7"/></g></svg>'],
    ['Canada',S+'<rect width="60" height="60" fill="#fff"/><rect width="15" height="60" fill="#D80621"/><rect x="45" width="15" height="60" fill="#D80621"/><path fill="#D80621" d="M30 13l3.4 6.5 4.6-2-2.2 9.2 4.4-1.2-5.8 6.7 1.1 3.2h-6.2l.8 6.1h-2.2l.8-6.1h-6.2l1.1-3.2-5.8-6.7 4.4 1.2-2.2-9.2 4.6 2z"/></svg>'],
    ['Australia',S+'<rect width="60" height="60" fill="#00247D"/>'+UJ+'<g fill="#fff"><circle cx="18" cy="46" r="5"/><circle cx="42" cy="14" r="2.6"/><circle cx="52" cy="26" r="2.6"/><circle cx="42" cy="48" r="2.6"/><circle cx="34" cy="32" r="2.6"/></g></svg>'],
    ['New Zealand',S+'<rect width="60" height="60" fill="#00247D"/>'+UJ+'<g fill="#CC142B" stroke="#fff" stroke-width="1"><circle cx="42" cy="14" r="3"/><circle cx="52" cy="28" r="3"/><circle cx="36" cy="30" r="3"/><circle cx="44" cy="47" r="3"/></g></svg>'],
    ['Singapore',S+'<rect width="60" height="30" fill="#ED2939"/><rect y="30" width="60" height="30" fill="#fff"/><circle cx="18" cy="15" r="9" fill="#fff"/><circle cx="22" cy="15" r="8" fill="#ED2939"/><g fill="#fff"><circle cx="32" cy="9" r="1.8"/><circle cx="38" cy="14" r="1.8"/><circle cx="36" cy="21" r="1.8"/><circle cx="28" cy="21" r="1.8"/><circle cx="26" cy="14" r="1.8"/></g></svg>'],
    ['UAE',S+'<rect width="60" height="60" fill="#fff"/><rect width="60" height="20" fill="#00732F"/><rect y="40" width="60" height="20" fill="#000"/><rect width="18" height="60" fill="#EF3340"/></svg>'],
    ['Japan',S+'<rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="13" fill="#BC002D"/></svg>'],
    ['South Korea',S+'<rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="12" fill="#0047A0"/><path d="M18 30a12 12 0 0 1 24 0z" fill="#CD2E3A"/></svg>'],
    ['Sweden',S+'<rect width="60" height="60" fill="#006AA7"/><rect x="16" width="10" height="60" fill="#FECC00"/><rect y="25" width="60" height="10" fill="#FECC00"/></svg>'],
    ['Denmark',S+'<rect width="60" height="60" fill="#C8102E"/><rect x="16" width="10" height="60" fill="#fff"/><rect y="25" width="60" height="10" fill="#fff"/></svg>'],
    ['Norway',S+'<rect width="60" height="60" fill="#BA0C2F"/><rect x="14" width="14" height="60" fill="#fff"/><rect y="23" width="60" height="14" fill="#fff"/><rect x="18" width="6" height="60" fill="#00205B"/><rect y="27" width="60" height="6" fill="#00205B"/></svg>'],
    ['Switzerland',S+'<rect width="60" height="60" fill="#D52B1E"/><rect x="26" y="12" width="8" height="36" fill="#fff"/><rect x="12" y="26" width="36" height="8" fill="#fff"/></svg>'],
    ['Austria',S+'<rect width="60" height="20" fill="#ED2939"/><rect y="20" width="60" height="20" fill="#fff"/><rect y="40" width="60" height="20" fill="#ED2939"/></svg>'],
    ['Poland',S+'<rect width="60" height="30" fill="#fff"/><rect y="30" width="60" height="30" fill="#DC143C"/></svg>'],
    ['Malta',S+'<rect width="30" height="60" fill="#fff"/><rect x="30" width="30" height="60" fill="#CF142B"/></svg>'],
    ['Malaysia',S+'<rect width="60" height="60" fill="#fff"/><path fill="#CC0001" d="M0 0h60v8.6H0zM0 17.1h60v8.6H0zM0 34.3h60v8.6H0zM0 51.4h60V60H0z"/><rect width="30" height="34" fill="#010066"/><circle cx="12" cy="17" r="8" fill="#FC0"/><circle cx="15" cy="17" r="6.5" fill="#010066"/></svg>']
  ];
  var all={};
  document.querySelectorAll('.flags .flag').forEach(function(f){all[f.textContent.trim()]=f.innerHTML;});
  X.forEach(function(c){all[c[0]]=c[1]+c[0];});
  var G=[['USA','Canada','Australia','New Zealand','Singapore','UAE','Japan','South Korea'],['Sweden','Denmark','Norway','Switzerland','Austria','Poland','Malta','Malaysia'],['UK','Germany','Ireland','France','Italy','Spain','Netherlands','Finland']];
  document.querySelectorAll('.photo').forEach(function(p,i){
    var old=p.querySelector('.flags');if(old)old.remove();
    p.classList.add('hasf');
    var f=document.createElement('div');f.className='flags';f.setAttribute('aria-label','Study destinations');
    f.innerHTML=(G[i]||[]).map(function(n){return '<div class="flag">'+all[n]+'</div>';}).join('');
    p.insertBefore(f,p.firstChild);
  });
  var orb={s:0,p:false,l:0};
  function place(){document.querySelectorAll('.flags').forEach(placeOne);}
  function placeOne(f){
    if(f.offsetParent===null)return;
    var p=f.parentNode,fr=p.querySelector('.frame'),H=p.clientHeight,L=fr.offsetLeft,Wf=fr.clientWidth,k=f.querySelectorAll('.flag'),tr=f.querySelector('.track');
    var rx=Wf*.48,ry=H/2,cx=L+rx,cy=ry,D=66,A0=-82,A1=82;
    function pt(a){var c=Math.cos(a),s=Math.sin(a),nx=-ry*c,ny=rx*s,n=Math.sqrt(nx*nx+ny*ny)||1;return [cx-rx*c+D*nx/n,cy+ry*s+D*ny/n];}
    if(!tr||tr.tagName.toLowerCase()!=='svg'){if(tr)tr.remove();tr=document.createElementNS('http://www.w3.org/2000/svg','svg');tr.setAttribute('class','track');tr.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;border:0;border-radius:0;clip-path:none;pointer-events:none';tr.innerHTML='<path fill="none" stroke="rgba(0,161,232,.3)" stroke-width="2" stroke-dasharray="6 6"/>';f.insertBefore(tr,f.firstChild);}
    var key=[rx,ry,cx].join(',');
    if(tr.getAttribute('data-k')!==key){var d='';for(var q=0;q<=60;q++){var a=(A0+(A1-A0)*q/60)*Math.PI/180,P=pt(a);d+=(q?'L':'M')+P[0].toFixed(1)+' '+P[1].toFixed(1)}tr.querySelector('path').setAttribute('d',d);tr.setAttribute('data-k',key)}
    for(var i=0;i<k.length;i++){
      var u=reduce?(i+.5)/k.length:(i/k.length+orb.s)%1,a=(A0+(A1-A0)*u)*Math.PI/180,P=pt(a),
          o=reduce?1:Math.min(1,u/.1,(1-u)/.1);
      k[i].style.transform='translate('+(P[0]-50)+'px,'+(P[1]-22)+'px)';
      k[i].style.opacity=o;
    }
  }
  function tick(ts){if(!orb.l)orb.l=ts;var dt=ts-orb.l;orb.l=ts;if(!orb.p)orb.s=(orb.s+dt/36000)%1;place();requestAnimationFrame(tick);}
  place();window.addEventListener('resize',place);
  if(!reduce)requestAnimationFrame(tick);
  document.querySelectorAll('.photo.hasf').forEach(function(ph){
    ph.addEventListener('mouseenter',function(){orb.p=true;});ph.addEventListener('mouseleave',function(){orb.p=false;});
  });

})();
}catch(e){console.error("tools.js block 4:",e)}

/* --- block 5 --- */
try{
(function(){var g=function(i){return document.getElementById(i)},r=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
document.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-c]').forEach(function(c){c.hidden=b.dataset.f!='all'&&c.dataset.c!=b.dataset.f})})})})();
}catch(e){console.error("tools.js block 5:",e)}

/* --- block 13 --- */
try{
(function(){var L=SITE_DATA.s12_L,d=document.getElementById('lender'),g=document.getElementById('loangrid');
[].forEach.call(g.querySelectorAll('.card'),function(c,i){if(!L[i])return;c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label',L[i][0]+' details');
function open(){var x=L[i];ln.textContent=x[0];lt.textContent=x[2];lr.textContent=x[3];lc.textContent=x[4];lbst.textContent=x[5];lw.href=x[1];d.showModal()}
c.addEventListener('click',open);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
document.getElementById('lx').onclick=function(){d.close()};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.querySelector('[data-pop]').addEventListener('click',function(){d.close()})})();
}catch(e){console.error("tools.js block 13:",e)}

/* --- block 14 --- */
try{
(function(){var I=["images/img-61.png", "images/img-62.png", "images/img-63.png", "images/img-64.png", "images/img-65.png", "images/img-66.png", "images/img-67.png", "images/img-68.png"];
[].forEach.call(document.querySelectorAll('#loangrid .card'),function(c,i){if(!I[i])return;var n=(c.getAttribute('aria-label')||'').replace(' details','');
c.innerHTML='<div style="min-height:70px;display:flex;align-items:center;justify-content:center"><img src="'+I[i]+'" alt="'+n+'" style="max-width:100%;max-height:58px;object-fit:contain;mix-blend-mode:multiply"></div>'})})();
}catch(e){console.error("tools.js block 14:",e)}

/* --- block 15 --- */
try{
(function(){var I=["images/img-61.png", "images/img-62.png", "images/img-63.png", "images/img-69.png", "images/img-65.png", "images/img-66.png", "images/img-67.png", "images/img-68.png"];
[].forEach.call(document.querySelectorAll('#loangrid .card'),function(c,i){if(!I[i])return;var n=(c.getAttribute('aria-label')||'').replace(' details','');
c.innerHTML='<div style="min-height:70px;display:flex;align-items:center;justify-content:center"><img src="'+I[i]+'" alt="'+n+'" style="max-width:100%;max-height:58px;object-fit:contain;mix-blend-mode:multiply"></div>'})})();
}catch(e){console.error("tools.js block 15:",e)}

/* --- block 16 --- */
try{
(function(){var I=["images/img-61.png", "images/img-62.png", "images/img-63.png", "images/img-70.png", "images/img-65.png", "images/img-66.png", "images/img-67.png", "images/img-68.png"];
[].forEach.call(document.querySelectorAll('#loangrid .card'),function(c,i){if(!I[i])return;var n=(c.getAttribute('aria-label')||'').replace(' details','');
c.innerHTML='<div style="min-height:70px;display:flex;align-items:center;justify-content:center"><img src="'+I[i]+'" alt="'+n+'" style="max-width:100%;max-height:58px;object-fit:contain;mix-blend-mode:multiply"></div>'})})();
}catch(e){console.error("tools.js block 16:",e)}

/* --- block 19 --- */
try{
(function(){var fs=document.querySelectorAll('#finder .fs'),f=fs[2];if(!f)return;var p=document.getElementById('fp'),e=document.getElementById('fe');
function sync(){var has=p.value.trim()||e.value.trim();var m=has?'':'Enter your WhatsApp number or email';p.required=e.required=!has;p.setCustomValidity(m&&!p.value?m:'');e.setCustomValidity(m&&!e.value?m:'')}
p.addEventListener('input',sync);e.addEventListener('input',sync);sync();
f.addEventListener('submit',function(){var to=[];if(p.value.trim())to.push('WhatsApp '+p.value.trim());if(e.value.trim())to.push(e.value.trim());document.getElementById('fsend').textContent='Your university shortlist will be sent to '+to.join(' and ')+'.'})})();
}catch(e){console.error("tools.js block 19:",e)}

/* --- block 20 --- */
try{
(function(){var b=document.getElementById('cmore');if(!b)return;var fsx=b.closest('fieldset');b.onclick=function(){var o=fsx.classList.toggle('all');b.textContent=o?'Show less':'Load more';b.setAttribute('aria-expanded',o)}})();
}catch(e){console.error("tools.js block 20:",e)}

/* --- block 21 --- */
try{
(function(){var l=document.getElementById('fl'),b=document.getElementById('fb'),k=document.getElementById('fbk');if(!l||!b||!k)return;var lb=b.closest('label'),lk=k.closest('label');
function upd(){var pg=l.value==='Postgraduate';lb.hidden=lk.hidden=!pg;b.required=pg;if(!pg){b.value='';k.value='0'}}
l.addEventListener('change',upd);upd()})();
}catch(e){console.error("tools.js block 21:",e)}

/* --- block 26 --- */
try{
(function(){var F=document.getElementById('slform');if(!F)return;
function $(i){return document.getElementById(i)}
function bad(i,e,on){$(i).classList.toggle('sl-bad',on);$(e).hidden=!on;return on}
F.addEventListener('submit',function(ev){ev.preventDefault();var n=$('sl-name').value.trim(),w=$('sl-wa').value.replace(/[\s\-()]/g,''),m=$('sl-em').value.trim(),ok=true;
if(bad('sl-name','sl-name-e',!n))ok=false;
if(bad('sl-wa','sl-wa-e',!/^\+?\d{10,14}$/.test(w)))ok=false;
if(bad('sl-em','sl-em-e',m!==''&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)))ok=false;
if(!$('sl-ag').checked){$('sl-ag-e').hidden=false;ok=false}else $('sl-ag-e').hidden=true;
if(!ok){var f=F.querySelector('.sl-bad')||$('sl-ag');f.focus();return}
var L=[['Name',n],['WhatsApp',w],['Email',m],['Level of study',$('sl-lv').value],['Preferred country',$('sl-co').value],['Field of study',$('sl-fd').value],['10th score',$('sl-10').value.trim()],['12th / Intermediate / Diploma',$('sl-12').value.trim()],['Degree score',$('sl-dg').value.trim()],['English test',$('sl-et').value],['English score',$('sl-es').value.trim()],['Other details',$('sl-ex').value.trim()]];
var b=F.querySelector('.sl-apply');b.disabled=true;
MaxLead.send('University shortlist',L.filter(function(x){return x[1]})).then(function(r){b.disabled=false;F.hidden=true;MaxLead.finish($('slok'),r,n);MaxLead.markDone()})});
['sl-name','sl-wa','sl-em'].forEach(function(i){$(i).addEventListener('input',function(){this.classList.remove('sl-bad');$(i+'-e').hidden=true})});
$('sl-ag').addEventListener('change',function(){$('sl-ag-e').hidden=this.checked})})();
}catch(e){console.error("tools.js block 26:",e)}

/* --- block 27 --- */
try{
(function(){var cards=document.querySelectorAll('#loangrid .card');
var set=[[0,"images/img-71.png","HDFC Credila","max-width:100%;max-height:62px;object-fit:contain;mix-blend-mode:multiply"],[1,"images/img-72.jpg","Tata Capital","max-width:100%;max-height:58px;object-fit:cover;border-radius:5px"]];
set.forEach(function(x){var c=cards[x[0]];if(!c)return;c.innerHTML='<div style="min-height:70px;display:flex;align-items:center;justify-content:center"><img src="'+x[1]+'" alt="'+x[2]+'" style="'+x[3]+'"></div>'})})();
}catch(e){console.error("tools.js block 27:",e)}

/* --- block 28 --- */
try{
(function(){var g=document.getElementById('loangrid');if(!g)return;
var cards=[].slice.call(g.querySelectorAll('.card'));if(!cards.length)return;
var t=document.createElement('div');t.className='lp-track';
cards.forEach(function(c){t.appendChild(c)});
cards.forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');k.tabIndex=-1;
k.addEventListener('click',function(){c.click()});t.appendChild(k)});
g.appendChild(t);g.classList.add('lp-marquee')})();
}catch(e){console.error("tools.js block 28:",e)}

/* --- block 29 --- */
try{
(function(){var sel=document.getElementById('sl-co');if(!sel)return;
var more=['New Zealand','France','Italy','Netherlands','Switzerland','Sweden','Finland','Denmark','Austria','Belgium','Spain','Portugal','Poland','Hungary','Malta','Cyprus','Lithuania','Czech Republic','Georgia','Singapore','Malaysia','Japan','South Korea','China','Vietnam','Dubai (UAE)','Mauritius'];
var loaded=false,wrap=document.createElement('div'),btn=document.createElement('button'),ul=document.createElement('ul');
wrap.className='cs';btn.type='button';btn.className='cs-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
ul.className='cs-list';ul.setAttribute('role','listbox');
sel.classList.add('co-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
sel.parentNode.insertBefore(wrap,sel.nextSibling);wrap.appendChild(btn);wrap.appendChild(ul);
function build(){ul.innerHTML='';[].forEach.call(sel.options,function(o){var li=document.createElement('li');li.setAttribute('role','option');li.textContent=o.textContent;li.dataset.v=o.value;li.setAttribute('aria-selected',o.value===sel.value);ul.appendChild(li)});
if(!loaded){var m=document.createElement('li');m.className='cs-more';m.textContent='Load more…';m.setAttribute('role','option');ul.appendChild(m)}
btn.textContent=sel.value||sel.options[0].textContent}
function open(o){wrap.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)}
btn.addEventListener('click',function(){open(!wrap.classList.contains('open'))});
ul.addEventListener('click',function(e){var li=e.target.closest('li');if(!li)return;
if(li.classList.contains('cs-more')){var first=null;more.forEach(function(n){var o=document.createElement('option');o.textContent=n;sel.appendChild(o);if(!first)first=n});loaded=true;build();
var items=ul.querySelectorAll('li');for(var i=0;i<items.length;i++){if(items[i].textContent===first){ul.scrollTop=items[i].offsetTop-ul.offsetTop-4;break}}return}
sel.value=li.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));build();open(false);btn.focus()});
document.addEventListener('click',function(e){if(e.composedPath().indexOf(wrap)<0)open(false)});
wrap.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);btn.focus()}});
build()})();
}catch(e){console.error("tools.js block 29:",e)}
