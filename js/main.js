/* main.js */

/* --- block 3 --- */
try{
(function(){
  var slides=[].slice.call(document.querySelectorAll('.slide')),
      dotsBox=document.getElementById('dots'),
      hero=document.querySelector('.hero'),
      i=0,timer=null,
      reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  slides.forEach(function(_,n){
    var b=document.createElement('button');
    b.type='button';b.setAttribute('aria-label','Show slide '+(n+1));
    b.addEventListener('click',function(){go(n);restart();});
    dotsBox.appendChild(b);
  });
  var dots=[].slice.call(dotsBox.children);
  function go(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){
      s.classList.toggle('on',k===i);
      s.setAttribute('aria-hidden',k===i?'false':'true');
    });
    dots.forEach(function(d,k){
      if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');
    });
  }
  function start(){if(!reduce&&!timer)timer=setInterval(function(){go(i+1);},6000);}
  function stop(){clearInterval(timer);timer=null;}
  function restart(){stop();start();}
  hero.addEventListener('mouseenter',stop);
  hero.addEventListener('mouseleave',start);
  hero.addEventListener('focusin',stop);
  hero.addEventListener('focusout',start);
  go(0);start();

  var menu=document.getElementById('menu'),nav=document.getElementById('nav');
  menu.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',open?'true':'false');
  });
})();
}catch(e){console.error("main.js block 3:",e)}

/* --- block 8 --- */
try{
(function(){var g=function(i){return document.getElementById(i)},$=function(q){return [].slice.call(document.querySelectorAll(q))};
if(!g('fres'))return;
var D={USA:['Arizona State University','Northeastern University','Purdue University'],UK:['University of Manchester','University of Leeds','University of Glasgow'],Canada:['University of Toronto','University of British Columbia','University of Waterloo'],Australia:['University of Melbourne','University of Sydney','Monash University'],Germany:['Technical University of Munich','RWTH Aachen University','Heidelberg University'],Ireland:['Trinity College Dublin','University College Dublin','University of Galway']};
var no={'Technical University of Munich':['Health'],'RWTH Aachen University':[],'Heidelberg University':['Engineering','Business']};
var all=[];for(var c in D)D[c].forEach(function(n){all.push({n:n,c:c})});
var steps=$('.fs'),tab=0,saved=[],cmp=[],T=['Best matches','All in your countries','Saved'];
try{saved=JSON.parse(localStorage.getItem('max-saved'))||[]}catch(e){}
function show(k){steps.forEach(function(f,i){f.hidden=i!==k});g('fres').hidden=k!==3;g('fstep').textContent=['Step 1 · Your goals','Step 2 · Academics','Step 3 · Get your shortlist','Results'][k];$('.fnav li').forEach(function(l,i){l.classList.toggle('on',i===k);if(i===k)l.setAttribute('aria-current','step');else l.removeAttribute('aria-current')});if(k===3)draw()}
steps.forEach(function(f,i){f.addEventListener('submit',function(e){e.preventDefault();show(i+1)});var b=f.querySelector('.fb');if(b)b.onclick=function(){show(i-1)}});
g('fedit').onclick=function(){show(0)};
function btn(t,fn,on){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',!!on);b.onclick=fn;return b}
function flip(a,n){var i=a.indexOf(n);i<0?a.push(n):a.splice(i,1)}
function draw(){var cs=$('[name=c]:checked').map(function(x){return x.value}),f=g('ff').value,inC=all.filter(function(u){return !cs.length||cs.indexOf(u.c)>-1});
var list=tab===0?inC.filter(function(u){return (no[u.n]||[]).indexOf(f)<0}):tab===1?inC:all.filter(function(u){return saved.indexOf(u.n)>-1});
g('ftabs').replaceChildren.apply(g('ftabs'),T.map(function(t,i){return btn(t,function(){tab=i;draw()},i===tab)}));
g('flist').replaceChildren.apply(g('flist'),list.map(function(u){var d=document.createElement('div');d.className='card';d.innerHTML='<h3>'+u.n+'</h3><p>'+u.c+'</p>';
d.append(btn(saved.indexOf(u.n)>-1?'Saved ✓':'Save',function(){flip(saved,u.n);try{localStorage.setItem('max-saved',JSON.stringify(saved))}catch(e){}draw()},saved.indexOf(u.n)>-1),' ',
btn(cmp.indexOf(u.n)>-1?'Comparing ✓':'Compare',function(){if(cmp.indexOf(u.n)<0&&cmp.length>=3){g('fmsg').textContent='You can compare up to 3. Remove one first.';return}flip(cmp,u.n);draw()},cmp.indexOf(u.n)>-1));return d}));
var miss=cs.filter(function(c){return !D[c]});g('fmsg').textContent=(list.length?'':(tab===2?'Nothing saved yet.':'No matches. Try another country or field.'))+(miss.length&&tab!==2?' Your counsellor will prepare the shortlist for '+miss.join(', ')+'.':'');
var p=all.filter(function(u){return cmp.indexOf(u.n)>-1});
g('fcmp').innerHTML=p.length?'<h3>Compare ('+p.length+' of 3)</h3><div style="overflow-x:auto"><table><tr><th>University</th>'+p.map(function(u){return '<td>'+u.n+'</td>'}).join('')+'</tr><tr><th>Country</th>'+p.map(function(u){return '<td>'+u.c+'</td>'}).join('')+'</tr></table></div>':''}
show(0)})();
}catch(e){console.error("main.js block 8:",e)}

/* --- block 10 --- */
try{
(function(){[].forEach.call(document.querySelectorAll('#destinations .dest'),function(a){
a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();a.classList.add('on');
setTimeout(function(){location.hash=a.getAttribute('href');a.classList.remove('on')},450)})})})();
}catch(e){console.error("main.js block 10:",e)}

/* --- block 11 --- */
try{
(function(){var sec=document.getElementById('destinations'),lk=document.getElementById('pdall');if(!sec||!lk)return;var was=false;
function sync(){var all=location.hash==='#all-countries';sec.classList.toggle('all',all);
lk.innerHTML=all?'<span aria-hidden="true">&larr;</span> Back to Home':'View All Countries <i aria-hidden="true">&rarr;</i>';lk.setAttribute('href',all?'#home':'#all-countries');
if(was&&!all){setTimeout(function(){sec.scrollIntoView()},30)}was=all}
window.addEventListener('hashchange',sync);sync()})();
}catch(e){console.error("main.js block 11:",e)}

/* --- block 12 --- */
try{
(function(){var s=document.getElementById('splash');if(!s)return;document.documentElement.style.overflow='hidden';
function end(){s.classList.add('go');document.documentElement.style.overflow='';setTimeout(function(){s.remove()},900)}
setTimeout(end,1800);s.addEventListener('click',end)})();
}catch(e){console.error("main.js block 12:",e)}

/* --- block 25 --- */
try{
(function(){var dd=document.getElementById('svcdd');if(!dd)return;var tr=[].slice.call(dd.querySelectorAll('[data-fly]'));
function close(){tr.forEach(function(t){t.setAttribute('aria-expanded','false');document.getElementById(t.dataset.fly).hidden=true})}
tr.forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();var p=document.getElementById(t.dataset.fly),open=p.hidden;close();if(open){p.hidden=false;t.setAttribute('aria-expanded','true')}})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.addEventListener('click',function(e){if(!dd.contains(e.target))close()});
dd.addEventListener('mouseleave',close);
dd.querySelectorAll('.fly-link').forEach(function(a){a.addEventListener('click',function(){close();var nv=document.getElementById('nav');if(nv)nv.classList.remove('open')})})})();
}catch(e){console.error("main.js block 25:",e)}

/* --- block 30 --- */
try{
(function(){var g=document.querySelector('#ourservices .os-grid');if(!g)return;
function toggle(c){var on=c.classList.contains('is-active');[].forEach.call(g.querySelectorAll('.is-active'),function(x){x.classList.remove('is-active')});if(!on)c.classList.add('is-active')}
g.addEventListener('click',function(e){var c=e.target.closest('.os-card');if(c)toggle(c)});
g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var c=e.target.closest('.os-card');if(c){e.preventDefault();toggle(c)}}});
document.addEventListener('click',function(e){if(!e.target.closest('#ourservices .os-card'))[].forEach.call(g.querySelectorAll('.is-active'),function(x){x.classList.remove('is-active')})})})();
}catch(e){console.error("main.js block 30:",e)}

/* --- block 31 --- */
try{
(function(){var g=document.querySelector('#studyindia .in-grid');if(!g)return;
function clear(){[].forEach.call(g.querySelectorAll('.is-active'),function(x){x.classList.remove('is-active')})}
function toggle(c){var on=c.classList.contains('is-active');clear();if(!on)c.classList.add('is-active')}
g.addEventListener('click',function(e){var c=e.target.closest('.ic-card');if(c)toggle(c)});
g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var c=e.target.closest('.ic-card');if(c){e.preventDefault();toggle(c)}}});
document.addEventListener('click',function(e){if(!e.target.closest('#studyindia .ic-card'))clear()})})();
}catch(e){console.error("main.js block 31:",e)}

/* --- block 32 (fabfix) --- */
try{
(function(){
 var wa=document.querySelector('.fab-wa');if(!wa)return;
 var mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
 if(!mobile)return; /* desktop keeps the normal wa.me link in a new tab */
 var msg=encodeURIComponent('Hi Max Consulting Services, I would like to know more about studying abroad.');
 wa.removeAttribute('target');
 wa.setAttribute('href','whatsapp://send?phone=917799799139&text='+msg);
 wa.addEventListener('click',function(e){
  e.preventDefault();
  var t=setTimeout(function(){window.location.href='https://wa.me/917799799139?text='+msg;},1200);
  document.addEventListener('visibilitychange',function(){if(document.hidden)clearTimeout(t);},{once:true});
  window.location.href='whatsapp://send?phone=917799799139&text='+msg;
 });
})();
}catch(e){console.error("main.js block 32:",e)}

/* --- block 33 --- */
try{
(function(){var dd=document.querySelector('#nav .dd');if(!dd)return;var a=dd.querySelector('a.has');
function set(o){dd.classList.toggle('op',o);a.setAttribute('aria-expanded',o)}
set(false);
a.addEventListener('click',function(e){e.preventDefault();set(!dd.classList.contains('op'))});
dd.querySelector('.sub').addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('click',function(e){if(!dd.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)})})();
}catch(e){console.error("main.js block 33:",e)}
