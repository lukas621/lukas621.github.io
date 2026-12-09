/* Accessibility panel: text size, colour theme, spacing, readable font, link underlines,
   image descriptions and motion. Choices are saved in this browser only. */
{
const root=document.documentElement;
const KEY='yj-a11y';
const defaults={size:0,theme:'default',spacing:false,font:false,links:false,alts:false,motion:false};
let s={...defaults};
try{s={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const sizes=[100,112.5,125,150];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
let fontLoaded=false;
const loadFont=()=>{if(fontLoaded)return;fontLoaded=true;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap';document.head.appendChild(l)};
const showAlts=on=>{
  document.querySelectorAll('.alt-shown').forEach(n=>n.remove());
  if(!on)return;
  document.querySelectorAll('main img[alt]').forEach(img=>{
    if(!img.alt.trim())return;
    const p=document.createElement('p');p.className='alt-shown';
    const b=document.createElement('b');b.textContent='Image description';
    p.append(b,document.createTextNode(img.alt));
    const host=img.closest('.frame')||img;host.after(p);
  });
};
const apply=()=>{
  root.style.fontSize=sizes[s.size]+'%';
  if(s.theme==='default')root.removeAttribute('data-theme');else root.dataset.theme=s.theme;
  s.spacing?root.dataset.spacing='wide':root.removeAttribute('data-spacing');
  if(s.font){loadFont();root.dataset.font='readable'}else root.removeAttribute('data-font');
  s.links?root.dataset.links='underline':root.removeAttribute('data-links');
  s.motion?root.dataset.motion='reduce':root.removeAttribute('data-motion');
  showAlts(s.alts);
};
apply();

const icon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 8.5l8 1.5 8-1.5M12 10v4.5m0 0L8.5 21M12 14.5l3.5 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const nav=document.querySelector('.top .wrap');
const btn=document.createElement('button');
btn.type='button';btn.className='a11y-btn';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11y-panel');
btn.innerHTML=icon+'<span>Accessibility</span>';
nav.appendChild(btn);

const panel=document.createElement('section');
panel.id='a11y-panel';panel.className='a11y-panel';panel.hidden=true;panel.setAttribute('aria-labelledby','a11y-title');
panel.innerHTML=`
<h2 id="a11y-title">Accessibility settings</h2>
<p>Change how this site looks for you. Your choices are kept on this device.</p>
<fieldset><legend>Text size</legend><div class="seg" role="group" aria-label="Text size">
  <button type="button" data-size="0" aria-label="Text size 100 percent">A</button>
  <button type="button" data-size="1" aria-label="Text size 112.5 percent" style="font-size:1.05rem">A</button>
  <button type="button" data-size="2" aria-label="Text size 125 percent" style="font-size:1.15rem">A</button>
  <button type="button" data-size="3" aria-label="Text size 150 percent" style="font-size:1.3rem">A</button>
</div></fieldset>
<fieldset><legend>Colours</legend><div class="themes">
  <label><input type="radio" name="yj-theme" value="default">Standard<span class="sw" style="background:linear-gradient(90deg,#0A1628 50%,#fff 50%)"></span></label>
  <label><input type="radio" name="yj-theme" value="contrast">High contrast<span class="sw" style="background:linear-gradient(90deg,#000 50%,#ff0 50%)"></span></label>
  <label><input type="radio" name="yj-theme" value="dark">Dark<span class="sw" style="background:linear-gradient(90deg,#0E1116 50%,#D6B97F 50%)"></span></label>
  <label><input type="radio" name="yj-theme" value="cream">Low glare<span class="sw" style="background:linear-gradient(90deg,#FBF6E9 50%,#1B1B1B 50%)"></span></label>
</div></fieldset>
<fieldset><legend>Reading</legend><div class="toggles">
  <button type="button" class="opt" data-key="spacing">More space between lines and words</button>
  <button type="button" class="opt" data-key="font">Easy-to-read font</button>
  <button type="button" class="opt" data-key="links">Underline all links</button>
  <button type="button" class="opt" data-key="alts">Show image descriptions</button>
  <button type="button" class="opt" data-key="motion">Stop animation and smooth scrolling</button>
</div></fieldset>
<div class="a11y-foot"><button type="button" class="a11y-reset">Reset to default</button><a href="accessibility.html">Accessibility statement</a></div>
<p class="sr-only" role="status" aria-live="polite" id="a11y-status"></p>`;
document.body.appendChild(panel);

const status=panel.querySelector('#a11y-status');
const say=t=>{status.textContent='';setTimeout(()=>{status.textContent=t},30)};
const sync=()=>{
  panel.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.size===s.size)));
  panel.querySelectorAll('input[name=yj-theme]').forEach(r=>{r.checked=r.value===s.theme});
  panel.querySelectorAll('.opt').forEach(b=>b.setAttribute('aria-pressed',String(!!s[b.dataset.key])));
};
sync();

panel.addEventListener('click',e=>{
  const sz=e.target.closest('[data-size]');
  if(sz){s.size=+sz.dataset.size;apply();sync();save();say('Text size '+sizes[s.size]+' percent');return}
  const op=e.target.closest('.opt');
  if(op){const k=op.dataset.key;s[k]=!s[k];apply();sync();save();say(op.textContent+(s[k]?' on':' off'));return}
  if(e.target.closest('.a11y-reset')){s={...defaults};apply();sync();save();say('Settings reset')}
});
panel.addEventListener('change',e=>{if(e.target.name==='yj-theme'){s.theme=e.target.value;apply();save();say(e.target.parentElement.textContent.trim()+' colours')}});

const open=()=>{panel.hidden=false;btn.setAttribute('aria-expanded','true');panel.querySelector('button,input').focus()};
const close=(focusBtn=true)=>{panel.hidden=true;btn.setAttribute('aria-expanded','false');if(focusBtn)btn.focus()};
btn.addEventListener('click',()=>panel.hidden?open():close());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close()});
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!btn.contains(e.target))close(false)});
}
