// Vẽ ảnh bảng chữ kiểu "Name a famous...". Chạy từ thư mục lich: node ../cong-cu/ve-bang-chu.js (cần Playwright và mạng để lấy font)
const {chromium}=require('playwright');
// [chữ, cỡ chữ]; dòng cuối là câu chốt
const S={
'anh-ke-ten-01':[['Name a famous',118],['DOCTOR',250],['not named',118],['Dr. Seuss or Dr. Phil',112],['Hmm?',200]],
'anh-ke-ten-02':[['Name a famous',118],['JOHNNY',250],['not named',118],['Cash or Carson',146],['Well?',200]],
'anh-ke-ten-03':[['Name a famous',118],['CAPTAIN',240],['not named',118],['Kirk or Kangaroo',128],['Go!',200]],
'anh-ke-ten-04':[['Name a',118],['TV DOG',260],['not named',118],['Lassie or Scooby-Doo',102],['Hmm?',200]],
'anh-ke-ten-05':[['Name a famous',118],['MISS',290],['not named',118],['Piggy or America',130],['Anyone?',190]],
'anh-ke-ten-06':[['Name a famous',118],['BOB',300],['not named',118],['Hope or Dylan',150],['Hmm?',200]],
'anh-ke-ten-07':[['Name a famous',118],['JACK',300],['not named',118],['Benny or Nicholson',118],['Well?',200]],
'anh-ke-ten-08':[['Name a famous',118],['KING',300],['not named',118],['Elvis or Kong',150],['Go!',200]],
'anh-ke-ten-09':[['Name a famous',118],['COWBOY',240],['not named',118],['John Wayne',160],['Anyone?',190]],
'anh-ke-ten-10':[['Name a famous',118],['BARBARA',220],['not named',118],['Streisand or Walters',112],['Hmm?',200]],
'anh-ke-ten-11':[['Name a',118],['TV DAD',260],['not named',118],['Archie or Ward',150],['Well?',200]],
'anh-ke-ten-12':[['Name a famous',118],['FATHER',260],['not named',118],['Time or Christmas',122],['Hmm?',200]],
'anh-ke-ten-13':[['Name a famous',118],['BABY',300],['not named',118],['New Year or Ruth',126],['Well?',200]],
'anh-bang-ke-12':[['Name one thing',118],['YOUR STATE',184],['got right',130],['in 2026.',170],['Brag.',180]],
'anh-bang-ke-13':[['Name a',118],['TOWN',290],['you want to visit',116],['in 2027.',170],['Pack light.',160]],
'anh-bang-ke-14':[['Name the best',118],['DINER',290],['in your state.',130],['Say the town.',134],['Hungry?',190]],
'anh-bang-ke-11':[['Name one thing',118],['YOUR STATE',184],['should leave',130],['in 2026.',170],['Go ahead.',170]],
'anh-bang-ke-05':[['Name a',118],['ROAD',300],['in your state',130],['everybody avoids.',124],['Honk.',190]],
'anh-bang-ke-06':[['Name one',118],['FOOD',300],['your state does better',94],['than anywhere else.',104],['Prove it.',180]],
'anh-bang-ke-07':[['Name a',118],['STORE',270],['people only have',118],['in your state.',130],['Miss it?',190]],
'anh-bang-ke-08':[['Name the worst',118],['MONTH',260],['to live in',124],['your state.',140],['Why?',200]],
'anh-bang-ke-09':[['Name a',118],['SMALL TOWN',176],['in your state',124],['worth the drive.',130],['One only.',180]],
'anh-bang-ke-10':[['Name a',118],['SMELL',270],['that means you',118],['are home.',150],['And the state?',150]],
'anh-bang-ke-01':[['Name a',118],['TOWN',290],['in your state that',112],['outsiders say wrong',110],['Every time.',160]],
'anh-bang-ke-02':[['Name someone',118],['FAMOUS',250],['from your state.',118],['No politicians.',146],['Who?',200]],
'anh-bang-ke-03':[['Name a',118],['RESTAURANT',168],['people only know',118],['in your state.',130],['Hungry?',190]],
'anh-bang-ke-04':[['Name one thing',118],['YOUR STATE',184],['does better',130],['than Texas.',150],['Careful.',180]]};
const LOC=process.argv[2]?new RegExp(process.argv[2]):/./; // chỉ vẽ ảnh có tên khớp
const SKY=['#8EC5E8,#E9F3F7','#F2A65A,#FCE3B4','#7FB8A8,#E6F1E2','#3E4A7A,#E79A8B','#E58C7A,#FBE6C2'];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});let i=0;
for(const f in S){if(!LOC.test(f)){i++;continue}const two=f.includes('bang-ke');
 await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=block"><style>*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;overflow:hidden;background:linear-gradient(${SKY[i++%5]});font-family:Oswald,Inter,sans-serif;font-weight:600}
 .post{position:absolute;top:1100px;width:46px;height:300px;background:#5b6168}.b{position:absolute;left:34px;top:54px;width:1012px;height:1150px;transform:rotate(${i%2?-1.6:1.4}deg);border-radius:30px;border:24px solid ${two?'#00694E':'#A92A24'};background:#FBF8EC;box-shadow:0 26px 40px #0005;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;padding:10px 0;color:#16130f}
 .b div{line-height:1.06;white-space:nowrap}.b div:nth-child(2){color:${two?'#00694E':'#A92A24'}}</style><i class="post" style="left:230px"></i><i class="post" style="left:800px"></i><div class="b">${S[f].map(([t,s])=>`<div style="font-size:${s}px">${t}</div>`).join('')}</div>`,{waitUntil:'load',timeout:15000});
 await p.evaluate(()=>document.fonts.ready);
 const r=await p.evaluate(()=>[document.fonts.check('600 40px Oswald')&&[...document.fonts].some(f=>f.status==='loaded'),Math.max(...[...document.querySelectorAll('.b div')].map(e=>e.offsetWidth)),document.querySelector('.b').scrollHeight]);
 console.log(f,r.join());await p.screenshot({path:f+'.png'})}
await b.close()})()
