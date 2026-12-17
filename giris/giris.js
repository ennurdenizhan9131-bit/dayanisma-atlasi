// Açılış: siteden önce tam sunum gösterilir. Son slayt ya da "Siteye geç" düğmesi siteye geçirir.
window.Giris=function(done){
 const st=document.createElement('style');
 st.textContent='#gi{position:fixed;inset:0;z-index:50;width:100%;height:100%;border:0;background:#04132c;transition:opacity .7s,transform .9s cubic-bezier(.6,0,.2,1)}#gi.out{opacity:0;transform:scale(1.04);pointer-events:none}';
 document.head.appendChild(st);
 const f=document.createElement('iframe');f.id='gi';f.title='Dayanışma Atlası sunumu';f.src='giris/sunum.html';f.allow='fullscreen';f.allowFullscreen=true;
 document.body.appendChild(f);
 f.addEventListener('load',()=>{try{f.contentWindow.focus()}catch(_){}});
 let gone=false;
 addEventListener('message',e=>{if(gone||e.source!==f.contentWindow||e.origin!==location.origin||e.data!=='giris-bitti')return;
  gone=true;f.classList.add('out');setTimeout(()=>f.remove(),900);done()});
};
