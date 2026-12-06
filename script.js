(function(){
  var PHONE='254726916908';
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
      '<a class="btn btn-wa btn-sm" data-wa="'+esc(p.name)+'" href="#order">Reserve via WhatsApp</a></div></article>';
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
})();
