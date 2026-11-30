/* =====================================================================
   PROYECTOS
   ---------------------------------------------------------------------
   Para agregar un proyecto terminado, añade un objeto al arreglo
   PROJECTS con status: "live". Ejemplo:

   {
     title: "Mi App de Finanzas",
     category: "Web",
     year: "2027",
     status: "live",                  // "live" = publicado | "wip" = en desarrollo
     description: "Descripción corta del proyecto.",
     tags: ["React", "Node.js"],
     image: "img/finanzas.png",       // opcional
     demo: "https://...",             // opcional
     code: "https://github.com/...",  // opcional
   }

   Mientras status sea "wip", la tarjeta mostrará la animación de
   "en desarrollo" y la barra de progreso (progress: 0-100).
   ===================================================================== */
const PROJECTS = [
  { title: "Proyecto Alfa",  category: "Web",        year: "2026", status: "wip", progress: 35, tags: ["Próximamente"] },
  { title: "Proyecto Beta",  category: "IA",         year: "2026", status: "wip", progress: 20, tags: ["Próximamente"] },
  { title: "Proyecto Gamma", category: "Apps",       year: "2027", status: "wip", progress: 10, tags: ["Próximamente"] },
  { title: "Proyecto Delta", category: "Automatización", year: "2027", status: "wip", progress: 5, tags: ["Próximamente"] },
];

const grid = document.getElementById('projectGrid');
const filtersEl = document.getElementById('filters');

function redactedLines(){
  return `<span class="redacted" style="width:92%"></span><br><span class="redacted" style="width:78%"></span><br><span class="redacted" style="width:55%"></span>`;
}

function cardHTML(p, i){
  const idx = String(i+1).padStart(2,'0');
  if (p.status === 'live'){
    return `
    <article class="project reveal" data-cat="${p.category}">
      <div class="project-visual">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy">` : `<div class="wip-core"><div class="core" style="animation:none"></div></div>`}
        <span class="corner c-tl"></span><span class="corner c-tr"></span><span class="corner c-bl"></span><span class="corner c-br"></span>
      </div>
      <div class="project-body">
        <div class="project-meta"><span>#${idx} · ${p.category.toUpperCase()}</span><span>${p.year}</span></div>
        <h3>${p.title}</h3>
        <p>${p.description || ''}</p>
        <div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Ver demo ↗</a>` : ''}
          ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">Código ↗</a>` : ''}
        </div>
      </div>
    </article>`;
  }
  return `
  <article class="project reveal" data-cat="${p.category}">
    <div class="project-visual">
      <div class="scan-bar"></div>
      <span class="badge">⚙ En desarrollo</span>
      <div class="wip-core"><div class="ring"></div><div class="ring"></div><div class="ring"></div><div class="core"></div></div>
      <span class="corner c-tl"></span><span class="corner c-tr"></span><span class="corner c-bl"></span><span class="corner c-br"></span>
    </div>
    <div class="project-body">
      <div class="project-meta"><span>#${idx} · ${p.category.toUpperCase()}</span><span>${p.year}</span></div>
      <h3 class="scramble" data-final="${p.title}">${p.title}</h3>
      <p>${redactedLines()}</p>
      <div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="progress"><i data-w="${p.progress||0}"></i></div>
      <div class="progress-label"><span>COMPILANDO…</span><span>${p.progress||0}%</span></div>
    </div>
  </article>`;
}

function slotHTML(){
  return `
  <article class="project slot reveal" data-cat="all">
    <div class="plus"><span>+</span></div>
    <h3>Tu proyecto podría ir aquí</h3>
    <p style="margin:10px 0 22px">¿Tienes una idea que quieras construir? Este espacio está reservado para la próxima gran cosa.</p>
    <a href="#contacto" class="btn btn-ghost">Proponer proyecto →</a>
  </article>`;
}

function render(filter='Todos'){
  const list = PROJECTS.filter(p => filter==='Todos' || p.category===filter);
  grid.innerHTML = list.map(cardHTML).join('') + slotHTML();
  observeReveal(grid.querySelectorAll('.reveal'));
  attachTilt();
  scrambleTitles();
}

const cats = ['Todos', ...new Set(PROJECTS.map(p=>p.category))];
filtersEl.innerHTML = cats.map((c,i)=>`<button class="filter ${i===0?'active':''}" data-f="${c}">${c}</button>`).join('');
filtersEl.addEventListener('click', e=>{
  const b = e.target.closest('.filter'); if(!b) return;
  filtersEl.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); render(b.dataset.f);
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      en.target.querySelectorAll('.progress i').forEach(bar=>{ bar.style.width = bar.dataset.w + '%'; });
      io.unobserve(en.target);
    }
  });
},{threshold:.15});
function observeReveal(nodes){ nodes.forEach(n=>io.observe(n)); }
observeReveal(document.querySelectorAll('.reveal'));

/* ---------- Tilt 3D ---------- */
function attachTilt(){
  document.querySelectorAll('.project:not(.slot)').forEach(card=>{
    card.onmousemove = e=>{
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;
    };
    card.onmouseleave = ()=> card.style.transform = '';
  });
}

/* ---------- Glow en tarjetas de servicio ---------- */
document.querySelectorAll('.service').forEach(s=>{
  s.addEventListener('mousemove', e=>{
    const r = s.getBoundingClientRect();
    s.style.setProperty('--mx', (e.clientX-r.left)+'px');
    s.style.setProperty('--my', (e.clientY-r.top)+'px');
  });
});

/* ---------- Texto scramble en títulos WIP ---------- */
function scrambleTitles(){
  const chars = '!<>-_\\/[]{}—=+*^?#01';
  document.querySelectorAll('.scramble').forEach(el=>{
    const final = el.dataset.final;
    setInterval(()=>{
      let frame = 0;
      const t = setInterval(()=>{
        el.textContent = final.split('').map((c,i)=> i < frame/2 || c===' ' ? c : chars[Math.floor(Math.random()*chars.length)]).join('');
        if(++frame > final.length*2) { clearInterval(t); el.textContent = final; }
      }, 35);
    }, 5000 + Math.random()*3000);
  });
}

/* ---------- Typed text ---------- */
const phrases = [
  'desarrollador de soluciones tecnológicas',
  'transformo ideas en productos digitales',
  'web · inteligencia artificial · automatización',
  'nuevos proyectos cargando…'
];
const typedEl = document.getElementById('typed');
let pi=0, ci=0, del=false;
(function type(){
  const p = phrases[pi];
  typedEl.textContent = p.slice(0, ci);
  if(!del && ci < p.length){ ci++; setTimeout(type, 55); }
  else if(!del){ del = true; setTimeout(type, 1800); }
  else if(ci > 0){ ci--; setTimeout(type, 25); }
  else { del=false; pi=(pi+1)%phrases.length; setTimeout(type, 300); }
})();

/* ---------- Terminal ---------- */
const termLines = [
  `<span class="t-p">➜</span> <span class="t-c">~/portafolio</span> git status`,
  `<span class="t-m">En la rama main · ${PROJECTS.length} proyectos en construcción</span>`,
  `<span class="t-p">➜</span> <span class="t-c">~/portafolio</span> npm run build:futuro`,
  `<span class="t-g">✔</span> ideas compiladas`,
  `<span class="t-g">✔</span> café cargado`,
  `<span class="t-g">✔</span> creatividad optimizada`,
  `<span class="t-m">⟳ desplegando nuevos proyectos…</span>`,
  `<span class="t-p">➜</span> <span class="t-c">~/portafolio</span> <span class="caret" style="display:inline-block;width:8px;height:1em;background:var(--cyan);vertical-align:-2px;animation:blink 1s steps(1) infinite"></span>`
];
const term = document.getElementById('terminal');
let termStarted = false;
new IntersectionObserver((en,obs)=>{
  if(en[0].isIntersecting && !termStarted){
    termStarted = true; obs.disconnect();
    termLines.forEach((l,i)=> setTimeout(()=>{ term.insertAdjacentHTML('beforeend', `<div>${l}</div>`); }, i*450));
  }
},{threshold:.4}).observe(term);

/* ---------- Contador ---------- */
const statEl = document.getElementById('statProjects');
let n = 0; const target = PROJECTS.length;
const cnt = setInterval(()=>{ statEl.textContent = String(n).padStart(2,'0'); if(n++ >= target) clearInterval(cnt); }, 120);

/* ---------- Cursor glow ---------- */
const glow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', e=>{ glow.style.left = e.clientX+'px'; glow.style.top = e.clientY+'px'; });

/* ---------- Campo de estrellas ---------- */
const cv = document.getElementById('stars'), ctx = cv.getContext('2d');
let stars = [], W, H;
function resize(){
  W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
  cv.style.width = innerWidth+'px'; cv.style.height = innerHeight+'px';
  stars = Array.from({length: Math.min(220, innerWidth/6)}, ()=>({
    x: Math.random()*W, y: Math.random()*H, z: Math.random()*1.5+.3, tw: Math.random()*Math.PI*2
  }));
}
resize(); addEventListener('resize', resize);
let scrollY0 = 0; addEventListener('scroll', ()=> scrollY0 = scrollY);
(function draw(){
  ctx.clearRect(0,0,W,H);
  for(const s of stars){
    s.tw += .02;
    const y = (s.y - scrollY0*s.z*.3*devicePixelRatio) % H;
    const a = .4 + Math.sin(s.tw)*.3;
    ctx.fillStyle = s.z > 1.3 ? `rgba(0,240,255,${a})` : `rgba(230,233,255,${a*.8})`;
    ctx.fillRect(s.x, y < 0 ? y + H : y, s.z*devicePixelRatio, s.z*devicePixelRatio);
  }
  requestAnimationFrame(draw);
})();

document.getElementById('year').textContent = new Date().getFullYear();
render();
