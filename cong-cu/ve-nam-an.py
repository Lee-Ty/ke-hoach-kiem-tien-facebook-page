from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf';W,H,S=1080,1350,2
for i,(y,bg,ink) in enumerate([(1967,'#F2B632','#3B1D10'),(1974,'#E8763A','#2B160C'),(1982,'#5FB3B3','#12302F'),(1959,'#E9A6A0','#3A1518')]):
    w,h=W*S,H*S
    m=Image.new('L',(w,h),0);d=ImageDraw.Draw(m);f=ImageFont.truetype(F,300*S)
    d.text((w//2,730*S),str(y),font=f,fill=255,anchor='mm')
    dist=np.zeros((h,w));c0=m
    for _ in range(40*S):
        dist+=np.asarray(c0)>127
        c0=c0.filter(ImageFilter.MinFilter(3))
    dist/=S
    Y,X=np.mgrid[0:h,0:w]/S
    st=np.sin(2*np.pi*(Y+7*np.sin(X/22))/15)>0
    ins=np.asarray(m)>127
    st=np.where(ins,(dist%15)<7.5,st)
    R=np.hypot(X-540,Y-730)
    im=Image.new('RGB',(w,h),bg);a=np.array(im);c=np.array([int(ink[k:k+2],16) for k in(1,3,5)])
    a[R<400]=[255,250,236];a[(R<400)&st]=c;a[(R>=396)&(R<412)]=c
    im=Image.fromarray(a.astype('uint8'));d=ImageDraw.Draw(im)
    g=lambda s:ImageFont.truetype(F,s*S)
    d.text((w//2,115*S),'What year',font=g(92),fill=ink,anchor='mm');d.text((w//2,222*S),'is hidden here?',font=g(92),fill=ink,anchor='mm')
    d.text((w//2,1240*S),'Where were you living then?',font=g(56),fill=ink,anchor='mm')
    im.resize((W,H),Image.LANCZOS).quantize(64).save(f'anh-nam-an-0{i+1}.png',optimize=True)
s=Image.new('RGB',(1600,1000))
for i in range(4): s.paste(Image.open(f'anh-nam-an-0{i+1}.png').convert('RGB').resize((400,500)),(i*400,0))
s.crop((0,0,1600,500)).close()

import os,re
t=open('index.html').read()
for i in range(1,5):
    f=f"anh-nam-an-0{i}.png";t,n=re.subn('"'+f+'": \\d+','"%s": %d'%(f,os.path.getsize(f)),t);assert n==1
open('index.html','w').write(t)
