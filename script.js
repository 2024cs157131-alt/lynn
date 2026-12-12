(function(){
  var PHONE='254700123456';
  // ---- Domain offer modal settings ----
  var OFFER={enabled:true,domain:'kanyafarm.com',usd:101,rate:131.21,phone:'254723029744',showAfterSeconds:45,minScrollPercent:35,hideDays:3};
  var btn=document.getElementById('menuBtn'),list=document.getElementById('navList');
  btn.addEventListener('click',function(){var o=list.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  list.addEventListener('click',function(e){if(e.target.tagName==='A'){list.classList.remove('open');btn.setAttribute('aria-expanded','false')}});

  // filters
  var fb=document.querySelectorAll('.filters button');var cards=document.querySelectorAll('#grid .card');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('active')});b.classList.add('active');
    cards.forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.s!==b.dataset.f)});
  })});

  // load editable content (produce.json, updates.json)
  function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
  var TAGS={limited:'Limited Batch',growing:'Growing',waitlist:'Waitlist Open'};
  var BG={pumpkin:'#f6e4c6',butternut:'#f3e2c2',onion:'#ecd9de',greens:'#d8ebde'};
  function wire(){
    document.querySelectorAll('[data-wa]').forEach(function(a){
      a.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hello Kanya Farm, I would like to reserve: '+a.dataset.wa+'.');
      a.target='_blank';a.rel='noopener';
    });
  }
  fetch('produce.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){
    if(!j.items||!j.items.length)return;
    var g=document.getElementById('grid');
    g.innerHTML=j.items.map(function(p){
      var s=TAGS[p.status]?p.status:'growing',ic=BG[p.icon]?p.icon:'greens';
      return '<article class="card in" data-s="'+s+'"><div class="card-img" style="background:'+BG[ic]+'"><svg viewBox="0 0 120 100"><use href="#'+ic+'"/></svg><span class="tag '+s+'">'+TAGS[s]+'</span></div>'+
      '<div class="card-body"><h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p><div class="meta">'+esc(p.note)+'</div>'+
      '<a class="btn btn-wa btn-sm" data-wa="'+esc(p.name)+'" href="#order"><svg class="ic" aria-hidden="true"><use href="#i-wa"/></svg> Reserve via WhatsApp</a></div></article>';
    }).join('');
    cards=document.querySelectorAll('#grid .card');wire();
  }).catch(function(){});
  fetch('updates.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){
    var box=document.getElementById('posts');if(!j.posts||!j.posts.length)return;
    box.innerHTML=j.posts.slice(0,6).map(function(p){
      var d='';try{d=new Date(p.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){}
      return '<article class="post"><time>'+esc(d)+'</time><h3>'+esc(p.title)+'</h3><p>'+esc(p.text)+'</p></article>';
    }).join('');box.hidden=false;
  }).catch(function(){});

  // reserve buttons: open WhatsApp with produce prefilled
  document.querySelectorAll('[data-wa]').forEach(function(a){
    a.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hello Kanya Farm, I would like to reserve: '+a.dataset.wa+'.');
    a.target='_blank';a.rel='noopener';
  });

  // form -> WhatsApp
  var f=document.getElementById('waitlistForm'),msg=document.getElementById('formMsg');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f),n=(d.get('name')||'').trim(),p=(d.get('phone')||'').trim(),pr=d.get('produce'),l=d.get('location');
    msg.className='msg show err';
    if(!n||!p||!pr||!l){msg.textContent='Please fill in all the fields so we can reach you.';return}
    if(p.replace(/\D/g,'').length<9){msg.textContent='Please enter a valid phone / WhatsApp number.';return}
    var t='Hello Kanya Farm! Harvest waitlist request:\nName: '+n+'\nPhone: '+p+'\nInterested in: '+pr+'\nDelivery location: '+l;
    msg.className='msg show';msg.textContent='Thank you, '+n.split(' ')[0]+'! Opening WhatsApp to send your request…';
    if(window.KANYA_FORM_ENDPOINT){try{fetch(window.KANYA_FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:n,phone:p,produce:pr,location:l})})}catch(e){}}
    window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t),'_blank','noopener');
    f.reset();
  });

  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  }else els.forEach(function(el){el.classList.add('in')});

  // ---- Domain offer modal ----
  (function(){
    var m=document.getElementById('offerModal');if(!m||!OFFER.enabled)return;
    var testing=/[?&]offer=1/.test(location.search),KEY='kanyaOfferSeen';
    try{var t=+localStorage.getItem(KEY);if(!testing&&t&&Date.now()-t<OFFER.hideDays*864e5)return}catch(e){}
    var kes=(OFFER.usd*OFFER.rate).toLocaleString('en-KE',{minimumFractionDigits:2,maximumFractionDigits:2});
    document.getElementById('offerDomain').textContent=OFFER.domain;
    document.getElementById('offerUsd').textContent='$'+OFFER.usd;
    document.getElementById('offerKes').textContent='≈ KES '+kes;
    document.getElementById('offerRate').textContent='at a rate of '+OFFER.rate+' KES per USD';
    var text='Hello! I saw the Kanya Farm website and I am interested in buying the domain '+OFFER.domain+' for $'+OFFER.usd+' (about KES '+kes+' at a rate of '+OFFER.rate+'). Is it still available?';
    document.getElementById('offerWa').href='https://wa.me/'+OFFER.phone+'?text='+encodeURIComponent(text);
    var timeUp=false,scrolled=false,shown=false,last=null;
    function check(){if(!shown&&timeUp&&scrolled)open()}
    function open(){
      shown=true;last=document.activeElement;m.hidden=false;requestAnimationFrame(function(){m.classList.add('show')});
      document.getElementById('offerClose').focus();
    }
    function close(){
      m.classList.remove('show');setTimeout(function(){m.hidden=true},300);
      try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}
      if(last&&last.focus)last.focus();
    }
    setTimeout(function(){timeUp=true;check()},(testing?3:OFFER.showAfterSeconds)*1000);
    window.addEventListener('scroll',function(){
      var d=document.documentElement,p=(d.scrollTop+innerHeight)/d.scrollHeight*100;
      if(p>=OFFER.minScrollPercent){scrolled=true;check()}
    },{passive:true});
    document.getElementById('offerClose').addEventListener('click',close);
    document.getElementById('offerLater').addEventListener('click',close);
    document.getElementById('offerWa').addEventListener('click',function(){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}});
    m.addEventListener('click',function(e){if(e.target===m)close()});
    document.addEventListener('keydown',function(e){
      if(m.hidden)return;
      if(e.key==='Escape')close();
      if(e.key==='Tab'){var f=m.querySelectorAll('button,a[href]'),a=f[0],z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
        else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
    });
    if(testing){scrolled=true}
  })();
})();
