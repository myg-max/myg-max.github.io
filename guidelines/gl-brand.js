/* Shared brand bits for every app: small copyright line + More Tools link (apps that already have a More Tools button are left alone). */
(function(){
if(window.__glBrand)return;window.__glBrand=1;
var p=location.pathname,isIndex=/\/guidelines\/?$/.test(p)||/\/guidelines\/index\.html$/.test(p);
var NN=!!window.GL_BRAND_NONAME;
function go(){
 if(!document.body)return;
 if(!document.getElementById('tnjs')){var ts=document.createElement('script');ts.id='tnjs';ts.src='/guidelines/tips-news.js';ts.async=true;document.head.appendChild(ts)}
 if(!NN&&!document.getElementById('glCopy')){
  var f=document.createElement('div');f.id='glCopy';
  f.style.cssText='text-align:center;font-size:11px;line-height:1.4;color:inherit;opacity:.55;padding:14px 10px 18px;margin:0;font-family:inherit';
  f.textContent='\u00A9 2026 Dr Mostafa ElGendy, MRCOG. All rights reserved.';
  document.body.appendChild(f)}
 if(!isIndex&&!document.getElementById('glMore')){
  var has=false,els=document.body.querySelectorAll('a,button');
  for(var i=0;i<els.length;i++){if(/More Tools/i.test(els[i].textContent||'')){has=true;break}}
  if(!has){
   var a=document.createElement('a');a.id='glMore';a.href='https://myg-max.github.io/#tools';
   a.textContent=NN?'\uD83E\uDDF0 More Tools':'\uD83E\uDDF0 More Tools by Dr. Mostafa ElGendy';
   a.style.cssText='display:block;box-sizing:border-box;max-width:560px;margin:8px auto;padding:10px 14px;border-radius:10px;background:#0e7490;color:#fff;font:700 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;text-decoration:none;box-shadow:0 2px 6px rgba(14,116,144,.3)';
   document.body.insertBefore(a,document.body.firstChild)}
  if(!document.getElementById('glContactBtn')){
   var fs='font:700 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
   var b=document.createElement('button');b.type='button';b.id='glContactBtn';b.textContent='\u2709 Contact us';
   b.style.cssText='display:block;box-sizing:border-box;width:100%;max-width:560px;margin:8px auto;padding:10px 14px;border:0;border-radius:10px;background:#12355B;color:#fff;cursor:pointer;text-align:center;'+fs;
   var c=document.createElement('div');c.id='glContactBox';
   c.style.cssText='display:none;box-sizing:border-box;max-width:560px;margin:0 auto 8px;padding:12px;border-radius:10px;background:#fff;color:#1c2733;box-shadow:0 1px 4px rgba(0,0,0,.15);text-align:center;'+fs;
   c.innerHTML=NN?'<div style="font-weight:400;font-size:12.5px;color:#6b7886;margin-bottom:6px">Questions, feedback or access requests? Get in touch.</div><a href="mailto:mostafa.elgendy.obgyn@gmail.com" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#0e7490;color:#fff;text-decoration:none;word-break:break-word">Email us<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">questions and access requests</span></a><a href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#2a8fd0;color:#fff;text-decoration:none;word-break:break-word">Telegram channel<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">updates and new tools</span></a><a href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#2a8fd0;color:#fff;text-decoration:none;word-break:break-word">Community group<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">discussion and questions</span></a><a href="https://myg-max.github.io/promo/" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#1f8f4e;color:#fff;text-decoration:none;word-break:break-word">See all tools<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">every app in one place</span></a>':'<div style="font-weight:400;font-size:12.5px;color:#6b7886;margin-bottom:6px">Questions, feedback or access requests? Get in touch.</div><a href="mailto:mostafa.elgendy.obgyn@gmail.com" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#0e7490;color:#fff;text-decoration:none;word-break:break-word">Email: mostafa.elgendy.obgyn@gmail.com<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">questions and access requests</span></a><a href="https://t.me/MRCOGToolsDrMostafa" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#2a8fd0;color:#fff;text-decoration:none;word-break:break-word">Telegram channel: t.me/MRCOGToolsDrMostafa<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">updates and new tools</span></a><a href="https://t.me/+7vA8ctY7SYM1NzM0" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#2a8fd0;color:#fff;text-decoration:none;word-break:break-word">Community group: t.me/+7vA8ctY7SYM1NzM0<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">discussion and questions</span></a><a href="https://myg-max.github.io/promo/" target="_blank" rel="noopener" style="display:block;margin-top:6px;padding:10px;border-radius:8px;background:#1f8f4e;color:#fff;text-decoration:none;word-break:break-word">See all tools<span style="display:block;font-size:11px;font-weight:400;opacity:.88;margin-top:2px">every app in one place</span></a>';
   b.onclick=function(){c.style.display=c.style.display==='none'?'block':'none'};
   var m=document.getElementById('glMore');
   if(m&&m.nextSibling){document.body.insertBefore(b,m.nextSibling);document.body.insertBefore(c,b.nextSibling)}
   else{var anchor=document.getElementById('glCopy');document.body.insertBefore(b,anchor);document.body.insertBefore(c,anchor)}}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
