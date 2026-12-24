/* Education loan calculator.
   Method: simple interest on the money released during study + grace period,
   then equal monthly instalments (EMI) on the reducing balance. */
(function(){
  function calc(o){
    var m=o.rate/1200,n=Math.max(1,Math.round(o.years*12)),mo=o.course+o.grace;
    var k=o.yearly?Math.max(1,Math.ceil(o.course/12)):1,mi=0;
    for(var j=0;j<k;j++)mi+=o.P/k*m*Math.max(0,mo-12*j);
    var B=o.cap?o.P+mi:o.P,g=Math.pow(1+m,n),emi=m?B*m*g/(g-1):B/n;
    var total=emi*n+(o.cap?0:mi);
    return {m:m,n:n,mo:mo,k:k,mi:mi,B:B,emi:emi,total:total,interest:total-o.P,study1:o.P/k*m,study2:o.P*m};
  }
  function schedule(B,m,n,emi){
    var rows=[],bal=B;
    for(var y=0;y*12<n;y++){var op=bal,it=0,pr=0;for(var i=0;i<12&&y*12+i<n;i++){var x=bal*m;it+=x;pr+=emi-x;bal-=emi-x}rows.push([y+1,op,pr,it,Math.max(0,bal)])}
    return rows;
  }
  window.MaxLoan={calc:calc,schedule:schedule};

  var root=document.getElementById('calculator');if(!root||!root.querySelector('.el'))return;
  var $=function(i){return document.getElementById('el-'+i)};
  var F=[].slice.call(root.querySelectorAll('.el-f[data-k]')),V={},A={},own=false,cap=false,yearly=false;
  /* Rupees for one unit of each currency. Used until today's rates load, or when offline (22 Dec 2026). */
  var RATE={INR:1,USD:92.5,GBP:118.05,CAD:64.11,AUD:60,EUR:98.84,NZD:49.64,SGD:70.98,AED:25.18,CHF:106.59,SEK:8.79,DKK:13.22,PLN:22.33,HUF:.2704,CZK:4.038,GEL:35.74,MYR:22.06,JPY:.5714,KRW:.0694,CNY:13.77,VND:.003545,MUR:1.943};
  var SYM={INR:'₹',USD:'$',GBP:'£',CAD:'C$',AUD:'A$',EUR:'€',NZD:'NZ$',SGD:'S$',MYR:'RM',JPY:'¥',KRW:'₩',CNY:'CN¥',VND:'₫'};
  var cur='INR',rate=1,day='',mine=false;
  function num(n){return Math.round(n).toLocaleString(cur==='INR'?'en-IN':'en-US')}
  function inCur(rs){var s=SYM[cur]||cur+' ';return s+num(rs/rate)}
  function nice(n){var p=Math.pow(10,Math.floor(Math.log10(n))),m=n/p;return Math.max(1,(m<1.5?1:m<3.5?2:m<7.5?5:10)*p)}
  function sig(n){return n>=10?+n.toFixed(2):+n.toPrecision(4)}
  function r(n){return '₹'+Math.round(n).toLocaleString('en-IN')}
  function words(n){return n>=1e7?'₹'+(n/1e7).toFixed(2).replace(/\.?0+$/,'')+' crore':n>=1e5?'₹'+(n/1e5).toFixed(2).replace(/\.?0+$/,'')+' lakh':r(n)}

  F.forEach(function(f){
    var k=f.dataset.k,t=f.querySelector('.el-v'),s=f.querySelector('[type=range]'),money=f.hasAttribute('data-money');
    var top=+s.max,st=+s.step;
    f.scale=function(){if(money){s.step=cur==='INR'?st:nice(st/rate);s.max=cur==='INR'?top:Math.ceil(top/rate/s.step)*s.step}};
    f.put=function(v,skip){
      v=Math.min(+s.max,Math.max(+s.min,v||0));A[k]=v;V[k]=money?v*rate:v;s.value=v;
      if(!skip)t.value=money?num(v):v;
      s.style.setProperty('--p',(v-s.min)/(s.max-s.min)*100+'%');
      if(money){var q=f.querySelector('.el-eq');q.hidden=cur==='INR';q.textContent='= '+r(V[k])}
    };
    function touched(){if(k==='loan')own=true;if(k==='rate')$('lender').value=''}
    t.addEventListener('input',function(){touched();f.put(parseFloat(t.value.replace(/[^\d.]/g,'')),true);update()});
    t.addEventListener('change',function(){f.put(A[k]);update()});
    s.addEventListener('input',function(){touched();f.put(+s.value);update()});
    f.put(+s.value);
  });
  function field(k){return F.filter(function(f){return f.dataset.k===k})[0]}

  /* Currency: switching converts the amounts; editing the rate keeps them and updates the rupees */
  function fxNote(){
    var on=cur!=='INR';$('ratew').hidden=$('fxn').hidden=!on;$('fxu').textContent='1 '+cur+' = ₹';
    $('fxn').textContent=mine?'Using your own rate.':(day?'Daily rate, updated '+day+'. ':'Saved rate from 22 Dec 2026. ')+'Your bank’s rate can differ, so you can change it.';
  }
  function setRate(v,keep){
    var old={};F.forEach(function(f){var k=f.dataset.k;if(f.hasAttribute('data-money'))old[k]=keep?A[k]:V[k]/v});
    rate=v;F.forEach(function(f){var k=f.dataset.k;if(k in old){f.scale();f.querySelector('.el-s').textContent=SYM[cur]||cur;f.put(old[k])}});
  }
  $('cur').addEventListener('change',function(){cur=this.value;mine=false;setRate(RATE[cur]);$('fxr').value=sig(rate);fxNote();update()});
  $('fxr').addEventListener('input',function(){var v=parseFloat(this.value.replace(/[^\d.]/g,''));if(!(v>0))return;mine=true;setRate(v,true);fxNote();update()});
  $('fxr').addEventListener('change',function(){this.value=sig(rate)});
  function live(d){
    for(var c in RATE)if(c!=='INR'&&d.r[c]>0)RATE[c]=1/d.r[c];
    day=new Date(d.t).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
    if(cur!=='INR'&&!mine){setRate(RATE[cur],true);$('fxr').value=sig(rate);update()}fxNote();
  }
  var asked=false;
  function rates(){
    if(asked||location.hash!=='#calculator')return;asked=true;
    try{var c=JSON.parse(localStorage.getItem('max-fx'));if(c&&Date.now()-c.at<432e5){live(c);return}}catch(e){}
    fetch('https://open.er-api.com/v6/latest/INR').then(function(x){return x.json()}).then(function(j){
      if(j.result!=='success')return;var d={r:j.rates,t:j.time_last_update_unix*1000,at:Date.now()};
      try{localStorage.setItem('max-fx',JSON.stringify(d))}catch(e){}live(d);
    }).catch(function(){asked=false});
  }
  addEventListener('hashchange',rates);

  /* Starting rates of the rupee lenders already listed on the site */
  ((window.SITE_DATA&&SITE_DATA.s12_L)||[]).forEach(function(x){
    var m=x[3].match(/([\d.]+)%/);if(!m||!/Indian/.test(x[2]))return;
    var o=document.createElement('option');o.value=parseFloat(m[1]);o.textContent=x[0].replace(/ \(.*/,'')+' (from '+parseFloat(m[1])+'%)';$('lender').appendChild(o);
  });
  $('lender').addEventListener('change',function(){if(this.value){field('rate').put(+this.value);update()}});
  $('auto').addEventListener('click',function(){own=false;update()});

  function toggle(attr,fn){
    var bs=[].slice.call(root.querySelectorAll('['+attr+']'));
    bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(o){o.setAttribute('aria-pressed',o===b)});fn(b.getAttribute(attr)==='1');update()})});
  }
  toggle('data-el-cap',function(v){cap=v});toggle('data-el-yearly',function(v){yearly=v});

  function opts(x){var o={P:V.loan,rate:V.rate,years:V.years,course:V.course,grace:V.grace,cap:cap,yearly:yearly};for(var k in x)o[k]=x[k];return o}
  function update(){
    var cost=V.tuition+V.living+V.other,need=Math.max(0,cost-V.scholar-V.own);
    if(!own)field('loan').put(need/rate);
    $('auto').hidden=!own;$('need').textContent=own?'You entered this amount. Costs suggest '+r(need)+'.':'Costs minus scholarship and savings.';
    var x=calc(opts()),pc=x.total?V.loan/x.total*100:100;
    $('emi').textContent=r(x.emi);
    $('emi-c').hidden=$('tot-c').hidden=cur==='INR';$('emi-c').textContent='about '+inCur(x.emi)+' a month';$('tot-c').textContent='Total is about '+inCur(x.total)+' at today’s rate.';
    $('emi-n').textContent='for '+x.n+' months, starting '+(x.mo?x.mo+' months after the loan begins':'straight away');
    $('study').textContent=cap?'₹0':(x.k>1?r(x.study1)+' to '+r(x.study2):r(x.study2));
    $('cost').textContent=r(cost);$('amt').textContent=r(V.loan);$('mi').textContent=r(x.mi);
    $('start').textContent=r(x.B);$('int').textContent=r(x.interest);$('tot').textContent=r(x.total);
    $('donut').style.setProperty('--p',pc+'%');$('donut-t').textContent=Math.round(100-pc)+'%';
    $('donut').setAttribute('aria-label','Loan '+r(V.loan)+', interest '+r(x.interest));
    var a=calc(opts({cap:false})),b=calc(opts({cap:true})),save=b.total-a.total;
    $('tip').textContent=save>1?(cap?'Paying the interest while studying would save ':'Paying the interest while studying saves ')+r(save)+' overall.':'';
    $('tip').hidden=!(save>1);

    $('cmp').innerHTML=[5,7,10,12,15].map(function(y){var c=calc(opts({years:y}));
      return '<button type="button" data-y="'+y+'" aria-pressed="'+(y===V.years)+'"><b>'+y+' years</b><span>'+r(c.emi)+'<small>EMI a month</small></span><span>'+words(c.interest)+'<small>total interest</small></span></button>'}).join('');

    $('s1').innerHTML=r(cost)+' costs &minus; '+r(V.scholar)+' scholarship &minus; '+r(V.own)+' own savings'+(own?', changed by you to ':' = ')+'<b>'+r(V.loan)+'</b>';
    $('s2').innerHTML=(x.k>1?'The loan is released in '+x.k+' yearly parts, each charged only from its release date':r(V.loan)+' &times; '+V.rate+'% &times; '+x.mo+' &divide; 12 months')+' = <b>'+r(x.mi)+'</b>';
    $('s3').innerHTML=cap?r(V.loan)+' + '+r(x.mi)+' interest = <b>'+r(x.B)+'</b>':'You have already paid the interest, so repayment starts on <b>'+r(x.B)+'</b>';
    $('s4').innerHTML='P = '+r(x.B)+', R = '+V.rate+'% &divide; 12 = '+(x.m*100).toFixed(4)+'% a month, N = '+x.n+' months. EMI = <b>'+r(x.emi)+'</b>';
    $('rows').innerHTML=schedule(x.B,x.m,x.n,x.emi).map(function(q){return '<tr><th scope="row">'+q[0]+'</th>'+q.slice(1).map(function(v){return '<td>'+r(v)+'</td>'}).join('')+'</tr>'}).join('');
    lead='Loan '+r(V.loan)+(cur==='INR'?'':' ('+inCur(V.loan)+' at ₹'+sig(rate)+')')+', rate '+V.rate+'%, repayment '+V.years+' years, study + grace '+x.mo+' months, '+(cap?'interest added to loan':'interest paid while studying')+', EMI '+r(x.emi);
  }
  var lead='';
  $('cmp').addEventListener('click',function(e){var b=e.target.closest('[data-y]');if(!b)return;var y=b.dataset.y;field('years').put(+y);update();$('cmp').querySelector('[data-y="'+y+'"]').focus()});
  window.MaxLoan.summary=function(){return lead};
  update();rates();
})();
