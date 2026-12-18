/* Accessible mobile menu */
(function(){
  var btn=document.getElementById('menuBtn'),menu=document.getElementById('mobileMenu');
  if(!btn||!menu)return;
  function set(open){
    menu.classList.toggle('hidden',!open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  btn.addEventListener('click',function(){set(menu.classList.contains('hidden'))});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.classList.contains('hidden')){set(false);btn.focus()}});
  window.matchMedia('(min-width:768px)').addEventListener('change',function(m){if(m.matches)set(false)});
})();
