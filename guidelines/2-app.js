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
function bl(x,u){var L=(window.BLUE||{})[u];if(!L)return x;L.forEach(function(p){var k=x.indexOf(p);if(k>=0){x=x.slice(0,k)+'\u0004'+p+'\u0005'+x.slice(k+p.length)}});return x}
function qh(x){var QW=(window.QR||'').split(/\s+/).filter(function(w){return w.length>1});if(!QW.length)return x;var lx=x.toLowerCase(),iv=[];QW.forEach(function(w){var p=0;for(;;){var k=lx.indexOf(w,p);if(k<0)break;iv.push([k,k+w.length]);p=k+w.length}});if(!iv.length)return x;iv.sort(function(a,b){return b[0]-a[0]});var le=1e18;iv.forEach(function(v){if(v[1]<=le){le=v[0];x=x.slice(0,v[0])+'\u0006'+x.slice(v[0],v[1])+'\u0007'+x.slice(v[1])}});return x}
function fmt(x,u){x=bl(x,u);x=qh(x);var h=esc(x);h=h.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');h=h.replace(/==([^=]+)==/g,'<mark>$1</mark>');h=h.replace(/(^|\s)\*([^*\n]+)\*(?=\s|$|[.,;:)])/g,'$1<i>$2</i>');h=xrf(h);h=h.replace(/\u0004/g,'<span class="pbx">').replace(/\u0005/g,'</span>').replace(/\u0006/g,'<mark class="qh">').replace(/\u0007/g,'</mark>');return pal(h)}
var PAL=[[/\b(\d+(?:\.\d+)?(?:\+\d+)?(?:\s?[-\u2013]\s?\d+(?:\.\d+)?(?:\+\d+)?)?\s?(?:mg\/kg|mg|mcg|micrograms?|kg|g|IU|units|mL|ml|mmol\/L|mmHg|mm|cm|%|weeks?|hours?|minutes?|days?|months?))\b/g,'pg'],[/\b(avoid|contraindicated|do not|must not|never|urgent(?:ly)?|immediate(?:ly)?|emergency|high risk|risk of|caution|warning|fatal|life-threatening|should not)\b/gi,'po']];
function pal(h){var parts=h.split(/(<[^>]+>)/),inA=0,inB=0;for(var i=0;i<parts.length;i++){var p=parts[i];if(p.charAt(0)==='<'){if(/^<a[\s>]/i.test(p))inA++;else if(/^<\/a>/i.test(p))inA--;else if(/^<b>/i.test(p)||/^<span class="pbx">/.test(p))inB++;else if(/^<\/b>/i.test(p))inB--;else if(/^<\/span>/.test(p)&&inB>0)inB--;continue}if(inA>0||inB>0||!p)continue;PAL.forEach(function(r){p=p.replace(r[0],function(s){return '\u0001'+r[1]+'\u0002'+s+'\u0003'})});parts[i]=p.replace(/\u0001(\w+)\u0002/g,'<span class="$1">').replace(/\u0003/g,'</span>')}return parts.join('')}
function flat(k){var a=flat0(k);a.forEach(function(i){i.key=k+"|"+((k=="tog"||k=="pil")?i.t:i.b)});return a}
function flat0(k){
 var a=[];
 if(k=="gtg"||k=="nice"||k=="cosrh"||k=="bashh"||k=="consent"){(D[k]||window.DATA[k]||[]).forEach(function(g){g.items.forEach(function(i){a.push({k:k,g:g.label,b:(k=="gtg"?"GTG "+i.num:i.num),t:i.title,s:i.archived?"Archived":"",u:i.url})})})}
 else if(k=="tog"){D.tog.slice().sort(function(x,y){return (y.year||0)-(x.year||0)}).forEach(function(i){a.push({k:k,g:i.year,b:i.year,t:i.title,s:"TOG · Wiley (full text may need a subscription)",u:i.url})})}
 else if(k=="sip"){D.sip.forEach(function(i){a.push({k:k,g:"",b:"SIP "+i.num,t:i.title,s:i.archived?"Archived":(i.year||""),u:i.url})})}
 else{D.pil.forEach(function(i){a.push({k:k,g:i.year,b:"PIL",t:i.title,s:i.archived?"Archived":"Patient leaflet · RCOG",u:i.url})})}
 return a}
function match(i,q){var h=(i.b+" "+i.t+" "+(SM[i.u]||[]).join(" ")).toLowerCase();return q.split(/\s+/).every(function(w){return h.indexOf(w)>=0})}
if(!document.getElementById('qhcss')){var qst=document.createElement('style');qst.id='qhcss';qst.textContent='.sum li mark.qh{background:#FFEB3B;color:inherit;font-weight:inherit;padding:0 1px;border-radius:2px}';document.head.appendChild(qst)}
function row0(i){return '<a class="r k-'+i.k+'" id="i-'+encodeURIComponent(i.key)+'" href="'+esc(i.u)+'"><span class="b">'+esc(i.b)+'</span><span><div class="t">'+esc(i.t)+'</div>'+(i.s?'<div class="s">'+esc(i.s)+'</div>':'')+'</span></a>'}
function altype(i){for(var x=0;x<AL.length;x++)if(AL[x].key==i.key)return AL[x].t;return ""}
function row(i){var at=altype(i),h=row0(i);if(at)h=h.replace('<span class="b">','<span class="nw">'+at.toUpperCase()+'</span><span class="b">');
 var m=SM[i.u];
 if(!m)return '<div class="card k-'+i.k+'">'+h+'<div class="sum soon">Summary coming soon</div></div>';
 return '<div class="card k-'+i.k+'">'+h+'<details class="sum"><summary>Key points</summary><div class="sw"><ul>'+m.map(function(x){return '<li>'+fmt(x,i.u)+'</li>'}).join('')+'</ul>'+((window.TABLES&&window.TABLES[i.u])||'')+((window.DIAGS&&window.DIAGS[i.u])||'')+'</div></details></div>'}
function banner(){if(!AL.length)return "";
 var nm={};TABS.forEach(function(t){nm[t[0]]=t[1]});nm.qb="Question bank";
 var g={},order=[];
 AL.forEach(function(a){var p=(a.key||"").split("|")[0]||"";var e=g[p];if(!e){e=g[p]={n:0,u:0,y:{}};order.push(p)}
  if(a.t=="Updated")e.u++;else e.n++;
  var m=/^(\d{4})/.exec(a.l||"");if(m)e.y[m[1]]=1});
 var h='<div class="alert"><b>Something new in your guidelines. Tap the red Refresh button to update</b>';
 order.forEach(function(p){var e=g[p],ys=Object.keys(e.y).sort().reverse(),line;
  if(p=="qb"){line="+"+(e.n+e.u)+" question"+((e.n+e.u)>1?"s":"")}
  else{var parts=[];if(e.n)parts.push(e.n+" new");if(e.u)parts.push(e.u+" updated");
   line=parts.join(", ")+" article"+((e.n+e.u)>1?"s":"");if(ys.length)line+=" ("+ys.join(", ")+")"}
  h+='<div class="al"><span class="kchip k-'+esc(p)+'">'+esc(nm[p]||p)+'</span> '+esc(line)+'</div>'});
 return h+'<button id="aldis">Got it</button></div>'}
if(!document.getElementById('kchipcss')){var st=document.createElement('style');st.id='kchipcss';st.textContent='.al .kchip{display:inline-block;font-size:10px;font-weight:700;background:var(--c,#E8A317);color:#fff;border-radius:6px;padding:1px 6px;margin-right:4px}';document.head.appendChild(st)}
function render(){
 var q=document.getElementById("q").value.trim().toLowerCase(),out="",tot=0,counts={};window.QR=q;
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
var s=document.createElement("span");s.textContent="\u2728 "+String(n.text);
var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Dismiss");b.textContent="×";
b.onclick=function(){d.remove();try{localStorage.setItem("gl_news_hide",id)}catch(e){}};
var dot=document.createElement("i");dot.className="glndot";d.appendChild(dot);d.appendChild(s);d.appendChild(b);
document.body.insertBefore(d,document.body.firstChild);
}).catch(function(){})})();

/* ---------- in-app cross-reference links ---------- */
var __XI=null,XB=[];
function nrm(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function xidx(){if(__XI)return __XI;var g={},c={},n={},p=[];
 flat('gtg').forEach(function(i){g[i.b.replace(/^GTG\s*/i,'').replace(/\s/g,'').toUpperCase()]=i.key});
 flat('consent').forEach(function(i){c[i.b.replace(/\s/g,'').toUpperCase()]=i.key});
 flat('nice').forEach(function(i){n[i.b.replace(/\s/g,'').toUpperCase()]=i.key});
 flat('pil').forEach(function(i){p.push([nrm(i.t),i.key])});
 __XI={gtg:g,consent:c,nice:n,pil:p};return __XI}
function xlink(k,label){return '<a class="xrf" href="#" data-ref="'+encodeURIComponent(k)+'">'+label+'</a>'}
function xin(h,off){return h.lastIndexOf('<a class="xrf"',off)>h.lastIndexOf('</a>',off)}
function xpil(t){var XI=xidx(),n=nrm(t);for(var i=0;i<XI.pil.length;i++){if(XI.pil[i][0]===n)return XI.pil[i][1]}for(var i=0;i<XI.pil.length;i++){if(XI.pil[i][0].indexOf(n)===0||n.indexOf(XI.pil[i][0])===0)return XI.pil[i][1]}return null}
function xrf(h){
 if(!h)return h;
 if(!/No\.|NG\d|GTG|Green-top|Consent Advice|leaflet/i.test(h))return h;
 var XI=xidx();
 h=h.replace(/\b(Green-top(?: Guideline)?s?|GTG)\s*(?:No\.?\s*)?(\d{1,3}[a-z]?)\b/gi,function(m,p1,n,off){if(xin(h,off))return m;var k=XI.gtg[String(n).toUpperCase()];return k?xlink(k,m):m});
 if(/Green-top|GTG/i.test(h))h=h.replace(/\bNo\.\s*(\d{1,3}[a-z]?)\b/gi,function(m,n,off){if(xin(h,off))return m;var k=XI.gtg[String(n).toUpperCase()];return k?xlink(k,m):m});
 h=h.replace(/\bConsent Advice\s*(?:No\.?\s*)?(\d{1,2}[ab]?)\b/gi,function(m,n,off){if(xin(h,off))return m;var k=XI.consent['CA'+String(n).toUpperCase()];return k?xlink(k,m):m});
 h=h.replace(/\bNG(\d{1,3})\b/g,function(m,n,off){if(xin(h,off))return m;var k=XI.nice['NG'+n];return k?xlink(k,m):m});
 h=h.replace(/patient (?:information )?leaflet '([^']+)'/gi,function(m,t,off){if(xin(h,off))return m;var k=xpil(t);return k?xlink(k,m):m});
 return h}
function xbShow(){var b=document.getElementById('xback');if(b)b.style.display=XB.length?'block':'none'}
function xjump(key){
 var k=key.split('|')[0],items=flat(k),it=null;
 for(var i=0;i<items.length;i++)if(items[i].key===key){it=items[i];break}
 if(!it)return;
 XB.push({t:tab,y:window.scrollY});
 var q=document.getElementById('q');if(q)q.value='';
 tab=k;try{localStorage.setItem('gl_tab',k)}catch(e){}
 render();
 var el=document.getElementById('i-'+encodeURIComponent(key));
 if(el){el.scrollIntoView({block:'center'});var card=el.closest('.card')||el;card.classList.add('flash');setTimeout(function(){card.classList.remove('flash')},2300)}
 xbShow()}
;(function(){
 var st=document.createElement('style');
 st.textContent='.xrf{color:#0b63d6;font-weight:600;text-decoration:underline}.r.flash,.card.flash{animation:xflash 2.3s}@keyframes xflash{0%{background:#fff1a8}100%{background:transparent}}#xback{position:fixed;left:10px;bottom:10px;z-index:70;background:#0b63d6;color:#fff;border:0;border-radius:20px;padding:9px 15px;font-size:14px;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.3);display:none;cursor:pointer}';
 document.head.appendChild(st);
 var b=document.createElement('button');b.id='xback';b.type='button';b.textContent='\u2039 Back';
 b.onclick=function(){var s=XB.pop();if(!s){xbShow();return}var q=document.getElementById('q');if(q)q.value='';tab=s.t;try{localStorage.setItem('gl_tab',s.t)}catch(e){}render();window.scrollTo(0,s.y);xbShow()};
 document.body.appendChild(b);
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a.xrf'):null;
  if(!a)return;e.preventDefault();
  xjump(decodeURIComponent(a.getAttribute('data-ref')))});
 var __r=render;render=function(){__XI=null;__r()};
 render()})()
