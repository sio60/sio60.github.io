(() => {
  'use strict';
  const canvas = document.querySelector('#particles');
  const ctx = canvas.getContext('2d');
  const journey = document.querySelector('.intro-journey');
  const stage = document.querySelector('.intro-stage');
  const hero = document.querySelector('.hero-content');
  const labels = document.querySelector('.discipline-labels');
  const bottom = document.querySelector('.hero-bottom');
  const profile = document.querySelector('.intro-profile');
  const bio = document.querySelector('.intro-about');
  const header = document.querySelector('.site-header');
  function updateHeader() {
    const visible = scrollY > stage.clientHeight * .55;
    document.body.classList.toggle('show-header', visible);
    header.inert = !visible;
  }
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const staticProfile = document.createElement('img');
  staticProfile.src = 'assets/yuna-approved-portrait.png';
  staticProfile.alt = '김유나 프로필 사진';
  staticProfile.className = 'static-profile';
  staticProfile.width = 460; staticProfile.height = 586;
  document.querySelector('.about-layout > div').prepend(staticProfile);
  let paused = preference.matches, points = [], portrait = [], w = 0, h = 0, frame = 0;
  let active = true, pointer = { x: -9999, y: -9999 };
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const load = src => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
  function requestDraw() { if (!frame && active && !document.hidden) frame = requestAnimationFrame(draw); }
  function resize() {
    w = stage.clientWidth; h = stage.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    requestDraw();
  }
  function setMotion(value) {
    paused = value;
    document.body.classList.toggle('no-motion', paused);

    resize(); requestDraw();
  }
  preference.addEventListener('change', e => setMotion(e.matches));
  window.addEventListener('resize', () => { resize(); updateHeader(); });
  window.addEventListener('scroll', () => {
    document.body.classList.toggle('scrolled', scrollY > 20);
    updateHeader();
    requestDraw();
  }, { passive: true });
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || paused) return;
    const r = stage.getBoundingClientRect(); pointer = { x: e.clientX-r.left, y: e.clientY-r.top }; requestDraw();
  });
  stage.addEventListener('pointerleave', () => { pointer = { x: -9999, y: -9999 }; requestDraw(); });
  document.addEventListener('visibilitychange', requestDraw);
  new IntersectionObserver(entries => { active = entries[0].isIntersecting; if (active) requestDraw(); }, { rootMargin: '50px' }).observe(journey);
  function draw() {
    frame = 0;
    const range = Math.max(1, journey.offsetHeight - h);
    // Complete the morph first, then hold the portrait while scrolling through the remaining cover.
    const progress = paused ? 0 : clamp(-journey.getBoundingClientRect().top / (range * .58));
    const p = smooth((progress - .08) / .78);
    const leave = 1 - smooth(progress / .3);
    hero.style.opacity = labels.style.opacity = bottom.style.opacity = String(leave);
    hero.style.transform = `translateY(${-progress * 65}px)`;
    bottom.style.visibility = leave < .01 ? 'hidden' : 'visible';
    const appear = smooth((progress - .58) / .27);
    bio.style.opacity = String(appear);
    bio.style.transform = `translateY(${(1-appear)*25}px)`;
    profile.style.opacity = String(smooth((progress - .70) / .14));
    ctx.clearRect(0, 0, w, h);
    if (!points.length) return;
    const mobile = w <= 600;
    const boxWidth = Math.min(w * .92, h * 1.35);
    const boxHeight = boxWidth * 344/1024;
    const bx = (w - boxWidth) / 2, by = mobile ? h*.43 : h*.35;
    const r = profile.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const targetWidth = Math.min(r.width, r.height * 460/586);
    const targetHeight = targetWidth * 586/460;
    const tx = r.left - sr.left + (r.width-targetWidth)/2, ty = r.top-sr.top;
    const scatter = Math.sin(p*Math.PI);
    const particleFade = 1-smooth((progress-.72)/.14);
    ctx.globalAlpha = particleFade;
    for (let i=0;i<points.length;i++) {
      const a=points[i], b=portrait[i%portrait.length];
      const startX=bx+a.x*boxWidth, startY=by+a.y*boxHeight;
      const endX=tx+b.x*targetWidth, endY=ty+b.y*targetHeight;
      let x=startX+(endX-startX)*p + a.sx*w*.3*scatter;
      let y=startY+(endY-startY)*p + a.sy*h*.3*scatter;
      if (!paused && p<.2) {
        const dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy);
        if(dist>0 && dist<75){const force=(1-dist/75)*12;x+=dx/dist*force;y+=dy/dist*force;}
      }
      const red=Math.round(a.r+(b.r-a.r)*p),green=Math.round(a.g+(b.g-a.g)*p),blue=Math.round(a.b+(b.b-a.b)*p);
      ctx.fillStyle=`rgb(${red},${green},${blue})`;
      const width=Math.max(1.3,boxWidth/1024*3.9)*(1-p)+Math.max(1.5,targetWidth/100)*p;
      ctx.fillRect(x,y,width,Math.max(1, width*.41));
    }
    ctx.globalAlpha=1;
  }
  Promise.all([load('assets/dot-source.png'), load('assets/yuna-approved-portrait.png')]).then(([art, photo]) => {
    const off=document.createElement('canvas'); off.width=1024;off.height=344;
    const c=off.getContext('2d',{willReadFrequently:true});
    // Extract only saturated artwork pixels from the approved concept; no text or background enters the canvas.
    c.drawImage(art,0,278,1024,344,0,0,1024,344);
    const data=c.getImageData(0,0,1024,344).data;
    for(let y=0;y<344;y+=3)for(let x=0;x<1024;x+=3){
      const j=(y*1024+x)*4,r=data[j],g=data[j+1],b=data[j+2];
      if(Math.max(r,g,b)-Math.min(r,g,b)>55 && Math.min(r,g,b)<170){
        const seed=Math.sin(x*12.9898+y*78.233)*43758.5453;
        const seed2=Math.sin(y*42.349+x*12.23)*17453.5;
        points.push({x:x/1024,y:y/344,r,g,b,sx:(seed-Math.floor(seed))*2-1,sy:(seed2-Math.floor(seed2))*2-1});
      }
    }
    off.width=150;off.height=193;c.drawImage(photo,0,0,150,193);
    const pd=c.getImageData(0,0,150,193).data;
    for(let y=0;y<193;y+=2)for(let x=0;x<150;x+=2){
      const j=(y*150+x)*4,r=pd[j],g=pd[j+1],b=pd[j+2];
      if(Math.min(r,g,b)<225)portrait.push({x:x/150,y:y/193,r,g,b});
    }
    // Deterministic permutation prevents bands as the silhouettes reassemble into the portrait.
    for(let i=portrait.length-1;i>0;i--){const j=(i*7919+104729)%(i+1);[portrait[i],portrait[j]]=[portrait[j],portrait[i]];}
    resize();
  }).catch(() => {
    // Keep identity, navigation and portfolio usable if decorative artwork cannot load.
    setMotion(true);
    const fallback=document.createElement('p');fallback.className='art-fallback';fallback.textContent='DEVELOPMENT / GAME / MARKETING';stage.append(fallback);
  });
  const anchors=[...document.querySelectorAll('.site-header nav a')];
  new IntersectionObserver(entries => {
    for(const entry of entries)if(entry.isIntersecting){
      anchors.forEach(a => {if(a.hash === '#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    }
  }, {rootMargin:'-15% 0px -55% 0px',threshold:0}).observe(document.querySelector('#about'));
  // Each content section can independently activate its navigation label.
  for(const section of document.querySelectorAll('main > section:not(#about)'))new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting)anchors.forEach(a=>{if(a.hash==='#'+section.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  },{rootMargin:'-15% 0px -55% 0px'}).observe(section);
  setMotion(paused);
  updateHeader();
})();
