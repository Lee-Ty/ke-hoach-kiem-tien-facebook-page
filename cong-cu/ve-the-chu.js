// Vẽ thẻ chữ trên nền màu. Chạy từ thư mục lich: node ../cong-cu/ve-the-chu.js (cần Playwright và mạng để lấy font)
// *chữ* là phần tô vàng, | là xuống dòng, dòng cuối là câu phụ
const {chromium}=require('playwright');
const T={
'anh-the-01':"Name a band|with an *ANIMAL*|in its name.|Not the Eagles. Not the Beatles.",
'anh-the-02':"Quote a|*MOVIE LINE*.|Don't name|the movie.|Let's see who gets it.",
'anh-the-03':"What's in your|*KITCHEN DRAWER*|that nobody under 40|could name?",
'anh-the-04':"Name a *CAR*|that's also|a *PLACE*.|You can't say Malibu.",
'anh-the-05':"Name a song|with a *WOMAN'S*|*NAME* in it.|You can't say Billie Jean.",
'anh-the-06':"Describe a|'70s movie|*BADLY*.|Let someone else guess it.",
'anh-the-07':"Growing up,|how many kids|shared *ONE*|*BEDROOM*?",
'anh-the-08':"Name a|famous *DUO*.|You can't say|Sonny and Cher.",
'anh-the-09':"Name a|*TV CHARACTER*|but not the show.|Let someone else guess it.",
'anh-the-10':"What did your|*GRANDMA*|call the couch?",
'anh-the-11':"Name a *CANDY*|that's also|something else.|You can't say Milky Way.",
'anh-the-12':"Give us|a *YEAR*.|Someone else replies|with a song from it.",
'anh-the-13':"If Elvis was|the King of Rock,|who was|the *QUEEN*?",
'anh-the-14':"Name a song|with a *NUMBER*|in it.|You can't say 867-5309.",
'anh-the-15':"Name a *BAND*|that's also|a *FOOD*.|You can't say Bread.",
'anh-the-16':"Say a TV|*CATCHPHRASE*.|Don't name|the show.|Let someone else guess it.",
'anh-the-17':"What was your|*FIRST CAR*?|Let others guess|how old you are.",
'anh-the-18':"Name a movie|with a *COLOR*|in the title.|You can't say The Color Purple.",
'anh-the-19':"What did *GAS*|cost when you got|your license?",
'anh-the-20':"Be honest.|Did you ever|make it to|*MIDNIGHT*|as a kid?",
'anh-the-21':"Midnight on TV.|*GUY LOMBARDO*|or|*DICK CLARK*?",
'anh-the-22':"What did your|family always *EAT*|on New Year's|Day?",
'anh-the-23':"New year, but you|get to replay|an *OLD ONE*.|Which year?",
'anh-bang-the-11':"What does your|state *DROP*|at midnight on|New Year's Eve?",
'anh-bang-the-12':"What do people|eat for *GOOD LUCK*|in your state on|New Year's Day?",
'anh-bang-the-13':"Say *HAPPY*|*NEW YEAR*|the way people say it|where you live.",
'anh-the-24':"Goodbye, *2026*.|Describe the year|in *ONE WORD*.",
'anh-the-25':"*HAPPY*|*NEW YEAR!*|Say hello and the|year you were born.",
'anh-the-26':"New Year's morning.|*COFFEE*|or back to *BED*?",
'anh-the-27':"Name a *TV SHOW*.|The next person|names an *ACTOR*|who was in it.",
'anh-the-28':"Who was the first|person you *CALLED*|on New Year's Day?",
'anh-the-29':"Saturday morning|in the '70s.|*CARTOONS*|or *CHORES*?",
'anh-the-30':"Name a *MOVIE*.|The next person|quotes a *LINE*|from it.",
'anh-the-31':"What did you|*GIVE UP*|for New Year's?|Did it last a week?",
'anh-the-32':"Sunday in|the '70s.|What was for|*DINNER*?",
'anh-the-33':"School starts again|tomorrow. Which|*CLASS* did you|dread most?",
'anh-bang-the-14':"What *STATE*|are you in, and are|you still *AWAKE*?",
'anh-bang-the-15':"Almost midnight.|*KISS, TOAST*|or *SLEEP*?|Say your state.",
'anh-bang-the-16':"First *WEATHER*|report of 2027.|State and temperature.",
'anh-bang-the-17':"Who has the|best *FIREWORKS*?|Say the town|and the state.",
'anh-bang-the-18':"Name a *STATE*.|The next person|names a *FOOD*|it's known for.",
'anh-bang-the-19':"What is the|*COLDEST* it has|ever been|where you live?",
'anh-bang-the-20':"Beanie,|toboggan,|stocking cap|or *TOQUE*?|Say your state.",
'anh-bang-the-21':"Snow day food.|*CHILI, SOUP*|or *PANCAKES*?|Say your state.",
'anh-bang-the-22':"Name a *LAKE*|in your state.|Don't name the state.|Let someone else guess it.",
'anh-bang-the-05':"Name a|*RIVER*|in your state.|Let someone else guess it.",
'anh-bang-the-06':"Name a *CITY*|that's also|a *BAND*.|Not Boston. Not Chicago.",
'anh-bang-the-07':"Name a *STATE*|without the|letter *A*.|You can't say Ohio.",
'anh-bang-the-08':"How do you|say *PECAN*?|Spell it the way|you say it.",
'anh-bang-the-09':"What do you|call your|*GRANDPARENTS*|where you're from?",
'anh-bang-the-10':"Name a *COLLEGE*|*MASCOT*.|Not the school.|Let someone else guess it.",
'anh-bang-the-01':"Name a *TOWN*|that's also a|person's *NAME*.|You can't say Jackson.",
'anh-bang-the-02':"Say a *WORD*|only your state uses.|Let others guess|where you live.",
'anh-bang-the-03':"Describe your|state in *THREE*|*WORDS*.|Let someone else guess it.",
'anh-bang-the-04':"Which *STATE*|has the best|name?|You can't pick your own."};
const LOC=process.argv[2]?new RegExp(process.argv[2]):/./; // chỉ vẽ ảnh có tên khớp
// Pháo giấy cho ảnh giao thừa, năm mới
const phao=n=>{let r=7,x=()=>(r=(r*16807)%2147483647)/2147483647;return '<svg width="1080" height="1350" style="position:absolute;inset:0">'+Array.from({length:n},()=>{const X=x()*1080,Y=x()<.62?x()*230:1120+x()*230,c=['#FFD23F','#FF7A59','#7FD8D0','#fff','#F29CC3'][Math.floor(x()*5)];if(Math.abs(X-540)<190&&Y>1225)return '';return x()<.5?`<rect x="${X}" y="${Y}" width="26" height="11" rx="3" fill="${c}" transform="rotate(${x()*180} ${X} ${Y})"/>`:`<circle cx="${X}" cy="${Y}" r="8" fill="${c}"/>`}).join('')+'</svg>'};
const TET=/^anh-the-2[0-6]|bang-the-1[1-6]/;
const BG=['#0B7A75,#083B5C','#7A1F5C,#2B1055','#B5432A,#5A1230','#1F4FA3,#0C1F4D','#2E6B3A,#0F3326','#6A3FA0,#1F1750'];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});let i=0;
for(const f in T){if(!LOC.test(f)){i++;continue}const L=T[f].split('|');
 await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@800;900&display=block"><style>*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:linear-gradient(150deg,${BG[i++%6]});color:#fff;font:900 100px/1.16 Figtree;display:flex;flex-direction:column;justify-content:center;text-align:center;padding-bottom:70px;text-shadow:0 5px 14px #0005}b{color:#FFD23F}div{white-space:nowrap;position:relative}span{display:inline-block}.s{font-weight:800;margin-top:56px}i{position:absolute;bottom:54px;left:0;right:0;font:800 34px Figtree;opacity:.75;text-shadow:none}</style>${TET.test(f)?phao(90):''}${L.map((x,k)=>`<div class="${k===L.length-1&&!/[*]/.test(x)&&L.length>3&&/^(Not|You|Let|Say your|Did it|with a song)/.test(x)&&!/^with/.test(x)?'s':''}"><span>${x.replace(/'/g,'’').replace(/\*(.*?)\*/g,'<b>$1</b>')}</span></div>`).join('')}<i>${f.includes('bang')?'Your State Says':'Daily Brain Math'}</i>`,{waitUntil:'load',timeout:15000});
 const r=await p.evaluate(async()=>{await document.fonts.ready;const D=[...document.querySelectorAll('div')],m=D.filter(d=>d.className!=='s'),w=Math.max(...m.map(d=>d.firstChild.offsetWidth)),z=Math.min(150,Math.floor(100*920/w));m.forEach(d=>d.style.fontSize=z+'px');D.filter(d=>d.className==='s').forEach(d=>d.style.fontSize=Math.min(76,Math.floor(100*900/d.firstChild.offsetWidth))+'px');return [z,[...document.fonts].filter(f=>f.status==='loaded').length,document.body.scrollHeight]});
 console.log(f,r.join());await p.screenshot({path:f+'.png'})}await b.close()})()
