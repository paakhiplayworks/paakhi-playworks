/* Biodata Studio analytics. Usage anywhere: track('event_name',{key:'value'}).
   Privacy: values typed into the biodata (names, phone, email, address, DOB) are NEVER sent. Only counts and option choices are. */
(function(){
var C=window.ANALYTICS||{},Q=[],ready=false,KEY='bd-consent';
function log(){if(C.debug||/[?&]debug_analytics/.test(location.search))console.log.apply(console,['[analytics]'].concat([].slice.call(arguments)))}
var utm={};try{var sp=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){if(sp.get(k))utm[k]=sp.get(k)});
 if(Object.keys(utm).length)sessionStorage.setItem('bd-utm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('bd-utm')||'{}')}catch(e){}
/* Every event carries device_type (mobile = screen up to 860px, the same breakpoint the studio layout uses) and page_type (landing | studio),
   so each funnel can be split into separate mobile and desktop views. */
var DEV=(window.matchMedia&&matchMedia('(max-width: 860px)').matches)?'mobile':'desktop',PT=/studio/i.test(location.pathname)?'studio':'landing',BASE={device_type:DEV,page_type:PT},ONCE={};
var CONV={export_pdf:1,export_png:1,share_whatsapp:1}; /* counted as a Meta "Lead" conversion */
function clean(o){var r={};Object.keys(o||{}).forEach(function(k){var v=o[k];if(/name|phone|mobile|email|addr|dob|birth/i.test(k))return;
 if(typeof v==='string')r[k]=v.slice(0,40);else if(typeof v==='number'||typeof v==='boolean')r[k]=v});return r}
function send(n,p){p=Object.assign({},BASE,utm,clean(p));log(n,p);
 if(window.gtag&&C.ga4)gtag('event',n,p);
 if(window.fbq&&C.metaPixel){fbq('trackCustom',n,p);if(CONV[n])fbq('track','Lead',p)}}
window.track=function(n,p){if(ready)send(n,p);else if(Q.length<100){Q.push([n,p]);log('queued',n)}};
window.trackOnce=function(k,n,p){if(ONCE[k])return;ONCE[k]=1;window.track(n,p)}; /* fires an event only once per page load */
function loadGA(){if(!C.ga4)return;var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.ga4);document.head.appendChild(s);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',C.ga4,BASE)}
function loadFB(){if(!C.metaPixel)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',C.metaPixel);fbq('track','PageView')}
function start(){loadGA();loadFB();ready=true;Q.splice(0).forEach(function(a){send(a[0],a[1])})}
function banner(){var d=document.createElement('div');d.setAttribute('role','region');d.setAttribute('aria-label','Analytics consent');
 d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99;background:#fff;color:#2a1a1a;border:1px solid #e5e5e5;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.15);padding:14px 16px;max-width:620px;margin:auto;font:14px/1.5 Inter,sans-serif';
 d.innerHTML='<p style="margin:0 0 10px">We use anonymous analytics to improve this site. The details you type into your biodata are never shared.<br>हम साइट बेहतर बनाने के लिए गुमनाम एनालिटिक्स का उपयोग करते हैं। आपके बायोडाटा की जानकारी कभी साझा नहीं की जाती।</p><div style="display:flex;gap:8px;flex-wrap:wrap"></div>';
 [['Accept / स्वीकार करें','yes',1],['No thanks / नहीं','no',0]].forEach(function(b){var x=document.createElement('button');x.textContent=b[0];
  x.style.cssText='min-height:44px;padding:0 18px;border-radius:8px;font:600 14px Inter,sans-serif;cursor:pointer;border:1px solid #6e1423;'+(b[2]?'background:#6e1423;color:#fff':'background:#fff;color:#6e1423');
  x.onclick=function(){try{localStorage.setItem(KEY,b[1])}catch(e){}d.remove();if(b[1]==='yes')start()};d.lastChild.appendChild(x)});
 document.body.appendChild(d)}
if(PT==='landing')window.trackOnce('landing_view','landing_view'); /* funnel step 1 */
var c=null;try{c=localStorage.getItem(KEY)}catch(e){}
if(!C.requireConsent||c==='yes'||(!C.ga4&&!C.metaPixel))start(); /* no IDs set = nothing to consent to, so no banner */
else if(c!=='no')(document.body?banner():document.addEventListener('DOMContentLoaded',banner));
})();
