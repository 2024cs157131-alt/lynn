(function(){
  var PHONE='254726916908';
  var btn=document.getElementById('menuBtn'),list=document.getElementById('navList');
  btn.addEventListener('click',function(){var o=list.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  list.addEventListener('click',function(e){if(e.target.tagName==='A'){list.classList.remove('open');btn.setAttribute('aria-expanded','false')}});

  // filters
  var fb=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('#grid .card');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('active')});b.classList.add('active');
    cards.forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.s!==b.dataset.f)});
  })});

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
