/* "Watch this" promo button + popup player. Self-contained, no dependencies.
   WT.mount({after:'CSS selector', src:'/promo/x.mp4', poster:'/promo/x.jpg', size:'big'|'small', sub:'optional line under the button'})
   Inserts the button right AFTER the matched element. WT.open(src,poster) opens the player directly. */
(function(){
if(window.WT)return;
var css='.wt-b{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin:12px 0 4px;padding:15px 16px;border:0;border-radius:14px;cursor:pointer;background:linear-gradient(135deg,#ff3d54,#ff8a00);color:#fff;font:800 20px/1 -apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 0 0 5px rgba(255,61,84,.22),0 10px 22px rgba(255,61,84,.4);animation:wtp 1.2s ease-in-out 4}'
+'.wt-b i{display:inline-flex;width:32px;height:32px;border-radius:50%;background:#fff;color:#ff3d54;align-items:center;justify-content:center;font-style:normal;font-size:15px}'
+'.wt-b.small{display:inline-flex;width:auto;margin:2px 0 8px;padding:9px 16px;border-radius:30px;font-size:15px;box-shadow:0 0 0 4px rgba(255,61,84,.2)}.wt-b.small i{width:22px;height:22px;font-size:11px}'
+'.wt-s{text-align:center;font:600 13px -apple-system,Segoe UI,Roboto,sans-serif;color:#6b7886;margin:0 0 8px}'
+'@keyframes wtp{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}'
+'#wt-m{position:fixed;inset:0;z-index:2147483000;background:rgba(5,10,20,.88);display:none;align-items:center;justify-content:center;flex-direction:column;padding:12px}'
+'#wt-m video{max-width:100%;max-height:82vh;border-radius:14px;background:#000}'
+'#wt-m button{margin-top:12px;border:0;border-radius:12px;padding:12px 28px;font:700 16px sans-serif;background:#fff;color:#12355B;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var m=null;
function build(){if(m)return m;m=document.createElement('div');m.id='wt-m';
m.innerHTML='<video controls playsinline preload="none"></video><button type="button">Close</button>';
document.body.appendChild(m);
function close(){var v=m.querySelector('video');v.pause();m.style.display='none'}
m.querySelector('button').onclick=close;m.onclick=function(e){if(e.target===m)close()};return m}
function open(src,poster){var el=build(),v=el.querySelector('video');v.src=src;if(poster)v.poster=poster;el.style.display='flex';var p=v.play();if(p&&p.catch)p.catch(function(){})}
function mount(o){var a=document.querySelector(o.after);if(!a)return null;
var b=document.createElement('button');b.type='button';b.className='wt-b'+(o.size==='small'?' small':'');
b.innerHTML='<i>&#9654;</i>Watch this';b.onclick=function(e){e.preventDefault();e.stopPropagation();open(o.src,o.poster)};
var f=document.createDocumentFragment();f.appendChild(b);
if(o.sub&&o.size!=='small'){var s=document.createElement('div');s.className='wt-s';s.textContent=o.sub;f.appendChild(s)}
a.parentNode.insertBefore(f,a.nextSibling);return b}
window.WT={mount:mount,open:open};
})();

