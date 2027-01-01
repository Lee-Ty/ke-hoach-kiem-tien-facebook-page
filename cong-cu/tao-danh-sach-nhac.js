// Tạo nhac.txt: mỗi khung giờ chẵn một dòng, 12 dòng một ngày, từ 31/12/2026. Chạy từ thư mục lich.
const fs=require('fs');const g=(f,k,b)=>new Function(fs.readFileSync(f,'utf8')+`;return [${k},${b}]`)();
const [K,B]=g('bai-dang.js','KHUNG','BAI'),[K2,B2]=g('bai-dang-2.js','KHUNG2','BAI2'),o=[];
const s=(t,k,p,i)=>p?` | ${k.h} ${t}: ${p.n} (${p.a?'ảnh có sẵn':'ảnh Muse'}) [${i}]`:'';
B.forEach((x,d)=>K.forEach((k,i)=>{const D=new Date(Date.UTC(2026,11,31+d)),j=K2.findIndex(y=>y.h.slice(0,2)===k.h.slice(0,2));
const r=s('Daily Brain Math',k,x[i],`t2a${d}-${k.id}`)+(j<0?'':s('Your State Says',K2[j],B2[d][j],`t2b${d}-${K2[j].id}`));
o.push(`${D.getUTCDate()}/${D.getUTCMonth()+1}/${D.getUTCFullYear()} ${k.h}${r||' | không có bài'}`)}));
fs.writeFileSync('nhac.txt',o.join('\n')+'\n');console.log(o.length);
