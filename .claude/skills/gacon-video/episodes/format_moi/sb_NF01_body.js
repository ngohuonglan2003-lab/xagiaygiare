// NF01 · FORMAT MỚI (thử nghiệm): Me First! Ice Cream 🍦 — câu hát lặp, nhiều chuyển động, ngắn, xem lặp (loop), Mẹ có mũ + tạp dề bán kem
const EP={};
EP.NOOUTRO=true;      // không có câu "See you soon!" và không có màn kết → video kết thúc ngay sau điệp khúc để lặp lại
EP.TIMING='v2';
const LINES=[
 ['excited','Me first! Me first! Ice cream!','chick'],
 ['surprised','Oh no! Duckie and Froggy were waiting!','narr'],
 ['playfully','Wait, wait, wait your turn!','all'],
 ['cheerfully','Little Chick goes to the back. Duckie, Froggy, then Little Chick!','narr'],
 ['joyful','Wait, wait, wait your turn! Wait, wait, wait your turn!','all']];
let B;
const STAND=26, SLOT=[62,92,120], GROUND=259;      // quầy kem bên TRÁI (bên phải bị nút che)
EP.init=function(){
  B=setupEpisode(LINES,{ep:'Me First! Ice Cream'});
  EP.END=999; EP.MAIN=+(B.endAt+0.5).toFixed(2);   // không màn kết
  const A=B.at;
  EP.SHOTS=shotsAt(B,[[-1,1.4,64,222,1.45,64,222],[1,1.4,104,230,1.45,106,230],[2,1.2,80,230,1.22,80,230],[3,1.22,80,230,1.2,80,230],[4,1.2,80,230,1.24,80,230]]);
  const mel=(t0)=>[784,784,659,880,784].map((f,k)=>[t0+k*0.36,'ting'+f,.28]);
  EP.SFX=[[0,'whoosh',.45],[0.15,'boing',.35],[A[1],'thud',.3],...mel(A[2]),[A[3]+0.2,'whoosh',.3],
    [A[3]+2.4,'pop',.5],[A[3]+3.4,'pop',.5],[A[3]+4.4,'pop',.5],...mel(A[4]),...mel(A[4]+2.6),[A[4],'applause',1]];
};
// beat của điệp khúc: nhún theo nhịp
const beat=t=>Math.abs(Math.sin(t*Math.PI*2.2));
function chantOn(t){return lineOn(B,t,2)||lineOn(B,t,4);}
function mAll(t){return window.ENV?mouthAt(t+INTRO):0;}
function standBack(x,t){ // cột + mái sọc + biển kem (vẽ sau lưng Mẹ)
  let s=`<rect x="${x-24}" y="${GROUND-104}" width="4" height="104" fill="#C98F5B"/><rect x="${x+20}" y="${GROUND-104}" width="4" height="104" fill="#C98F5B"/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${x-30+i*10} ${GROUND-114} h10 v10 q-5 6 -10 0 Z" fill="${i%2?'#fff':'#FF8FA8'}"/>`;
  s+=`<rect x="${x-32}" y="${GROUND-118}" width="64" height="6" rx="3" fill="#F2545B"/>`;
  s+=`<g transform="translate(${x} ${GROUND-138}) rotate(${Math.sin(t*2)*6})">${iceCream(0,0,1.7,0)}</g>`;
  return s;}
function standFront(x){ // quầy phía trước Mẹ
  let s=`<rect x="${x-26}" y="${GROUND-38}" width="52" height="38" rx="4" fill="#fff" stroke="#FF8FA8" stroke-width="2"/>`;
  for(let i=0;i<5;i++)s+=`<rect x="${x-22+i*10}" y="${GROUND-34}" width="5" height="30" fill="#FFD6E0"/>`;
  s+=`<rect x="${x-28}" y="${GROUND-42}" width="56" height="6" rx="3" fill="#F2545B"/>`;
  return s;}
function momSeller(x,y,s,o,t){ // GIỮ NGUYÊN hình Mẹ (momHen) — chỉ THÊM tạp dề hồng + mũ bán kem
  let g=momHen(x,y,s,o);
  g+=`<g transform="translate(${x} ${y-(o.jump||0)*s}) scale(${s})"><path d="M-30 14 Q0 22 30 14 L28 60 Q0 70 -28 60 Z" fill="#FF8FA8"/><path d="M-30 14 L-40 -8 M30 14 L40 -8" stroke="#FF8FA8" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="32" r="7" fill="#fff"/>`;
  g+=`<g transform="translate(-20 -54) rotate(-18)"><path d="M-22 0 L22 0 L17 -18 L-17 -18 Z" fill="#fff" stroke="#F2545B" stroke-width="2.5"/><rect x="-22" y="-6" width="44" height="6" fill="#F2545B"/></g></g>`;
  return g;}
function cone(x,y,t,t0){if(t<t0)return '';const sc=popScale(t,t0)*1.2;return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${Math.sin(t*4)*8})">${iceCream(0,0,1,0)}</g>`;}
function numPop(n,x,y,t,t0,t1){if(t<t0||t>t1)return '';return `<g transform="translate(${x} ${y}) scale(${popScale(t,t0)})"><circle r="9" fill="#fff" stroke="#FFCC33" stroke-width="2.5"/><text text-anchor="middle" dominant-baseline="central" y="1" font-family="'Baloo 2'" font-weight="800" font-size="13" fill="#F2545B">${n}</text></g>`;}
EP.main=function(t){
  const A=B.at,on=i=>lineOn(B,t,i), ch=chantOn(t), bt=ch?beat(t):0, swap=prog(t,A[3]+0.1,A[3]+2.1);
  let w=meadow(t);
  // vị trí: đầu cảnh Gà Con chen lên đầu hàng; câu 3 Gà Con vòng ra cuối hàng, Vịt + Ếch tiến lên
  const tD=A[3]+2.4, tF=A[3]+3.4, tC=A[3]+4.4;
  let cx=SLOT[0], dx=SLOT[1], fx=SLOT[2], cyOff=0;
  if(t<0.8)dx=SLOT[1]+7*Math.sin(t*14)*(1-t/0.8);       // giây 0: Gà Con đã chen lên, Vịt bị đẩy lùi
  if(t>=A[3]){cx=lerp(SLOT[0],SLOT[2],eIO(swap)); cyOff=-12*Math.sin(Math.PI*swap);
    dx=lerp(SLOT[1],SLOT[0],eIO(prog(t,A[3]+0.9,A[3]+1.9))); fx=lerp(SLOT[2],SLOT[1],eIO(prog(t,A[3]+1.2,A[3]+2.2)));}
  const walking=t>=A[3]&&swap>0&&swap<1, step=walking?Math.abs(Math.sin(t*14))*4:0;
  // biểu cảm
  let ce='wow', cm=mouthFor(B,t,'chick'), cj=0, cwl=0, cwr=0, rot=0;
  if(t<A[1]-0.05){cj=6*Math.abs(Math.sin(t*Math.PI*3)); cwl=-60+30*Math.sin(t*12); cwr=60-30*Math.sin(t*12); rot=Math.sin(t*10)*5; if(t<A[1]-0.05)cm=Math.max(cm,0.4);}
  if(on(1)||on(2))cx=SLOT[0]-6;
  if(on(1)){ce='open';}
  if(on(2)){ce='shock';}
  if(t>=A[3]){ce='happy';}
  if(ch){cm=mAll(t);}
  if(on(4)){cj=8*bt; cwl=-90*bt; cwr=90*bt; rot=Math.sin(t*Math.PI*2.2)*8;}
  if(t>tC&&!on(4)){cwr=-40;}
  let de=t<A[2]?'sad':'happy', dq=ch?mAll(t):0, dj=0, ff=0, fj=0, fp=ch?mAll(t):0;
  if(on(2)||on(4)){dj=8*bt; fj=8*beat(t+0.12);}
  if(walking||(t>A[3]&&t<A[3]+2.3)){dj=Math.max(dj,step*(dx!==SLOT[1]&&dx!==SLOT[0]?1:0));}
  // Mẹ (người bán kem)
  const handing=[tD,tF,tC].some(x=>t>x-0.3&&t<x+0.3);
  let mom=momSeller(STAND,GROUND-64,.42,{eyes:on(1)?'open':'happy',wr:handing?-70:(ch?-50*bt:0),wl:ch?50*bt:0,jump:ch?6*bt:0},t);
  w+=standBack(STAND,t)+mom+standFront(STAND);
  // vẽ theo thứ tự: khi Gà Con đi vòng ra sau thì vẽ Gà Con trước (ở phía sau)
  const chickG=`<g transform="translate(0 ${cyOff-step*0.5})">${selChick(cx,GROUND-25,.36,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:cm},t)}</g>`;
  if(t>=A[3])w+=chickG;   // câu 3+: Gà Con ở phía sau bạn
  w+=duckStand(dx,GROUND-17-dj,{s:1.3,eyes:de,quack:dq,flap:ch?bt:(t>tD?Math.abs(Math.sin(t*6))*.5:0)});
  w+=frogAt(fx,GROUND-12-fj,{puff:fp,blink:(t%3)>2.85},1.35);
  // nước mắt bạn bị chen hàng
  if(t<A[3])w+=chickG;    // câu 0–2: Gà Con đứng đầu hàng, phía trước
  if(t<A[2]){w+=fxTears(dx-6,GROUND-32,t); if(on(1))w+=fxTears(fx,GROUND-22,t);}
  if(on(0))[0,1,2].forEach(k=>{w+=`<path d="M${cx-30-k*4} ${GROUND-40+k*9} h-${10+((t*40+k*6)%8)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`;});
  // vạch kẻ hàng chờ + mũi tên
  if(on(1)||on(2))[0,1,2].forEach(k=>{w+=`<rect x="${SLOT[k]-12}" y="${GROUND+2}" width="24" height="3" rx="1.5" fill="#fff" opacity=".8"/>`;});
  // kem lần lượt: Vịt → Ếch → Gà Con (số 1-2-3 trên đầu)
  w+=cone(dx-19,GROUND-24-dj,t,tD)+cone(fx+17,GROUND-24-fj,t,tF)+cone(cx+25,GROUND-30-cj,t,tC);
  w+=numPop(1,SLOT[0],GROUND-66,t,tD,A[4]-0.1)+numPop(2,SLOT[1],GROUND-60,t,tF,A[4]-0.1)+numPop(3,SLOT[2],GROUND-72,t,tC,A[4]-0.1);
  if(on(4))w+=partyNotes(100,GROUND-80,t)+fxHearts(SLOT[1],GROUND-60,t,A[4]+0.3);
  w+=wind(t);
  let s=`<g transform="${cam(t)}">${w}</g>`;
  s+=bigWord('ME FIRST!',t,-0.4,A[1]-0.1,118,'#F2545B',36);
  s+=bigWord('WAIT YOUR TURN!',t,A[2]+0.05,A[3]-0.1,118,'#3FAE5A',30);
  s+=bigWord('WAIT YOUR TURN!',t,A[4]+0.05,99,118,'#9B6CE0',30);
  return s+confetti(t,A[4],4);
};
