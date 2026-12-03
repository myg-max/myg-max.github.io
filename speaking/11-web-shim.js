/* Browser stand-in for the Android bridge. No API key is stored in this file. */
(function(){
  const RATE=16000;
  let stream=null,ctx=null,src=null,proc=null,chunks=[],recording=false,inRate=48000;
  function keyGet(){try{return localStorage.gkey||''}catch(e){return ''}}
  window.GKEY=keyGet();
  window.API_A="https://script.google.com/macros/s/AKfycbzcKrzLqgQt1I8fr0tCAe2jTtKzi_JsK8pgvDNgF19eRf_8LE_Jre3nx98EqIrF6dw2mw/exec";window.API_B="https://script.google.com/macros/s/AKfycbwnjohn1CpcgqslXtEcOKdtJsIiu0R-X8jBewlD7d36j7OnB4OmivJRwTvpfXeXnthKkA/exec";window.FORM_URL="https://docs.google.com/forms/d/e/1FAIpQLSdFRwoU0iUEwkYYXE7l10HFOk3h_pNlRfbKhkcXedJVGamBQg/viewform?usp=pp_url&entry.1614578723=CODEXCODEXCODEXCODEXCODE";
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
      try{ctx.resume();chunks=[];proc=ctx.createScriptProcessor(4096,1,1);proc.onaudioprocess=e=>{if(recording){const d=new Float32Array(e.inputBuffer.getChannelData(0));chunks.push(d);if(window.__vad){let q=0;for(let i=0;i<d.length;i++)q+=d[i]*d[i];window.__vad(Math.sqrt(q/d.length),d.length/inRate)}}};src.connect(proc);proc.connect(ctx.destination);recording=true;return true}catch(e){return false}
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
  const oAcc=window.accountCard,oWire=window.wireAccount;
  window.accountCard=function(){
    const has=!!keyGet();
    return (oAcc?oAcc():'')+`<div class="card" style="border:2px solid ${has?'#0f766e':'#b45309'}"><h3>${has?'Google AI key saved on this device':'Google AI key needed'}</h3><p class="small" style="margin:0 0 6px">Your key stays in this browser only. It is never sent anywhere except to Google. Cards you import stay in this browser.</p><div class="row"><button class="sec" id="keyb">${has?'Change key':'Enter key'}</button>${has?'<button class="sec" id="keyx">Remove key</button>':''}</div></div>`;
  };
  window.wireAccount=function(){
    if(oWire)oWire();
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

  // ---- hands-free turn taking (auto start / auto end of speech) ----
  const CFG={get on(){return localStorage.autoListen!=='0'},get sil(){return Math.min(3,Math.max(.8,parseFloat(localStorage.silSec)||1.3))}};
  let lst=null,loopT=null,lastEnd=0;
  function setS(t){try{setStat(t)}catch(e){}}
  function startListen(){
    if(lst||!A.hasMic())return;
    if(!A.startRec()){setS('Could not start the microphone');return}
    S.recOn=true;const m=document.getElementById('mic');if(m)m.classList.add('on');
    lst={t0:Date.now(),speech:0,sil:0,floor:null,talked:false,calib:0};
    setS(CFG.on?'Listening… just talk. It sends when you pause.':'Listening… tap again when you finish');
    window.__vad=(rms,dt)=>{
      if(!lst)return;
      if(lst.floor===null){lst.floor=rms;lst.calib=dt;return}
      if(lst.calib<.4){lst.floor=Math.min(lst.floor,rms)||rms;lst.calib+=dt;return}
      const th=Math.max(.015,lst.floor*3);
      if(rms>th){lst.speech+=dt;lst.sil=0;if(lst.speech>.25)lst.talked=true}
      else{lst.sil+=dt;if(!lst.talked)lst.speech=0;else if(CFG.on&&lst.sil>=CFG.sil)endListen()}
      if(Date.now()-lst.t0>90000&&lst.talked)endListen();
    };
  }
  function endListen(){
    if(!lst)return;const had=lst.talked;lst=null;window.__vad=null;
    S.recOn=false;const m=document.getElementById('mic');if(m)m.classList.remove('on');
    const b64=A.stopRec();
    if(!had||!b64||b64.length<4000){setS('Did not hear anything. Listening again…');return}
    lastEnd=Date.now();patientTurn({b64});
  }
  window.micTap=function(){
    if(S.busy||RPEND){return}
    if(!A.hasMic()){A.askMic();setS('Please allow the microphone, then tap again');return}
    if(lst){ if(!lst.talked&&Date.now()-lst.t0<700)return; lst.talked=true;endListen();return}
    try{stopAudio()}catch(e){}startListen();
  };
  let wasBusy=false;
  function tick(){
    if(wasBusy&&!S.busy)lastEnd=Date.now()+300;wasBusy=!!S.busy;
    if(S.mode!=='rp'||RPEND){if(lst){lst=null;window.__vad=null;try{A.stopRec()}catch(e){}S.recOn=false}return}
    if(!document.getElementById('mic'))return;
    if(CFG.on&&!lst&&!S.busy&&A.hasMic()&&Date.now()-lastEnd>500){
      const cs=window.speechSynthesis&&speechSynthesis.speaking;if(!cs&&!(typeof curAudio!=='undefined'&&curAudio&&!curAudio.paused&&!curAudio.ended))startListen();
    }
  }
  setInterval(tick,250);
  const rpOrig=window.roleplayTap;
  window.roleplayTap=function(){
    lst=null;window.__vad=null;lastEnd=Date.now()+700;rpOrig();
    const a=document.getElementById('app');
    const d=document.createElement('div');d.className='card';d.innerHTML=`<div class="row"><b>Hands-free</b><span><button class="${CFG.on?'':'sec'}" id="aon" style="width:auto;padding:6px 12px;margin:0">${CFG.on?'On':'Off'}</button></span></div><div class="row" style="margin-top:6px"><span class="small">Send after a pause of <b id="sv">${CFG.sil.toFixed(1)}</b> s</span><input type="range" id="sr" min="0.8" max="3" step="0.1" value="${CFG.sil}" style="width:45%"></div><p class="small" style="margin:4px 0 0">On: the mic opens by itself and sends when you stop talking. Tap the mic to send at once. Off: tap to start and tap to send.</p>`;
    a.appendChild(d);
    d.querySelector('#aon').onclick=()=>{localStorage.autoListen=CFG.on?'0':'1';if(lst){lst=null;window.__vad=null;A.stopRec();S.recOn=false}roleplayTap_refresh()};
    d.querySelector('#sr').oninput=e=>{localStorage.silSec=e.target.value;d.querySelector('#sv').textContent=(+e.target.value).toFixed(1)};
    const mb=document.getElementById('mic');if(mb)mb.onclick=window.micTap;
  };
  function roleplayTap_refresh(){const b=document.getElementById('aon');if(b){b.textContent=CFG.on?'On':'Off';b.className=CFG.on?'':'sec'}setS(CFG.on?'Hands-free is on. Listening starts by itself.':'Tap the microphone, speak, tap again to send')}
  window.LIB=allCards();
  home();
  if(!keyGet())setTimeout(askKey,300);
})();
