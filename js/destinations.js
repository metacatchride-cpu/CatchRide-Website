/* Destination planner: multi-select, summary, hand-off to the Private Tour enquiry */
(function(){
  var C=window.CATCHRIDE,cards=document.querySelectorAll('.dest');
  if(!cards.length)return;
  var $=function(id){return document.getElementById(id)};
  var sel=new Set();
  function planText(){
    return C.destinations.map(function(c,ci){
      var n=c.items.filter(function(_,ii){return sel.has(ci+'-'+ii)}).map(function(x){return x[0]});
      return n.length?'• '+c.t+': '+n.join(', '):'';
    }).filter(Boolean).join('\n');
  }
  function upd(){
    var on=sel.size>0;
    $('cnt').textContent=sel.size;
    var bar=$('bar');bar.classList.toggle('translate-y-[140%]',!on);bar.classList.toggle('opacity-0',!on);bar.classList.toggle('pointer-events-none',!on);
    bar.setAttribute('aria-hidden',on?'false':'true');
    var fw=$('floatWa');if(fw)fw.style.bottom=on?'6rem':'';
    var s=$('planSummary');
    if(s){s.textContent=on?planText():'No destinations selected yet. Tap + on a card to add it.';}
    var b=$('planBtn');if(b)b.disabled=!on;
  }
  cards.forEach(function(d){
    var btn=d.querySelector('.add');
    function toggle(){
      var id=d.dataset.id,on=!sel.has(id);on?sel.add(id):sel.delete(id);
      d.classList.toggle('sel',on);btn.setAttribute('aria-pressed',on);upd();
    }
    d.addEventListener('click',function(e){if(e.target.closest('.add'))return;toggle()});
    btn.addEventListener('click',toggle);
  });
  function reset(){sel.clear();cards.forEach(function(d){d.classList.remove('sel');d.querySelector('.add').setAttribute('aria-pressed','false')});upd()}
  function plan(e){
    if(!sel.size)return;
    if(e)e.preventDefault();
    CRBooking.pick('Private Tour');
    var t=$('tInt');t.value="Places I'd like to visit:\n"+planText();
    CRBooking.scrollToForm();
  }
  $('clr').addEventListener('click',reset);
  var rs=$('planReset');if(rs)rs.addEventListener('click',reset);
  $('send').addEventListener('click',plan);
  var pb=$('planBtn');if(pb)pb.addEventListener('click',plan);
  upd();
})();
