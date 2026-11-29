const screens = [...document.querySelectorAll('.screen')];
const showScreen = (id) => { screens.forEach(s => s.classList.remove('active')); document.getElementById(id).classList.add('active'); };
let soundOn = true;
// Tiny synthesized sounds: no external audio files needed.
let audioCtx;
function sound(type='click') {
  if (!soundOn) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const notes = type === 'celebrate' ? [523,659,784,1046] : type === 'gift' ? [392,523,659] : [660];
    notes.forEach((freq,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(.12,now+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,now+i*.12+.22);o.connect(g);g.connect(audioCtx.destination);o.start(now+i*.12);o.stop(now+i*.12+.24);});
  } catch(e) { /* sound is optional */ }
}
function confetti(count=100){const layer=document.getElementById('confettiLayer');const colors=['#e8a8cb','#b8a4e5','#f5ce8b','#b4d8d2','#f4a4a4'];for(let i=0;i<count;i++){const p=document.createElement('i');p.className='confetti';p.style.left=Math.random()*100+'%';p.style.background=colors[Math.floor(Math.random()*colors.length)];p.style.animationDelay=Math.random()*1.2+'s';p.style.animationDuration=(2.4+Math.random()*2)+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;layer.appendChild(p);setTimeout(()=>p.remove(),5000);}}
function startMusic(){ // gentle looping tones, initiated by user interaction
  if(!soundOn)return;try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();const now=audioCtx.currentTime;[523.25,659.25,783.99,659.25].forEach((f,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.24);g.gain.exponentialRampToValueAtTime(.035,now+i*.24+.04);g.gain.exponentialRampToValueAtTime(.0001,now+i*.24+.22);o.connect(g);g.connect(audioCtx.destination);o.start(now+i*.24);o.stop(now+i*.24+.24);});}catch(e){}
}
document.getElementById('startBtn').onclick=()=>{sound();showScreen('wish');};
document.getElementById('acceptBtn').onclick=()=>{sound('gift');showScreen('gift');};
const noBtn=document.getElementById('noBtn');noBtn.onclick=()=>{sound();noBtn.style.transform=`translate(${Math.random()*150-75}px,${Math.random()*60-30}px)`;document.getElementById('noNote').textContent='Aha! This button is a little shy 😜';};
document.getElementById('giftBtn').onclick=()=>{const b=document.getElementById('giftBtn');if(b.classList.contains('open'))return;sound('gift');b.classList.add('open');document.getElementById('giftNote').textContent='Surprise! A whole lot of friendship & good wishes 💝';confetti(45);setTimeout(()=>showScreen('letter'),1400);};
const message=`Happy Birthday Iqra Stars wali! 🎂\n\nI hope your new year of life brings you endless happiness, peace, success and little moments that make you smile for no reason.\n\nThank you for being such a Pretty Boss — for the laughs, the random talks, the kindness and for making ordinary days a little more fun. Stay the same wonderful person you are.\n\nAnd At the end If there's any misunderstanding between us, please let's clear it up. I feel like you've changed a little, and I miss how you used to be. If something is bothering you, please tell me. We can talk about it and work things out together. ❤️`;
document.getElementById('toCakeBtn').onclick=()=>{sound();showScreen('cake');};
document.getElementById('cutCakeBtn').onclick=()=>{const cake=document.getElementById('cakePiece');if(cake.classList.contains('cut'))return;sound('celebrate');cake.classList.add('cut');document.querySelectorAll('.flame').forEach(f=>f.style.animation='none');document.getElementById('cakeNote').textContent='Wish made? Let the celebration begin! 🎉';confetti(130);setTimeout(()=>{showScreen('final');sound('celebrate');confetti(160);},1800);};
document.getElementById('againBtn').onclick=()=>{sound();document.getElementById('giftBtn').classList.remove('open');document.getElementById('cakePiece').classList.remove('cut');document.getElementById('noBtn').style.transform='';document.getElementById('giftNote').textContent='A little happiness is hiding inside…';document.getElementById('cakeNote').textContent='Make a wish first ✨';document.getElementById('toyBoy').classList.remove('arrive','happy');document.getElementById('chocolatePack').classList.remove('offer');document.getElementById('chocoMessage').textContent='A tiny gift, wrapped with lots of love…';letterEl.textContent='';typed=false;showScreen('welcome');};

document.getElementById('lastGiftBtn').onclick=()=>{
  sound('gift');
  const boy=document.getElementById('toyBoy');
  const pack=document.getElementById('chocolatePack');
  boy.classList.remove('arrive');
  pack.classList.remove('offer');
  document.getElementById('chocoMessage').textContent='A tiny gift, wrapped with lots of love…';
  document.getElementById('chocoNote').textContent='This little delivery is especially for you.';
  showScreen('chocolate');
  requestAnimationFrame(()=>requestAnimationFrame(()=>boy.classList.add('arrive')));
};
document.getElementById('takeChocoBtn').onclick=()=>{
  const boy=document.getElementById('toyBoy');
  const pack=document.getElementById('chocolatePack');
  if(pack.classList.contains('offer')) return;
  sound('celebrate');
  pack.classList.add('offer');
  boy.classList.add('happy');
  document.getElementById('chocoMessage').textContent='These chocolates are from me to you! 💝';
  document.getElementById('chocoNote').textContent='A little sweetness for someone who makes the world sweeter. You deserve it! 🍫';
  confetti(90);
};
const letterEl=document.getElementById('letterText');let typed=false;const observer=new MutationObserver(()=>{if(document.getElementById('letter').classList.contains('active')&&!typed){typed=true;letterEl.textContent='';let i=0;const timer=setInterval(()=>{letterEl.textContent+=message[i++]||'';if(i>=message.length)clearInterval(timer);},23);}});observer.observe(document.querySelector('.app'),{attributes:true,subtree:true,attributeFilter:['class']});
document.getElementById('soundBtn').onclick=()=>{soundOn=!soundOn;document.getElementById('soundBtn').textContent=soundOn?'🔊 Sound on':'🔇 Sound off';if(soundOn)sound('celebrate');};
