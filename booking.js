/* Shared booking enquiry form. Builds a WhatsApp message from the form; nothing is confirmed until CatchRide replies. */
(function(){
  var C=window.CATCHRIDE,form=document.getElementById('bookForm');
  if(!form)return;
  var $=function(id){return document.getElementById(id)};
  var SERVICES=['Airport Transfer','Car Rental','Private Charter','Private Tour'];
  // Old names still work for bookmarked links and ads.
  var LEGACY={'Self Drive':'Car Rental','With Driver':'Private Charter'};
  var hints={'Airport Transfer':'Share your guests, luggage, arrival date and destination. We confirm availability and the price on WhatsApp.',
    'Car Rental':'Pick a car, how many vehicles you need, and your pick-up and return dates. Choose with or without a driver. Please read the car rental terms before you book.',
    'Private Charter':'A private vehicle and driver, ready at your pick-up point.',
    'Private Tour':'A tour shaped around your interests, with a guide who speaks your language.'};
  var pref='';

  function pad(n){return n<10?'0'+n:''+n}
  var now=new Date(),today=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
  ['aDate','sDate','sReturn','tDate'].forEach(function(id){var e=$(id);if(e)e.min=today});
  if($('dStart'))$('dStart').min=today+'T'+pad(now.getHours())+':'+pad(now.getMinutes());

  // Car Rental: the return date can never be before the pick-up date.
  var sD=$('sDate'),sR=$('sReturn');
  function syncReturn(){
    if(!sD||!sR)return;
    var m=sD.value||today;sR.min=m;
    if(sR.value&&sR.value<m)sR.value=m;
  }
  if(sD)sD.addEventListener('change',syncReturn);
  syncReturn();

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
    svc=LEGACY[svc]||svc;
    if(SERVICES.indexOf(svc)<0)return;
    $('svc').value=svc;setSvc();pref='';
    if(!unit)return;
    if(svc==='Car Rental'){$('sFleet').value=unit}
    else if(svc==='Private Charter'){var d=$('dVeh');d.value=unit;if(d.value!==unit){d.value='';pref=unit}}
  }
  window.CRBooking={pick:pick,setPref:function(v){pref=v},scrollToForm:function(){
    var b=$('book');if(b)b.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    setTimeout(function(){var n=$('bName');if(n)n.focus({preventScroll:true})},500)}};

  $('svc').addEventListener('change',function(){pref='';setSvc()});

  form.querySelectorAll('[data-step]').forEach(function(b){b.addEventListener('click',function(){
    var i=$(b.dataset.step);i.value=Math.max(+i.min,Math.min(+i.max,(+i.value||0)+ +b.dataset.d));
  })});

  // Deep links from other pages: ?svc=Car%20Rental&unit=Toyota%20Agya...
  var q=new URLSearchParams(location.search);
  var def=LEGACY[form.dataset.defaultService]||form.dataset.defaultService||'Airport Transfer';
  var qs=LEGACY[q.get('svc')]||q.get('svc');
  pick(qs&&SERVICES.indexOf(qs)>-1?qs:def,q.get('unit'));

  function showError(msg,el){var e=$('formError');e.textContent=msg;if(el)el.focus()}
  function clearError(){var e=$('formError');if(e)e.textContent=''}

  form.addEventListener('submit',function(e){
    e.preventDefault();clearError();
    var v=function(id){return $(id).value.trim()},s=$('svc').value;
    var D=function(id){return new Date(v(id)+'T00:00').toLocaleDateString('en-GB',{dateStyle:'full'})};
    var dateIds={'Airport Transfer':'aDate','Car Rental':'sDate','Private Tour':'tDate'};
    var did=dateIds[s];
    if(did&&v(did)&&v(did)<today){showError('Please choose a date that is today or later.',$(did));return}
    if(s==='Car Rental'&&v('sReturn')&&v('sDate')&&v('sReturn')<v('sDate')){showError('The return date must be the same day as pick-up, or later.',$('sReturn'));return}
    if(s==='Private Charter'&&v('dStart')&&new Date(v('dStart'))<new Date(Date.now()-60000)){showError('Please choose a start time in the future.',$('dStart'));return}
    var L;
    if(s==='Airport Transfer')L=[['Guests',v('aPax')],['Luggage',v('aBag')],['Arrival date',D('aDate')],['Destination',v('aDest')]].concat(v('aNote')?[['Notes',v('aNote')]]:[]);
    else if(s==='Car Rental')L=[['Nationality',v('sNat')],['Fleet',v('sFleet')],['Fleet amount',v('sQty')],['Pick-up date',D('sDate')],['Return date',D('sReturn')],['Driver',v('sDriver')]];
    else if(s==='Private Charter'){var veh=v('dVeh')||pref;L=[['People',v('dPax')],['Pick-up point',v('dPick')],['Start',new Date(v('dStart')).toLocaleString('en-GB',{dateStyle:'full',timeStyle:'short'})]].concat(veh?[['Vehicle',veh]]:[])}
    else L=[['People',v('tPax')],['Interests',v('tInt')],['Travel date',D('tDate')]].concat($('tLang').value?[['Guide language',v('tLang')]]:[]);
    var msg="Hello CatchRide, I'd like to enquire about *"+s+"*:\n\n*Full Name:* "+v('bName')+"\n"+L.map(function(x){return '*'+x[0]+':* '+x[1]}).join('\n')+"\n\nPlease confirm availability and the total price. Thank you!";
    if(window.crTrack)crTrack('Lead',{content_name:s});
    window.open(crWa(msg),'_blank','noopener');
  });
})();
