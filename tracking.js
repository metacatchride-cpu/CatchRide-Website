/* Meta Pixel readiness. Nothing loads until you paste a real Pixel ID below.
   Set META_PIXEL_ID to your numeric ID (e.g. "123456789012345"), then upload this file. */
(function(){
  var META_PIXEL_ID=""; // <-- paste your Pixel ID here
  window.crTrack=function(){};
  if(!META_PIXEL_ID)return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',META_PIXEL_ID);fbq('track','PageView');
  // Called by booking.js when the WhatsApp enquiry is opened.
  window.crTrack=function(name,params){fbq('track',name,params||{})};
})();
