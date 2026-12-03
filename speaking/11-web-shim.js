/* Browser stand-in for the Android bridge. No API key is stored in this file. */
(function(){
  const RATE=16000;
  let stream=null,ctx=null,src=null,proc=null,chunks=[],recording=false,inRate=48000;
  function keyGet(){try{return localStorage.gkey||''}catch(e){return ''}}
  window.GKEY=keyGet();
  window.API_A=undefined;window.FORM_URL=undefined;
  window.SAMPLE=JSON.parse(JSON.stringify((window.LIB_ORIG||[])[0]||{}));
  window.totalCards=function(){return (window.LIB||[]).length};
  function b64FromBytes(u8){let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)}
  function wavB64(f32,rate){
    const ratio=rate/RATE,n=Math.floor(f32.length/ratio),buf=new Uint8Array(44+n*2),dv=new DataView(buf.buffer);
    const w=(o,t)=>{for(let i=0;i<t.length;i++)buf[o+i]=t.charCodeAt(i)};
    w(0,'RIFF');dv.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,RATE,true);dv.setUint32(28,RATE*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*2,true);
    for(let i=0;i<n;i++){const a=Math.floor(i*ratio),b=Math.min(f32.length,Math.floor((i+1)*ratio));let t=0,c=0;for(let j=a;j<b;j++){t+=f32[j];c++}const v=Math.max(-1,Math.min(1,c?t/c:0));dv.setInt16(44+i*2,v<0?v*32768:v*32767,true)}
    return b64FromBytes(buf);
  }
  const A={
    hasMic(){return !!stream},
    askMic(){
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert('This browser cannot use the microphone. Use Chrome.');return}
      navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(s=>{stream=s;ctx=new (window.AudioContext||window.webkitAudioContext)();inRate=ctx.sampleRate;src=ctx.createMediaStreamSource(stream);const st=document.querySelector('.status');if(st)st.textContent='Microphone allowed. Tap the mic again.'}).catch(()=>{alert('Microphone blocked. Allow it in the browser site settings (lock icon next to the address), then reload.')});
    },
    startRec(){
      if(!stream||!ctx)return false;
      try{ctx.resume();chunks=[];proc=ctx.createScriptProcessor(4096,1,1);proc.onaudioprocess=e=>{if(recording)chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)))};src.connect(proc);proc.connect(ctx.destination);recording=true;return true}catch(e){return false}
    },
    stopRec(){
      if(!recording)return '';
      recording=false;try{src.disconnect(proc);proc.disconnect()}catch(e){}proc=null;
      let n=0;chunks.forEach(c=>n+=c.length);const all=new Float32Array(n);let o=0;chunks.forEach(c=>{all.set(c,o);o+=c.length});chunks=[];
      return wavB64(all,inRate);
    },
    speak(t){
      try{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.onend=u.onerror=()=>{if(window.onTtsDone)window.onTtsDone()};speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){if(window.onTtsDone)window.onTtsDone()}
    },
    stopSpeak(){try{speechSynthesis.cancel()}catch(e){}},
    startStream(){return false},stopStream(){},playPcm(){},flushPlay(){},playbackBusy(){return false},
    openUrl(u){window.open(u,'_blank','noopener')}
  };
  window.Android=A;
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&window.onVisible)window.onVisible()});
  window.addEventListener('pagehide',()=>{});
  // key handling
  window.accountCard=function(){
    const has=!!keyGet();
    return `<div class="card" style="border:2px solid ${has?'#0f766e':'#b45309'}"><h3>${has?'Google AI key saved on this device':'Google AI key needed'}</h3><p class="small" style="margin:0 0 6px">Your key stays in this browser only. It is never sent anywhere except to Google. This web version has no live hands-free mode: you speak, tap, and the patient answers. Cards you import stay in this browser.</p><div class="row"><button class="sec" id="keyb">${has?'Change key':'Enter key'}</button>${has?'<button class="sec" id="keyx">Remove key</button>':''}</div></div>`;
  };
  window.wireAccount=function(){
    const b=document.getElementById('keyb'),x=document.getElementById('keyx');
    if(b)b.onclick=()=>askKey();
    if(x)x.onclick=()=>{localStorage.removeItem('gkey');window.GKEY='';home()};
  };
  function askKey(){
    const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(11,58,92,.92);z-index:99;display:flex;align-items:center;justify-content:center;padding:18px';
    o.innerHTML=`<div style="background:#fff;border-radius:14px;padding:16px;max-width:420px;width:100%"><h3 style="margin:0 0 6px">Google AI key</h3><p class="small" style="margin:0 0 8px">Free. 1) Open <a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener">aistudio.google.com/api-keys</a> and sign in with Google. 2) Tap <b>Create API key</b> (if asked, accept the terms and pick or create a project). 3) Copy the key (it starts with AQ.) and paste it below. It is saved only in this browser.<br><span class="ar" dir="rtl" style="display:block;margin-top:6px">افتح الرابط وسجّل بحساب جوجل، اضغط Create API key، انسخ المفتاح (يبدأ بـ AQ.) والصقه هنا.</span></p><input id="kin" type="password" autocomplete="off" placeholder="Paste key" style="width:100%;padding:10px;font-size:16px;box-sizing:border-box"><div class="row" style="margin-top:8px"><button id="ksv">Save</button><button class="sec" id="kcn">Cancel</button></div><div class="small" id="kms"></div></div>`;
    document.body.appendChild(o);
    o.querySelector('#kcn').onclick=()=>o.remove();
    o.querySelector('#ksv').onclick=()=>{const v=o.querySelector('#kin').value.trim();if(v.length<20){o.querySelector('#kms').textContent='That does not look like a key.';return}localStorage.gkey=v;window.GKEY=v;o.remove();home()};
  }
  window.LIB=allCards();
  home();
  if(!keyGet())setTimeout(askKey,300);
})();
