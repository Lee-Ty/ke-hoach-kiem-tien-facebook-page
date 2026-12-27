// Vẽ ảnh bảng chữ kiểu "Name a famous...". Chạy từ thư mục lich: node ../cong-cu/ve-bang-chu.js (cần Playwright và mạng để lấy font)
const {chromium}=require('playwright');
// [chữ, cỡ chữ]; dòng cuối là câu chốt
const S={
'anh-ke-ten-01':[['Name a famous',118],['DOCTOR',250],['not named',118],['Dr. Seuss or Dr. Phil',112],['Hmm?',200]],
'anh-ke-ten-02':[['Name a famous',118],['JOHNNY',250],['not named',118],['Cash or Carson',146],['Well?',200]],
'anh-ke-ten-03':[['Name a famous',118],['CAPTAIN',240],['not named',118],['Kirk or Kangaroo',128],['Go!',200]],
'anh-ke-ten-04':[['Name a',118],['TV DOG',260],['not named',118],['Lassie or Scooby-Doo',102],['Hmm?',200]],
'anh-ke-ten-05':[['Name a famous',118],['MISS',290],['not named',118],['Piggy or America',130],['Anyone?',190]],
'anh-bang-ke-01':[['Name a',118],['TOWN',290],['in your state that',112],['outsiders say wrong',110],['Every time.',160]],
'anh-bang-ke-02':[['Name someone',118],['FAMOUS',250],['from your state.',118],['No politicians.',146],['Who?',200]],
'anh-bang-ke-03':[['Name a',118],['RESTAURANT',168],['people only know',118],['in your state.',130],['Hungry?',190]],
'anh-bang-ke-04':[['Name one thing',118],['YOUR STATE',184],['does better',130],['than Texas.',150],['Careful.',180]]};
const SKY=['#8EC5E8,#E9F3F7','#F2A65A,#FCE3B4','#7FB8A8,#E6F1E2','#3E4A7A,#E79A8B','#E58C7A,#FBE6C2'];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});let i=0;
for(const f in S){const two=f.includes('bang-ke');
 await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=block"><style>*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;overflow:hidden;background:linear-gradient(${SKY[i++%5]});font-family:Oswald,Inter,sans-serif;font-weight:600}
 .post{position:absolute;top:1100px;width:46px;height:300px;background:#5b6168}.b{position:absolute;left:34px;top:54px;width:1012px;height:1150px;transform:rotate(${i%2?-1.6:1.4}deg);border-radius:30px;border:24px solid ${two?'#00694E':'#A92A24'};background:#FBF8EC;box-shadow:0 26px 40px #0005;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;padding:10px 0;color:#16130f}
 .b div{line-height:1.06;white-space:nowrap}.b div:nth-child(2){color:${two?'#00694E':'#A92A24'}}</style><i class="post" style="left:230px"></i><i class="post" style="left:800px"></i><div class="b">${S[f].map(([t,s])=>`<div style="font-size:${s}px">${t}</div>`).join('')}</div>`,{waitUntil:'load',timeout:15000});
 await p.evaluate(()=>document.fonts.ready);
 const r=await p.evaluate(()=>[document.fonts.check('600 40px Oswald')&&[...document.fonts].some(f=>f.status==='loaded'),Math.max(...[...document.querySelectorAll('.b div')].map(e=>e.offsetWidth)),document.querySelector('.b').scrollHeight]);
 console.log(f,r.join());await p.screenshot({path:f+'.png'})}
await b.close()})()
