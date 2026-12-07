/* Tips & News banner: one central message for every app. Edit TN below (new id + text); all apps update at once. */
(function(){
var TN={id:'t1',text:'Tip: you can search any word inside the guideline text itself, not only titles, and matches are highlighted in yellow.'};
var CSS='#tnbar{display:flex;align-items:center;gap:8px;margin:8px 10px 0;padding:8px 12px;background:#FFF7ED;border:1px solid #FDBA74;border-radius:10px;font:600 13px/1.4 system-ui,-apple-system,sans-serif;color:#7c2d12}'
+'#tnbar .tnt{flex:1}'
+'#tnbar .tnnew{display:inline-block;background:#E8A317;color:#fff;border-radius:6px;padding:1px 6px;margin-right:5px;font-size:10px;font-weight:700;vertical-align:1px}'
+'#tnbar .tnx{border:0;background:none;font-size:17px;line-height:1;color:#7c2d12;cursor:pointer;padding:0 2px}';
function go(){
 if(!document.body||document.getElementById('tnbar'))return;
 var seen='',dis='';
 try{seen=localStorage.getItem('tn_seen')||'';dis=localStorage.getItem('tn_dismissed')||''}catch(e){}
 if(dis===TN.id)return;
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var d=document.createElement('div');d.id='tnbar';
 var sp=document.createElement('span');sp.className='tnt';
 if(seen!==TN.id){var n=document.createElement('span');n.className='tnnew';n.textContent='NEW';sp.appendChild(n)}
 sp.appendChild(document.createTextNode(TN.text));
 var b=document.createElement('button');b.className='tnx';b.setAttribute('aria-label','Dismiss');b.textContent='\u00d7';
 b.onclick=function(){try{localStorage.setItem('tn_dismissed',TN.id)}catch(e){}d.remove()};
 d.appendChild(sp);d.appendChild(b);
 document.body.insertBefore(d,document.body.firstChild);
 try{localStorage.setItem('tn_seen',TN.id)}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
