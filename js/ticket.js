/* Boarding-pass forms: the welcome popup and the ticket on the home page */
(function(){
  var C=window.LEAD_CONFIG||{},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(calm)[].forEach.call(document.querySelectorAll('.tk-sky svg'),function(s){s.pauseAnimations();s.setCurrentTime(2.4)});

  [].forEach.call(document.querySelectorAll('.tk:not(.sq)'),function(tk){
    var f=tk.querySelector('form'),box=tk.querySelector('.tk-done');
    f.addEventListener('submit',function(e){
      e.preventDefault();if(tk.classList.contains('depart'))return;
      var pairs=MaxLead.collect(f),name=f.elements.student.value,b=f.querySelector('[type=submit]');
      b.disabled=true;
      if(!calm)tk.classList.add('depart');
      var flown=new Promise(function(r){setTimeout(r,calm?0:1500)});
      Promise.all([MaxLead.send(tk.dataset.title,pairs),flown]).then(function(r){
        tk.classList.remove('depart');b.disabled=false;f.hidden=true;
        MaxLead.finish(box,r[0],name);MaxLead.markDone();
      });
    });
  });

  /* Popup: opens soon after arrival, and again after it is closed without details */
  var d=document.getElementById('tkpop');if(!d||!d.showModal)return;
  var timer=0,again=+C.popupRepeatAfter,DAYS=30;
  function done(){try{return Date.now()-(+localStorage.getItem('max-lead-done')||0)<DAYS*864e5}catch(e){return false}}
  function busy(){
    var a=document.activeElement,nav=document.getElementById('nav');
    return document.hidden||document.querySelector('dialog[open]')||(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))||(nav&&nav.classList.contains('open'));
  }
  /* One popup for every "book" and "callback" button; the wording follows the button */
  var T={
    welcome:['Your study journey starts here','Tell us about you and a counsellor will guide you.'],
    callback:['Request a callback','Leave your details and we will call you back.'],
    counselling:['Find your dream university','A counsellor helps you choose a country, course and university.'],
    loan:['Check loan eligibility','We will check your options with our loan partners.'],
    test:['Start your test prep','We will suggest the right course for you.'],
    discount:['Get your discount code','Share your details and we will send your code.'],
    partner:['Partner with us','Our team will get in touch with you.'],
    masterclass:['Reserve your seat','We will confirm the session with you.']
  };
  var tk=d.querySelector('.tk'),f=d.querySelector('form'),box=d.querySelector('.tk-done'),topic='',extra='';
  function open(key,more){
    var t=T[key]||T.callback;topic=t[0];extra=more||'';
    document.getElementById('tkpop-h').textContent=t[0];document.getElementById('tkpop-s').textContent=t[1];
    f.hidden=false;box.hidden=true;d.showModal();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-pop]');if(!b)return;
    [].forEach.call(document.querySelectorAll('dialog[open]'),function(o){o.close()});
    clearTimeout(timer);open(b.getAttribute('data-pop'),b.id==='talk'&&window.MaxLoan?MaxLoan.summary():'');
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();if(tk.classList.contains('depart'))return;
    var mail=e.submitter&&e.submitter.value==='mail',pairs=MaxLead.collect(f),name=f.elements.student.value;
    if(extra)pairs.push(['Loan details',extra]);
    var go=mail&&MaxLead.hasKey?MaxLead.send(topic,pairs):Promise.resolve({sent:false,mail:mail,url:mail?MaxLead.mailUrl(topic,pairs):MaxLead.waUrl(topic,pairs)});
    if(!calm)tk.classList.add('depart');
    Promise.all([go,new Promise(function(r){setTimeout(r,calm?0:1500)})]).then(function(r){
      tk.classList.remove('depart');f.hidden=true;MaxLead.finish(box,r[0],name);MaxLead.markDone();f.reset();
    });
  });
  function plan(sec){clearTimeout(timer);timer=setTimeout(show,sec*1000)}
  function show(){
    if(done())return;
    if(busy()){plan(3);return}            /* never interrupt someone who is typing */
    open('welcome');
  }
  d.querySelector('.tk-x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('close',function(){if(again>0&&!done())plan(again)});
  window.addEventListener('max-lead',function(){clearTimeout(timer)});
  if(!done())plan(C.popupFirstDelay>=0?+C.popupFirstDelay:3);
})();
