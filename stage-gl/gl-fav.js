/* My Guidelines: favourites (star any guideline, find them under the Favourites tab) + More apps tab. Saved on this device only (localStorage). */
(function(){
var KEY='glFavV1';
var tabsEl=document.getElementById('tabs'),listEl=document.getElementById('list'),qEl=document.getElementById('q'),subEl=document.getElementById('sub');
if(!tabsEl||!listEl||!qEl)return;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function put(m){try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
function isFav(u){return !!load()[u]}
function countFav(){var m=load(),n=0;for(var k in m)if(m.hasOwnProperty(k))n++;return n}
function toggle(u){var m=load();if(m[u])delete m[u];else m[u]=1;put(m);return !!m[u]}
var favMode=false,appsMode=false;
var APPS=[
 ['MRCOG Part 1 Question Bank','15-mrcog-part1-question-bank.html','744 single-best-answer questions on the basic and applied sciences, with study notes and full-length mock papers.'],
 ['MRCOG Part 2 Question Bank','9-mrcog-question-bank.html','Over 1,000 SBA and EMQ questions with explained answers and timed mock papers.'],
 ['MRCOG Part 3 OSCE Preparation','10-mrcog-part3-osce.html','Practice OSCE stations with mark schemes and pre-recorded audio for the patient role.'],
 ['Timing of Birth: Maternal Illness','maternal-timing/1-index.html','When to deliver, condition by condition, with the source guideline for each.'],
 ['Drugs in Pregnancy and Breastfeeding','1-pregnancy-breastfeeding-drug-reference.html','Quick safety reference for 119 medicines in pregnancy and breastfeeding.'],
 ['VTE Risk Calculator','2-vte-risk-calculator-pregnancy.html','Venous thromboembolism risk score for antenatal, postnatal and gynaecology patients, following the RCOG guideline.'],
 ['Digital Partograph','3-digital-partograph.html','Labour progress chart with alert and action lines, aligned to WHO and NICE guidance.'],
 ['CTG Interpretation Trainer','4-ctg-interpretation-trainer.html','Practise classifying CTG traces using NICE NG229, with simulated cases.'],
 ['Shock Index and Blood Loss Calculator','5-shock-index-blood-loss-calculator.html','Calculates shock index and estimated blood loss and grades severity for obstetric haemorrhage.'],
 ['Obstetric Drug Dose Calculator','6-obstetric-drug-dose-calculator.html','Weight-based doses, dilutions and pump rates for common obstetric drugs.'],
 ['Pregnancy Tests by Week','7-pregnancy-tests-by-week.html','Which screening tests, scans and blood tests are due at each week of pregnancy.'],
 ['Gynaecological Cancer Staging','8-gynaecological-cancer-staging.html','FIGO staging and key points for cervical, endometrial, ovarian, vulval and vaginal cancer.'],
 ['Antenatal Lab Interpretation Trainer','11-antenatal-lab-trainer.html','Case-based practice in reading antenatal laboratory results.'],
 ['Fetal Growth Chart and EDD Calculator','12-fetal-growth-edd-calculator.html','Calculates EDD and plots fetal growth on centile charts.'],
 ['Ultrasound Interpretation Trainer','13-ultrasound-interpretation-trainer.html','Obstetric and gynaecological scan cases to practise interpretation.'],
 ['Obstetric Emergency Algorithms','14-obstetric-emergency-algorithms.html','Step-by-step emergency checklists with a timer, including postpartum haemorrhage and eclampsia.'],
 ['OET Study Hub','','OET preparation','lock']
];
var st=document.createElement('style');
st.textContent='.fv-wrap{display:flex;align-items:stretch}'
+'.fv-wrap>a.r{flex:1;min-width:0}'
+'.fv-star{flex:none;align-self:center;min-width:44px;min-height:44px;border:0;background:transparent;color:#b8c2cc;font-size:26px;line-height:1;cursor:pointer;padding:0 2px 0 6px;font-family:inherit}'
+'.fv-star.on{color:#E8A317}'
+'.fv-tab{--c:#B97F10}'
+'.ap-row{display:flex;align-items:stretch;gap:6px;margin:0 0 8px}'
+'.ap-row>details{flex:1;min-width:0;margin:0}'
+'.ap-btn{flex:none;display:flex;align-items:center;background:#0e7490;color:#fff;font-weight:700;font-size:14px;border:0;border-radius:10px;padding:0 14px;cursor:pointer;font-family:inherit;box-shadow:0 2px 6px rgba(14,116,144,.35);white-space:nowrap}'
+'.ap-btn.on{background:#12355B}'
+'.ap{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;border-left:4px solid #0e7490;padding:13px 14px;margin:0 0 7px;text-decoration:none;color:#1c2733;box-shadow:0 1px 3px rgba(18,53,91,.10)}'
+'.ap:active{background:#e6f3f5}'
+'.ap .t{flex:1;font-size:15px;font-weight:600;line-height:1.35}'
+'.ap .s{display:block;font-size:12px;font-weight:400;color:#6b7886;margin-top:2px}'
+'.ap .go{flex:none;color:#0e7490;font-size:20px;font-weight:700}'
+'.ap.lock{opacity:.55;cursor:default}'
+'.ap.has{display:block;padding:0;overflow:hidden}'
+'.ap.has,.ap.lock,.ct{max-width:520px;margin-left:auto;margin-right:auto}'
+'.ap.has img{width:100%;height:150px;object-fit:cover;object-position:top;display:block;border-bottom:1px solid #e3e9f0;background:#eef2f6}'
+'.ap.has .bd{display:flex;align-items:center;gap:10px;padding:10px 14px}'
+'.ct{background:#fff;border-radius:12px;padding:14px;margin:14px auto 8px;box-shadow:0 1px 3px rgba(18,53,91,.10)}'
+'.ct h3{margin:0 0 4px;font-size:17px;color:#1c2733}'
+'.ct p{margin:0 0 10px;font-size:12.5px;color:#6b7886}'
+'.ct a{display:block;text-align:center;padding:11px;border-radius:10px;font-weight:700;font-size:14px;margin-top:8px;color:#fff;text-decoration:none;word-break:break-word}'
+'.ct a.em{background:#0e7490}.ct a.tg{background:#2a8fd0}';
document.head.appendChild(st);
function syncCount(){var b=document.getElementById('fvTab');if(b){var s=b.querySelector('small');if(s)s.textContent=countFav()}}
function starBtn(u){
 var b=document.createElement('button');b.type='button';b.className='fv-star';
 function paint(){var on=isFav(u);b.classList.toggle('on',on);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on?'true':'false');var l=on?'Remove from favourites':'Add to favourites';b.setAttribute('aria-label',l);b.title=l}
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle(u);paint();syncCount();if(favMode)render()});
 paint();return b}
function decorate(){
 var rows=listEl.querySelectorAll('a.r');
 for(var ri=0;ri<rows.length;ri++){(function(a){
  if(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains('fv-wrap'))return;
  var u=a.getAttribute('href');if(!u)return;
  var w=document.createElement('div');w.className='fv-wrap';
  a.parentNode.insertBefore(w,a);w.appendChild(a);w.appendChild(starBtn(u))})(rows[ri])}}
function paintFavList(){
 var m=load(),q=qEl.value.trim().toLowerCase(),out='',tot=0;
 TABS.forEach(function(t){
  var a=flat(t[0]).filter(function(i){return m[i.u]&&(!q||match(i,q))});
  if(!a.length)return;
  out+='<h3 class="k-'+t[0]+'">'+esc(t[1])+'</h3>';
  a.forEach(function(i){tot++;out+=row(i)})});
 if(!tot)out='<div class="none">'+(q?'No favourite matches &quot;'+esc(q)+'&quot;.':'No favourites yet.<br>Tap the star next to any guideline to keep it here.')+'</div>';
 listEl.innerHTML=out;
 var n=countFav();
 if(subEl)subEl.textContent=(q?tot+' matches · ':'')+n+' favourite'+(n==1?'':'s')+' · saved on this device only'}
function paintAppsList(){
 var q=qEl.value.trim().toLowerCase(),out='',tot=0;
 APPS.forEach(function(a){
  if(q&&(a[0]+' '+a[2]).toLowerCase().indexOf(q)<0)return;
  tot++;
  var sh=window.GL_SHOTS&&window.GL_SHOTS[a[1]];
  out+=a[3]==='lock'?'<div class="ap lock"><span class="t">'+esc(a[0])+(a[2]?'<span class="s">'+esc(a[2])+'</span>':'')+'</span><span class="go">🔒</span></div>':'<a class="ap has" href="'+a[1]+'">'+(sh?'<img src="'+sh+'" alt="" loading="lazy">':'')+'<span class="bd"><span class="t">'+esc(a[0])+(a[2]?'<span class="s">'+esc(a[2])+'</span>':'')+'</span><span class="go">›</span></span></a>'});
 if(!window.GL_SHOTS&&!window.GL_SHOTS_LOADING){window.GL_SHOTS_LOADING=1;var sc=document.createElement('script');sc.src='gl-shots.js';sc.onload=function(){if(appsMode)paintAppsList()};document.head.appendChild(sc)}
 if(!tot)out='<div class="none">No app matches &quot;'+esc(q)+'&quot;.</div>';
 if(!q)out+='<div class="ct"><h3>Contact us</h3><p>Questions, feedback or access requests? Get in touch.</p><a class="em" href="mailto:mostafa.elgendy.obgyn@gmail.com">Email: mostafa.elgendy.obgyn@gmail.com</a><a class="tg" href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener">Telegram channel: t.me/MRCOGToolsDrMostafa</a></div>';
 listEl.innerHTML='<h3 style="color:#0e7490">More tools by Dr. Mostafa ElGendy</h3>'+out;
 if(subEl)subEl.textContent=(q?tot+' matches · ':'')+APPS.length+' apps · tap to open'}
function placeAppsBtn(){
 if(document.getElementById('apBtn'))return;
 var dets=document.querySelectorAll('details'),det=null,di;
 for(di=0;di<dets.length;di++){if(dets[di].textContent.indexOf('Pregnancy calculator')>=0){det=dets[di];break}}
 if(!det||!det.parentNode)return;
 var wrap=document.createElement('div');wrap.className='ap-row';wrap.id='apRow';
 det.parentNode.insertBefore(wrap,det);wrap.appendChild(det);
 var c=document.createElement('button');c.type='button';c.className='ap-btn';c.id='apBtn';
 c.textContent='🧰 More Tools';
 c.addEventListener('click',function(){appsMode=true;favMode=false;qEl.value='';render();window.scrollTo(0,0)});
 wrap.appendChild(c)}
function addFavTab(){
 placeAppsBtn();
 var ab=document.getElementById('apBtn');if(ab)ab.className='ap-btn'+(appsMode?' on':'');
 var old=document.getElementById('fvTab');if(old)old.remove();
 var b=document.createElement('button');b.type='button';b.className='tab fv-tab'+(favMode?' on':'');b.id='fvTab';
 b.innerHTML='★ Favourites<small>'+countFav()+'</small>';
 b.addEventListener('click',function(){favMode=true;appsMode=false;qEl.value='';render();window.scrollTo(0,0)});
 tabsEl.appendChild(b);
 var tbs=tabsEl.querySelectorAll('.tab:not(.fv-tab)');
 for(var ti=0;ti<tbs.length;ti++){(function(t){
  if(t.getAttribute('data-fv'))return;t.setAttribute('data-fv','1');
  t.addEventListener('click',function(){if(favMode||appsMode){favMode=false;appsMode=false;render()}})})(tbs[ti])}}
var tries=0;
function install(){
 var origRender=window.render;
 if(typeof origRender!=='function'){
  if(++tries<30){setTimeout(install,300)}
  return}
 window.render=function(){
  origRender();
  try{
   addFavTab();
   if(favMode)paintFavList();
   else if(appsMode)paintAppsList();
   if(!appsMode)decorate();
  }catch(e){}};
 qEl.oninput=function(){window.render()};
 var oldBack=window.appBack;
 window.appBack=function(){
  if(favMode||appsMode){favMode=false;appsMode=false;render();return true}
  return oldBack?oldBack():false};
 try{render()}catch(e){}}
install();
if(location.hash==='#tools'){setTimeout(function(){var b=document.getElementById('apBtn');if(b)b.click()},400)}
})();

/* Archived-card note: replaces "Summary coming soon" for archived RCOG guidelines. Text taken from the RCOG archive notices. */
(function(){
var R={
"10a":"NICE guideline on hypertension in pregnancy (see NG133 in the NICE tab)",
"65":"BSH guideline: investigation and management of red cell antibodies in pregnancy",
"22":"BCSH guideline on anti-D administration in pregnancy",
"30":"Joint RCOG and BASHH guideline: Management of Genital Herpes in Pregnancy",
"39":"BHIVA guideline on the management of HIV in pregnant women",
"1b":"NICE NG25: Preterm labour and birth",
"66":"BSH guideline: Management of Conception and Pregnancy in Thalassaemia Syndromes",
"61":"BSH guideline: Management of sickle cell disease in pregnancy",
"7":"GTG 74: Antenatal corticosteroids to reduce neonatal morbidity and mortality, and NICE NG25",
"60":"GTG 75: Cervical cerclage, and NICE NG25",
"44":"GTG 73: Care of women presenting with suspected preterm prelabour rupture of membranes from 24+0 weeks",
"40":"FSRH CEU statement: response to new study by Meaidi et al (2023)",
"25":"NICE guideline on ectopic pregnancy and miscarriage (NG126 in the NICE tab)",
"24":"ESHRE guideline on the management of women with endometriosis, and NICE quality standard QS172",
"19":"NICE NG23: Menopause, diagnosis and management",
"33":"International evidence-based guideline for the assessment and management of PCOS",
"32":"BASHH UK national guideline for the management of pelvic inflammatory disease",
"35":"NICE CG171: Urinary incontinence in women",
"58":"BASHH guideline on the management of vulval conditions"};
var oldRow=window.row;
window.row=function(i){
 if(i.k=="gtg"&&i.s=="Archived"){var n=i.b.replace("GTG ","");var r=R[n];
  if(r){var h=row0(i),at=altype(i);if(at)h=h.replace('<span class="b">','<span class="nw">'+at.toUpperCase()+'</span><span class="b">');
   return '<div class="card k-gtg">'+h+'<div class="sum arch"><b>Archived by RCOG.</b> Use instead: '+esc(r)+'</div></div>'}}
 return oldRow(i)};
var st=document.createElement("style");st.textContent=".card .sum.arch{padding:8px 12px;font-size:13px;line-height:1.4;color:#5b3a00;background:#fff4dc;border-top:1px solid #f0d9a8}.card .sum.arch b{color:#8a4b00}";document.head.appendChild(st);
if(window.render)render();
})();
