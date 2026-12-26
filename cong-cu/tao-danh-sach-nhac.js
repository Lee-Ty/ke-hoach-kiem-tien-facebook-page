const fs=require('fs');const g=(f,k,b)=>new Function(fs.readFileSync(f,'utf8')+`;return [${k},${b}]`)();
const [K,B]=g('bai-dang.js','KHUNG','BAI'),[K2,B2]=g('bai-dang-2.js','KHUNG2','BAI2');const o=[];
const kind=p=>p.v?'video có sẵn':p.a?'ảnh có sẵn':'ảnh Muse';
for(let d=0;d<7;d++)K.forEach((k,i)=>{const hh=k.h.slice(0,2),j=K2.findIndex(x=>x.h.startsWith(hh));
o.push(`${25+d}/12 ${k.h} | Daily Brain Math: ${B[d][i].n} (${kind(B[d][i])}) [${d}-${i}]`+(j<0?'':` | ${K2[j].h} Your State Says: ${B2[d][j].n} (${kind(B2[d][j])}) [b${d}-${K2[j].id}]`))});
fs.writeFileSync('nhac.txt',o.join('\n')+'\n');console.log(o.length);console.log(o.slice(0,12).join('\n'))
