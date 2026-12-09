/*! senna-avatar v7 — olhos em camadas (sem libs)
 * Cabeca parada; iris + brilho se movem por mola, recortados pela palpebra.
 * Olhos lideram, cabeca segue com micro-transformacao rigida (nada de warp).
 * Lente do "outro lado" (terno) com dica visivel, peek automatico e botao acessivel.
 * Uso: SennaAvatar.mount(el,{base:'avatar-eyes/',suit:'avatar-eyes-suit/',gaze:false,hint:true,labels:{...}}) */
(function(){
const DEF={"W":896,"H":1200,"eyes":[{"poly":[[306.8999938964844,443.8999938964844],[308.1000061035156,443.1000061035156],[309.20001220703125,442.20001220703125],[310.3999938964844,441.3999938964844],[311.5,440.6000061035156],[312.70001220703125,439.8999938964844],[313.8999938964844,439.20001220703125],[315.1000061035156,438.5],[316.3999938964844,437.79998779296875],[317.6000061035156,437.20001220703125],[318.8999938964844,436.6000061035156],[320.1000061035156,436.0],[321.3999938964844,435.5],[322.6000061035156,435.0],[323.8999938964844,434.5],[325.1000061035156,434.1000061035156],[326.3999938964844,433.70001220703125],[327.6000061035156,433.29998779296875],[328.8999938964844,433.0],[330.1000061035156,432.6000061035156],[331.3999938964844,432.29998779296875],[332.6000061035156,432.0],[333.8999938964844,431.79998779296875],[335.1000061035156,431.6000061035156],[336.3999938964844,431.29998779296875],[337.6000061035156,431.20001220703125],[338.8999938964844,431.0],[340.1000061035156,430.79998779296875],[341.3999938964844,430.70001220703125],[342.6000061035156,430.6000061035156],[343.8999938964844,430.5],[345.1000061035156,430.3999938964844],[346.3999938964844,430.29998779296875],[347.6000061035156,430.20001220703125],[348.8999938964844,430.20001220703125],[350.1000061035156,430.20001220703125],[351.3999938964844,430.20001220703125],[352.6000061035156,430.20001220703125],[353.8999938964844,430.29998779296875],[355.1000061035156,430.29998779296875],[356.3999938964844,430.3999938964844],[357.6000061035156,430.6000061035156],[358.8999938964844,430.70001220703125],[360.1000061035156,430.8999938964844],[361.3999938964844,431.1000061035156],[362.6000061035156,431.3999938964844],[363.8999938964844,431.70001220703125],[365.1000061035156,432.0],[366.3999938964844,432.29998779296875],[367.6000061035156,432.70001220703125],[368.8999938964844,433.1000061035156],[370.1000061035156,433.6000061035156],[371.29998779296875,434.1000061035156],[372.5,434.70001220703125],[373.6000061035156,435.29998779296875],[374.79998779296875,435.8999938964844],[375.8999938964844,436.6000061035156],[377.1000061035156,437.3999938964844],[378.1000061035156,438.1000061035156],[378.8999938964844,438.79998779296875],[379.70001220703125,439.3999938964844],[380.29998779296875,440.1000061035156],[380.79998779296875,440.70001220703125],[381.20001220703125,441.20001220703125],[381.3999938964844,441.79998779296875],[381.6000061035156,442.20001220703125],[381.5,442.79998779296875],[381.29998779296875,443.3999938964844],[380.8999938964844,444.0],[380.29998779296875,444.70001220703125],[379.6000061035156,445.5],[378.70001220703125,446.20001220703125],[377.6000061035156,447.1000061035156],[376.3999938964844,447.8999938964844],[375.1000061035156,448.79998779296875],[373.8999938964844,449.5],[372.6000061035156,450.29998779296875],[371.3999938964844,451.0],[370.1000061035156,451.6000061035156],[368.8999938964844,452.20001220703125],[367.6000061035156,452.79998779296875],[366.3999938964844,453.20001220703125],[365.1000061035156,453.70001220703125],[363.8999938964844,454.20001220703125],[362.6000061035156,454.6000061035156],[361.3999938964844,455.0],[360.1000061035156,455.3999938964844],[358.8999938964844,455.79998779296875],[357.6000061035156,456.1000061035156],[356.3999938964844,456.3999938964844],[355.1000061035156,456.70001220703125],[353.8999938964844,456.8999938964844],[352.6000061035156,457.20001220703125],[351.3999938964844,457.29998779296875],[350.1000061035156,457.5],[348.8999938964844,457.6000061035156],[347.6000061035156,457.70001220703125],[346.3999938964844,457.79998779296875],[345.1000061035156,457.79998779296875],[343.8999938964844,457.8999938964844],[342.6000061035156,457.8999938964844],[341.3999938964844,457.8999938964844],[340.1000061035156,457.8999938964844],[338.8999938964844,457.79998779296875],[337.6000061035156,457.79998779296875],[336.3999938964844,457.70001220703125],[335.1000061035156,457.6000061035156],[333.8999938964844,457.5],[332.6000061035156,457.3999938964844],[331.3999938964844,457.20001220703125],[330.1000061035156,457.1000061035156],[328.8999938964844,456.8999938964844],[327.6000061035156,456.6000061035156],[326.3999938964844,456.3999938964844],[325.1000061035156,456.1000061035156],[323.8999938964844,455.79998779296875],[322.6000061035156,455.5],[321.3999938964844,455.1000061035156],[320.1000061035156,454.79998779296875],[318.8999938964844,454.3999938964844],[317.6000061035156,454.0],[316.3999938964844,453.5],[315.1000061035156,453.1000061035156],[313.8999938964844,452.6000061035156],[312.70001220703125,452.1000061035156],[311.5,451.5],[310.3999938964844,451.0],[309.20001220703125,450.3999938964844],[308.1000061035156,449.79998779296875],[306.8999938964844,449.20001220703125],[306.1000061035156,448.5],[305.5,447.79998779296875],[305.20001220703125,447.1000061035156],[305.20001220703125,446.3999938964844],[305.5,445.6000061035156],[306.1000061035156,444.79998779296875]],"c":[344.5,435.5],"R":19.5,"x0":319,"y0":411,"s":50,"skin":[127,96,80],"bbox":[305.25,430.1640625,381.5625,457.875]},{"poly":[[518.7999877929688,443.3999938964844],[519.2000122070312,442.6000061035156],[519.7999877929688,441.8999938964844],[520.5,441.1000061035156],[521.2999877929688,440.29998779296875],[522.2000122070312,439.5],[523.2000122070312,438.6000061035156],[524.2000122070312,437.79998779296875],[525.4000244140625,436.8999938964844],[526.5999755859375,436.1000061035156],[527.9000244140625,435.20001220703125],[529.0999755859375,434.5],[530.4000244140625,433.79998779296875],[531.5999755859375,433.1000061035156],[532.9000244140625,432.5],[534.0999755859375,432.0],[535.4000244140625,431.5],[536.5999755859375,431.0],[537.9000244140625,430.6000061035156],[539.0999755859375,430.20001220703125],[540.4000244140625,429.8999938964844],[541.5999755859375,429.6000061035156],[542.9000244140625,429.29998779296875],[544.0999755859375,429.1000061035156],[545.4000244140625,428.79998779296875],[546.5999755859375,428.70001220703125],[547.9000244140625,428.5],[549.0999755859375,428.3999938964844],[550.4000244140625,428.29998779296875],[551.5999755859375,428.20001220703125],[552.9000244140625,428.20001220703125],[554.0999755859375,428.20001220703125],[555.4000244140625,428.20001220703125],[556.5999755859375,428.29998779296875],[557.9000244140625,428.3999938964844],[559.0999755859375,428.5],[560.4000244140625,428.70001220703125],[561.5999755859375,428.79998779296875],[562.9000244140625,429.1000061035156],[564.0999755859375,429.29998779296875],[565.4000244140625,429.6000061035156],[566.5999755859375,429.8999938964844],[567.9000244140625,430.20001220703125],[569.0999755859375,430.6000061035156],[570.4000244140625,431.0],[571.5999755859375,431.3999938964844],[572.9000244140625,431.79998779296875],[574.0999755859375,432.29998779296875],[575.4000244140625,432.79998779296875],[576.5999755859375,433.20001220703125],[577.9000244140625,433.79998779296875],[579.0999755859375,434.29998779296875],[580.4000244140625,434.8999938964844],[581.5999755859375,435.6000061035156],[582.9000244140625,436.20001220703125],[584.0999755859375,436.8999938964844],[585.4000244140625,437.6000061035156],[586.5999755859375,438.3999938964844],[587.7999877929688,439.1000061035156],[588.9000244140625,439.79998779296875],[590.0,440.5],[591.0,441.20001220703125],[591.9000244140625,441.8999938964844],[592.7999877929688,442.5],[593.5999755859375,443.20001220703125],[594.4000244140625,443.79998779296875],[594.9000244140625,444.5],[595.2999877929688,445.1000061035156],[595.4000244140625,445.79998779296875],[595.2999877929688,446.5],[595.0999755859375,447.20001220703125],[594.5999755859375,447.8999938964844],[593.9000244140625,448.6000061035156],[593.0999755859375,449.3999938964844],[592.0999755859375,450.1000061035156],[591.0999755859375,450.79998779296875],[590.0,451.3999938964844],[588.7999877929688,452.1000061035156],[587.5,452.70001220703125],[586.2000122070312,453.20001220703125],[584.7999877929688,453.79998779296875],[583.2000122070312,454.20001220703125],[581.7999877929688,454.70001220703125],[580.2999877929688,455.20001220703125],[578.9000244140625,455.6000061035156],[577.5999755859375,455.8999938964844],[576.2000122070312,456.29998779296875],[574.9000244140625,456.6000061035156],[573.5999755859375,456.8999938964844],[572.4000244140625,457.1000061035156],[571.0999755859375,457.3999938964844],[569.9000244140625,457.6000061035156],[568.5999755859375,457.79998779296875],[567.4000244140625,458.0],[566.0999755859375,458.1000061035156],[564.9000244140625,458.29998779296875],[563.5999755859375,458.3999938964844],[562.4000244140625,458.6000061035156],[561.0999755859375,458.70001220703125],[559.9000244140625,458.79998779296875],[558.5999755859375,458.79998779296875],[557.4000244140625,458.8999938964844],[556.0999755859375,459.0],[554.9000244140625,459.0],[553.5999755859375,459.0],[552.4000244140625,459.0],[551.0999755859375,459.0],[549.9000244140625,459.0],[548.5999755859375,459.0],[547.4000244140625,458.8999938964844],[546.0999755859375,458.8999938964844],[544.9000244140625,458.79998779296875],[543.5999755859375,458.79998779296875],[542.4000244140625,458.70001220703125],[541.0999755859375,458.6000061035156],[539.9000244140625,458.5],[538.5999755859375,458.29998779296875],[537.4000244140625,458.1000061035156],[536.0999755859375,457.79998779296875],[534.9000244140625,457.5],[533.5999755859375,457.20001220703125],[532.4000244140625,456.79998779296875],[531.2000122070312,456.3999938964844],[530.0,456.0],[528.7999877929688,455.5],[527.7000122070312,455.1000061035156],[526.5999755859375,454.6000061035156],[525.5,454.1000061035156],[524.5,453.5],[523.5,453.0],[522.5999755859375,452.3999938964844],[521.7000122070312,451.79998779296875],[521.0,451.20001220703125],[520.2999877929688,450.6000061035156],[519.7000122070312,450.0],[519.0999755859375,449.3999938964844],[518.7000122070312,448.79998779296875],[518.2999877929688,448.20001220703125],[518.0,447.5],[517.9000244140625,446.8999938964844],[517.7999877929688,446.20001220703125],[517.9000244140625,445.5],[518.0999755859375,444.79998779296875],[518.4000244140625,444.1000061035156]],"c":[552.0,436.0],"R":19.2,"x0":527,"y0":411,"s":50,"skin":[115,85,70],"bbox":[517.84375,428.1875,595.40625,459.0]}]};
const CSS=`
.sa-wrap{position:relative;aspect-ratio:896/1200;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.sa-stage{position:absolute;inset:0;will-change:transform;transform-origin:50% 38%}
.sa-wrap canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sa-tag{position:absolute;left:0;top:0;pointer-events:none;opacity:0;font:500 11px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#EAF1FF;background:rgba(10,16,32,.78);border:1px solid rgba(98,230,255,.38);padding:7px 10px 7px 9px;border-radius:99px;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;gap:7px;align-items:center;will-change:transform,opacity}
.sa-tag i{width:6px;height:6px;border-radius:50%;background:#62E6FF;box-shadow:0 0 10px #62E6FF}
.sa-hint{position:absolute;left:50%;bottom:3.5%;transform:translateX(-50%);display:flex;align-items:center;gap:11px;cursor:pointer;color:#EAF1FF;background:rgba(10,16,32,.72);border:1px solid rgba(98,230,255,.28);border-radius:99px;padding:9px 16px 9px 10px;font:500 13px/1.1 'Inter',system-ui,sans-serif;letter-spacing:.01em;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 10px 40px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.03) inset;white-space:nowrap;transition:opacity .6s,transform .6s,border-color .3s;animation:sa-in .9s .6s both cubic-bezier(.2,.8,.2,1)}
.sa-hint:hover{border-color:rgba(98,230,255,.7)}
.sa-hint:focus-visible{outline:2px solid #62E6FF;outline-offset:3px}
.sa-hint.sa-off{animation:none;opacity:0;transform:translate(-50%,8px);pointer-events:none}
.sa-hint small{display:block;font:500 10px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#62E6FF;margin-bottom:4px}
.sa-ico{position:relative;width:34px;height:34px;border-radius:50%;background:rgba(98,230,255,.1);border:1px solid rgba(98,230,255,.3);flex:none;overflow:hidden}
.sa-ico:before{content:'';position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;border:1px solid rgba(98,230,255,.55);animation:sa-ping 2.4s infinite ease-out}
.sa-ico svg{position:absolute;left:9px;top:8px;width:15px;height:15px;animation:sa-cur 2.4s infinite cubic-bezier(.5,0,.3,1)}
@keyframes sa-cur{0%{transform:translate(-7px,5px)}40%,60%{transform:translate(3px,-1px)}100%{transform:translate(-7px,5px)}}
@keyframes sa-ping{0%{transform:scale(.3);opacity:.9}70%,100%{transform:scale(1.5);opacity:0}}
@keyframes sa-in{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}
@media (prefers-reduced-motion:reduce){.sa-ico:before,.sa-ico svg{animation:none}.sa-hint{animation:none}}
`;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
function Spring(w,z){this.x=0;this.v=0;this.t=0;this.w=w;this.z=z==null?1:z}
Spring.prototype.step=function(dt){const a=-this.w*this.w*(this.x-this.t)-2*this.z*this.w*this.v;this.v+=a*dt;this.x+=this.v*dt;return this.x};
const loadImg=u=>new Promise(r=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
async function loadLook(dir,names){
  const L={dir,exp:{}};
  let data=DEF; try{const r=await fetch(dir+'eyes.json');if(r.ok)data=await r.json()}catch(e){}
  L.data=data;
  const [base,iL,iR,cL,cR]=await Promise.all(['base','iris_L','iris_R','catch_L','catch_R'].map(n=>loadImg(dir+n+'.webp')));
  L.full=await loadImg(dir+'face_full.webp');L.base=base;L.iris=[iL,iR];L.cat=[cL,cR];
  L.paths=data.eyes.map(e=>{const p=new Path2D();e.poly.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p});
  L.loadExp=async function(){for(const n of names){const fr=await Promise.all([0,1,2,3,4,5,6].map(k=>loadImg(dir+'e_'+n+'_'+k+'.webp')));if(fr.every(Boolean))L.exp[n]=fr}};
  return L;
}
function mount(el,o){
  o=o||{};const GAZE=o.gaze!==false;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const coarse=matchMedia('(pointer:coarse)').matches;
  const T=Object.assign({hint:'Passe o mouse em mim',hintTouch:'Toque e arraste em mim',sub:'conheça o outro lado',back:'Voltar ao casual',tag:'versão executiva'},o.labels||{});
  if(!document.getElementById('sa-css')){const s=document.createElement('style');s.id='sa-css';s.textContent=CSS;document.head.appendChild(s)}
  el.classList.add('sa-wrap');if(getComputedStyle(el).position==='static')el.style.position='relative';
  const stage=document.createElement('div');stage.className='sa-stage';
  const cv=document.createElement('canvas'),W=DEF.W,H=DEF.H;cv.width=W;cv.height=H;cv.setAttribute('role','img');cv.setAttribute('aria-label',o.alt||'Retrato animado do Senna: os olhos seguem o cursor');
  stage.appendChild(cv);el.appendChild(stage);
  const ctx=cv.getContext('2d');
  const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
  const lookCv=[mk(),mk()],lensCv=mk();
  const tag=document.createElement('div');tag.className='sa-tag';tag.innerHTML='<i></i>'+T.tag;el.appendChild(tag);
  let hint=null,hintTxt=null,forced=false;
  const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
  const seen=ls('sa_hint_seen')==='1';
  if(o.hint!==false){
    hint=document.createElement('button');hint.type='button';hint.className='sa-hint';
    hint.innerHTML='<span class="sa-ico"><svg viewBox="0 0 16 16" fill="#EAF1FF"><path d="M2 1.2l11 5.3-4.7 1.5-1.6 4.9z"/></svg></span><span><small>'+T.sub+'</small><b class="sa-t">'+(coarse?T.hintTouch:T.hint)+'</b></span>';
    hintTxt=hint.querySelector('.sa-t');el.appendChild(hint);
    hint.addEventListener('click',()=>{forced=!forced;hint.classList.remove('sa-off');hintTxt.textContent=forced?T.back:(coarse?T.hintTouch:T.hint);hint.querySelector('small').textContent=forced?T.tag:T.sub;ls('sa_hint_seen','1')});
    if(seen)hint.querySelector('small').textContent=T.tag;
  }
  // estado
  const eye=[new Spring(26,1),new Spring(26,1)]; // x,y dos olhos (rapido)
  const head=[new Spring(5.5,.9),new Spring(5.5,.9)];
  const lensS=new Spring(9,1), lx=new Spring(14,1), ly=new Spring(14,1);
  const R={ptr:null,inside:false,lastMove:0,sacc:0,nextSacc:2,blink:-1,nextBlink:2.5,exp:null,expT:0,peek:seen?-1:0,peekDone:seen,lensUsed:seen};
  let looks=[null,null],alive=true,last=performance.now(),t0=last,rect=el.getBoundingClientRect();
  const upd=()=>{rect=el.getBoundingClientRect()};addEventListener('resize',upd);addEventListener('scroll',upd,{passive:true});
  function setPtr(e){
    const cx=rect.left+rect.width*.5,cy=rect.top+rect.height*.36;
    const nx=(e.clientX-cx)/(innerWidth*.5),ny=(e.clientY-cy)/(innerHeight*.5);
    R.gx=Math.tanh(nx*1.5);R.gy=Math.tanh(ny*1.5);
    R.px=(e.clientX-rect.left)/rect.width*W;R.py=(e.clientY-rect.top)/rect.height*H;
    R.inside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom;
    R.lastMove=performance.now();R.ptr=1;
  }
  const onMove=e=>{upd();setPtr(e);if(R.inside&&R.peek>=0&&!R.peekDone){R.peek=-1;R.peekDone=true}};
  addEventListener('pointermove',onMove,{passive:true});
  addEventListener('pointerdown',e=>{upd();setPtr(e);if(e.pointerType!=='mouse'&&R.inside)R.hold=1},{passive:true});
  addEventListener('pointerup',e=>{R.hold=0;if(e.pointerType!=='mouse')R.inside=false});
  document.addEventListener('mouseleave',()=>{R.inside=false});
  el.addEventListener('click',e=>{if(e.target.closest('.sa-hint'))return;playExp()});
  function expNames(){const a=looks[0]&&looks[0].exp||{},b=looks[1]&&looks[1].exp||{};return Object.keys(a).filter(n=>b[n])}
  function playExp(){if(reduce||R.exp)return;const names=expNames();if(!names.length){R.wantExp=true;return}R.wantExp=false;R.exp=names[Math.floor(Math.random()*names.length)];R.expT=0}
  // desenho de uma versao (casual/terno)
  function drawLook(i,gx,gy,blink,ex){
    const L=looks[i];if(!L||!L.base)return null;const c=lookCv[i].getContext('2d');c.clearRect(0,0,W,H);
    if(!GAZE&&L.full){c.drawImage(L.full,0,0,W,H);
      if(ex&&L.exp[ex.n]){const fr=L.exp[ex.n],f=ex.p*6,a=Math.floor(f),b2=Math.min(6,a+1),al=sstep(0,.3,ex.p);c.globalAlpha=al;c.drawImage(fr[a],0,0,W,H);c.globalAlpha=al*(f-a);c.drawImage(fr[b2],0,0,W,H);c.globalAlpha=1}
      return lookCv[i]}
    c.drawImage(L.base,0,0,W,H);
    const ox=gx*11.5, oy=gy*(gy>0?3.2:5.2);
    L.data.eyes.forEach((e,k)=>{
      c.save();c.clip(L.paths[k]);
      if(L.iris[k])c.drawImage(L.iris[k],e.x0+ox,e.y0+oy,e.s,e.s);
      if(L.cat[k])c.drawImage(L.cat[k],e.x0+ox*.6,e.y0+oy*.6,e.s,e.s);
      // sombra suave da palpebra superior sobre a iris
      const b=e.bbox,hh=b[3]-b[1],g=c.createLinearGradient(0,b[1],0,b[1]+hh*.5);g.addColorStop(0,'rgba(20,10,8,.34)');g.addColorStop(1,'rgba(20,10,8,0)');c.fillStyle=g;c.fillRect(b[0],b[1],b[2]-b[0],hh);
      if(blink>0){const y=b[1]-3+(hh+6)*blink,sk=e.skin;c.fillStyle='rgb('+sk[0]+','+sk[1]+','+sk[2]+')';c.beginPath();c.moveTo(b[0]-4,b[1]-6);c.lineTo(b[2]+4,b[1]-6);c.lineTo(b[2]+4,y);c.quadraticCurveTo((b[0]+b[2])/2,y+hh*.28*blink,b[0]-4,y);c.fill();c.strokeStyle='rgba(28,14,10,.75)';c.lineWidth=2.2;c.beginPath();c.moveTo(b[0]-2,y);c.quadraticCurveTo((b[0]+b[2])/2,y+hh*.28*blink,b[2]+2,y);c.stroke()}
      c.restore();
    });
    if(ex&&L.exp[ex.n]){const fr=L.exp[ex.n],f=ex.p*6,a=Math.floor(f),b2=Math.min(6,a+1),al=sstep(0,.3,ex.p);c.globalAlpha=al;c.drawImage(fr[a],0,0,W,H);c.globalAlpha=al*(f-a);c.drawImage(fr[b2],0,0,W,H);c.globalAlpha=1}
    return lookCv[i];
  }
  function frame(now){
    if(!alive)return;requestAnimationFrame(frame);
    const dt=Math.min(1/30,(now-last)/1000);last=now;const t=(now-t0)/1000;
    if(!looks[0])return;
    if(R.wantExp&&!R.exp)playExp();
    // alvo do olhar
    let tx=0,ty=0;const idle=(now-R.lastMove)>1800||!R.ptr;
    if(!GAZE){tx=0;ty=0}
    else if(!idle){tx=R.gx||0;ty=R.gy||0}
    else if(!reduce){ // micro-sacadas em repouso
      R.nextSacc-=dt;if(R.nextSacc<=0){R.sx=(Math.random()-.5)*1.1;R.sy=(Math.random()-.5)*.6;R.nextSacc=1.2+Math.random()*3}
      tx=R.sx||0;ty=R.sy||0;
    }
    if(reduce){eye.forEach(s=>{s.w=60});}
    eye[0].t=tx;eye[1].t=ty;head[0].t=tx;head[1].t=ty;
    const gx=eye[0].step(dt),gy=eye[1].step(dt);const hx=head[0].step(dt),hy=head[1].step(dt);
    // piscar
    let bl=0;if(!reduce&&GAZE){R.nextBlink-=dt;if(R.nextBlink<=0&&R.blink<0){R.blink=0;R.nextBlink=2.8+Math.random()*4}
      if(R.blink>=0){R.blink+=dt/.15;const p=R.blink;bl=p<.4?sstep(0,.4,p):1-sstep(.4,1,p);if(p>=1)R.blink=-1}}
    // expressao
    let ex=null;if(R.exp){R.expT+=dt/1.7;const p=R.expT<.5?R.expT*2:R.expT<.7?1:1-(R.expT-.7)/.3;if(R.expT>=1)R.exp=null;else ex={n:R.exp,p:clamp(p,0,1)}}
    // lente: alvo + peek
    let want=0,cx=R.px||W/2,cy=R.py||H*.55;
    if(forced){want=1;cx=W*.5;cy=H*.55}
    else if(R.inside&&R.ptr&&(R.hold||!coarse)){want=1}
    if(!forced&&R.peek>=0&&!R.peekDone&&!reduce){R.peek+=dt;const u=R.peek/3.2;if(u>=1){R.peek=-1;R.peekDone=true;R.nextPeek=t+14}else{want=Math.sin(Math.PI*clamp(u*1.15,0,1))*(u<.92?1:0);cx=W*(.28+.44*sstep(0,1,u));cy=H*(.62-.07*Math.sin(u*6.28))}}
    if(!forced&&R.peekDone&&coarse&&!R.lensUsed&&R.nextPeek&&t>R.nextPeek){R.peek=0;R.peekDone=false}
    lensS.t=want;lx.t=cx;ly.t=cy;if(lx.x===0&&ly.x===0){lx.x=cx;ly.x=cy}
    const lens=clamp(lensS.step(dt),0,1.02),lcx=lx.step(dt),lcy=ly.step(dt);
    if(lens>.5&&!R.lensUsed&&(forced||(R.inside&&R.ptr&&R.peek<0))){R.lensUsed=true;ls('sa_hint_seen','1');if(hint)hint.classList.add('sa-off')}
    // head: rigido
    stage.style.transform=(reduce||!GAZE)?'none':'translate3d('+(hx*5).toFixed(2)+'px,'+(hy*3).toFixed(2)+'px,0) rotate('+(hx*0.7).toFixed(3)+'deg) scale('+(1+Math.abs(hx)*.004).toFixed(4)+')';
    // composicao
    const a=drawLook(0,gx,gy,bl,ex);ctx.clearRect(0,0,W,H);if(a)ctx.drawImage(a,0,0);
    if(lens>.004){
      const b=drawLook(1,gx,gy,bl,ex);
      if(b){
        const r=lerp(70,250,sstep(0,1,lens))*(1+.04*Math.sin(t*2)*lens),lc=lensCv.getContext('2d');lc.globalCompositeOperation='source-over';lc.clearRect(0,0,W,H);lc.drawImage(b,0,0);
        const g=lc.createRadialGradient(lcx,lcy,0,lcx,lcy,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.6,'rgba(0,0,0,1)');g.addColorStop(.86,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');
        lc.globalCompositeOperation='destination-in';lc.fillStyle=g;lc.fillRect(0,0,W,H);lc.globalCompositeOperation='source-over';
        ctx.drawImage(lensCv,0,0);
        // anel
        const rr=r*.8,ga=Math.min(1,lens*1.2);ctx.lineWidth=2;ctx.strokeStyle='rgba(98,230,255,'+(.55*ga).toFixed(3)+')';ctx.beginPath();ctx.arc(lcx,lcy,rr,0,6.2832);ctx.stroke();
        ctx.lineWidth=1;ctx.strokeStyle='rgba(98,230,255,'+(.2*ga).toFixed(3)+')';ctx.beginPath();ctx.arc(lcx,lcy,rr+9,0,6.2832);ctx.stroke();
        const k=rect.width/W,ang=-.75,tx2=(lcx+Math.cos(ang)*rr)*k,ty2=(lcy+Math.sin(ang)*rr)*k;
        tag.style.opacity=clamp((lens-.3)*2,0,1);const tw=tag.offsetWidth||130;tag.style.transform='translate3d('+clamp(tx2+6,4,rect.width-tw-4).toFixed(1)+'px,'+clamp(ty2-34,4,rect.height-40).toFixed(1)+'px,0)';
      }
    }else tag.style.opacity=0;
  }
  Promise.all([loadLook(o.base,['wink','laugh','smirk']),loadLook(o.suit,['wink','laugh'])]).then(([a,b])=>{looks=[a,b];el.dispatchEvent(new CustomEvent('sa-ready'));a.loadExp();b.loadExp();requestAnimationFrame(f=>{last=f;t0=f;frame(f)});setTimeout(()=>{if(!R.peekDone&&R.peek===0)R.peek=0.0001},1400)});
  return{destroy(){alive=false;el.innerHTML='';},setForced(v){forced=!!v},_state:R};
}
window.SennaAvatar={mount};
})();
