// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal-on-scroll using IntersectionObserver
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in-view");
  });
}, { threshold: 0.18 });
reveals.forEach(el => io.observe(el));

// Only one audio plays at a time
const players = Array.from(document.querySelectorAll(".player"));
players.forEach(p => {
  p.addEventListener("play", () => {
    players.forEach(other => {
      if (other !== p) other.pause();
    });
  });
});

// Minimal animated background (non-intrusive)
const canvas = document.getElementById("bgFX");
const ctx = canvas.getContext("2d");
let w, h, dots;
function resize(){
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  dots = Array.from({length: Math.min(90, Math.floor((w*h)/30000))}, () => ({
    x: Math.random()*w,
    y: Math.random()*h,
    r: Math.random()*1.6 + 0.4,
    vx: (Math.random()-0.5)*0.4,
    vy: (Math.random()-0.5)*0.4
  }));
}
window.addEventListener("resize", resize);
resize();

function tick(){
  ctx.clearRect(0,0,w,h);
  // subtle vignette
  const grad = ctx.createRadialGradient(w*0.5, h*0.3, 0, w*0.5, h*0.3, Math.max(w,h)*0.8);
  grad.addColorStop(0, "rgba(255,0,60,0.05)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // dots
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > w) d.vx *= -1;
    if (d.y < 0 || d.y > h) d.vy *= -1;

    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI*2);
    ctx.fillStyle = "rgba(255,0,60,0.25)";
    ctx.fill();
  });

  // connecting lines
  for (let i=0;i<dots.length;i++){
    for (let j=i+1;j<dots.length;j++){
      const a = dots[i], b = dots[j];
      const dx = a.x-b.x, dy = a.y-b.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 120){
        ctx.globalAlpha = 1 - (dist/120);
        ctx.strokeStyle = "rgba(255,0,60,0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  requestAnimationFrame(tick);
}
tick();
