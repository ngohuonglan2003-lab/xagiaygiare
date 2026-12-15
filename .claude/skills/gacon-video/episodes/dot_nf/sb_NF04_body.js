// NF04 · Me First! Balloons 🎈 Wait Your Turn Song | Little Chick
const EP={};
/* ======================================================================
   KHUÔN NF (format mới 14/12/2026): 5 câu · câu hát lặp · ~23 giây · không màn kết (loop)
   cfg = {code, plot:'queue'|'share'|'routine', kind, scene, cover, chantWord, lines:[[tag,text]x5],
          a:'duck'|'frog' (bạn thứ nhất), b:'duck'|'frog' (bạn thứ hai, chỉ queue), giver:'mom'|'owl' (queue)}
   Câu: 0 Gà Con gây chuyện · 1 người dẫn: vấn đề · 2 HÁT · 3 người dẫn: cách làm · 4 HÁT ×2 + ăn mừng
   ====================================================================== */
const NF_G=259;
const nfBeat=t=>Math.abs(Math.sin(t*Math.PI*2.2));
const NF_MEL=t0=>[784,784,659,880,784].map((f,k)=>[t0+k*0.36,'ting'+f,.28]);
function nfAll(t){return window.ENV?mouthAt(t+INTRO):0;}
// Mẹ: GIỮ NGUYÊN momHen, chỉ THÊM tạp dề hồng (luôn có) + mũ bán hàng (khi bán)
function nfMom(x,y,s,o,hat){
  let g=momHen(x,y,s,o);
  g+=`<g transform="translate(${x} ${y-(o.jump||0)*s}) scale(${s})"><path d="M-30 14 Q0 22 30 14 L28 60 Q0 70 -28 60 Z" fill="#FF8FA8"/><path d="M-30 14 L-40 -8 M30 14 L40 -8" stroke="#FF8FA8" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="32" r="7" fill="#fff"/>`;
  if(hat)g+=`<g transform="translate(-20 -54) rotate(-18)"><path d="M-22 0 L22 0 L17 -18 L-17 -18 Z" fill="#fff" stroke="#F2545B" stroke-width="2.5"/><rect x="-22" y="-6" width="44" height="6" fill="#F2545B"/></g>`;
  return g+'</g>';}
function nfFriend(kind,x,o,t){const {eyes='happy',mouth=0,jump=0,flap=0}=o;
  if(kind==='duck')return duckStand(x,NF_G-17-jump,{s:1.3,eyes,quack:mouth,flap});
  return frogAt(x,NF_G-12-jump,{puff:mouth,blink:(t%3)>2.85},1.35);}
const NF_HAND={duck:[-19,-24],frog:[17,-24],chick:[25,-30]};
const NF_TEAR={duck:[-6,-32],frog:[0,-22]};
const NF_NAME={duck:'Duckie',frog:'Froggy'};
// đồ phát khi xếp hàng (gốc = tay cầm)
function nfItem(k,t,i=0){switch(k){
  case 'icecream': return iceCream(0,0,1,0);
  case 'cookie': return `<circle r="6.5" fill="#D9A066"/><circle cx="-2" cy="-1.5" r="1.2" fill="#6B3F24"/><circle cx="2.4" cy="1.6" r="1.2" fill="#6B3F24"/><circle cx="1.5" cy="-3.2" r="1" fill="#6B3F24"/>`;
  case 'juice': return `<path d="M-5 -8 L5 -8 L4 6 L-4 6Z" fill="#FFB25B" stroke="#fff" stroke-width="1"/><rect x="-4.6" y="-8" width="9.2" height="3" fill="#fff" opacity=".6"/><path d="M1 -8 L4 -15" stroke="#F2545B" stroke-width="1.6" stroke-linecap="round"/><circle cx="0" cy="0" r="2.4" fill="#F2545B"/>`;
  case 'balloon': {const c=['#F2545B','#45B6F0','#FFCC33','#3FAE5A'][i%4]; return `<path d="M0 0 q-2 -6 0 -12" stroke="#7A7F8C" stroke-width=".8" fill="none"/><g transform="translate(0 -20) rotate(${Math.sin(t*2+i)*6})"><ellipse rx="7" ry="8.5" fill="${c}"/><ellipse cx="-2.2" cy="-3" rx="1.6" ry="2.6" fill="#fff" opacity=".5"/><path d="M-1.4 8.5 L1.4 8.5 L0 7Z" fill="${c}"/></g>`;}
  case 'sticker': return `<path d="M0 -8 L2.4 -2.6 L8 -2.4 L3.6 1.2 L5 7 L0 3.8 L-5 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.6Z" fill="#FFCC33" stroke="#fff" stroke-width="1.4"/><circle cx="-2" cy="-1" r=".9" fill="${C.eye}"/><circle cx="2" cy="-1" r=".9" fill="${C.eye}"/>`;
  case 'cupcake': return `<path d="M-6 0 L6 0 L4.5 8 L-4.5 8Z" fill="#45B6F0"/><path d="M-7 0 q0 -8 7 -8 q7 0 7 8Z" fill="#FF8FA8"/><circle cy="-9" r="2.2" fill="#F2545B"/><circle cx="-3" cy="-3" r=".8" fill="#fff"/><circle cx="2" cy="-4" r=".8" fill="#FFCC33"/>`;
  case 'cocoa': return `<path d="M-6 -6 h12 v9 q0 4 -4 4 h-4 q-4 0 -4 -4Z" fill="#E63946"/><path d="M6 -4 q5 0 5 4 q0 4 -5 4" fill="none" stroke="#E63946" stroke-width="2"/><ellipse cy="-6" rx="6" ry="1.8" fill="#7A4A2A"/><circle cx="-2" cy="-7" r="1.6" fill="#fff"/><circle cx="2" cy="-7.4" r="1.4" fill="#fff"/>`+[-3,2].map((d,k)=>`<path d="M${d} -10 q-2 -3 0 -6" stroke="#fff" stroke-width="1.2" fill="none" opacity="${0.4+0.4*Math.sin(t*4+k)}"/>`).join('');
  case 'popcorn': return `<path d="M-6 -4 L6 -4 L4.5 9 L-4.5 9Z" fill="#fff"/><path d="M-3.5 -4 L-2.6 9 M0 -4 V9 M3.5 -4 L2.6 9" stroke="#F2545B" stroke-width="1.8"/>`+[[-4,-5],[-1,-7],[2,-6],[5,-5],[-2,-9],[1.5,-10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#FFF3C4" stroke="#F4D58D" stroke-width=".6"/>`).join('');
 } return '';}
// đồ chơi chia sẻ (gốc = tâm)
function nfToy(k,t,moving){switch(k){
  case 'ball': return ballProp(0,0,7.5,moving?t*400:0);
  case 'car': return toyCar(0,5,0,0.85,'#F2545B');
  case 'teddy': return teddy(0,6,0.8);
  case 'drum': return `<rect x="-9" y="-6" width="18" height="12" rx="2" fill="#F2545B"/><ellipse cy="-6" rx="9" ry="3" fill="#FFF3C4" stroke="#FFCC33" stroke-width="1.5"/><path d="M-9 -1 L9 5 M-9 5 L9 -1" stroke="#FFCC33" stroke-width="1.2"/><path d="M-6 -16 L-2 -8 M6 -16 L2 -8" stroke="#A86A3D" stroke-width="1.6" stroke-linecap="round"/><circle cx="-6" cy="-16" r="1.6" fill="#F2545B"/><circle cx="6" cy="-16" r="1.6" fill="#F2545B"/>`;
  case 'bubbles': return `<rect x="-4" y="-6" width="8" height="12" rx="2" fill="#9B6CE0"/><rect x="-2" y="-9" width="4" height="3" fill="#FFCC33"/><path d="M5 -2 L9 -14" stroke="#FFCC33" stroke-width="1.2"/><circle cx="10" cy="-17" r="3.2" fill="none" stroke="#FFCC33" stroke-width="1.2"/>`;
  case 'crayons': return `<rect x="-10" y="-4" width="20" height="12" rx="1.5" fill="#FFCC33"/><rect x="-10" y="-1" width="20" height="3" fill="#3FAE5A"/>`+['#F2545B','#45B6F0','#9B6CE0','#FF8C2B'].map((c,i)=>`<rect x="${-8+i*4.4}" y="-11" width="3.4" height="9" rx="1" fill="${c}"/><path d="M${-8+i*4.4} -11 L${-6.3+i*4.4} -14 L${-4.6+i*4.4} -11Z" fill="${c}"/>`).join('');
 } return '';}
// dụng cụ Mẹ cầm (việc hằng ngày)
function nfTool(k,t){switch(k){
  case 'diaper': return `<path d="M-11 -6 Q0 9 11 -6 L9 3 Q0 11 -9 3Z" fill="#fff" stroke="#C9C3E8" stroke-width="1.2"/><circle cx="0" cy="3" r="1.8" fill="#7FC8F8"/>`;
  case 'brush': return `<g><rect x="-1.6" y="-14" width="3.2" height="18" rx="1.6" fill="#45B6F0"/><rect x="-2.6" y="-19" width="5.2" height="6" rx="1.4" fill="#fff" stroke="#AEB8C4"/><path d="M-2 -21 q2 -3 4 0" fill="#7FC8F8"/></g>`;
  case 'bath': return `<g><ellipse rx="6" ry="4.2" fill="#FFCC33"/><circle cx="4" cy="-4.4" r="3.2" fill="#FFCC33"/><path d="M7 -4.4 l3 1 l-3 1 Z" fill="${C.beak}"/><circle cx="4.6" cy="-5.2" r=".7" fill="${C.eye}"/></g>`;
  case 'shoes': return `<g transform="scale(.62)">${shoe(-8,0,-8,'#45B6F0')}${shoe(10,2,10,'#45B6F0')}</g>`;
  case 'wash': return `<rect x="-6" y="-4" width="12" height="8" rx="3.5" fill="#FF8FA8"/><circle cx="-6" cy="-7" r="2" fill="none" stroke="#7CC8F0"/><circle cx="4" cy="-9" r="2.6" fill="none" stroke="#7CC8F0"/>`;
  case 'veggies': return `<ellipse cy="4" rx="11" ry="3.4" fill="#fff" stroke="#E0D5C0"/><rect x="-1.4" y="-4" width="2.8" height="7" fill="#7CC24A"/><circle cx="-3.4" cy="-6" r="3.6" fill="#3FAE5A"/><circle cx="3" cy="-6.6" r="4" fill="#3FAE5A"/><circle cx="0" cy="-9.6" r="3.4" fill="#5CC46F"/>`;
 } return '';}
function nfStand(x,t,item,col){ // cột + mái + biển (sau người bán)
  const c2=col==='blue'?'#7CC8F0':'#FF8FA8';
  let s=`<rect x="${x-24}" y="${NF_G-104}" width="4" height="104" fill="#C98F5B"/><rect x="${x+20}" y="${NF_G-104}" width="4" height="104" fill="#C98F5B"/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${x-30+i*10} ${NF_G-114} h10 v10 q-5 6 -10 0 Z" fill="${i%2?'#fff':c2}"/>`;
  s+=`<rect x="${x-32}" y="${NF_G-118}" width="64" height="6" rx="3" fill="${col==='blue'?'#45B6F0':'#F2545B'}"/>`;
  s+=`<g transform="translate(${x} ${NF_G-136}) scale(2) rotate(${Math.sin(t*2)*6})">${nfItem(item,t,0)}</g>`;
  return s;}
function nfCounter(x,col){const c2=col==='blue'?'#7CC8F0':'#FF8FA8', c3=col==='blue'?'#DDF4FF':'#FFD6E0';
  let s=`<rect x="${x-26}" y="${NF_G-38}" width="52" height="38" rx="4" fill="#fff" stroke="${c2}" stroke-width="2"/>`;
  for(let i=0;i<5;i++)s+=`<rect x="${x-22+i*10}" y="${NF_G-34}" width="5" height="30" fill="${c3}"/>`;
  return s+`<rect x="${x-28}" y="${NF_G-42}" width="56" height="6" rx="3" fill="${col==='blue'?'#45B6F0':'#F2545B'}"/>`;}
function nfPop(n,x,y,t,t0,t1){if(t<t0||t>t1)return '';return `<g transform="translate(${x} ${y}) scale(${popScale(t,t0)})"><circle r="9" fill="#fff" stroke="#FFCC33" stroke-width="2.5"/><text text-anchor="middle" dominant-baseline="central" y="1" font-family="'Baloo 2'" font-weight="800" font-size="13" fill="#F2545B">${n}</text></g>`;}
function nfAt(x,y,t,t0,inner,sc=1.2){if(t<t0)return '';return `<g transform="translate(${x} ${y}) scale(${popScale(t,t0)*sc}) rotate(${Math.sin(t*4)*8})">${inner}</g>`;}

/* ---------------- 1) XẾP HÀNG "Me First!" ---------------- */
function nfTimes(cfg,B){const A=B.at,L=cfg.vlen?cfg.vlen[3]:5.2;
  return {L,tA:A[3]+(cfg.vlen?0.52*L:2.4),tB:A[3]+(cfg.vlen?0.67*L:3.4),tC:A[3]+(cfg.vlen?0.86*L:4.4),sw:cfg.vlen?0.45*L:2.0,
    t1:A[3]+(cfg.vlen?0.35*L:1.3),walk:cfg.vlen?0.35*L:1.2,tDone:A[3]+(cfg.vlen?0.5*L:1.7)};}
function nfQueue(cfg,B,t){
  const A=B.at,on=i=>lineOn(B,t,i),ch=on(2)||on(4),bt=ch?nfBeat(t):0, ST=26, SL=[62,92,120];
  let w=storyScene(cfg.scene,t,false);
  const TT=nfTimes(cfg,B), swap=prog(t,A[3]+0.05,A[3]+0.05+TT.sw), tA=TT.tA,tB=TT.tB,tC=TT.tC;
  let cx=SL[0], ax=SL[1], bx=SL[2], cyOff=0;
  if(t<0.8)ax=SL[1]+7*Math.sin(t*14)*(1-t/0.8);
  if(on(1)||on(2))cx=SL[0]-6;
  if(t>=A[3]){cx=lerp(SL[0],SL[2],eIO(swap)); cyOff=-12*Math.sin(Math.PI*swap);
    ax=lerp(SL[1],SL[0],eIO(prog(t,A[3]+0.4*TT.sw,A[3]+0.9*TT.sw))); bx=lerp(SL[2],SL[1],eIO(prog(t,A[3]+0.55*TT.sw,A[3]+1.05*TT.sw)));}
  const walking=t>=A[3]&&swap>0&&swap<1, step=walking?Math.abs(Math.sin(t*14))*4:0;
  let ce='wow', cm=mouthFor(B,t,'chick'), cj=0, cwl=0, cwr=0, rot=0;
  if(t<A[1]-0.05){cj=6*Math.abs(Math.sin(t*Math.PI*3)); cwl=-60+30*Math.sin(t*12); cwr=60-30*Math.sin(t*12); rot=Math.sin(t*10)*5; cm=Math.max(cm,0.4);}
  if(on(1))ce='open'; if(on(2))ce='shock'; if(t>=A[3])ce='happy';
  if(ch)cm=nfAll(t);
  if(on(4)){cj=8*bt; cwl=-90*bt; cwr=90*bt; rot=Math.sin(t*Math.PI*2.2)*8;}
  if(t>tC&&!on(4))cwr=-40;
  const fe=t<A[2]?'sad':'happy', fm=ch?nfAll(t):0, aj=ch?8*bt:0, bj=ch?8*nfBeat(t+0.12):0;
  const handing=[tA,tB,tC].some(x=>t>x-0.3&&t<x+0.3), col=cfg.giver==='owl'?'blue':'pink';
  w+=nfStand(ST,t,cfg.kind,col);
  if(cfg.giver==='owl')w+=owl(ST,NF_G-60-(ch?5*bt:0),1.1,{talk:ch?nfAll(t):0,blink:(t%3.4)>3.25});
  else w+=nfMom(ST,NF_G-64,.42,{eyes:on(1)?'open':'happy',wr:handing?-70:(ch?-50*bt:0),wl:ch?50*bt:0,jump:ch?6*bt:0},true);
  w+=nfCounter(ST,col);
  const chickG=`<g transform="translate(0 ${cyOff-step*0.5})">${selChick(cx,NF_G-25,.36,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:cm},t)}</g>`;
  if(t>=A[3])w+=chickG;
  w+=nfFriend(cfg.a,ax,{eyes:fe,mouth:fm,jump:aj,flap:ch?bt:0},t)+nfFriend(cfg.b,bx,{eyes:fe,mouth:fm,jump:bj,flap:ch?bt:0},t);
  if(t<A[3])w+=chickG;
  if(t<A[2]){const [tx,ty]=NF_TEAR[cfg.a]; w+=fxTears(ax+tx,NF_G+ty,t); if(on(1)){const [ux,uy]=NF_TEAR[cfg.b]; w+=fxTears(bx+ux,NF_G+uy,t);}}
  if(t<A[1]-0.05)[0,1,2].forEach(k=>{w+=`<path d="M${cx-30-k*4} ${NF_G-40+k*9} h-${10+((t*40+k*6)%8)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`;});
  if(on(1)||on(2))SL.forEach(x=>{w+=`<rect x="${x-12}" y="${NF_G+2}" width="24" height="3" rx="1.5" fill="#fff" opacity=".8"/>`;});
  const H=NF_HAND, it=(i)=>nfItem(cfg.kind,t,i);
  w+=nfAt(ax+H[cfg.a][0],NF_G+H[cfg.a][1]-aj,t,tA,it(1))+nfAt(bx+H[cfg.b][0],NF_G+H[cfg.b][1]-bj,t,tB,it(2))+nfAt(cx+H.chick[0],NF_G+H.chick[1]-cj,t,tC,it(3));
  w+=nfPop(1,SL[0],NF_G-66,t,tA,A[4]-0.1)+nfPop(2,SL[1],NF_G-60,t,tB,A[4]-0.1)+nfPop(3,SL[2],NF_G-72,t,tC,A[4]-0.1);
  if(on(4))w+=partyNotes(100,NF_G-80,t)+fxHearts(SL[1],NF_G-60,t,A[4]+0.3);
  return w;}

/* ---------------- 2) CHIA SẺ "Mine!" ---------------- */
function nfShare(cfg,B,t){
  const A=B.at,on=i=>lineOn(B,t,i),ch=on(2)||on(4),bt=ch?nfBeat(t):0, CX=54, FX=118, k=cfg.kind;
  let w=storyScene(cfg.scene,t,false);
  let ce='mad', cm=mouthFor(B,t,'chick'), cj=0, cwl=0, cwr=0, rot=0;
  if(t<A[1]-0.05){rot=Math.sin(t*6)*7; cm=Math.max(cm,0.35);}
  if(on(1))ce='open'; if(on(2))ce='shock'; if(t>=A[3])ce='happy';
  if(ch)cm=nfAll(t);
  if(on(4)){cj=8*bt; cwl=-80*bt; cwr=80*bt;}
  const fe=t<A[3]?'sad':'happy'; let fj=ch?8*nfBeat(t+0.15):0, fx=FX;
  if(on(1))fx=FX-6*Math.abs(Math.sin(t*3));
  // vị trí đồ chơi: Gà Con giữ → chuyền sang bạn → (câu 4) chuyền qua lại
  const PC=[CX+13,NF_G-11], PF=[FX-(cfg.a==='duck'?20:18),NF_G-26];
  let p=PC, mv=false, arc=0;
  const t1=nfTimes(cfg,B).t1,t2=t1+0.7;
  if(t>=t1&&t<t2){const u=eIO(prog(t,t1,t2)); p=[lerp(PC[0],PF[0],u),lerp(PC[1],PF[1],u)]; arc=Math.sin(Math.PI*u)*22; mv=true;}
  else if(t>=t2&&t<A[4])p=PF;
  else if(t>=A[4]){const u=((t-A[4])%2.4)/2.4; if(u<.35)p=PF; else if(u<.5){const v=eIO((u-.35)/.15);p=[lerp(PF[0],PC[0],v),lerp(PF[1],PC[1],v)];arc=Math.sin(Math.PI*v)*20;mv=true;} else if(u<.85)p=PC; else {const v=eIO((u-.85)/.15);p=[lerp(PC[0],PF[0],v),lerp(PC[1],PF[1],v)];arc=Math.sin(Math.PI*v)*20;mv=true;}}
  const atChick=p===PC;
  const hold=atChick?cj:(p===PF?fj:0);
  if(t<A[1]-0.05&&atChick){cwl=40;cwr=-40;}
  w+=selChick(CX,NF_G-25,.36,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:cm},t);
  w+=nfFriend(cfg.a,fx,{eyes:fe,mouth:ch?nfAll(t):0,jump:fj,flap:on(1)?Math.abs(Math.sin(t*8)):(ch?bt:0)},t);
  w+=`<g transform="translate(${p[0]} ${p[1]-arc-hold}) scale(1.45)">${nfToy(k,t,mv)}</g>`;
  if(k==='bubbles'&&t>=t2)for(let i=0;i<7;i++){const ph=((t*0.6+i/7)%1);w+=`<circle cx="${p[0]+12+Math.sin(i*2+t*2)*16}" cy="${p[1]-20-ph*60}" r="${2+ph*3}" fill="none" stroke="#7CC8F0" stroke-width="1" opacity="${1-ph}"/>`;}
  if(k==='drum'&&t>=t2)w+=partyNotes(p[0],p[1]-20,t);
  if(k==='crayons'&&t>=t2){const d=clamp((t-t2)/3);w+=`<g transform="translate(86 ${NF_G-8})"><rect x="-16" y="-6" width="32" height="12" rx="1" fill="#fff" stroke="#E0D5C0"/>`+['#F2545B','#45B6F0','#FFCC33'].map((c,i)=>`<path d="M-12 ${3-i*3} Q0 ${-5-i*3} 12 ${3-i*3}" stroke="${c}" stroke-width="1.6" fill="none" stroke-dasharray="30" stroke-dashoffset="${30*(1-clamp(d*3-i))}"/>`).join('')+'</g>';}
  if(t<A[3]){const [tx,ty]=NF_TEAR[cfg.a]; w+=fxTears(fx+tx,NF_G+ty,t);}
  if(on(4))w+=fxHearts(86,NF_G-60,t,A[4]+0.2);
  return w;}

/* ---------------- 3) VIỆC HẰNG NGÀY "No!" ---------------- */
function nfRoutine(cfg,B,t){
  const A=B.at,on=i=>lineOn(B,t,i),ch=on(2)||on(4),bt=ch?nfBeat(t):0, k=cfg.kind, MX=k==='bath'?124:114;
  let w=storyScene(cfg.scene,t,false);
  const TT=nfTimes(cfg,B), tDone=TT.tDone, done=t>=tDone, walk=eIO(prog(t,A[3],A[3]+TT.walk));
  let cx=50, cy=NF_G-25, cs=.36, ce='mad', cm=mouthFor(B,t,'chick'), cj=0, cwl=0, cwr=0, rot=0;
  if(t<A[1]-0.05){cx=50+Math.sin(t*4)*14; cj=5*Math.abs(Math.sin(t*8)); cwl=-50*Math.abs(Math.sin(t*8)); cwr=50*Math.abs(Math.sin(t*8)); cm=Math.max(cm,0.35);}
  if(on(1)){rot=Math.sin(t*12)*8;}
  if(on(2))ce='wow'; if(t>=A[3])ce='happy';
  const TX=k==='bath'?70:64;
  if(t>=A[3])cx=lerp(50,TX,walk);
  if(ch)cm=nfAll(t);
  if(on(4)){cj=8*bt; cwl=-80*bt; cwr=80*bt; rot=Math.sin(t*Math.PI*2.2)*6;}
  const me=on(1)?'open':'happy', mj=ch?6*nfBeat(t+0.2):0, handT=!done&&k!=='cleanup'&&k!=='bath';
  // đồ trên sàn / phía sau
  if(k==='bath')w+=propDraw('bathtub',t,done,A,on,{x:70,y:270});
  if(k==='cleanup'){const pk=clamp((t-A[3]-0.3)/(0.6*TT.L)); w+=toyBox(98,NF_G+12); if(pk<1)w+=`<g opacity="${1-pk}">${propDraw('mess',t,false,A,on,{x:72,y:266})}</g>`; if(pk>0.3)w+=teddy(92,NF_G-8,.8)+`<g transform="translate(104 ${NF_G-4})">${ballProp(0,0,5,0)}</g>`;}
  w+=nfMom(MX,NF_G-29,.42,{eyes:me,jump:mj,wl:handT?40:(ch?50*nfBeat(t+0.2):0),wr:ch?-50*nfBeat(t+0.2):0},false);
  if(handT)w+=`<g transform="translate(${MX-30} ${NF_G-44-mj+Math.sin(t*3)*2}) scale(1.3)">${nfTool(k,t)}</g>`;
  if(k==='bath'&&t>=tDone-0.8){const u=prog(t,tDone-0.8,tDone-0.15); cx=70; cy=lerp(NF_G-25,NF_G-24,u)-Math.sin(Math.PI*u)*24; if(u>=1)cy=NF_G-18;}
  if(k==='bath'&&!done&&t<tDone-0.8)w+=`<g transform="translate(${MX-30} ${NF_G-44}) scale(1.3)">${nfTool(k,t)}</g>`;
  w+=selChick(cx,cy,cs,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:cm},t);
  const G=(inner)=>`<g transform="translate(${cx} ${cy-cj}) scale(${cs})">${inner}</g>`;
  // bẩn trước khi làm
  if((k==='bath'||k==='wash')&&!done)w+=G(`<circle cx="-30" cy="30" r="9" fill="#8B5A2B" opacity=".75"/><circle cx="24" cy="-34" r="7" fill="#8B5A2B" opacity=".75"/><circle cx="34" cy="26" r="6" fill="#8B5A2B" opacity=".75"/>`+(k==='wash'?`<circle cx="-64" cy="22" r="8" fill="#8B5A2B" opacity=".8"/><circle cx="64" cy="22" r="8" fill="#8B5A2B" opacity=".8"/>`:''));
  // kết quả
  if(done){
    if(k==='diaper')w+=G(`<path d="M-40 40 Q0 78 40 40 L36 62 Q0 82 -36 62Z" fill="#fff" stroke="#C9C3E8" stroke-width="3"/><circle cx="0" cy="58" r="5" fill="#7FC8F8"/>`);
    if(k==='shoes')w+=shoe(cx-8,NF_G+1,-6,'#45B6F0')+shoe(cx+9,NF_G+1,6,'#45B6F0');
    if(k==='brush'){if(on(3)||t<A[4]+0.6)w+=`<g transform="translate(${cx+9+Math.sin(t*16)*3} ${cy+4-cj}) rotate(-70)">${nfTool('brush',t)}</g>`; w+=fxSparkle(cx,cy+2-cj,t,tDone+0.9,26);}
    if(k==='wash'&&t<tDone+1.8)for(let i=0;i<8;i++){const ph=((t*0.8+i/8)%1);w+=`<circle cx="${cx+(i%2?22:-22)+Math.sin(i+t*3)*5}" cy="${cy+4-ph*30}" r="${2+ph*2.5}" fill="#fff" stroke="#7CC8F0" stroke-width=".8" opacity="${1-ph}"/>`;}
    if(k==='veggies'){const bite=clamp((t-tDone)/2); w+=`<g transform="translate(${cx+14} ${cy-cj+2}) scale(${1-0.6*bite})">${nfTool('veggies',t).replace(/<ellipse[^>]*\/>/,'')}</g>`;}
    if(k==='bath')for(let i=0;i<6;i++){const ph=((t*0.7+i/6)%1);w+=`<circle cx="${50+i*8+Math.sin(t*2+i)*4}" cy="${NF_G-30-ph*40}" r="${2+ph*3}" fill="none" stroke="#7CC8F0" stroke-width="1" opacity="${1-ph}"/>`;}
    if(k==='bath')w+=`<g transform="translate(70 ${NF_G+11})"><path d="M-30 -18 L30 -18 Q30 4 0 4 Q-30 4 -30 -18 Z" fill="#fff" stroke="#AEB8C4" stroke-width="2"/></g>`+[0,1,2,3,4,5,6].map(i=>`<circle cx="${70-24+i*8}" cy="${NF_G-9-Math.abs(Math.sin(t*2+i))*3}" r="${4+(i%3)}" fill="#fff" stroke="#BFE7FA"/>`).join('');
    if(t>tDone&&t<tDone+0.9)w+=fxSparkle(cx,cy-cj,t,tDone,34);
  }
  if(on(4))w+=fxHearts(cx+18,NF_G-60,t,A[4]+0.2);
  return w;}

function nfEpisode(cfg){
  EP.TIMING='v2'; EP.NOOUTRO=true; EP.LANGV='en';
  let B;
  EP.init=function(){
    const spk=['chick','narr','all','narr','all'];
    B=setupEpisode(cfg.lines.map(([tag,text],i)=>[tag,text,spk[i]]),{ep:cfg.cover});
    if(cfg.vlen){ // độ dài câu theo GIỌNG THẬT (giọng đọc nhanh): câu i = giọng + đệm, có mức tối thiểu cho hoạt cảnh
      const pad=[0.45,0.45,0.55,0.45,0.7], mn=[2.4,2.2,1.9,cfg.plot==='queue'?4.4:(cfg.plot==='share'?3.8:3.6),3.0];
      let t0=0.25; B.caps.forEach((c,i)=>{const d=Math.max(mn[i],cfg.vlen[i]+pad[i]); c[0]=+t0.toFixed(2); c[1]=+(t0+d).toFixed(2); B.at[i]=c[0]; t0+=d+0.3;}); B.endAt=+t0.toFixed(2);}
    EP.END=999; EP.MAIN=+(B.endAt+(cfg.vlen?0.2:0.5)).toFixed(2);
    const A=B.at, TT=nfTimes(cfg,B);
    EP.SHOTS=cfg.plot==='queue'?shotsAt(B,[[-1,1.4,64,222,1.45,64,222],[1,1.4,104,230,1.45,106,230],[2,1.2,80,230,1.22,80,230],[3,1.22,80,230,1.2,80,230],[4,1.2,80,230,1.24,80,230]])
      :shotsAt(B,[[-1,1.38,cfg.plot==='share'?84:80,226,1.42,cfg.plot==='share'?84:80,226],[1,1.36,96,228,1.4,98,228],[2,1.2,84,230,1.22,84,230],[3,1.22,84,230,1.2,84,230],[4,1.2,84,230,1.24,84,230]]);
    const S=[[0,'whoosh',.45],[0.15,'boing',.35],[A[1],'thud',.3],...NF_MEL(A[2]),...NF_MEL(A[4]),...NF_MEL(A[4]+(B.caps[4][1]-A[4])/2),[A[4],'applause',1]];
    if(cfg.plot==='queue')S.push([A[3]+0.2,'whoosh',.3],[TT.tA,'pop',.5],[TT.tB,'pop',.5],[TT.tC,'pop',.5]);
    if(cfg.plot==='share'){S.push([TT.t1,'whoosh',.35],[TT.t1+0.7,'pop',.45]); if(cfg.kind==='drum')S.push([TT.t1+1.0,'boom',.4],[TT.t1+1.5,'boom',.4]); if(cfg.kind==='bubbles')S.push([TT.t1+0.9,'bubbles',.5]); if(cfg.kind==='car')S.push([TT.t1,'step',.3]);}
    if(cfg.plot==='routine'){const D=TT.tDone; S.push([D,'pop',.5],[D+0.05,'ting2093',.3]); if(cfg.kind==='bath')S.push([D-0.2,'splash',.6],[D+0.2,'bubbles',.5]); if(cfg.kind==='wash')S.push([D+0.1,'bubbles',.5],[D+0.9,'drip',.4]); if(cfg.kind==='veggies')S.push([D+0.3,'munch',.6],[D+0.9,'munch',.5]); if(cfg.kind==='cleanup')S.push([A[3]+0.6,'thud',.3],[A[3]+1.2,'thud',.3],[A[3]+1.8,'thud',.3]);}
    if(['kitchen','bathroom','playroom','home','store'].includes(cfg.scene))S.push([0,'noambience',0]);
    EP.SFX=S;
  };
  EP.main=function(t){
    const A=B.at;
    let w=cfg.plot==='queue'?nfQueue(cfg,B,t):cfg.plot==='share'?nfShare(cfg,B,t):nfRoutine(cfg,B,t);
    if(['meadow','playground','snow','daycare'].includes(cfg.scene))w+=wind(t);
    let s=`<g transform="${cam(t)}">${w}</g>`;
    s+=bigWord(cfg.cover,t,-0.4,A[1]-0.1,118,'#F2545B',36);
    s+=bigWord(cfg.chantWord,t,A[2]+0.05,A[3]-0.1,118,'#3FAE5A',30);
    s+=bigWord(cfg.chantWord,t,A[4]+0.05,99,118,'#9B6CE0',30);
    return s+confetti(t,A[4],4);
  };
}

const NFCFG={"code": "NF04", "plot": "queue", "kind": "balloon", "scene": "daycare", "a": "frog", "b": "duck", "giver": "owl", "cover": "ME FIRST!", "chantWord": "WAIT YOUR TURN!", "lines": [["excited", "Me first! Me first! Red balloon!"], ["surprised", "Uh-oh! Froggy and Duckie were waiting in line!"], ["playfully", "Wait, wait, wait your turn!"], ["cheerfully", "Little Chick goes to the back. Froggy, Duckie, then Little Chick!"], ["joyful", "Wait, wait, wait your turn! Wait, wait, wait your turn!"]], "vlen": [2.59, 2.64, 1.41, 3.63, 2.17]};
nfEpisode(NFCFG);
