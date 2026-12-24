/* Navigation, footer converter and footer links */
(function(){
  var $=function(i){return document.getElementById(i)};
  var nav=$('nav'),menu=$('menu'),head=document.querySelector('header');

  /* Current page in the menu */
  var MAP={'#destinations':/^#(destinations|all-countries|study-\w\w)$/,'#india':/^#india$/,'#finder':/^#finder$/,'#calculator':/^#calculator$/,'#why':/^#why$/,'#contact':/^#contact$/};
  function mark(){[].forEach.call(nav.querySelectorAll(':scope>a,:scope>.dd>a'),function(a){var m=MAP[a.getAttribute('href')];if(m&&m.test(location.hash))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  addEventListener('hashchange',mark);mark();
  function stick(){head.classList.toggle('stuck',scrollY>12)}
  addEventListener('scroll',stick,{passive:true});stick();
  function shut(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  document.addEventListener('click',function(e){if(!head.contains(e.target)||e.target===head)shut()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});
  nav.addEventListener('click',function(e){var a=e.target.closest('a,button');if(a&&!a.classList.contains('has'))shut()});

  /* Study Abroad menu: every destination, with its photo */
  var sub=nav.querySelector('.dd .sub');sub.className='sub mega';sub.innerHTML='';
  [].forEach.call(document.querySelectorAll('#destinations .dest'),function(d){
    var a=document.createElement('a'),t=document.createElement('span'),n=document.createElement('span');
    a.href=d.getAttribute('href');t.className='t';t.setAttribute('aria-hidden','true');t.style.backgroundImage=d.querySelector('.pic').style.backgroundImage;
    n.textContent=d.querySelector('.txt b').textContent;a.append(t,n);sub.appendChild(a);
  });

  /* Footer destinations open their own country page */
  var code={};[].forEach.call(document.querySelectorAll('#destinations .dest'),function(a){code[a.querySelector('.txt b').textContent.replace(/[()]/g,'')]=a.getAttribute('href')});
  [].forEach.call(document.querySelectorAll('.fcols a'),function(a){var h=code[a.textContent.trim()];if(h)a.href=h});

  /* GPA calculator: percentage to GPA, and scale to scale. All results are estimates. */
  var out=$('gout');
  if(!out)return;
  var F={x95:[function(p){return p/9.5},'percentage \u00f7 9.5'],
         m05:[function(p){return p/10+.5},'percentage \u00f7 10 + 0.5'],
         m075:[function(p){return p/10+.75},'percentage \u00f7 10 + 0.75'],
         x10:[function(p){return p/10},'percentage \u00f7 10']};
  function two(n){return n.toFixed(2)}
  function one(n){return Number(n).toFixed(1)}
  function clear(){out.textContent='';out.className=''}
  function read(id,max){
    var el=$(id),v=el.value===''?NaN:Number(el.value);
    if(v>=0&&v<=max)return v;
    out.className='bad';out.textContent='Enter a number from 0 to '+max+'.';el.focus();return null;
  }
  function show(main,note){
    out.className='ok';out.innerHTML='<b></b><span></span>';
    out.firstChild.textContent=main;out.lastChild.textContent=note;
  }
  $('gp-p').addEventListener('submit',function(e){
    e.preventDefault();clear();
    var p=read('pc',100);if(p===null)return;
    var S=+$('pt').value,k=S===10?F[$('gm').value]:[function(x){return x*S/100},'percentage \u00f7 100 \u00d7 '+one(S)];
    show(two(p)+'% \u2248 '+two(Math.min(S,k[0](p)))+' GPA on a '+one(S)+' scale','Estimate using '+k[1]+'.');
  });
  $('gp-s').addEventListener('submit',function(e){
    e.preventDefault();clear();
    var A=+$('sf').value,B=+$('st').value,g=read('sg',A);if(g===null)return;
    show(two(g)+' / '+one(A)+' \u2248 '+two(g/A*B)+' / '+one(B),'Estimate using a proportional formula: GPA \u00f7 '+one(A)+' \u00d7 '+one(B)+'.');
  });
  $('pt').addEventListener('change',function(){$('gmw').hidden=this.value!=='10'});
  [].forEach.call(document.querySelectorAll('.gp-f'),function(f){f.addEventListener('input',clear)});
  var tabs=document.querySelectorAll('.gp-tabs button');
  [].forEach.call(tabs,function(t){t.addEventListener('click',function(){
    [].forEach.call(tabs,function(o){var on=o===t;o.setAttribute('aria-pressed',on);$(o.dataset.tab).hidden=!on});clear();
  })});
})();

/* Email links: computers open Gmail compose, phones open the mail app */
(function(){
  if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))return;
  [].forEach.call(document.querySelectorAll('a[href^="mailto:Info@maxconsultingservices.in"]'),function(a){
    a.href='https://mail.google.com/mail/?view=cm&fs=1&to=Info@maxconsultingservices.in';
    a.target='_blank';a.rel='noopener';
  });
})();
