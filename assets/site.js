{
// Screen galleries: buttons, arrow keys and a polite announcement of the current screen
for(const g of document.querySelectorAll('.gal')){
  const t=g.querySelector('.track'),items=[...t.children],cnt=g.querySelector('[data-count]');
  if(cnt){cnt.setAttribute('aria-live','polite');cnt.setAttribute('aria-atomic','true')}
  const cur=()=>{let best=0,d=1e9;items.forEach((el,i)=>{const dd=Math.abs(el.offsetLeft-t.offsetLeft-t.scrollLeft);if(dd<d){d=dd;best=i}});return best};
  let last=-1;
  const show=()=>{const c=cur();if(cnt&&c!==last){cnt.textContent=`Screen ${c+1} of ${items.length}`;last=c}};
  const go=i=>{const n=Math.max(0,Math.min(items.length-1,i));const reduce=document.documentElement.dataset.motion==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches;t.scrollTo({left:items[n].offsetLeft-t.offsetLeft,behavior:reduce?'auto':'smooth'})};
  g.querySelector('[data-prev]')?.addEventListener('click',()=>go(cur()-1));
  g.querySelector('[data-next]')?.addEventListener('click',()=>go(cur()+1));
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
  let tm;t.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(show,150)},{passive:true});
  show();
}
// Live samples open in their own window, so the Exit button can close it
for(const a of document.querySelectorAll('a[data-sample]')){
  a.addEventListener('click',e=>{const w=window.open(a.href,'yj-sample');if(w){e.preventDefault();w.focus()}});
}
// Copy email
const btn=document.getElementById('copy');
btn?.addEventListener('click',()=>{const t=document.getElementById('mail').textContent;const fail=()=>{btn.textContent='Select the address to copy'};try{navigator.clipboard.writeText(t).then(()=>{btn.textContent='Copied';setTimeout(()=>{btn.textContent='Copy email address'},1800)},fail)}catch(e){fail()}});
}
