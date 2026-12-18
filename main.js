/* CatchRide shared behaviour: icons, reveal, WhatsApp links, UTM carry-over */
(function(){
  var C=window.CATCHRIDE||{};
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});

  // WhatsApp links: static href works without JS; JS adds a contextual message.
  window.crWa=function(t){return 'https://wa.me/'+C.waNumber+'?text='+encodeURIComponent(t)};
  document.querySelectorAll('[data-wa]').forEach(function(a){
    a.href=crWa(a.getAttribute('data-wa-msg')||C.helloMsg);
    a.target='_blank';a.rel='noopener noreferrer';
  });

  // Keep UTM / ad click parameters while navigating between pages.
  try{
    var keep=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'];
    var sp=new URLSearchParams(location.search),saved={};
    try{saved=JSON.parse(sessionStorage.getItem('cr_utm')||'{}')}catch(e){}
    keep.forEach(function(k){if(sp.get(k))saved[k]=sp.get(k)});
    try{sessionStorage.setItem('cr_utm',JSON.stringify(saved))}catch(e){}
    if(Object.keys(saved).length){
      document.querySelectorAll('a[href]').forEach(function(a){
        var h=a.getAttribute('href');
        if(!h||/^(#|mailto:|tel:|javascript:)/.test(h)||/^https?:/i.test(h)&&h.indexOf(location.origin)!==0)return;
        var u=new URL(h,location.href);
        if(u.origin!==location.origin&&location.protocol!=='file:')return;
        Object.keys(saved).forEach(function(k){if(!u.searchParams.has(k))u.searchParams.set(k,saved[k])});
        a.setAttribute('href',rel(h,u));
      });
    }
  }catch(e){}
  function rel(orig,u){ // rebuild a relative href with added query, keeping hash
    var base=orig.split('#')[0].split('?')[0],hash=orig.indexOf('#')>-1?'#'+orig.split('#')[1]:'';
    var q=new URLSearchParams(orig.indexOf('?')>-1?orig.split('?')[1].split('#')[0]:'');
    u.searchParams.forEach(function(v,k){if(!q.has(k))q.set(k,v)});
    var qs=q.toString();
    return base+(qs?'?'+qs:'')+hash;
  }

  // Scroll reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
  }else{document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})}


  // Fleet photos: if a photo file is missing, show the "Photo coming soon" tile instead of a broken image.
  function sweepImgs(){document.querySelectorAll('.vehicle-img img').forEach(function(i){if(i.complete&&i.naturalWidth===0&&window.crImgFail)crImgFail(i)})}
  sweepImgs();window.addEventListener('load',sweepImgs);

  window.crIcons=function(){if(window.lucide)lucide.createIcons()};
  window.addEventListener('load',crIcons);
  if(window.lucide)crIcons();
})();
