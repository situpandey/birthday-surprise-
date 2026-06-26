const msg='Wishing you happiness, success and endless smiles. Have a wonderful birthday! ❤️';
const p=document.getElementById('typing');
document.getElementById('startBtn').onclick=()=>{
document.getElementById('bgMusic').play().catch(()=>{});
document.getElementById('cake').classList.remove('hidden');
document.getElementById('startBtn').style.display='none';
let i=0;(function t(){if(i<msg.length){p.textContent+=msg[i++];setTimeout(t,45);}})();
const c=['#ff4d6d','#ffd60a','#4cc9f0','#80ed99','#f72585'];
for(let i=0;i<35;i++){let b=document.createElement('div');b.className='balloon';b.style.left=Math.random()*100+'vw';b.style.background=c[Math.floor(Math.random()*c.length)];b.style.animationDuration=(6+Math.random()*5)+'s';document.body.appendChild(b);}
};