
const d=document,r=d.documentElement;
try{const t=localStorage.getItem("theme");if(t)r.dataset.theme=t}catch(e){}
d.getElementById("tg").onclick=()=>{const n=r.dataset.theme==="dark"?"light":"dark";r.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}};
d.getElementById("bg").onclick=()=>d.getElementById("nv").classList.toggle("open");
d.getElementById("yr").textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=performance.now();(function f(t){const p=Math.min((t-s)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p<1?"":"+");if(p<1)requestAnimationFrame(f)})(s)}),{threshold:.5});
d.querySelectorAll("[data-n]").forEach(e=>io.observe(e));
const f=d.getElementById("cf");
if(f)f.onsubmit=e=>{e.preventDefault();let ok=true;f.querySelectorAll("[required]").forEach(i=>{const bad=!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value));i.classList.toggle("bad",bad);if(bad)ok=false});
const m=d.getElementById("fm");m.textContent=ok?"Thanks! We got your message and will reply within one working day.":"Please fill the highlighted fields with valid details.";if(ok)f.reset()};
