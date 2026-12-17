// Açılış sahnesi: eğik 3B Bursa haritası, katmanlar tek tek ayrılır. Görseldeki haneler temsilidir.
window.Giris=function(done){
const css=`
#gi{position:fixed;inset:0;z-index:50;overflow:hidden;color:#f3f7ff;font:17px/1.5 Inter,system-ui,sans-serif;
background:radial-gradient(1200px 800px at 72% 45%,#1a4d97 0%,#0d3470 35%,#061a3c 100%);transition:opacity .7s,transform .9s cubic-bezier(.6,0,.2,1);cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none}
#gi.out{opacity:0;transform:scale(1.06);pointer-events:none}
#gi::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.4px);background-size:26px 26px;pointer-events:none}
#gi .st{position:absolute;left:50%;top:50%;width:var(--w);height:var(--h);transform:translate(-50%,-50%) scale(var(--s))}
#gi .cam{position:absolute;inset:0;perspective:2400px;perspective-origin:60% 40%}
#gi .mp{position:absolute;left:0;top:0;width:1000px;height:719px;transform-style:preserve-3d;--k:1}
#gi .ly{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 1.2s cubic-bezier(.3,1.25,.4,1),background .8s,box-shadow .8s;border-radius:6px}
#gi .ly svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#gi .sp #L0{background:rgba(10,40,90,.55);box-shadow:0 0 0 1px rgba(255,255,255,.15)}
#gi #L1{transform:translateZ(var(--z1,0px))}#gi #L2{transform:translateZ(var(--z2,0px))}#gi #L3{transform:translateZ(var(--z3,0px))}
#gi #L0 path{fill:rgba(255,255,255,.025);stroke:rgba(190,215,255,.16);stroke-width:calc(.6px*var(--k))}
#gi #L1 path{fill:rgba(120,170,255,0);stroke:#9cc2ff;stroke-width:calc(1.4px*var(--k));stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.4s ease-in-out,fill 1s}
#gi .go #L1 path{stroke-dashoffset:0;fill:rgba(120,170,255,.06);transition-delay:var(--d),calc(var(--d) + 1.6s)}
#gi #L2 circle{fill:url(#gihg);opacity:0;transition:opacity 1.2s 2.4s}
#gi .go #L2 circle{opacity:.85}
#gi #L3 circle{r:2.5px;fill:#e4efff;stroke:#7fb0ff;stroke-width:.5px;transform-box:fill-box;transform-origin:center;transform:scale(0);opacity:0;transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .5s;transition-delay:calc(2.4s + var(--d))}
#gi .go #L3 circle{transform:scale(1);opacity:1}
#gi .tx{position:absolute;left:var(--tl);top:var(--tt);width:var(--tw);pointer-events:none}
#gi .tx>*{opacity:0;transform:translateY(24px);animation:giu .9s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.3s + var(--i)*.15s)}
@keyframes giu{to{opacity:1;transform:none}}
#gi .kk{font:600 16px Inter,sans-serif;color:#ffd166;margin-bottom:18px;display:flex;align-items:center;gap:12px}
#gi .kk::before{content:"";width:28px;height:2px;background:#ffd166}
#gi h1{color:#fff;font:900 var(--hs)/1.02 Archivo,Inter,sans-serif;letter-spacing:-.025em;margin:0}
#gi .ld{font-size:22px;color:#a9bddf;margin:22px 0 0;max-width:30ch;line-height:1.45}
#gi .by{display:flex;align-items:center;gap:18px;margin-top:34px;flex-wrap:wrap}
#gi .by img{height:62px;border-radius:8px;display:block}
#gi .by .ak{background:#fff;padding:8px 12px;height:56px}
#gi .bt{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-top:36px}
#gi .lb{pointer-events:auto;width:auto;min-height:0;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.3);font:600 18px Inter,sans-serif;padding:15px 24px;border-radius:999px;cursor:pointer}
#gi .lb:hover{background:rgba(255,255,255,.16)}#gi .lb:focus-visible{outline:3px solid #fff;outline-offset:4px}
#gi .gb{pointer-events:auto;width:auto;min-height:0;display:inline-flex;align-items:center;gap:12px;background:#ffd166;color:#1c1300;font:700 20px Inter,sans-serif;padding:16px 30px;border-radius:999px;border:0;cursor:pointer;box-shadow:0 10px 30px rgba(255,209,102,.35);transition:transform .2s,box-shadow .2s}
#gi .gb:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(255,209,102,.5)}
#gi .gb:focus-visible{outline:3px solid #fff;outline-offset:4px}
#gi .nt{position:absolute;left:var(--tl);bottom:34px;font-size:13px;color:#88a3d3;pointer-events:none}
@media(prefers-reduced-motion:reduce){#gi *{transition-duration:.01s!important;animation-duration:.01s!important;transition-delay:0s!important;animation-delay:0s!important}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Archivo:wght@800;900&family=Inter:wght@400;600;700&display=swap';document.head.appendChild(f);
const el=document.createElement('div');el.id='gi';
el.innerHTML=`<div class="st"><div class="cam"><div class="mp">
<div class="ly" id="L0"><svg viewBox="0 0 1000 719"></svg></div>
<div class="ly" id="L1"><svg viewBox="0 0 1000 719"></svg></div>
<div class="ly" id="L2"><svg viewBox="0 0 1000 719"><defs><radialGradient id="gihg"><stop offset="0" stop-color="#ff5d5d" stop-opacity=".9"/><stop offset=".45" stop-color="#ff9f43" stop-opacity=".45"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient></defs></svg></div>
<div class="ly" id="L3"><svg viewBox="0 0 1000 719"></svg></div>
</div></div>
<div class="tx"><div class="kk" style="--i:0">Bursa Büyükşehir Belediyesi</div>
<h1 style="--i:1">Dayanışma<br>Atlası</h1>
<p class="ld" style="--i:2">Sosyal yardımın haritası: kime, ne kadar, nerede ulaştığını tek ekranda gösterir.</p>
<div class="by" style="--i:3"><img src="giris/bbb.png" alt="Bursa Büyükşehir Belediyesi"><img class="ak" src="giris/akilli.png" alt="Akıllı Şehir Bursa"></div>
<div class="bt" style="--i:4"><button class="gb" type="button">Atlası aç <span aria-hidden="true">→</span></button><button class="lb" type="button">Katmanları ayır</button></div></div>
<div class="nt">Haritadaki noktalar temsilidir. Boşluk tuşu ya da tıklama katmanları ayırır, sürükleyince döner, tekerlekle yakınlaşır.</div></div>`;
document.body.appendChild(el);
const q=s=>el.querySelector(s),stg=q('.st'),mp=q('.mp');
// layout: landscape 1600x900, portrait 900x1500
let L,P;
function fit(){const port=innerHeight>innerWidth*1.05;
 L=port?{w:900,h:1500,tl:'70px',tt:'90px',tw:'760px',hs:'120px',c:[500,380,450,1020,.86,52,-16]}:{w:1600,h:900,tl:'96px',tt:'190px',tw:'640px',hs:'104px',c:[500,380,1080,500,.8,52,-16]};
 const s=Math.max(Math.min(innerWidth/L.w,innerHeight/L.h),0.1);
 for(const k of['w','h'])stg.style.setProperty('--'+k,L[k]+'px');stg.style.setProperty('--s',s);
 for(const k of['tl','tt','tw','hs'])stg.style.setProperty('--'+k,L[k]);cam()}
const U={rz:0,rx:0,z:1,px:0,py:0};
function cam(){if(!L)return;const [mx,my,sx,sy,s0,a,z]=L.c,s=s0*U.z;
 mp.style.transformOrigin=`${mx}px ${my}px`;
 mp.style.transform=`translate(${sx-mx+U.px}px,${sy-my+U.py}px) scale(${s}) rotateX(${Math.max(0,Math.min(80,a+U.rx))}deg) rotateZ(${z+U.rz}deg)`;
 mp.style.setProperty('--k',(1/Math.max(s,.5)).toFixed(3))}
let LV=0;function lv(n){LV=n;const G=110;mp.style.setProperty('--z1',(n>=1?G:0)+'px');mp.style.setProperty('--z2',(n>=1?G:0)+(n>=2?G:0)+'px');mp.style.setProperty('--z3',(n>=1?G:0)+(n>=2?G:0)+(n>=3?G:0)+'px');mp.classList.toggle('sp',n>0)}
addEventListener('resize',fit);fit();
fetch('giris/geo.json').then(r=>r.json()).then(G=>{
 const sv=[...el.querySelectorAll('.ly svg')];
 sv[0].innerHTML=G.ma.map(m=>`<path d="${m.d}"/>`).join('');
 sv[1].innerHTML=G.il.map((m,i)=>`<path d="${m.d}" pathLength="1" style="--d:${(i*.08).toFixed(2)}s"/>`).join('');
 const b={};for(const p of G.pts){const k=Math.round(p[0]/14)+','+Math.round(p[1]/14);b[k]=(b[k]||0)+1}
 sv[2].insertAdjacentHTML('beforeend',Object.entries(b).map(([k,n])=>{const [x,y]=k.split(',').map(v=>v*14);return `<circle cx="${x}" cy="${y}" r="${(9+Math.sqrt(n)*6).toFixed(1)}"/>`}).join(''));
 sv[3].innerHTML=G.pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" style="--d:${(Math.random()*1.4).toFixed(2)}s"/>`).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>mp.classList.add('go')));
}).catch(()=>{});
const T=[];
// motion: slow spin, drag to rotate, shift or right drag to pan, wheel to zoom
let spin=true,pd=null,last=0,raf=0,gone=false;
const sc=()=>stg.getBoundingClientRect().width/L.w;
function loop(t){raf=requestAnimationFrame(loop);if(spin){U.rz+=Math.min(50,t-(last||t))*.024;cam()}last=t}
raf=requestAnimationFrame(loop);
el.addEventListener('contextmenu',e=>e.preventDefault());
el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;pd={x:e.clientX,y:e.clientY,pan:e.shiftKey||e.button===2,u:{...U}};el.setPointerCapture?.(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!pd)return;const k=sc(),dx=(e.clientX-pd.x)/k,dy=(e.clientY-pd.y)/k;if(Math.hypot(dx,dy)<5)return;spin=false;el.style.cursor='grabbing';
 if(pd.pan){U.px=pd.u.px+dx;U.py=pd.u.py+dy}else{U.rz=pd.u.rz+dx*.6;U.rx=pd.u.rx-dy*.4}cam()});
el.addEventListener('pointerup',e=>{const moved=pd&&Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>=5;if(pd&&!moved&&!e.target.closest('button,a')&&e.button===0)step();pd=null;el.style.cursor=''});
function step(){lv((LV+1)%4);ly.textContent=['Katmanları ayır','Yoğunluğu ayır','Haneleri ayır','Birleştir'][LV]}
el.addEventListener('wheel',e=>{e.preventDefault();spin=false;const r=stg.getBoundingClientRect(),k=sc(),p=[(e.clientX-r.left)/k,(e.clientY-r.top)/k];
 const nz=Math.max(.35,Math.min(14,U.z*Math.exp(-e.deltaY*.003))),f=nz/U.z;U.z=nz;U.px-=(p[0]-(L.c[2]+U.px))*(f-1);U.py-=(p[1]-(L.c[3]+U.py))*(f-1);cam()},{passive:false});
function exit(){if(gone)return;gone=true;T.forEach(clearTimeout);el.classList.add('out');removeEventListener('keydown',kd);setTimeout(()=>{cancelAnimationFrame(raf);el.remove()},900);done()}
const kd=e=>{if(e.key==='Enter'&&!e.target.closest?.('.lb')){e.preventDefault();exit()}else if(e.key===' '){e.preventDefault();step()}};addEventListener('keydown',kd);
q('.gb').addEventListener('click',exit);const ly=q('.lb');ly.addEventListener('click',e=>{e.stopPropagation();step()});q('.gb').focus({preventScroll:true});
};
