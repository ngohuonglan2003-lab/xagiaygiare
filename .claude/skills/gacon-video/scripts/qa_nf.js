// QA khuôn NF: 5 khung/tập (0s, giữa câu1, giữa câu2, câu3+2.8s, giữa câu4) + viền vùng an toàn. node qa_nf.js out.png a.html b.html ...
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const [,,out,...fs]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280},deviceScaleFactor:.25});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));const rows=[];
 for(const f of fs){await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);
  const ts=await p.evaluate(()=>{const c=EP.B.caps;return [0,(c[1][0]+c[1][1])/2,(c[2][0]+c[2][1])/2,c[3][0]+2.8,(c[4][0]+c[4][1])/2];});const r=[];
  for(const [i,t] of ts.entries()){await p.evaluate(t=>{renderAt(t,'en');let o=document.getElementById('qaov');if(!o){o=document.createElement('div');o.id='qaov';o.style.cssText='position:absolute;left:0;top:220px;width:625px;height:730px;border:4px solid red;box-sizing:border-box;z-index:99;pointer-events:none';document.getElementById('stage').appendChild(o);}},t);
   const fn=`/tmp/qn_${rows.length}_${i}.png`;await p.screenshot({path:fn});r.push(fn);}
  rows.push(r);}
 const rf=rows.map((r,j)=>{const o=`/tmp/qnr_${j}.png`;execSync(`ffmpeg -loglevel error -y ${r.map(x=>'-i '+x).join(' ')} -filter_complex hstack=inputs=${r.length} ${o}`);return o;});
 execSync(`ffmpeg -loglevel error -y ${rf.map(x=>'-i '+x).join(' ')} -filter_complex ${rf.length>1?'vstack=inputs='+rf.length:'null'} ${out}`);
 console.log(errs.length?errs:'ok');await b.close();})();
