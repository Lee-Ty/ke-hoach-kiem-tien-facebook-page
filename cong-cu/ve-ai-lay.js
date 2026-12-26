// Vẽ 5 câu đố "ai lấy". Chạy từ thư mục lich: node ../cong-cu/ve-ai-lay.js (cần Playwright)
// Mỗi vụ có 3 manh mối. Chỉ một người có đủ cả 3, những người khác thiếu ít nhất 1.
const {chromium}=require('playwright');
const SK=['#F3C9A5','#9A6A48','#6B4530','#E8B48C','#F6D5B8'];
const CASES=[
 {f:'pie',y:1962,t:['WHO TOOK','THE LAST PIE?'],bg:'#F2B632',wall:'#8FC7BE',shirt:'#D9552B',pants:'#2F3E55',clue:['stripes','badge','patch'],ans:3},
 {f:'record',y:1966,t:['WHO TOOK THE','JUKEBOX RECORD?'],bg:'#6CC0B8',wall:'#E9B07A',shirt:'#7A3B6E',pants:'#3B3B3B',clue:['scarf','redshoes','stripes'],ans:0},
 {f:'bear',y:1971,t:['WHO TOOK','THE TEDDY BEAR?'],bg:'#EE8A4A',wall:'#A9C6E8',shirt:'#2E7D5B',pants:'#6B4A2B',clue:['badge','buckle','redshoes'],ans:4},
 {f:'cookies',y:1958,t:['WHO TOOK','THE COOKIE JAR?'],bg:'#F29CA3',wall:'#F6E3A8',shirt:'#2F6DB5',pants:'#4A4038',clue:['patch','scarf','buckle'],ans:1},
 {f:'clock',y:1974,t:['WHO STOPPED THE','CLOCK AT MIDNIGHT?'],bg:'#7FA6D9',wall:'#C98FB0',shirt:'#E0A020',pants:'#35523F',clue:['stripes','buckle','badge'],ans:2}];
const PEOPLE=[['curly','#5A2E1A'],['bald','#4B2A1A'],['bob','#1E1512'],['beard','#7A3F1A'],['grey','#B9B9BD']];
const arm=(x1,y1,x2,y2,c,sk,st)=>{const p=t=>[x1+(x2-x1)*t,y1+(y2-y1)*t],L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L*17,ny=(x2-x1)/L*17;
 return `<circle cx="${x2}" cy="${y2+8}" r="16" fill="${sk}" stroke="#1b1412" stroke-width="4"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2-6}" stroke="#1b1412" stroke-width="42" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2-6}" stroke="${c}" stroke-width="34" stroke-linecap="round"/>`+(st?[.45,.63].map(t=>{const[a,b]=p(t);return `<line x1="${a-nx}" y1="${b-ny}" x2="${a+nx}" y2="${b+ny}" stroke="#1b1412" stroke-width="11"/>`}).join(''):'')};
const leg=(P,c,shoe,patch,d)=>`<polyline points="${P}" fill="none" stroke="#1b1412" stroke-width="54" stroke-linejoin="round"/><polyline points="${P}" fill="none" stroke="${c}" stroke-width="46" stroke-linejoin="round"/>`+(()=>{const a=P.split(' ').map(s=>s.split(',').map(Number)),e=a[a.length-1],k=a[1];return `<ellipse cx="${e[0]+d*10}" cy="${e[1]+8}" rx="34" ry="17" fill="${shoe}" stroke="#1b1412" stroke-width="5"/>`+(patch?`<rect x="${k[0]-18}" y="${k[1]-19}" width="36" height="38" fill="#F6E27A" stroke="#1b1412" stroke-width="4" stroke-dasharray="7 4"/>`:'')})();
const body=(c,has,sk,thief,hair)=>{const sh=has('redshoes')?'#D3242B':'#2a211d',st=has('stripes');let s='';
 s+=thief?leg('-24,250 -70,320 -120,385',c.pants,sh,0,-1)+leg('24,250 62,320 40,415',c.pants,sh,has('patch'),1):leg('-27,250 -29,330 -30,420',c.pants,sh,0,-1)+leg('27,250 29,330 30,420',c.pants,sh,has('patch'),1);
 s+=thief?arm(-48,112,-92,190,c.shirt,sk,st):arm(-54,112,-72,222,c.shirt,sk,st)+arm(54,112,72,222,c.shirt,sk,st);
 s+=`<rect x="-60" y="86" width="120" height="176" rx="30" fill="${c.shirt}" stroke="#1b1412" stroke-width="5"/><line x1="0" y1="100" x2="0" y2="240" stroke="#1b1412" stroke-width="3"/><rect x="-59" y="236" width="118" height="22" fill="#1b1412"/>`;
 if(has('buckle'))s+='<rect x="-17" y="232" width="34" height="30" rx="4" fill="#FFD23F" stroke="#1b1412" stroke-width="4"/>';
 if(has('badge'))s+='<path transform="translate(31,140) scale(1.25)" d="M0-17 5-5 17-5 7 3 11 15 0 8-11 15-7 3-17-5-5-5z" fill="#FFD23F" stroke="#1b1412" stroke-width="3"/>';
 if(thief)s+=arm(48,112,96,172,c.shirt,sk,st);
 const dark='#1f1f24';
 if(thief)s+=`<circle cx="0" cy="44" r="42" fill="${dark}" stroke="#1b1412" stroke-width="5"/><rect x="-28" y="26" width="56" height="20" rx="10" fill="#fff"/><circle cx="-11" cy="36" r="5"/><circle cx="13" cy="36" r="5"/><rect x="-14" y="58" width="28" height="9" rx="4" fill="#c9756b"/>`;
 else{const[h,k]=hair;if(h==='curly')s+=[[-34,20],[-40,46],[-30,68],[34,20],[40,46],[30,68],[-14,2],[14,2]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="20" fill="${k}"/>`).join('');
  if(h==='bob')s+=`<path d="M-48 78V36a48 44 0 0 1 96 0V78z" fill="${k}"/>`;if(h==='grey')s+=[[-32,14],[-42,38],[-36,60],[32,14],[42,38],[36,60],[0,0]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="19" fill="${k}"/>`).join('');
  s+=`<circle cx="0" cy="46" r="38" fill="${sk}" stroke="#1b1412" stroke-width="5"/>`;
  if(h==='beard')s+=`<path d="M-37 46a37 40 0 0 0 74 0q-18 12-37 8-19 4-37-8z" fill="${k}"/><path d="M-39 38a39 40 0 0 1 78 0q-18-20-39-18-21-2-39 18z" fill="${k}"/>`;
  if(h==='bald')s+=`<path d="M-39 50q-8-16 3-26l5 20zM39 50q8-16-3-26l-5 20z" fill="${k}"/><path d="M-20 58q10-11 20-2 10-9 20 2-10 7-20 2-10 5-20-2z" fill="${k}"/>`;
  if(h==='bob')s+=`<path d="M-39 40a39 38 0 0 1 78 0q-30-4-44-20-8 16-34 20z" fill="${k}"/>`;if(h==='curly'||h==='grey')s+=`<path d="M-36 32a38 36 0 0 1 72 0q-36-18-72 0z" fill="${k}"/>`;
  s+=`<circle cx="-13" cy="42" r="5"/><circle cx="13" cy="42" r="5"/>`+(h==='bald'?'':`<path d="M-11 ${h==='beard'?63:60}q11 10 22 0" fill="none" stroke="${h==='beard'?'#fff':'#1b1412'}" stroke-width="4" stroke-linecap="round"/>`)}
 if(has('scarf'))s+='<path d="M-40 82q40 24 80 0l4 20q-44 24-88 0z" fill="#fff" stroke="#1b1412" stroke-width="4"/><path d="M-34 100l-8 50 26 2 4-46z" fill="#fff" stroke="#1b1412" stroke-width="4"/>';
 return s};
const O='stroke="#1b1412" stroke-width="5"';
const ITEM={pie:`<path d="M-58 0h116l-14 26h-88z" fill="#C9CDD2" ${O}/><path d="M-62 0q62-54 124 0z" fill="#D9933A" ${O}/><path d="M-30-14l12-10M0-16v-12M30-14l-12-10" ${O}/>`,
 record:`<circle r="60" fill="#1f1f24" ${O}/><circle r="44" fill="none" stroke="#555" stroke-width="3"/><circle r="22" fill="#F2B632"/><circle r="5" fill="#fff"/>`,
 bear:`<g fill="#B5763A" ${O}><circle cx="-26" cy="-62" r="14"/><circle cx="26" cy="-62" r="14"/><ellipse cy="16" rx="38" ry="42"/><circle cy="-38" r="34"/></g><ellipse cy="-28" rx="14" ry="10" fill="#EBC79A"/><circle cx="-12" cy="-44" r="4"/><circle cx="12" cy="-44" r="4"/><circle cy="-32" r="5"/>`,
 cookies:`<rect x="-44" y="-44" width="88" height="88" rx="22" fill="#fff" ${O}/><rect x="-36" y="-62" width="72" height="20" rx="8" fill="#D3242B" ${O}/><circle cx="-14" cy="-6" r="15" fill="#C98A45" ${O}/><circle cx="16" cy="14" r="15" fill="#C98A45" ${O}/>`,
 clock:`<circle r="56" fill="#fff" ${O}/><path d="M0 0V-40M0 0L-3-26" stroke="#1b1412" stroke-width="7" stroke-linecap="round"/><circle r="6"/>`};
const make=c=>{const three=c.clue,sets=[];
 // người thiếu 1 manh mối lần lượt, người cuối thiếu 2
 const miss=[[0],[1],[2],[0,1]];let m=0;for(let i=0;i<5;i++)sets.push(i===c.ans?three:three.filter((_,j)=>!miss[m].includes(j))),i===c.ans||m++;
 if(sets.filter(s=>s.length===3).length!==1)throw c.f;
 const shelf=[0,1,2,3,4].map(i=>`<g transform="translate(${240+i*165},92) scale(.62)">${ITEM[c.f]}</g>`).join('');
 const floor=Array.from({length:3},(_,r)=>Array.from({length:14},(_,k)=>`<rect x="${k*78-20}" y="${352+r*50}" width="78" height="50" fill="${(r+k)%2?'#fff':'#D9D2C4'}"/>`).join('')).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" font-family="Inter" font-weight="800"><rect width="1080" height="1350" fill="${c.bg}"/>
<g text-anchor="middle" fill="#1b1412" font-size="86"><text x="540" y="112" textLength="${Math.min(980,c.t[0].length*62)}" lengthAdjust="spacingAndGlyphs">${c.t[0]}</text><text x="540" y="208" textLength="${Math.min(980,c.t[1].length*62)}" lengthAdjust="spacingAndGlyphs">${c.t[1]}</text></g>
<svg x="40" y="246" width="1000" height="484" viewBox="0 0 1000 484"><rect width="1000" height="484" fill="${c.wall}"/>${shelf}<rect y="136" width="1000" height="16" fill="#6B4226"/>${floor}
<g transform="translate(500,38) scale(.98)">${body(c,a=>three.includes(a),'#2a2a30',1)}<g transform="translate(118,170) scale(.95)">${ITEM[c.f]}</g></g>
<rect x="18" y="18" width="150" height="50" rx="8" fill="#1b1412"/><text x="93" y="54" fill="#fff" font-size="32" text-anchor="middle">${c.y}</text><rect width="1000" height="484" fill="none" stroke="#1b1412" stroke-width="14"/></svg>
<rect x="40" y="752" width="1000" height="500" fill="#FFFAEC" stroke="#1b1412" stroke-width="7"/>
${sets.map((s,i)=>`<g transform="translate(${140+i*200},0)"><circle cy="792" r="29" fill="#1b1412"/><text y="805" text-anchor="middle" fill="#fff" font-size="36">${'ABCDE'[i]}</text><g transform="translate(0,830) scale(.88)">${body(c,a=>s.includes(a),SK[i],0,PEOPLE[i])}</g></g>`).join('')}
<text x="540" y="1318" text-anchor="middle" fill="#1b1412" font-size="50">What gave them away?</text></svg>`};
module.exports={CASES};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
 for(let i=0;i<5;i++){await p.setContent(`<body style="margin:0">${make(CASES[i])}`);await p.screenshot({path:`anh-ai-lay-0${i+1}.png`});console.log(CASES[i].f,'ABCDE'[CASES[i].ans],CASES[i].clue.join())}await b.close()})();
