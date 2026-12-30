(()=>{
'use strict';
const $=id=>document.getElementById(id);
const coverEl=$('cover'),envCv=$('envelope'),openBtn=$('open-btn'),muteBtn=$('mute-btn');
const appEl=$('app'),boxEl=$('box'),canvas=$('c'),timeEl=$('time'),hudEl=$('hud'),statusEl=$('status');
const dedArea=$('dedication-area'),dedEl=$('dedication'),dedGhost=$('dedication-ghost'),dedLive=$('dedication-live');
const quoteEl=$('quote'),qGhostT=$('quote-ghost-text'),qGhostA=$('quote-ghost-author'),qLiveT=$('quote-text-live'),qLiveA=$('quote-author-live');
const replaySlot=$('replay-slot'),replayBtn=$('replay-btn'),audioEl=$('ambient-audio');
const MAX_AHEAD=6,MAX_CHUNKS=2,MAX_INFLIGHT=1;
const rmq=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
const rm=()=>Boolean(rmq&&rmq.matches);
const showStatus=(m,err=false)=>{statusEl.textContent=m;statusEl.classList.toggle('error-box',err);statusEl.hidden=false;};
const hideStatus=()=>{if(!statusEl.classList.contains('error-box'))statusEl.hidden=true;};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const smooth=x=>{const c=clamp(x,0,1);return c*c*(3-2*c);};
const vpSize=()=>visualViewport?{w:visualViewport.width,h:visualViewport.height}:{w:innerWidth,h:innerHeight};

function drawEnvelope(){
if(!envCv||coverEl.hidden)return;
const r0=envCv.getBoundingClientRect(),w=Math.max(200,Math.round(r0.width||260)),h=Math.round(w/1.56),dpr=Math.min(devicePixelRatio||1,3);
envCv.width=Math.round(w*dpr);envCv.height=Math.round(h*dpr);
const g=envCv.getContext('2d');if(!g)return;
g.scale(dpr,dpr);g.fillStyle='#010102';g.fillRect(0,0,w,h);
const pw='zuleycartamorparatitulip2027',hw='amorzuley',hsh=(r,c)=>Math.abs(Math.sin(r*12.9898+c*78.233)*43758.5453)%1;
const rg=(x,y,r,a,b)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(cx-s,cy-s,s*2,s*2);};
g.textAlign='center';g.textBaseline='middle';
const BC=56,BR=34,bcw=w/BC,bch=h/BR;
g.font=`bold ${(bch*1.02).toFixed(1)}px 'Courier New',ui-monospace,monospace`;
for(let r=0;r<BR;r++)for(let c=0;c<BC;c++){
const u=(c+.5)/BC*2-1,v=(r+.5)/BR*2-1;
let sh=(.56+.44*hsh(r,c))*(.88-.18*Math.hypot(u*.6,v*.55));
if(Math.abs(v-(1-1.02*(1-Math.abs(u))))<.06)sh*=.45;
if(Math.max(Math.abs(u),Math.abs(v))>.96)sh*=.5;
g.fillStyle=`rgb(${Math.round(238*sh)},${Math.round(232*sh)},${Math.round(220*sh)})`;
g.fillText(pw[(c*3+r*7)%pw.length],(c+.5)*bcw,(r+.5)*bch);}
const fx=w*.5,fy=h*.56,flap=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(fx,fy);g.closePath();};
g.save();g.shadowColor='rgba(0,0,0,.96)';g.shadowBlur=10;g.shadowOffsetY=4;flap();g.fillStyle='#010102';g.fill();g.restore();
g.save();flap();g.clip();g.fillStyle='#010102';g.fillRect(0,0,w,fy+2);
const FC=78,FR=28,fcw=w/FC,fch=h/FR;
g.font=`${(fch*1.05).toFixed(1)}px 'Courier New',ui-monospace,monospace`;
for(let r=0;r<Math.ceil(fy/fch)+1;r++)for(let c=0;c<FC;c++){
const sh=clamp(.52+.5*hsh(r+40,c+13)-(r*fch/fy)*.08,.25,1);
g.fillStyle=`rgb(${Math.round(244*sh)},${Math.round(238*sh)},${Math.round(226*sh)})`;
g.fillText(pw[(c+r*5)%pw.length],(c+.5)*fcw,(r+.5)*fch);}
g.restore();g.save();flap();g.strokeStyle='rgba(0,0,0,.9)';g.lineWidth=1.8;g.stroke();g.restore();
const cx=w*.5,cy=h*.55,s=h*.34;
const hp=()=>{g.beginPath();g.moveTo(cx,cy+s*.92);g.bezierCurveTo(cx-s*.14,cy+s*.66,cx-s*.92,cy+s*.24,cx-s*.86,cy-s*.22);g.bezierCurveTo(cx-s*.8,cy-s*.7,cx-s*.16,cy-s*.78,cx,cy-s*.34);g.bezierCurveTo(cx+s*.16,cy-s*.78,cx+s*.8,cy-s*.7,cx+s*.86,cy-s*.22);g.bezierCurveTo(cx+s*.92,cy+s*.24,cx+s*.14,cy+s*.66,cx,cy+s*.92);g.closePath();};
g.save();g.shadowColor='rgba(0,0,0,.96)';g.shadowBlur=12;g.shadowOffsetY=3;hp();g.fillStyle='#140104';g.fill();g.restore();
g.save();hp();g.clip();
const base=g.createRadialGradient(cx-s*.06,cy+s*.02,s*.06,cx,cy+s*.08,s*1.02);
base.addColorStop(0,'#b8182e');base.addColorStop(.52,'#6e0816');base.addColorStop(1,'#1b0105');
g.fillStyle=base;g.fillRect(cx-s,cy-s,s*2,s*2);
rg(cx,cy+s*.16,s*.58,'rgba(215,28,52,.45)','rgba(215,28,52,0)');
rg(cx-s*.36,cy-s*.32,s*.46,'rgba(255,195,205,.55)','rgba(255,195,205,0)');
rg(cx+s*.34,cy-s*.32,s*.4,'rgba(255,175,188,.36)','rgba(255,175,188,0)');
const ms=Math.max(4.5,h*.032);g.font=`${ms.toFixed(1)}px 'Courier New',ui-monospace,monospace`;
for(let y=cy-s*.8;y<=cy+s*.92;y+=ms*.92)for(let x=cx-s*.9;x<=cx+s*.9;x+=ms*.78){
const n=hsh(y*.7,x*.9);
if(n>.66){g.fillStyle='rgba(255,215,222,.34)';g.fillText(hw[Math.floor(n*99)%hw.length],x,y);}
else if(n<.28){g.fillStyle='rgba(18,0,4,.38)';g.fillText(hw[Math.floor(n*77)%hw.length],x,y);}}
hp();g.strokeStyle='rgba(12,1,3,.88)';g.lineWidth=3.2;g.stroke();g.restore();}

function checkSupport(){
  let gl=null;
  try{gl=canvas.getContext('webgl2',{alpha:false,preserveDrawingBuffer:false});}catch{}
  if(!gl){showStatus('Este navegador no tiene WebGL2 activo. Si lo abriste desde WhatsApp o Instagram, pulsa «Abrir en Safari» o «Abrir en Chrome».',true);return null;}
  try{if(typeof DecompressionStream!=='function')throw 0;new DecompressionStream('deflate');}
  catch{showStatus('Este navegador no soporta DecompressionStream (deflate). Abre este enlace en Safari o Chrome actualizados.',true);return null;}
  return gl;
}

function createProgram(gl,C,R){
  const src=[
    `#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}`,
    `#version 300 es\nprecision highp float;uniform highp sampler2D G,A;uniform vec2 S;uniform vec3 Z,B;uniform float K,uFadeFooter;out vec4 o;const ivec2 N=ivec2(${C},${R});float at(int k,ivec2 c){return texelFetch(G,ivec2(c.x,c.y+k*N.y),0).r;}vec3 rgb(int k,ivec2 c){c=clamp(c,ivec2(0),N-1);vec3 v=vec3(at(k,c),at(k+1,c),at(k+2,c));return 4.*v*v;}void main(){vec2 q=Z.zy+(vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)/S-.5)*vec2(N)/Z.x,e=q-.5,f=fract(e);ivec2 c=ivec2(floor(q)),d=ivec2(floor(e)),x=ivec2(1,0),y=ivec2(0,1);vec3 v=vec3(0);if(all(greaterThanEqual(c,ivec2(0)))&&all(lessThan(c,N))){float k=floor(at(0,c)*255.+.5)-32.;vec2 s=vec2(16,6),g=(vec2(mod(k,16.),floor(k/16.))+clamp(fract(q),.02,.98))/s;float ink=textureGrad(A,g,dFdx(q)/s,dFdy(q)/s).r*step(.5,k)*K;v=mix(rgb(4,c),rgb(1,c),ink);}v+=mix(mix(rgb(7,d),rgb(7,d+x),f.x),mix(rgb(7,d+y),rgb(7,d+x+y),f.x),f.y);if(uFadeFooter>.5)v*=clamp((gl_FragCoord.y/S.y-.095)*29.,.1,1.);v+=B;o=vec4(v/(1.+v*.15)*1.08,1);}`
  ];
  const pr=gl.createProgram();
  for(let i=0;i<2;i++){
    const sh=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);
    gl.shaderSource(sh,src[i]);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh)||'shader err');
    gl.attachShader(pr,sh);
  }
  gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr)||'link err');
  gl.useProgram(pr);return pr;
}

function buildAtlas(gl,w,h,uA){
  const a=document.createElement('canvas'),aw=64,ah=Math.round(64*h/w);
  const g=a.getContext('2d',{willReadFrequently:true});
  a.width=16*aw;a.height=6*ah;
  g.fillRect(0,0,a.width,a.height);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
  g.font=`${ah*.9}px ui-monospace,Menlo,Consolas,'Roboto Mono',monospace`;
  for(let k=1;k<95;k++)g.fillText(String.fromCharCode(32+k),((k%16)+.5)*aw,(Math.floor(k/16)+.5+1/h)*ah);
  const az=g.getImageData(0,4*ah,16*aw,2*ah).data;
  let hv=0;for(let k=0;k<az.length;k+=4)hv+=az[k]/255/26/aw/ah;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.uniform1i(uA,1);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,a);gl.generateMipmap(gl.TEXTURE_2D);
  return Math.max(.05,hv||.1);
}

function renderHud(rows,letters){
  hudEl.textContent='';const f=document.createDocumentFragment();
  rows.forEach(([k,v],i)=>{
    if(i>0)f.appendChild(document.createTextNode('   '));
    const e=document.createElement('i');e.textContent=k;f.appendChild(e);
    if(v)f.appendChild(document.createTextNode(' '+v));
  });
  const e=document.createElement('i');e.textContent='letters';
  f.appendChild(document.createTextNode('\n'));f.appendChild(e);f.appendChild(document.createTextNode(' '+letters));
  hudEl.appendChild(f);
}

function configureUi(m){
const ui=m.ui||{},ded=m.dedication||null,dedOn=Boolean(ded&&ded.enabled&&ded.text);
const qCfg=ded&&ded.quote,qOn=Boolean(qCfg&&qCfg.enabled&&qCfg.text);
const qText=qOn?`“${qCfg.text}”`:'',qAuth=qOn&&qCfg.author?`— ${qCfg.author}`:'';
const tw=(ded&&ded.typewriter)||{};
hudEl.hidden=!(ded&&typeof ded.showHud==='boolean'?ded.showHud:ui.show_hud);
timeEl.hidden=!(ded&&typeof ded.showTimer==='boolean'?ded.showTimer:ui.show_time);
dedGhost.textContent=dedOn?ded.text:'';dedEl.hidden=!dedOn;
if(dedOn)dedEl.setAttribute('aria-label',ded.text);else dedLive.textContent='';
qGhostT.textContent=qText;qGhostA.textContent=qAuth;quoteEl.hidden=!qOn;
if(qOn)quoteEl.setAttribute('aria-label',qAuth?`${qText} ${qAuth}`:qText);else{qLiveT.textContent='';qLiveA.textContent='';}
const showReplay=!m.loop;replaySlot.hidden=!showReplay;
dedArea.hidden=!dedOn&&!qOn&&!showReplay;
const au=ui.audio||{},audioOn=Boolean(au.enabled&&au.src);
if(audioOn){if(audioEl.getAttribute('src')!==au.src)audioEl.src=au.src;audioEl.loop=au.loop!==false;}
return{dedOn,dedText:dedOn?ded.text:'',dedChars:dedOn?Array.from(ded.text):[],qOn,qText,qChars:qOn?Array.from(qText):[],qAuth,qAuthChars:qAuth?Array.from(qAuth):[],twOn:Boolean(tw.enabled),twTgt:tw.target||'quote',cps:tw.charsPerSec>0?tw.charsPerSec:36,qPause:tw.quotePauseMs>=0?tw.quotePauseMs:320,revealAt:ded&&typeof ded.revealAtSec==='number'?ded.revealAtSec:0,audioOn,vol:typeof au.volume==='number'?clamp(au.volume,0,1):.55,fadeMs:typeof au.fadeInMs==='number'?Math.max(0,au.fadeInMs):1000};}

function fadeVol(target,ms){
  if(rm()||ms<=0){audioEl.volume=target;return;}
  const t0=performance.now(),v0=audioEl.volume;
  const step=now=>{if(audioEl.muted)return;const k=Math.min(1,(now-t0)/ms);audioEl.volume=v0+(target-v0)*k;if(k<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
}

async function init(){
  drawEnvelope();
  const gl=checkSupport();if(!gl){coverEl.hidden=true;return;}
  let manifest;
  try{const res=await fetch('./data/manifest.json',{cache:'no-cache'});if(!res.ok)throw new Error(`HTTP ${res.status}`);manifest=await res.json();}
  catch(e){coverEl.hidden=true;showStatus(`No se pudo cargar manifest.json (${e.message}).`,true);return;}
  const{R,C,w,h,bg,fps,totalFrames,loop,title,chunks,frames}=manifest;
  if(!totalFrames||!chunks||!chunks.length||!frames||frames.length!==totalFrames){coverEl.hidden=true;showStatus('Manifiesto incompleto.',true);return;}
  const fr=Object.assign({mobileMaxWidth:600,zoom:1.2,centerRow:66,centerCol:118,zoomStartSec:1.2,zoomEndSec:2.4},manifest.framing||{});
  if(title)document.title=title;
  const st=configureUi(manifest);
  document.body.style.background=`rgb(${bg.map(v=>Math.round(v*275)).join(',')})`;
  let pr,U,heavy=.1;
function setupGl(){
pr=createProgram(gl,C,R);U={};['A','G','S','Z','B','K','uFadeFooter'].forEach(k=>{U[k]=gl.getUniformLocation(pr,k);});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const p=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
heavy=buildAtlas(gl,w,h,U.A);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.uniform1i(U.G,0);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.uniform3fv(U.B,bg);}
  try{setupGl();}catch(e){coverEl.hidden=true;showStatus(`Error WebGL2: ${e.message}`,true);return;}

  let started=!st.audioOn,shown=-1,cur=0,finished=false,lost=false,raf=null,elapsed=0,lastNow=null,twT0=null,twRaf=null,mobileP=false,pfErr=null,twKey='';
  const mpf=1000/fps,fCache=new Map(),dec=new Set(),cCache=new Map(),inflight=new Map();
  if(!st.audioOn){coverEl.hidden=true;muteBtn.hidden=true;}

  const setLive=(el,full,arr,n,ty)=>{el.textContent=n>=arr.length?full:arr.slice(0,n).join('');el.classList.toggle('typing',ty);};
  function stopTw(){if(twRaf!==null){cancelAnimationFrame(twRaf);twRaf=null;}twT0=null;}
  function clearTw(){stopTw();twKey='';const dAll=st.twTgt==='quote';setLive(dedLive,dAll?st.dedText:'',st.dedChars,dAll?st.dedChars.length:0,false);setLive(qLiveT,'',st.qChars,0,false);setLive(qLiveA,'',st.qAuthChars,0,false);}
  function startTw(){
    stopTw();twKey='';
    if(!st.dedOn&&!st.qOn)return;
    if(!st.twOn){updateTw(0,true);return;}
    twT0=performance.now();
    const step=now=>{
      const done=updateTw(now-twT0,false);
      twRaf=done?null:requestAnimationFrame(step);
    };
    twRaf=requestAnimationFrame(step);
  }
  function updateTw(ms,full=false){
    if(!st.dedOn&&!st.qOn)return true;
    const dC=st.dedChars,qC=st.qChars,aC=st.qAuthChars;
    if(full||!st.twOn){
      if(twKey!=='F'){twKey='F';setLive(dedLive,st.dedText,dC,dC.length,false);setLive(qLiveT,st.qText,qC,qC.length,false);setLive(qLiveA,st.qAuth,aC,aC.length,false);}
      return true;
    }
    const t=ms-Math.max(0,st.revealAt*1000);
    if(t<0)return false;
    const mpc=1000/st.cps,qOnly=st.twTgt==='quote';
    const dDur=qOnly?0:dC.length*mpc,qStart=dDur+st.qPause,aStart=qStart+qC.length*mpc;
    let dN=dC.length,qN=0,aN=0,act='';
    if(!qOnly&&t<dDur){dN=Math.min(dC.length,Math.floor(t/mpc)+1);act='d';}
    else if(t<qStart){act=qOnly?'':(st.qOn?'d':'');}
    else if(t<aStart){qN=Math.min(qC.length,Math.floor((t-qStart)/mpc)+1);act='q';}
    else{qN=qC.length;aN=Math.min(aC.length,Math.floor((t-aStart)/mpc)+1);act=aN<aC.length?'a':'';}
    const k=`${dN}:${qN}:${aN}:${act}`;
    if(k!==twKey){twKey=k;setLive(dedLive,st.dedText,dC,dN,act==='d');setLive(qLiveT,st.qText,qC,qN,act==='q');setLive(qLiveA,st.qAuth,aC,aN,act==='a');}
    return act===''&&dN>=dC.length&&qN>=qC.length&&aN>=aC.length;
  }
  if(st.dedOn&&(st.revealAt<=0||rm()))dedEl.classList.add('instant','visible');
  if(started)startTw();else if(st.twOn)clearTw();else updateTw(0,true);

function fit(){
if(!coverEl.hidden)drawEnvelope();
const vp=vpSize();mobileP=vp.w<fr.mobileMaxWidth&&vp.h>vp.w;
const s=getComputedStyle(appEl),row=s.flexDirection==='row',px=(parseFloat(s.paddingLeft)||0)+(parseFloat(s.paddingRight)||0),py=(parseFloat(s.paddingTop)||0)+(parseFloat(s.paddingBottom)||0),gap=parseFloat(row?s.columnGap||s.gap:s.rowGap||s.gap)||0;
const dv=!dedArea.hidden,dr=dv?dedArea.getBoundingClientRect():{width:0,height:0};
const aW=Math.max(80,vp.w-px-(dv&&row?dr.width+gap:0)),aH=Math.max(80,vp.h-py-(dv&&!row?dr.height+gap:0));
const k=Math.min(aW/(C*w),aH/(R*h)),dpr=Math.min(devicePixelRatio||1,3),cw=Math.max(1,Math.floor(C*w*k)),ch=Math.max(1,Math.floor(R*h*k));
boxEl.style.width=`${cw}px`;boxEl.style.height=`${ch}px`;canvas.width=Math.max(1,Math.round(cw*dpr));canvas.height=Math.max(1,Math.round(ch*dpr));
shown=-1;if(!lost&&started&&fCache.has(cur))draw(cur,fCache.get(cur));}
  addEventListener('resize',fit);addEventListener('orientationchange',fit);
  if(visualViewport)visualViewport.addEventListener('resize',fit);
  fit();

  const cam=(i,bz)=>{
    if(bz[0]>1)return{z:bz,f:1};
    if(!mobileP)return{z:bz,f:0};
    const k=smooth((i/fps-fr.zoomStartSec)/Math.max(.05,fr.zoomEndSec-fr.zoomStartSec));
    return{z:[1+(fr.zoom-1)*k,bz[1]+(fr.centerRow-bz[1])*k,bz[2]+(fr.centerCol-bz[2])*k],f:0};
  };
  const evict=ac=>{
    const nc=loop?(ac+1)%chunks.length:Math.min(chunks.length-1,ac+1);
    for(const ci of cCache.keys())if(ci!==ac&&ci!==nc)cCache.delete(ci);
    while(cCache.size>MAX_CHUNKS){const o=cCache.keys().next().value;if(o===ac&&cCache.size===1)break;cCache.delete(o);}
  };
  function fetchChunk(ci){
    if(ci<0||ci>=chunks.length)return Promise.resolve(null);
    if(cCache.has(ci))return Promise.resolve(cCache.get(ci));
    if(inflight.has(ci))return inflight.get(ci);
    const p=fetch(`./${chunks[ci].file}`).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.arrayBuffer();})
      .then(b=>{const u=new Uint8Array(b);cCache.set(ci,u);evict(frames[cur].chunk);return u;})
      .finally(()=>inflight.delete(ci));
    inflight.set(ci,p);return p;
  }
  const prefetch=ac=>{
    if(pfErr||inflight.size>=MAX_INFLIGHT)return;
    const t=loop?(ac+1)%chunks.length:ac+1;
    if(t<chunks.length&&!cCache.has(t)&&!inflight.has(t))fetchChunk(t).catch(e=>{pfErr=e;});
  };
  function ensure(i){
    if(fCache.has(i)||dec.has(i))return;
    const m=frames[i];if(!m)return;
    if(!cCache.has(m.chunk)){fetchChunk(m.chunk).catch(e=>{pfErr=e;});return;}
    const sl=cCache.get(m.chunk).subarray(m.offset,m.offset+m.length);dec.add(i);
    new Response(new Blob([sl]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()
      .then(b=>fCache.set(i,new Uint8Array(b))).catch(e=>{pfErr=e;}).finally(()=>dec.delete(i));
  }
  function draw(i,cells){
    if(lost)return;
    const m=frames[i],cm=cam(i,m.z);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,C,10*R,0,gl.RED,gl.UNSIGNED_BYTE,cells);
    gl.uniform2f(U.S,canvas.width,canvas.height);gl.uniform3fv(U.Z,cm.z);gl.uniform1f(U.uFadeFooter,cm.f);
    gl.uniform1f(U.K,Math.min(1,Math.sqrt((.06+.007*Math.min(12,w*cm.z[0]))/heavy)));
    gl.drawArrays(gl.TRIANGLES,0,3);
    if(!timeEl.hidden)timeEl.textContent='t '+(i/fps).toFixed(2).padStart(5,'0')+'s';
    if(!hudEl.hidden)renderHud(m.hud,m.letters);
    if(st.dedOn&&(st.revealAt<=0||rm()||i/fps>=st.revealAt))dedEl.classList.add('visible');
    shown=i;
  }
  const sched=()=>{if(raf===null&&started&&!lost&&!finished)raf=requestAnimationFrame(tick);};
  function tick(now){
    raf=null;if(!started||lost)return;
    if(pfErr){showStatus(`Error cargando fotogramas: ${pfErr.message}`,true);return;}
    if(lastNow===null)lastNow=now;
    const dt=clamp(now-lastNow,0,100);lastNow=now;
    let tgt=Math.floor(elapsed/mpf);tgt=loop?tgt%totalFrames:Math.min(totalFrames-1,tgt);cur=tgt;
    const ac=frames[tgt].chunk;evict(ac);prefetch(ac);
    const ah=loop?MAX_AHEAD:Math.min(MAX_AHEAD,totalFrames-1-tgt);
    for(let k=0;k<=ah;k++)ensure(loop?(tgt+k)%totalFrames:tgt+k);
    for(const k of fCache.keys())if(!(loop?(k-tgt+totalFrames)%totalFrames<=MAX_AHEAD:k>=tgt&&k<=tgt+MAX_AHEAD))fCache.delete(k);
    const ready=fCache.get(tgt);
    if(ready){
      hideStatus();if(tgt!==shown)draw(tgt,ready);
      if(!loop&&tgt===totalFrames-1){updateTw(0,true);stopTw();finished=true;replayBtn.classList.add('visible');return;}
      elapsed+=dt;if(loop&&elapsed>=totalFrames*mpf)elapsed%=totalFrames*mpf;
    }else showStatus(`Cargando… ${Math.round((tgt+1)/totalFrames*100)}%`);
    sched();
  }
  function startExperience(){
    if(started)return;started=true;lastNow=null;elapsed=0;clearTw();startTw();
    if(st.audioOn){
      audioEl.muted=false;audioEl.volume=.01;
      const p=audioEl.play();if(p&&p.catch)p.catch(()=>{});
      fadeVol(st.vol,st.fadeMs);muteBtn.hidden=false;
    }
    coverEl.classList.add('closing');
    setTimeout(()=>{coverEl.hidden=true;},rm()?0:620);
    fit();sched();
  }
  openBtn.addEventListener('click',startExperience);
  if(envCv)envCv.addEventListener('click',startExperience);
  muteBtn.addEventListener('click',()=>{
    const m=!audioEl.muted;audioEl.muted=m;
    muteBtn.textContent=m?'🔇':'🔊';
    muteBtn.setAttribute('aria-pressed',String(m));
    muteBtn.setAttribute('aria-label',m?'Activar música':'Silenciar música');
    if(!m){if(audioEl.paused){const p=audioEl.play();if(p&&p.catch)p.catch(()=>{});}audioEl.volume=st.vol;}
  });
  replayBtn.addEventListener('click',async()=>{
    replayBtn.classList.remove('visible');pfErr=null;finished=false;
    elapsed=0;lastNow=null;shown=-1;cur=0;fCache.clear();clearTw();startTw();
    if(st.dedOn&&st.revealAt>0&&!rm())dedEl.classList.remove('visible');
    if(st.audioOn&&!audioEl.muted&&(audioEl.paused||audioEl.ended)){const p=audioEl.play();if(p&&p.catch)p.catch(()=>{});}
    showStatus('Cargando escena…');
    try{await fetchChunk(0);ensure(0);prefetch(0);sched();}catch(e){showStatus(`Error cargando inicio: ${e.message}`,true);}
  });
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;lastNow=null;if(raf!==null){cancelAnimationFrame(raf);raf=null;}
    showStatus('Se pausó la animación al cambiar de app. Restaurando gráficos…');
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    try{setupGl();lost=false;hideStatus();fit();if(!finished)sched();}catch(e){showStatus(`Error restaurando WebGL2: ${e.message}`,true);}
  });
  try{await fetchChunk(0);ensure(0);prefetch(0);if(started)sched();}
  catch(e){if(started)showStatus(`No se pudo cargar el primer bloque: ${e.message}`,true);}
}
init();
})();
