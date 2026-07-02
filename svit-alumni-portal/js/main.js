/* ============================================================
   SVIT ALUMNI PORTAL — SHARED RUNTIME
   ============================================================ */

const NAV_LINKS = [
  { href:'index.html', label:'Home', key:'home' },
  { href:'about.html', label:'About', key:'about' },
  { href:'directory.html', label:'Alumni', key:'directory' },
  { href:'gallery.html', label:'Gallery', key:'gallery' },
  { href:'events.html', label:'Events', key:'events' },
  { href:'stories.html', label:'Success Stories', key:'stories' },
  { href:'placements.html', label:'Placements', key:'placements' },
];

function currentUser(){
  try{ return JSON.parse(localStorage.getItem('svit_session') || 'null'); }catch(e){ return null; }
}

function renderNavbar(activeKey){
  const mount = document.getElementById('navbar-mount');
  if(!mount) return;
  const user = currentUser();
  const links = NAV_LINKS.map(l => `<a href="${l.href}" class="${l.key===activeKey?'active':''}">${l.label}</a>`).join('');
  const cta = user
    ? `<a href="dashboard.html" class="btn btn-ghost btn-sm">Dashboard</a>
       <div class="nav-avatar" title="${user.name}">${user.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>`
    : `<a href="login.html" class="btn btn-ghost btn-sm">Login</a>
       <a href="register.html" class="btn btn-primary btn-sm">Join Network</a>`;

  mount.innerHTML = `
  <nav class="navbar" id="siteNavbar">
    <a href="index.html" class="nav-brand">
      <div class="nav-mark">SV</div>
      <span>SVIT Alumni</span>
    </a>
    <div class="nav-links">${links}</div>
    <div class="nav-cta">${cta}</div>
    <button class="nav-toggle" id="navToggle" aria-label="Open menu">&#9776;</button>
  </nav>
  <div class="mobile-drawer" id="mobileDrawer">
    <button class="mobile-drawer-close" id="mobileDrawerClose">&times;</button>
    <div class="mobile-drawer-links">${links}${cta}</div>
  </div>`;

  // shrink on scroll
  const nav = document.getElementById('siteNavbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('shrink', window.scrollY > 40);
  }, { passive:true });

  // mobile drawer
  const drawer = document.getElementById('mobileDrawer');
  document.getElementById('navToggle').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('mobileDrawerClose').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
}

function renderFooter(){
  const mount = document.getElementById('footer-mount');
  if(!mount) return;
  mount.innerHTML = `
  <footer class="footer">
    <div class="wrap">
      <div class="grid grid-4" style="margin-bottom:10px;">
        <div>
          <div class="nav-brand mb-16"><div class="nav-mark">SV</div><span>SVIT Alumni</span></div>
          <p style="max-width:30ch; font-size:0.9rem; color:rgba(255,255,255,0.55);">Sai Vidya Institute of Technology, Bengaluru &mdash; connecting graduates across every batch and industry.</p>
          <div class="social-row mt-24">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="YouTube">yt</a>
            <a href="#" aria-label="X">x</a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="directory.html">Alumni Directory</a>
          <a href="gallery.html">Gallery</a>
          <a href="events.html">Events</a>
          <a href="stories.html">Success Stories</a>
          <a href="placements.html">Placements</a>
        </div>
        <div>
          <h4>Account</h4>
          <a href="login.html">Login</a>
          <a href="register.html">Register</a>
          <a href="dashboard.html">Dashboard</a>
          <a href="admin.html">Admin Panel</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="#">Sai Vidya Institute of Technology</a>
          <a href="#">Rajanukunte, Bengaluru &ndash; 560064</a>
          <a href="mailto:alumni@saividya.ac.in">alumni@saividya.ac.in</a>
          <a href="tel:+918012345678">+91 80 1234 5678</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Sai Vidya Institute of Technology. All rights reserved.</span>
        <span>Built for the SVIT Alumni Network</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- Cursor glow ---------- */
function initCursorGlow(){
  if(window.matchMedia('(hover:none)').matches) return;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  let active = false;
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    if(!active){ document.body.classList.add('glow-active'); active = true; }
  });
}

/* ---------- 3D tilt ---------- */
function init3DTilt(selector = '.tilt-card', strength = 10){
  document.querySelectorAll(selector).forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x*strength}deg) rotateX(${-y*strength}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)';
    });
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal(){
  const els = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold:0.15 });
  els.forEach(el => io.observe(el));
}

/* ---------- Counters ---------- */
function initCounters(){
  const els = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if(!en.isIntersecting) return;
      const el = en.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 1400; const start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = (target % 1 === 0 ? Math.round(target*eased) : (target*eased).toFixed(1)) + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold:0.4 });
  els.forEach(el => io.observe(el));
}

/* ---------- Particles canvas (floating ambient dots) ---------- */
function initParticles(canvasId, count = 46){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  function makeParticles(){
    particles = Array.from({length:count}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*2 + 0.6,
      vy: -(Math.random()*0.35 + 0.08),
      vx: (Math.random()-0.5)*0.15,
      o: Math.random()*0.5 + 0.15
    }));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      p.y += p.vy; p.x += p.vx;
      if(p.y < -10){ p.y = h+10; p.x = Math.random()*w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(244,124,32,${p.o})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  resize(); makeParticles(); draw();
  window.addEventListener('resize', () => { resize(); makeParticles(); });
}

/* ---------- Parallax (mouse-reactive floating elements) ---------- */
function initParallax(selector = '[data-depth]'){
  const els = document.querySelectorAll(selector);
  if(!els.length) return;
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    els.forEach(el => {
      const depth = parseFloat(el.dataset.depth) || 20;
      el.style.transform = `translate(${x*depth}px, ${y*depth}px)`;
    });
  });
}

/* ---------- Toast ---------- */
function toast(message, type = 'success'){
  let el = document.querySelector('.toast');
  if(!el){ el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.className = `toast ${type}`;
  el.textContent = message;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initScrollReveal();
  initCounters();
  initParallax();
});
