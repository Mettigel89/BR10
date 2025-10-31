/*! jsQR loader: prefer local vendor, then CDNs */
(function(){
  const SOURCES=[
    'assets/vendor/jsQR.min.js',
    'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js',
    'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jsqr/1.4.0/jsQR.min.js'
  ];
  function load(src){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.async=true; s.onload=()=>res(src); s.onerror=()=>rej(src); document.head.appendChild(s); }); }
  async function ensureJSQR(){
    if(window.jsQR) return true;
    for(const u of SOURCES){ try{ await load(u); if(window.jsQR) return true; }catch(_){ } }
    return !!window.jsQR;
  }
  window.jsqrReady = ensureJSQR();
})();