const $=id=>document.getElementById(id),F=$('field');
let M=[],run=false,score=0,level=1,lives=CONFIG.NYAWA_AWAL,combo=0,kills=0,last=0,spawnT=0,freeze=0,best=0,H=0,W=0,AC;
try{best=+localStorage.getItem(CONFIG.KUNCI_REKOR)||0}catch(e){}
$('bestShow').textContent=best;

function beep(f,d=.1,t='square'){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();
 o.type=t;o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();
 g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}

const R=n=>1+Math.floor(Math.random()*n);
function gen(l){
 const all=OPERASI,ops=all.slice(0,Math.min(6,1+Math.ceil(l/2)));
 const op=Math.random()<.4?ops[ops.length-1]:ops[Math.floor(Math.random()*ops.length)];
 const m=5+l*3;let a,b,c;
 if(op==='+'){a=R(m);b=R(m);return{q:`${a} + ${b}`,a:a+b}}
 if(op==='−'){a=R(m)+1;b=R(a);return{q:`${a} − ${b}`,a:a-b}}
 if(op==='×'){const k=Math.min(11,l+3);a=R(k);b=R(k);return{q:`${a} × ${b}`,a:a*b}}
 if(op==='÷'){b=R(9);c=R(9);return{q:`${b*c} ÷ ${b}`,a:c}}
 if(op==='²'){a=R(Math.min(12,l+2));return{q:`${a}²`,a:a*a}}
 a=R(6);b=R(6);c=R(5)+1;return{q:`(${a} + ${b}) × ${c}`,a:(a+b)*c}
}

function boom(x,y,col){
 for(let i=0;i<14;i++){const s=document.createElement('i');s.className='pc';s.style.cssText=`left:${x}px;top:${y}px;background:${col}`;F.appendChild(s);
  const an=Math.random()*6.28,d=40+Math.random()*70;
  s.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(an)*d}px,${Math.sin(an)*d}px)`,opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>s.remove();}
}
function banner(t){const b=$('banner');b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show')}
function hud(){$('sc').textContent=score;$('lv').textContent=level;$('hp').textContent='❤️'.repeat(lives)||'💀';$('cb').textContent='x'+(1+Math.min(combo,10));}

function spawn(){
 const p=gen(level),power=Math.random()<CONFIG.PELUANG_POWERUP,kind=POWERUP[Math.floor(Math.random()*POWERUP.length)];
 const el=document.createElement('div');el.className='met'+(power?' gold':'');
 el.innerHTML=(power?`<i>${kind}</i>`:'')+p.q;F.appendChild(el);
 M.push({el,x:Math.random()*(W-100),y:-60,ans:p.a,power,kind});
}
function remove(m,col){boom(m.x+49,m.y+24,col);m.el.remove();M.splice(M.indexOf(m),1)}

function kill(m){
 combo++;kills++;score+=Math.round(10*level*(1+Math.min(combo,10)*.2));
 if(m.power){
  if(m.kind==='💣'){[...M].forEach(o=>{if(o!==m){score+=5*level;remove(o,'#fbbf24')}});banner('💥 BOOM!')}
  if(m.kind==='❄️'){freeze=CONFIG.DURASI_FREEZE;banner('❄️ WAKTU MELAMBAT')}
  if(m.kind==='❤️'){lives=Math.min(CONFIG.NYAWA_MAKS,lives+1);banner('❤️ +1 NYAWA')}
 }
 remove(m,m.power?'#fbbf24':'#5eead4');beep(500+Math.min(combo,12)*40,.12,'triangle');
 if(kills%CONFIG.METEOR_PER_LEVEL===0){level++;banner('LEVEL '+level);beep(880,.3,'sawtooth')}
 hud();
}
function hitGround(m){
 lives--;combo=0;remove(m,'#f43f5e');F.classList.remove('hit');void F.offsetWidth;F.classList.add('hit');beep(110,.3,'sawtooth');hud();
 if(lives<=0)over();
}
function loop(t){
 if(!run)return;
 const dt=Math.min((t-last)/1000,.05);last=t;
 spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.7,2.2-level*.17)}
 const sp=(40+level*9)*(freeze>0?.35:1);freeze=Math.max(0,freeze-dt);
 for(let i=M.length-1;i>=0;i--){const m=M[i];m.y+=sp*dt;m.el.style.transform=`translate(${m.x}px,${m.y}px)`;
  if(m.y>H-70){hitGround(m);if(!run)return}}
 requestAnimationFrame(loop);
}
function start(){
 M.forEach(m=>m.el.remove());M=[];score=0;level=1;lives=CONFIG.NYAWA_AWAL;combo=0;kills=0;freeze=0;spawnT=.3;
 H=F.clientHeight;W=F.clientWidth;$('ov').style.display='none';hud();run=true;last=performance.now();
 requestAnimationFrame(loop);$('ans').value='';$('ans').focus();
}
function over(){
 run=false;if(score>best){best=score;try{localStorage.setItem(CONFIG.KUNCI_REKOR,best)}catch(e){}}
 $('bestShow').textContent=best;
 $('ovtxt').innerHTML=`Bumi terkena meteor! 💥<br>Skor: <b>${score}</b> · Level: <b>${level}</b> · Meteor hancur: <b>${kills}</b>`+(score>=best&&score>0?'<br>🏆 REKOR BARU!':'');
 $('start').textContent='🔁 MAIN LAGI';$('ov').style.display='grid';
}
function fire(){
 if(!run)return;
 const v=parseInt($('ans').value);$('ans').value='';if(isNaN(v))return;
 const ms=M.filter(m=>m.ans===v);
 if(!ms.length){combo=0;hud();beep(140,.15);const i=$('ans');i.classList.remove('bad');void i.offsetWidth;i.classList.add('bad');return}
 kill(ms.reduce((a,b)=>a.y>b.y?a:b));
}
$('start').onclick=start;$('fire').onclick=fire;
$('ans').addEventListener('keydown',e=>{if(e.key==='Enter')fire()});
hud();