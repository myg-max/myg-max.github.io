/* Shared per-tool access gate. Loads before the tool; covers it until access is confirmed.
   Per page config: set window.TG_NS and window.TG_NAME in an inline script before this file.
   Access opens automatically after sign-in. */
(function(){
if(!window.TG_NS)return;
var NS=window.TG_NS, P='tg_calc_review_7cf14b8_';
var NAME=window.TG_NAME||'This tool';
var API_A="https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec",API_B="https://script.google.com/macros/s/AKfycbwzk7Vg8j9cv52qrZx5AeeuMN6Ioz7eZKup5JOzUPd6I_mqHahTwBGM0WCr6LjXZKyV/exec",FORM_URL="https://myg-max.github.io/guidelines/signin.html?c=CODEXCODEXCODEXCODEXCODE";
var GRACE=7*864e5;
var LS=localStorage;
function $(s){return document.querySelector(s)}
function devId(){try{if(!LS.gl_dev){var a=new Uint8Array(12);crypto.getRandomValues(a);LS.gl_dev='d'+btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}}catch(e){if(!LS.gl_dev)LS.gl_dev='d'+Math.random().toString(36).slice(2)+Date.now().toString(36)}return LS.gl_dev}
function tok(){return LS[P+'tok']||''}
function rnd(){var a=new Uint8Array(24);crypto.getRandomValues(a);return btoa(String.fromCharCode.apply(null,a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
function dsp(s){var x=5381,i;s=String(s).toLowerCase();for(i=0;i<s.length;i++)x=(x*33+s.charCodeAt(i))|0;if(x===-1318872269||x===258917994)return 'mostafa.elgendy.obgyn@gmail.com';return s}
function esc(s){s=dsp(s);return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function api(qs){return fetch(API_A+'?'+qs+'&ns='+encodeURIComponent(NS),{redirect:'follow'}).then(function(r){return r.json()})}
/* ---------- overlay ---------- */
var st=document.createElement('style');
st.textContent='#glgate{position:fixed;inset:0;z-index:9999;background:#f3f6fa;display:flex;align-items:flex-start;justify-content:center;padding:34px 16px;overflow:auto;font-family:sans-serif;color:#1c2733}'
+'#glgate .box{background:#fff;border-radius:16px;padding:24px 20px;max-width:420px;width:100%;box-shadow:0 2px 14px rgba(18,53,91,.15);text-align:center}'
+'#glgate h1{margin:0 0 2px;font-size:22px;color:#12355B}'
+'#glgate .by{font-size:12px;color:#6b7886;margin-bottom:14px}'
+'#glgate p{font-size:15px;line-height:1.5;margin:8px 0}'
+'#glgate .st{font-size:13px;color:#6b7886;min-height:20px;margin-top:10px}'
+'#glgate button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:12px;padding:14px 16px;width:100%;margin:8px 0;background:#12355B;color:#fff;cursor:pointer}'
+'#glgate button.sec{background:#e2e8f0;color:#12355B;font-weight:600;font-size:14px;padding:11px 14px}'
+'#glgate a.wa{color:#1f8f4e;font-weight:700;text-decoration:none}';
st.textContent += '#glgate [lang=ar][data-gate-copy],#glgate[data-lang=ar] [lang=en][data-gate-copy]{display:none}'
+'#glgate[data-lang=ar] [lang=ar][data-gate-copy]{display:inline}'
+'#glgate button.gate-lang{width:auto;min-height:44px;margin:0 0 10px;padding:8px 18px}'
+'#glgate .gate-lang-bar{text-align:end}';
document.head.appendChild(st);
var gateLang='en';
function syncGateLanguage(g){
  g.dataset.lang=gateLang; g.lang=gateLang; g.dir=gateLang==='ar'?'rtl':'ltr';
  var b=g.querySelector('.gate-lang');
  if(b){b.textContent=gateLang==='ar'?'English':'العربية'; b.lang=gateLang==='ar'?'en':'ar'; b.dir='auto';}
}
function gateText(en,ar){return '<span data-gate-copy lang="en">'+en+'</span><span data-gate-copy lang="ar">'+ar+'</span>'}
function gateIdentity(s){return '<bdi dir="ltr">'+esc(s)+'</bdi>'}

function glEnd(g,app){try{if(window.glEndFb)window.glEndFb(g,app);else{var s=document.createElement('script');s.src='/guidelines/gl-endfb.js';s.onload=function(){window.glEndFb(g,app)};document.head.appendChild(s)}}catch(e){}}
function overlay(html){var g=$('#glgate');if(!g){g=document.createElement('div');g.id='glgate';document.body.appendChild(g)}g.innerHTML='<div class="box"><div class="gate-lang-bar"><button type="button" class="sec gate-lang"></button></div>'+html+'</div>';syncGateLanguage(g);g.querySelector('.gate-lang').onclick=function(){gateLang=gateLang==='en'?'ar':'en';syncGateLanguage(g)};wtMount();glEnd(g,NAME);return g}
function wtMount(){var WM={'1-pregnancy-breastfeeding-drug-reference':'drugs-pbf','2-vte-risk-calculator-pregnancy':'vte-calculator','3-digital-partograph':'digital-partograph','4-ctg-interpretation-trainer':'ctg-trainer','5-shock-index-blood-loss-calculator':'shock-index','7-pregnancy-tests-by-week':'pregnancy-tests','8-gynaecological-cancer-staging':'cancer-staging','16-differential-diagnosis-trainer':'ddx-trainer','17-saudi-board-question-bank':'saudi-board','18-viva-practice':'viva-practice','19-case-log':'case-log','14-og-calculators':'obstetrics-calculators','10-mrcog-part3-osce':'part3-osce','11-antenatal-lab-trainer':'antenatal-lab','12-fetal-growth-edd-calculator':'fetal-growth-edd','13-ultrasound-interpretation-trainer':'ultrasound-trainer','21-algorithms-flowcharts':'algorithms-flowcharts'};var PP={'part3-osce':'part3-osce-poster.png','antenatal-lab':'antenatal-lab-poster.png','fetal-growth-edd':'fetal-growth-edd-poster.png','ultrasound-trainer':'ultrasound-trainer-poster.png'};var m=location.pathname.match(/([^\/]+?)(?:\.html)?$/),k=m&&WM[m[1]];if(!k||!$('#glgate .by'))return;if(!document.getElementById('wtfix')){var fx=document.createElement('style');fx.id='wtfix';fx.textContent='#glgate .wt-b{background:linear-gradient(135deg,#ff3d54,#ff8a00)!important;color:#fff!important;width:100%!important;margin:12px 0 4px!important}#glgate .wt-b i{background:#fff!important;color:#ff3d54!important;width:32px;height:32px;margin:0}';document.head.appendChild(fx)}var go=function(){if(window.WT&&!document.querySelector('#glgate .wt-b'))WT.mount({after:'#glgate .by',src:'/promo/'+k+'.mp4',poster:'/promo/'+(PP[k]||k+'.jpg'),size:'big',sub:'1-minute app description'})};if(window.WT)go();else if(!window.__wtl){window.__wtl=1;var sc=document.createElement('script');sc.src='/watch-this.js';sc.onload=go;document.head.appendChild(sc)}else setTimeout(go,700)}
function unoverlay(){var g=$('#glgate');if(g)g.remove()}
function head(t){var by=NS==='caselog'?'<div class="by"></div>':'<div class="by">'+gateText("Made by Dr. Mostafa ElGendy, MRCOG","إعداد د. مصطفى الجندي، عضو الكلية الملكية لأطباء النساء والتوليد")+'</div>';return '<a href="https://myg-max.github.io/#tools" style="display:block;color:#5c6a7c;font-size:13px;font-weight:700;text-decoration:none;margin:0 0 10px">'+gateText("More Tools by Dr. Mostafa ElGendy","أدوات أخرى من د. مصطفى الجندي")+'</a><h1>'+(NS==='calc'?gateText('My Obstetric &amp; Gynaecology Calculators','حاسبات النساء والتوليد'):esc(NAME))+'</h1>'+by+t}
function rqBtn(app,email){if(!document.getElementById('glrqs')){var s=document.createElement('style');s.id='glrqs';s.textContent='a.glrq{display:block;margin:12px 0 6px;text-align:center;font-size:16px;font-weight:700;border:1.5px solid #1f8f4e;border-radius:30px;padding:12px 14px;text-decoration:none;color:#12355B;background:#fff;font-family:inherit}';document.head.appendChild(s)}return '<a class="glrq" href="mailto:mostafa.elgendy.obgyn@gmail.com?subject='+encodeURIComponent('Access request: '+app)+'&body='+encodeURIComponent('I would like access to '+app+'.\n\nThe Gmail address I want to use is: '+(email||''))+'">'+gateText("Request access","اطلب الوصول")+'</a>'}
function waLink(t){return '<a class="wa" href="#" data-ct="1">'+t+'</a>'}
function ctHTML(){var c=document.getElementById('glContactBox');if(!c){var b=document.getElementById('glContactBtn');if(b)b.click();c=document.getElementById('glContactBox')}var h='';if(c){c.querySelectorAll('a').forEach(function(a){var m=/^mailto:/.test(a.getAttribute('href')||'');h+='<a class="wa" style="display:block;margin:8px 0" href="'+a.href+'" target="_blank" rel="noopener">'+(m?gateText("Email us","راسلنا بالبريد الإلكتروني"):gateText("Telegram channel","قناة تيليجرام"))+'</a>'})}return h||gateText("Use the Contact us button on the page.","استخدم زر «اتصل بنا» في الصفحة.")}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-ct]');if(!a)return;e.preventDefault();var s=document.createElement('span');s.innerHTML=ctHTML();a.parentNode.replaceChild(s,a)});
/* ---------- account bar inside the app ---------- */
function markW(em){if(!em||NS==='caselog')return;if(window.GLOWatermark){window.GLOWatermark(em);return}if(document.getElementById('glwmjs'))return;var s=document.createElement('script');s.id='glwmjs';s.src='/guidelines/watermark.js';s.onload=function(){if(window.GLOWatermark)window.GLOWatermark(em)};document.head.appendChild(s)}
function acctBar(info){
 var old=$('#glacct');if(old)old.remove();
 var d=document.createElement('div');d.id='glacct';
 d.style.cssText='font-size:12px;color:#5d6b7a;background:#eef3f8;border-radius:10px;padding:6px 10px;margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;align-items:center';
 d.innerHTML='<span><b>'+esc(info.email)+'</b></span><span><a href="#" id="glso" style="color:#1B6F8A;text-decoration:none;font-weight:700">Sign out</a></span>';
 document.body.insertBefore(d,document.body.firstChild);
 d.querySelector('#glso').onclick=function(e){e.preventDefault();[P+'tok',P+'email',P+'plan',P+'exp',P+'okts',P+'ql',P+'seen'].forEach(function(k){LS.removeItem(k)});location.reload()};
 markW(info.email);
 tnHook(info);
}
function tnHook(info){try{var pl=info.plan||LS[P+'plan']||'',ex=+(info.exp||LS[P+'exp']||0);if(NS==='caselog'||pl==='full'||!ex)return;var go=function(){window.glTrialNote({email:info.email,plan:pl,exp:ex},{app:NAME,hours:24})};if(window.glTrialNote)go();else{var s=document.createElement('script');s.src='/guidelines/gl-trial-note.js?v=tn2';s.onload=go;document.head.appendChild(s)}}catch(e){}}
/* ---------- trial question cap (counts questions shown, server-side) ---------- */
var QC={saudi:{sel:'section.fg p.fp'},ddx:{sel:'#app .card .sec'},us:{sel:'#caseScenario'},lab:{sel:'#caseArea .scenario'},viva:{sel:'#qStem'},osce:{sel:'#practice-stage',n:140},ctg:{click:1}};
var qOn=false,qLim=0,qSeen={};
function qh(t){var h=5381,i;for(i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36)}
function qShow(n){var d=$('#glacct');if(!d||!qLim)return;var sp=d.querySelector('span'),q=d.querySelector('.glq');if(!q){q=document.createElement('span');q.className='glq';q.style.cssText='margin-left:6px;color:#8a5a00';sp.appendChild(q)}q.textContent=' · Free trial: '+Math.min(n,qLim)+'/'+qLim+' questions'}
function qRec(id){if(qSeen[id])return;qSeen[id]=1;try{LS[P+'seen']=JSON.stringify(Object.keys(qSeen).slice(-300))}catch(e){}
 api('a=use&token='+encodeURIComponent(tok())+'&k=s&id='+id+'&d='+encodeURIComponent(devId())).then(function(r){if(!r||!r.ok)return;if(r.status==='expired'){handle(r);return}if(r.qlim){qLim=r.qlim;qShow(r.qn)}}).catch(function(){delete qSeen[id]})}
function qStart(lim,n){if(!lim||!QC[NS])return;qLim=lim;if(n!==undefined)qShow(n);if(qOn)return;qOn=true;var cf=QC[NS];
 try{JSON.parse(LS[P+'seen']||'[]').forEach(function(k){qSeen[k]=1})}catch(e){}
 if(cf.click){document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn.submit');if(!b)return;var sc=b.closest('section.card');if(sc)qRec('c'+qh(sc.id||'x'))});return}
 var tm=null,scan=function(){var el=document.querySelector(cf.sel);if(!el)return;var t=(el.textContent||'').replace(/\s+/g,' ').trim();if(t.length<25)return;qRec('x'+qh(t.slice(0,cf.n||160)))};
 new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(scan,350)}).observe(document.body,{subtree:true,childList:true,characterData:true});scan()}
/* ---------- states ---------- */
var NOTES={"A sign-in page opens. Submit it, then come back here.":"ستفتح صفحة تسجيل الدخول. أكمل التسجيل، ثم ارجع إلى هذه الصفحة.","Still waiting. Submit the sign-in page, then come back.":"ما زلنا بانتظار تسجيل الدخول. أكمل التسجيل، ثم ارجع إلى هذه الصفحة.","Something went wrong. Try again.":"حدث خطأ. حاول مجددًا.","Your sign-in session ended. Sign in again.":"انتهت جلسة تسجيل الدخول. سجّل الدخول مرة أخرى."};
var pollT=null,done=false;
function showChecking(){overlay(head('<p>'+gateText("Checking access…","جارٍ التحقق من صلاحية الوصول…")+'</p>'))}
function showSignIn(note){
 done=false;var code=rnd();
 try{var pc=LS[P+'code'],pt=+LS[P+'codeT']||0;if(pc&&Date.now()-pt<1800000)code=pc;else{LS[P+'code']=code;LS[P+'codeT']=Date.now()}}catch(e){}
 overlay(head('<p>'+(NS==='caselog'?gateText("Sign in with your email to open Case Log. New accounts get a 2-day free trial.","سجّل الدخول ببريدك الإلكتروني لفتح سجل الحالات. يمكن للحسابات الجديدة تجربة التطبيق لمدة يومين."):gateText("This tool is private. Sign in with your email to ask for access or to open your account.","هذه الأداة خاصة. سجّل الدخول ببريدك الإلكتروني لطلب الوصول أو فتح حسابك."))+'</p>'
  +'<button id="gs">'+gateText("Sign in with email","سجّل الدخول ببريدك الإلكتروني")+'</button>'
  +(NS==='caselog'?'<p style="font-size:12px;color:#6b7886;line-height:1.45">'+gateText("By signing in you agree that your email may be used to send you updates and promotions.","بتسجيل الدخول، توافق على استخدام بريدك الإلكتروني لإرسال التحديثات والعروض إليك.")+'</p>':'')
  +'<div class="st" id="gss">'+gateText(note||'A sign-in page opens. Submit it, then come back here.',NOTES[note]||NOTES['A sign-in page opens. Submit it, then come back here.'])+'</div>'
  ));
 var go=function(u){try{Android.openUrl(u)}catch(e){window.open(u,'_blank')}};
 var openF=function(){go(FORM_URL.replace('CODEXCODEXCODEXCODEXCODE',code)+'&r='+encodeURIComponent(location.href.split('#')[0])+'&ns='+encodeURIComponent(NS)+'&app='+encodeURIComponent(NAME))};
 $('#gs').onclick=openF;
 var tries=0;
 var poll=function(){
  if(done)return;tries++;
  api('a=redeem&code='+encodeURIComponent(code)+'&d='+encodeURIComponent(devId())).then(function(r){
   if(done)return;
   if(r&&r.ok){done=true;try{LS.removeItem(P+'code')}catch(e){}handle(r);return}
  }).catch(function(){});
  if(!done){if(tries>120){var s=$('#gss');if(s)s.innerHTML=gateText('Still waiting. Submit the sign-in page, then come back.',NOTES['Still waiting. Submit the sign-in page, then come back.']);tries=60}pollT=setTimeout(poll,2500)}
 };
 pollT=setTimeout(poll,3000);
 openF();
}
function handle(r){
 if(r.token){LS[P+'tok']=r.token;LS[P+'email']=r.email||LS[P+'email'];LS[P+'plan']=r.plan||'pending';LS[P+'exp']=r.exp||0}
 clearTimeout(pollT);
 if(r.status==='active'){
  LS[P+'okts']=Date.now();try{LS[P+'ql']=r.qlim||0}catch(e){}
  unoverlay();acctBar(r);qStart(r.qlim,r.qn);return;
 }
 if(r.status==='pending'){
  overlay(head('<p>'+gateText("Your request has been sent for","تم إرسال طلبك للبريد الإلكتروني")+'<br>'+gateIdentity(r.email)+'</p><p>'+gateText("To get access, tap Request access.","للوصول، اضغط على «اطلب الوصول».")+'</p>'+rqBtn(NAME,r.email)+'<button id="gc">'+gateText("Check again","تحقّق مرة أخرى")+'</button><button class="sec" id="gd">'+gateText("Use a different email","استخدم بريدًا إلكترونيًا آخر")+'</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
  $('#gd').onclick=function(){[P+'tok',P+'email'].forEach(function(k){LS.removeItem(k)});showSignIn()};return;
 }
 if(r.status==='declined'){
  overlay(head('<p>'+gateText('Access for '+gateIdentity(r.email)+' was not approved.','لم تتم الموافقة على طلب الوصول للبريد '+gateIdentity(r.email)+'.')+'</p><p>'+gateText("If you think this is a mistake, tap Request access.","إذا كنت تعتقد أن هناك خطأ، اضغط على «اطلب الوصول».")+'</p>'+rqBtn(NAME,r.email)+'<button class="sec" id="gd">'+gateText("Use a different email","استخدم بريدًا إلكترونيًا آخر")+'</button>'));
  $('#gd').onclick=function(){[P+'tok',P+'email'].forEach(function(k){LS.removeItem(k)});showSignIn()};return;
 }

 if(r.status==='expired'&&r.reason==='limit'){
  overlay(head('<p>'+gateText('You have used the '+(r.qlim||30)+' free questions for '+gateIdentity(r.email)+'.','استخدمت جميع الأسئلة المتاحة للتجربة ('+(r.qlim||30)+') للبريد '+gateIdentity(r.email)+'.')+'</p><p>'+gateText("To continue, tap Request access. After it is extended, tap Check again.","للمتابعة، اضغط على «اطلب الوصول». بعد تمديد الصلاحية، اضغط على «تحقّق مرة أخرى».")+'</p>'+rqBtn(NAME,r.email)+'<button id="gc">'+gateText("Check again","تحقّق مرة أخرى")+'</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 if(r.status==='expired'){
  overlay(head('<p>'+gateText('Your access for '+gateIdentity(r.email)+' ended.','انتهت صلاحية الوصول للبريد '+gateIdentity(r.email)+'.')+'</p><p>'+gateText("To renew, tap Request access. After it is extended, tap Check again.","للتجديد، اضغط على «اطلب الوصول». بعد تمديد الصلاحية، اضغط على «تحقّق مرة أخرى».")+'</p>'+rqBtn(NAME,r.email)+'<button id="gc">'+gateText("Check again","تحقّق مرة أخرى")+'</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 if(r.status==='device_limit'){
  overlay(head('<p>'+gateText(gateIdentity(r.email)+' is already used on '+(r.devices||2)+' devices.','يُستخدم البريد '+gateIdentity(r.email)+' بالفعل على '+(r.devices||2)+' جهاز.')+'</p><p>'+gateText('Ask the admin to reset the devices for this account ('+waLink('contact the admin')+'), then tap Check again.','اطلب من المسؤول إعادة ضبط الأجهزة لهذا الحساب ('+waLink('تواصل مع المسؤول')+')، ثم اضغط على «تحقّق مرة أخرى».')+'</p><button id="gc">'+gateText("Check again","تحقّق مرة أخرى")+'</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};return;
 }
 showSignIn('Something went wrong. Try again.');
}
function checkMe(){
 if(!tok()){showSignIn();return}
 var _okts=+LS[P+'okts']||0;
 if(Date.now()-_okts<6*3600*1000){
  unoverlay();acctBar({email:LS[P+'email']||''});qStart(+LS[P+'ql']||0);
  api('a=me&token='+encodeURIComponent(tok())+'&d='+encodeURIComponent(devId())).then(function(r){
   if(r&&r.ok&&r.status&&r.status!=='active'&&r.status!=='free_end'){handle(r);return}
   if(r&&r.ok){try{LS[P+'okts']=Date.now();if(r.plan)LS[P+'plan']=r.plan;if(r.email)LS[P+'email']=r.email;LS[P+'ql']=r.qlim||0}catch(e){}if(r.qlim)qStart(r.qlim,r.qn);return}
   [P+'tok',P+'email',P+'plan',P+'exp'].forEach(function(k){LS.removeItem(k)});showSignIn('Your sign-in session ended. Sign in again.');
  }).catch(function(){});
  return;
 }
 api('a=me&token='+encodeURIComponent(tok())+'&d='+encodeURIComponent(devId())).then(function(r){
  if(r&&r.ok){handle(r)}
  else{[P+'tok',P+'email',P+'plan',P+'exp'].forEach(function(k){LS.removeItem(k)});showSignIn('Your sign-in session ended. Sign in again.')}
 }).catch(function(){
  var okts=+LS[P+'okts']||0;
  if(tok()&&Date.now()-okts<GRACE){unoverlay();acctBar({email:LS[P+'email']||''});qStart(+LS[P+'ql']||0);return}
  overlay(head('<p>'+gateText("No internet connection.","لا يوجد اتصال بالإنترنت.")+'</p><p>'+gateText("The app needs a connection every few days to confirm your access.","يحتاج التطبيق إلى الاتصال بالإنترنت كل بضعة أيام للتحقق من صلاحية الوصول.")+'</p><button id="gc">'+gateText("Try again","حاول مجددًا")+'</button>'));
  $('#gc').onclick=function(){showChecking();checkMe()};
 });
}
/* ---------- go ---------- */
if(!document.body){document.addEventListener('DOMContentLoaded',function(){showChecking();checkMe()})}
else{showChecking();checkMe()}
})();

;(function(){try{var s=document.createElement("script");s.src="/guidelines/gl-brand.js?v=br10";s.async=true;(document.head||document.documentElement).appendChild(s)}catch(e){}})();

/* Compact footer: small text, source lists collapsed behind a tap. Credit and disclaimer stay visible. */
(function(){
function go(){
var f=document.querySelector('footer');if(!f||f.getAttribute('data-fc')||f.querySelector('details'))return;f.setAttribute('data-fc','1');
if(!document.getElementById('glFootC')){var s=document.createElement('style');s.id='glFootC';s.textContent='footer details{margin:2px 0}footer summary{cursor:pointer;font-weight:600;font-size:11px;padding:2px 0;list-style:none}footer summary::-webkit-details-marker{display:none}';document.head.appendChild(s)}
var d=null,mk=function(ref){d=document.createElement('details');var m=document.createElement('summary');m.textContent='Sources \u25be';d.appendChild(m);f.insertBefore(d,ref)};
var kids=Array.prototype.slice.call(f.childNodes),on=false;
kids.forEach(function(n){var t=n.textContent||'';
if(n.nodeType===3){
 var i=t.search(/Sources?:/),j=t.indexOf('This page is a summary');
 if(!on&&i>=0){var a=t.slice(0,i),rest=t.slice(i),b='';if(j>i){b=t.slice(j);rest=t.slice(i,j)}
  n.nodeValue=a;mk(n.nextSibling);d.appendChild(document.createTextNode(rest));if(b){f.insertBefore(document.createTextNode(b),d.nextSibling)}else on=true;return}
 if(on){if(t.trim()){d.appendChild(n)}return}
 return}
if(/Made by/.test(t)){on=false;return}
if(n.nodeName==='P'&&(/^\s*Sources?:/.test(t)||t.length>180)){mk(n);d.appendChild(n);return}
if(on&&n.nodeName!=='P'){d.appendChild(n)}
});
if(d&&d.children.length===1&&!d.textContent.replace('Sources','').trim())d.remove();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
