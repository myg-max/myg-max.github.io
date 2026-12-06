/* My Guidelines: WhatsApp contact button + one-week feedback prompt. */
(function(){
var WA='96560604394', FORM='https://docs.google.com/forms/d/e/1FAIpQLSehaHzS_6MMYqfra-v_O9hVag6dxlHF6_uc4o1RDaSkz0UilA/viewform';
var FIRST='glFirstV1', FB='glFbV1', LS=localStorage, DAY=864e5;
function $(i){return document.getElementById(i)}
function email(){try{return LS.gl_email||''}catch(e){return ''}}
function wa(text){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(text)}
var st=document.createElement('style');
st.textContent='.x-wa{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;margin:14px 0;padding:12px 16px;border-radius:12px;background:#1f8f4e;color:#fff!important;font-weight:700;font-size:16px;text-decoration:none!important}'
+'.x-fb{background:#fff;border:1px solid #d5dbe6;border-left:4px solid #0e7490;border-radius:12px;padding:14px;margin:0 0 14px}'
+'.x-fb b{color:#14213d}.x-fb p{margin:6px 0;font-size:15px}'
+'.x-fb .rate{display:flex;gap:6px;margin:6px 0}.x-fb .rate button{flex:1;min-height:46px;border-radius:10px;border:2px solid #d5dbe6;background:#fff;color:#14213d;font-size:17px;font-weight:700;cursor:pointer}'
+'.x-fb .rate button.on{background:#0e7490;border-color:#0e7490;color:#fff}'
+'.x-fb textarea{width:100%;box-sizing:border-box;min-height:70px;border-radius:10px;border:1px solid #d5dbe6;padding:10px;font-size:16px;background:#fff;color:#14213d;font-family:inherit}'
+'.x-fb .row{display:flex;gap:8px;margin-top:8px}.x-fb .row button,.x-fb .row a{flex:1;min-height:46px;border-radius:10px;border:1px solid #d5dbe6;background:#fff;color:#14213d;font-weight:700;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}'
+'.x-fb .row .go{background:#0e7490;border-color:#0e7490;color:#fff}.x-fb .row .go[disabled]{opacity:.5}';
document.head.appendChild(st);
/* ---- WhatsApp button ---- */
var f=document.querySelector('footer');
if(f){
  var a=document.createElement('a');a.className='x-wa';a.target='_blank';a.rel='noopener';
  a.textContent='💬 Subscribe or ask a question on WhatsApp';
  function setHref(){var e=email();a.href=wa('Hello Dr. Mostafa, I am using the My Guidelines app and would like to subscribe (or I have a question).'+(e?' My account: '+e:''))}
  setHref();a.addEventListener('click',setHref);
  f.parentNode.insertBefore(a,f);
}
/* ---- question bank cross-link ---- */
if(f){
  var q=document.createElement('a');q.className='x-wa';q.style.background='#12355B';
  q.textContent='📝 MRCOG Part 2 Question Bank: practise SBA and EMQ questions';
  q.href='9-mrcog-question-bank.html';
  f.parentNode.insertBefore(q,f);
}
/* ---- one-week feedback prompt ---- */
try{
  var now=Date.now(),first=+LS[FIRST]||0;
  if(!first){LS[FIRST]=now;first=now}
  var fb;try{fb=JSON.parse(LS[FB]||'{}')}catch(e){fb={}}
  if(now-first>=7*DAY&&!fb.done&&!(fb.snooze&&now<fb.snooze)){
    var tabs=document.querySelector('#list');
    var d=document.createElement('div');d.className='x-fb';d.id='xFb';
    d.innerHTML='<b>One week with the app. Two quick questions</b>'
     +'<p>1. How useful is it for your revision?</p><div class="rate">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'">'+n+'</button>'}).join('')+'</div><div style="font-size:12px;color:#5b6b85;display:flex;justify-content:space-between"><span>1 = not useful</span><span>5 = very useful</span></div>'
     +'<p>2. What should we add or improve?</p><textarea id="xFbT" maxlength="400" placeholder="Topics, features, anything"></textarea>'
     +'<div class="row"><button type="button" id="xFbLater">Later</button><a href="'+FORM+'" target="_blank" rel="noopener">Use the form</a><button type="button" class="go" id="xFbGo" disabled>Send on WhatsApp</button></div>';
    tabs.parentNode.insertBefore(d,tabs);
    var rate=0,go=document.getElementById('xFbGo');
    d.querySelectorAll('.rate button').forEach(function(b){b.addEventListener('click',function(){rate=+b.getAttribute('data-n');d.querySelectorAll('.rate button').forEach(function(x){x.classList.toggle('on',x===b)});go.disabled=false})});
    document.getElementById('xFbLater').addEventListener('click',function(){LS[FB]=JSON.stringify({snooze:Date.now()+3*DAY});d.remove()});
    go.addEventListener('click',function(){
      var t=document.getElementById('xFbT').value.trim(),e=email();
      var msg='My Guidelines feedback after one week.\n1) Usefulness: '+rate+'/5\n2) Suggestions: '+(t||'-')+(e?'\nAccount: '+e:'');
      LS[FB]=JSON.stringify({done:1});window.open(wa(msg),'_blank','noopener');d.remove();
    });
  }
}catch(e){}
})();
/* ---- doctor count (public count route, numbers only; shown at 20 or more) ---- */
(function(){
  var API='https://script.google.com/macros/s/AKfycbxaKSJAF0WZFVxUiuavQEh4w2z0sk0lrcqqThx88uQjosZr246Ew0fvU_yDyJN9BTmcNw/exec';
  var f=document.querySelector('footer');if(!f||!window.fetch)return;
  function get(ns){return fetch(API+'?a=count'+ns,{redirect:'follow'}).then(function(r){return r.json()}).then(function(j){return (j&&j.ok&&j.counts&&+j.counts.total)||0}).catch(function(){return 0})}
  Promise.all([get(''),get('&ns=qb'),get('&ns=mt')]).then(function(a){
    var n=a[0]+a[1]+a[2];
    if(n<20)return;
    var d=document.createElement('div');d.id='xCount';d.style.cssText='text-align:center;font-size:14px;color:#5b6b85;margin:8px 0';
    d.textContent='Used by '+n+' users across Dr. Mostafa ElGendy - MRCOG apps';
    f.parentNode.insertBefore(d,f);
  });
})();

;(function(){try{var s=document.createElement("script");s.src="/guidelines/gl-brand.js";s.async=true;(document.head||document.documentElement).appendChild(s)}catch(e){}})();
