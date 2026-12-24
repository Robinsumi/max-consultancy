/* Sends form details to MAX.
   With a Web3Forms key: by email. Without one, or if the email fails: through WhatsApp,
   so an enquiry is never lost silently. */
(function(){
  var C=window.LEAD_CONFIG||{};
  var hasKey=!!C.web3formsKey&&C.web3formsKey.indexOf('PASTE')!==0;

  function label(el){
    var l=el.labels&&el.labels[0];
    if(l){var t=[].map.call(l.childNodes,function(n){return n.nodeType===3?n.textContent:''}).join(' ').replace(/\s+/g,' ').trim();if(t)return t}
    return el.getAttribute('aria-label')||el.getAttribute('placeholder')||el.name||el.id||'Field';
  }
  function collect(form){
    var out=[];
    [].forEach.call(form.elements,function(el){
      if(/^(submit|button|checkbox|radio|hidden|fieldset)$/.test(el.type))return;
      var v=(el.value||'').trim();if(v)out.push([label(el),v]);
    });
    return out;
  }
  function waUrl(title,pairs){
    var msg='Hello MAX Consulting Services, I would like to enquire ('+title+').\n\n'+pairs.map(function(p){return p[0]+': '+p[1]}).join('\n');
    return 'https://wa.me/'+(C.whatsapp||'917799799139')+'?text='+encodeURIComponent(msg);
  }
  /* Resolves to {sent:true} or {sent:false,url,failed} */
  function send(title,pairs){
    var url=waUrl(title,pairs);
    if(!hasKey)return Promise.resolve({sent:false,url:url});
    var body={access_key:C.web3formsKey,subject:'New enquiry: '+title,from_name:C.siteName||'Website',form:title,page:location.href};
    pairs.forEach(function(p){body[p[0]]=p[1]});
    return fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json()})
      .then(function(j){if(!j.success)throw new Error(j.message);return {sent:true}})
      .catch(function(e){console.error('Lead email failed:',e);return {sent:false,failed:true,url:url}});
  }
  /* Email link: the phone's mail app, or Gmail on a computer */
  function mailUrl(title,pairs){
    var su=encodeURIComponent('Enquiry: '+title),b=encodeURIComponent('Hello MAX Consulting Services,\n\nI would like to enquire ('+title+').\n\n'+pairs.map(function(p){return p[0]+': '+p[1]}).join('\n')+'\n\nThank you.'),to=C.email||'Info@maxconsultingservices.in';
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)?'mailto:'+to+'?subject='+su+'&body='+b:'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+su+'&body='+b;
  }
  function markDone(){try{localStorage.setItem('max-lead-done',Date.now())}catch(e){}window.dispatchEvent(new Event('max-lead'))}

  /* Shows the outcome in `box`; opens WhatsApp when that is how the details travel */
  function finish(box,res,name){
    var first=(name||'').trim().split(/\s+/)[0],h=document.createElement('b'),p=document.createElement('p');
    box.innerHTML='';box.classList.add('lead-ok');
    if(res.sent){
      h.textContent='Thank you'+(first?', '+first:'')+'.';
      p.textContent='We have your details. A counsellor will call you soon.';
      box.append(h,p);
    }else{
      h.textContent='One last step'+(first?', '+first:'');
      p.textContent=(res.failed?'We could not send your details from here. ':'Your details are ready. ')+'Press Send in '+(res.mail?'your email':'WhatsApp')+' and a counsellor will contact you.';
      var a=document.createElement('a');a.className='btn gold';a.href=res.url;a.target='_blank';a.rel='noopener';a.textContent=res.mail?'Open Email':'Open WhatsApp';
      box.append(h,p,a);
      if(!res.failed){if(/^mailto:/.test(res.url))location.href=res.url;else window.open(res.url,'_blank','noopener')}
    }
    box.hidden=false;
  }
  window.MaxLead={send:send,waUrl:waUrl,mailUrl:mailUrl,collect:collect,finish:finish,markDone:markDone,hasKey:hasKey};

  /* Mobile numbers: 10 digits starting 6-9 for India, or an international number with + */
  function phoneOk(v){v=v.replace(/[\s\-().]/g,'');return /^(\+?91|0)?[6-9]\d{9}$/.test(v)||/^\+[1-9]\d{8,14}$/.test(v)}
  window.MaxLead.phoneOk=phoneOk;
  document.addEventListener('input',function(e){
    var el=e.target;if(el.type!=='tel')return;
    el.setCustomValidity(el.value&&!phoneOk(el.value)?'Enter a 10-digit mobile number, or start with + and the country code.':'');
  });

  /* Contact and Study in India enquiry forms */
  [['cpform','cpthanks','Contact page'],['ipform','ipthanks','Study in India']].forEach(function(x){
    var f=document.getElementById(x[0]),box=document.getElementById(x[1]);if(!f||!box)return;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var b=f.querySelector('[type=submit]'),pairs=collect(f),name=f.elements[0].value;
      b.disabled=true;
      send(x[2],pairs).then(function(r){b.disabled=false;finish(box,r,name);markDone();if(!r.failed)f.reset()});
    });
  });
})();
