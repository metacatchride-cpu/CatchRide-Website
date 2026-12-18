/* Vehicle cards: "Book this unit" and detail dialog */
(function(){
  var C=window.CATCHRIDE,base=document.body.dataset.base||'';
  var modal=document.getElementById('vModal');
  var units={};C.fleet.forEach(function(c){c.units.forEach(function(u){units[u.id]=Object.assign({cat:c},u)})});

  document.querySelectorAll('[data-pick-svc]').forEach(function(b){b.addEventListener('click',function(){
    if(window.CRBooking){CRBooking.pick(b.dataset.pickSvc,b.dataset.pickUnit);if(modal&&modal.open)modal.close();CRBooking.scrollToForm()}
  })});
  if(!modal)return;
  var $=function(id){return document.getElementById(id)};
  document.querySelectorAll('[data-detail]').forEach(function(b){b.addEventListener('click',function(){
    var u=units[b.dataset.detail];if(!u)return;
    $('vmName').textContent=u.n;
    $('vmSpec').innerHTML=u.spec.split(' · ').map(function(s){return '<span class="chip">'+s.replace(/</g,'&lt;')+'</span>'}).join(' ');
    $('vmPrice').innerHTML='<span class="text-2xl font-extrabold">'+u.price+'</span><span class="text-sm text-forest/60"> / '+u.per+'</span>';
    $('vmImg').innerHTML=u.img?'<img src="'+base+u.img+'" alt="'+u.n.replace(/"/g,'&quot;')+'" width="800" height="500">':'<i data-lucide="car" class="w-10 h-10"></i><span>Photo coming soon</span>';
    $('vmImg').className='vehicle-img'+(u.img?'':' vehicle-ph');
    $('vmNote').textContent=u.cat.svc==='With Driver'?'Driver included. Photos are for reference only; the actual unit may vary depending on fleet availability.':'Photos are for reference only; the actual unit may vary depending on fleet availability.';
    var bk=$('vmBook');bk.dataset.pickSvc=u.cat.svc;bk.dataset.pickUnit=u.n;
    modal.showModal();if(window.crIcons)crIcons();
  })});
  $('vmBook').addEventListener('click',function(){CRBooking.pick(this.dataset.pickSvc,this.dataset.pickUnit);modal.close();CRBooking.scrollToForm()});
  $('vmClose').addEventListener('click',function(){modal.close()});
  modal.addEventListener('click',function(e){if(e.target===modal)modal.close()});
})();
