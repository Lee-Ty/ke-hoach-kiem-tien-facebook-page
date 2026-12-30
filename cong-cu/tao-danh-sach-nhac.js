// Tạo nhac.txt: mỗi khung giờ chẵn một dòng, 7 dòng một ngày, từ 31/12/2026. Chạy từ thư mục lich.
const fs=require('fs');const g=(f,k,b)=>new Function(fs.readFileSync(f,'utf8')+`;return [${k},${b}]`)();
const [K,B]=g('bai-dang.js','KHUNG','BAI'),[K2,B2]=g('bai-dang-2.js','KHUNG2','BAI2'),o=[];
const kind=p=>p.a?'ảnh có sẵn':'ảnh Muse';
B.forEach((x,d)=>K.forEach((k,i)=>{const D=new Date(Date.UTC(2026,11,31+d)),j=K2.findIndex(y=>y.h.slice(0,2)===k.h.slice(0,2));
o.push(`${D.getUTCDate()}/${D.getUTCMonth()+1}/${D.getUTCFullYear()} ${k.h} | Daily Brain Math: ${x[i].n} (${kind(x[i])}) [t2a${d}-${i}]`+(j<0?'':` | ${K2[j].h} Your State Says: ${B2[d][j].n} (${kind(B2[d][j])}) [t2b${d}-${j}]`))}));
fs.writeFileSync('nhac.txt',o.join('\n')+'\n');console.log(o.length);
