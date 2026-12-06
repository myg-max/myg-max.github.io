var SUMS_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/sums.json";
var REFRESH_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/data.json";
var D=window.DATA,DATE=window.DATA_DATE;
try{var sv=JSON.parse(localStorage.getItem("gl_data")||"null");if(sv&&sv.data&&sv.data.gtg){D=sv.data;DATE=sv.date||DATE;}}catch(e){}
var TABS=[["gtg","Green-top"],["nice","NICE"],["cosrh","FSRH"],["bashh","BASHH"],["consent","Consent"],["tog","TOG"],["sip","SIPs"],["pil","Leaflets"]];
var SM=window.SUMS||{};
try{var ss=JSON.parse(localStorage.getItem("gl_sums")||"null");if(ss&&ss.sums){for(var u in ss.sums)SM[u]=ss.sums[u]}}catch(e){}
var AL=[];try{AL=JSON.parse(localStorage.getItem("gl_alerts")||"[]")}catch(e){}
var tab=localStorage.getItem("gl_tab")||"gtg";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function flat(k){var a=flat0(k);a.forEach(function(i){i.key=k+"|"+((k=="tog"||k=="pil")?i.t:i.b)});return a}
function flat0(k){
 var a=[];
 if(k=="gtg"||k=="nice"||k=="cosrh"||k=="bashh"||k=="consent"){(D[k]||window.DATA[k]||[]).forEach(function(g){g.items.forEach(function(i){a.push({k:k,g:g.label,b:(k=="gtg"?"GTG "+i.num:i.num),t:i.title,s:i.archived?"Archived":"",u:i.url})})})}
 else if(k=="tog"){D.tog.forEach(function(i){a.push({k:k,g:"",b:i.year,t:i.title,s:"TOG · Wiley (full text may need a subscription)",u:i.url})})}
 else if(k=="sip"){D.sip.forEach(function(i){a.push({k:k,g:"",b:"SIP "+i.num,t:i.title,s:i.year||"",u:i.url})})}
 else{D.pil.forEach(function(i){a.push({k:k,g:"",b:"PIL",t:i.title,s:"Patient leaflet · RCOG",u:i.url})})}
 return a}
function match(i,q){var h=(i.b+" "+i.t+" "+(SM[i.u]||[]).join(" ")).toLowerCase();return q.split(/\s+/).every(function(w){return h.indexOf(w)>=0})}
function row0(i){return '<a class="r k-'+i.k+'" href="'+esc(i.u)+'"><span class="b">'+esc(i.b)+'</span><span><div class="t">'+esc(i.t)+'</div>'+(i.s?'<div class="s">'+esc(i.s)+'</div>':'')+'</span></a>'}
function altype(i){for(var x=0;x<AL.length;x++)if(AL[x].key==i.key)return AL[x].t;return ""}
function row(i){var at=altype(i),h=row0(i);if(at)h=h.replace('<span class="b">','<span class="nw">'+at.toUpperCase()+'</span><span class="b">');
 if(i.k!="gtg"&&i.k!="nice"&&i.k!="cosrh"&&i.k!="bashh"&&i.k!="consent")return h;var m=SM[i.u];
 if(!m)return '<div class="card k-'+i.k+'">'+h+'<div class="sum soon">Summary coming soon</div></div>';
 return '<div class="card k-'+i.k+'">'+h+'<details class="sum"><summary>Key points</summary><ul>'+m.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></details></div>'}
function banner(){if(!AL.length)return "";var h='<div class="alert"><b>Something new in your guidelines. Tap the red Refresh button to update</b>';
 AL.slice(0,8).forEach(function(a){h+='<div class="al"><span class="'+a.t.toLowerCase()+'">'+esc(a.t)+'</span> '+esc(a.l)+'</div>'});
 if(AL.length>8)h+='<div class="al">+ '+(AL.length-8)+' more</div>';
 return h+'<button id="aldis">Got it</button></div>'}
function render(){
 var q=document.getElementById("q").value.trim().toLowerCase(),out="",tot=0,counts={};
 TABS.forEach(function(t){var a=flat(t[0]);counts[t[0]]=q?a.filter(function(i){return match(i,q)}).length:a.length});
 var th="";TABS.forEach(function(t){th+='<button class="tab k-'+t[0]+(!q&&tab==t[0]?" on":"")+'" data-t="'+t[0]+'">'+t[1]+'<small>'+counts[t[0]]+'</small></button>'});
 document.getElementById("tabs").innerHTML=th;
 var keys=q?TABS.map(function(t){return t[0]}):[tab];
 keys.forEach(function(k){
  var a=flat(k);if(q)a=a.filter(function(i){return match(i,q)});if(!a.length)return;
  if(q)out+='<h3 class="k-'+k+'">'+TABS.filter(function(t){return t[0]==k})[0][1]+'</h3>';
  var last=null;a.forEach(function(i){tot++;if(i.g&&i.g!==last){out+=(q?'<h2>':'<h3 class="k-'+k+'">')+esc(i.g)+(q?'</h2>':'</h3>');last=i.g}out+=row(i)})});
 if(!tot)out='<div class="none">Nothing matches "'+esc(q)+'".</div>';
 document.getElementById("list").innerHTML=(q?"":banner())+out;var ad=document.getElementById("aldis");if(ad)ad.onclick=function(){AL=[];localStorage.setItem("gl_alerts","[]");render()};
 document.getElementById("sub").textContent=(q?tot+" matches · ":"")+"Links checked "+DATE+(window.Android?" · works offline":"");
 document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){document.getElementById("q").value="";tab=b.getAttribute("data-t");localStorage.setItem("gl_tab",tab);render();window.scrollTo(0,0)}})}
document.getElementById("q").oninput=render;
window.appBack=function(){var q=document.getElementById("q");if(q.value){q.value="";render();return true}return false};
var rb=document.getElementById("refresh"),rm=document.getElementById("rmsg");
if(!REFRESH_URL||!window.Android){document.getElementById("refreshrow").style.display="none"}
var cbq=[],busy=false;
function pump(){if(busy||!cbq.length)return;busy=true;var j=cbq.shift();window.__cb=function(t,e){busy=false;j[1](t,e);pump()};Android.fetch(j[0])}
function load(url,cb){
 if(window.Android){cbq.push([url,cb]);pump()}
 else if(window.fetch){fetch(url,{cache:"no-cache"}).then(function(r){if(!r.ok)throw 1;return r.text()}).then(function(t){cb(t,false)}).catch(function(){cb("",true)})}
 else cb("",true)}
window.onFetched=function(t,e){if(window.__cb)window.__cb(t,e)};
function idx(d){var m={};["gtg","nice","cosrh","bashh","consent","tog","sip","pil"].forEach(function(k){var sv=D;D=d;flat(k).forEach(function(i){m[i.key]=i});D=sv});return m}
function diff(nd){var o=idx(D),n=idx(nd),r=[];
 for(var k in n){var a=o[k],b=n[k];if(!a)r.push({t:"New",key:k,l:b.b+": "+b.t});
  else if(a.u!==b.u||a.t!==b.t||a.s!==b.s)r.push({t:"Updated",key:k,l:b.b+": "+b.t})}
 return r}
function syncAll(manual){
 if(manual)rm.textContent="Checking...";
 load(REFRESH_URL,function(t,e){
  var ok=false;
  if(!e){try{var j=JSON.parse(t);if(!j.data||!j.data.gtg)throw 1;
   var ch=diff(j.data);if(ch.length){AL=ch.concat(AL).slice(0,40);localStorage.setItem("gl_alerts",JSON.stringify(AL))}
   D=j.data;DATE=j.date||DATE;localStorage.setItem("gl_data",JSON.stringify(j));ok=true;render()}catch(x){}}
  load(SUMS_URL,function(t2,e2){
   var ok2=false;
   if(!e2){try{var j2=JSON.parse(t2);if(!j2.sums)throw 1;for(var u in j2.sums)SM[u]=j2.sums[u];localStorage.setItem("gl_sums",t2);ok2=true;render()}catch(x){}}
   if(manual)rm.textContent=(ok||ok2)?"Updated.":(e&&e2?"No connection. Using the saved list.":"Update file not valid. Using the saved list.")})})}
rb.onclick=function(){syncAll(true)};
render();
syncAll(false);

(function(){var h=document.querySelector("header"),t=document.getElementById("tabs");if(!h||!t)return;
var c=document.createElement("details");c.id="calc";
c.innerHTML='<summary>Pregnancy calculator</summary><div class="cb"><label for="lmp">First day of last period (LMP)</label><input type="date" id="lmp"><div id="cres"></div></div>';
h.insertBefore(c,t);
var L=document.getElementById("lmp"),R=document.getElementById("cres");
function iso(d){return d.getUTCFullYear()+"-"+("0"+(d.getUTCMonth()+1)).slice(-2)+"-"+("0"+d.getUTCDate()).slice(-2)}
var n=new Date();var today=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());L.max=iso(new Date(today));
function go(){var v=L.value;if(!v){R.innerHTML="";return}try{localStorage.setItem("gl_lmp",v)}catch(e){}
var p=v.split("-"),l=Date.UTC(+p[0],+p[1]-1,+p[2]),d=Math.round((today-l)/864e5);
if(d<0){R.innerHTML='<div class="cw">LMP is in the future</div>';return}
var e=new Date(l+280*864e5),M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var s=M[e.getUTCMonth()]+" "+e.getUTCDate()+", "+e.getUTCFullYear();
var w=Math.floor(d/7),dd=d%7,x=d>300?'<div class="cw">Over 42 weeks. Check the date.</div>':"";
R.innerHTML='<div class="cr"><div><span>Gestational age</span><b>'+w+'w + '+dd+'d</b></div><div><span>EDD</span><b>'+s+'</b></div></div><div class="cn">EDD = LMP + 280 days (Naegele). Assumes a 28-day cycle.</div>'+x}
L.onchange=go;L.oninput=go;try{var sv=localStorage.getItem("gl_lmp");if(sv){L.value=sv;go()}}catch(e){}})();
/* ---------- what's new strip ---------- */
;(function(){var NEWS_URL="https://raw.githubusercontent.com/myg-max/guidelines-data/main/news.json";
fetch(NEWS_URL,{cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).then(function(n){
if(!n||!n.text)return;var id=String(n.ts||n.text);
try{if(localStorage.getItem("gl_news_hide")===id)return}catch(e){}
var d=document.createElement("div");d.id="glnws";
var s=document.createElement("span");s.textContent=String(n.text);
var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Dismiss");b.textContent="×";
b.onclick=function(){d.remove();try{localStorage.setItem("gl_news_hide",id)}catch(e){}};
d.appendChild(s);d.appendChild(b);
document.body.insertBefore(d,document.body.firstChild);
}).catch(function(){})})();
