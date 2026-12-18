/* Shared booking enquiry form. Builds a WhatsApp message from the form; nothing is confirmed until CatchRide replies. */
(function(){
  var C=window.CATCHRIDE,form=document.getElementById('bookForm');
  if(!form)return;
  var $=function(id){return document.getElementById(id)};
  var SERVICES=['Airport Transfer','Self Drive','With Driver','Private Tour'];
  var hints={'Airport Transfer':'Share your guests, luggage, arrival date and destination. We confirm availability and the price on WhatsApp.',
    'Self Drive':'Pick a car and rent it by the day. Please read the self drive terms before you book.',
    'With Driver':'A private vehicle and driver, ready at your pick-up point.',
    'Private Tour':'A tour shaped around your interests, with a guide who speaks your language.'};
  var pref='';

  function pad(n){return n<10?'0'+n:''+n}
  var now=new Date(),today=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
  ['aDate','sDate','tDate'].forEach(function(id){var e=$(id);if(e)e.min=today});
  if($('dStart'))$('dStart').min=today+'T'+pad(now.getHours())+':'+pad(now.getMinutes());

  function setSvc(){
    var s=$('svc').value;
    form.querySelectorAll('.grp').forEach(function(g){
      var on=g.dataset.s===s;g.hidden=!on;
      g.querySelectorAll('input,select,textarea').forEach(function(i){i.disabled=!on});
    });
    $('hint').textContent=hints[s]||'';
    clearError();
  }
  function pick(svc,unit){
    if(SERVICES.indexOf(svc)<0)return;
    $('svc').value=svc;setSvc();pref='';
    if(!unit)return;
    if(svc==='Self Drive'){$('sFleet').value=unit}
    else if(svc==='With Driver'){var d=$('dVeh');d.value=unit;if(d.value!==unit){d.value='';pref=unit}}
  }
  window.CRBooking={pick:pick,setPref:function(v){pref=v},scrollToForm:function(){
    var b=$('book');if(b)b.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    setTimeout(function(){var n=$('bName');if(n)n.focus({preventScroll:true})},500)}};

  $('svc').addEventListener('change',function(){pref='';setSvc()});

  // Airport vehicle suggestion (same rules as the original site)
  function rec(){
    var el=$('rec');if(!el)return '';
    var p=+$('aPax').value||1,l=+$('aBag').value||0;
    var r=p>7?'Toyota Hiace (Commuter / Premio)':(p>6||l>4)?'Toyota Innova Zenix or Alphard':(p>3||l>2)?'Mitsubishi Xpander / Toyota Innova':'Honda Brio Satya / Toyota Agya';
    el.textContent=r;return r;
  }
  form.querySelectorAll('[data-step]').forEach(function(b){b.addEventListener('click',function(){
    var i=$(b.dataset.step);i.value=Math.max(+i.min,Math.min(+i.max,(+i.value||0)+ +b.dataset.d));rec();
  })});
  ['aPax','aBag'].forEach(function(id){var e=$(id);if(e)e.addEventListener('input',rec)});
  rec();

  // Deep links from other pages: ?svc=Self%20Drive&unit=Toyota%20Agya...
  var q=new URLSearchParams(location.search);
  var def=form.dataset.defaultService||'Airport Transfer';
  pick(q.get('svc')&&SERVICES.indexOf(q.get('svc'))>-1?q.get('svc'):def,q.get('unit'));

  function showError(msg,el){var e=$('formError');e.textContent=msg;if(el)el.focus()}
  function clearError(){var e=$('formError');if(e)e.textContent=''}

  form.addEventListener('submit',function(e){
    e.preventDefault();clearError();
    var v=function(id){return $(id).value.trim()},s=$('svc').value;
    var D=function(id){return new Date(v(id)+'T00:00').toLocaleDateString('en-GB',{dateStyle:'full'})};
    var dateIds={'Airport Transfer':'aDate','Self Drive':'sDate','Private Tour':'tDate'};
    var did=dateIds[s];
    if(did&&v(did)&&v(did)<today){showError('Please choose a date that is today or later.',$(did));return}
    if(s==='With Driver'&&v('dStart')&&new Date(v('dStart'))<new Date(Date.now()-60000)){showError('Please choose a start time in the future.',$('dStart'));return}
    var L;
    if(s==='Airport Transfer')L=[['Guests',v('aPax')],['Luggage',v('aBag')],['Arrival date',D('aDate')],['Destination',v('aDest')],['Suggested vehicle',rec()]].concat(v('aNote')?[['Notes',v('aNote')]]:[]);
    else if(s==='Self Drive')L=[['Nationality',v('sNat')],['Fleet',v('sFleet')],['Pick-up date',D('sDate')],['Rental duration',v('sDays')+' day(s)']];
    else if(s==='With Driver'){var veh=v('dVeh')||pref;L=[['People',v('dPax')],['Pick-up point',v('dPick')],['Start',new Date(v('dStart')).toLocaleString('en-GB',{dateStyle:'full',timeStyle:'short'})]].concat(veh?[['Vehicle',veh]]:[])}
    else L=[['People',v('tPax')],['Interests',v('tInt')],['Travel date',D('tDate')]].concat($('tLang').value?[['Guide language',v('tLang')]]:[]);
    var msg="Hello CatchRide, I'd like to enquire about *"+s+"*:\n\n*Name:* "+v('bName')+"\n"+L.map(function(x){return '*'+x[0]+':* '+x[1]}).join('\n')+"\n\nPlease confirm availability and the total price. Thank you!";
    if(window.crTrack)crTrack('Lead',{content_name:s});
    window.open(crWa(msg),'_blank','noopener');
  });
})();
