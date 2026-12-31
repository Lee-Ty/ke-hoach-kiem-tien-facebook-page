# Vẽ ảnh tìm năm ẩn bản khó. Chạy từ thư mục lich: python3 ../cong-cu/ve-nam-an.py
# Số và nền dùng cùng một loại nét, chỉ khác hướng gợn sóng, nên phải nheo mắt mới thấy.
from PIL import Image,ImageDraw,ImageFont
import numpy as np,os,re,sys
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf';W,H,S=1080,1350,2
D=[(1967,'#F2B632','#1b1412',[1961,1967,1976,1987]),(1974,'#9CCBE0','#101418',[1947,1914,1974,1971]),(1982,'#E9A6A0','#1b1214',[1982,1932,1962,1928]),(1959,'#9BC9A4','#101a14',[1969,1956,1989,1959]),(1963,'#F0A35E','#1b1412',[1968,1983,1963,1953]),(1978,'#B9A6DC','#16121c',[1973,1978,1976,1918]),(1965,'#23306B','#10142e',[1963,1966,1965,1985],'Happy New Year! Which one?')]
K=['#E0A100','#C2272D','#1F57B5','#1E7B3C']
def ve(i,mode=0):
    y,bg,ink,opt=D[i][:4];td=D[i][4] if len(D[i])>4 else 'What year do you see?';w,h=W*S,H*S
    m=Image.new('L',(w,h),0);f=ImageFont.truetype(F,290*S)
    ImageDraw.Draw(m).text((w//2,640*S),str(y),font=f,fill=255,anchor='mm')
    ins=np.asarray(m)>127;Y,X=np.mgrid[0:h,0:w]/S
    tri=lambda t:2*np.abs(2*(t-np.floor(t+.5)))-1
    P=13.0
    a=Y+8*tri(X/46); b=Y+8*tri(X/46+.5) if mode==0 else Y+8*tri(X/46)+P/2
    st=np.where(ins,np.sin(2*np.pi*b/P)>0,np.sin(2*np.pi*a/P)>0)
    R=np.hypot(X-540,Y-640)
    im=np.array(Image.new('RGB',(w,h),bg));c=np.array([int(ink[k:k+2],16) for k in(1,3,5)])
    im[R<405]=255;im[(R<405)&st]=c;im[(R>=400)&(R<416)]=c
    im=Image.fromarray(im.astype('uint8'));d=ImageDraw.Draw(im);g=lambda s:ImageFont.truetype(F,s*S)
    d.text((w//2,120*S),td,font=g(82 if len(td)<23 else 70),fill='#FFD23F' if len(D[i])>4 else ink,anchor='mm')
    for k,o in enumerate(opt):
        x=(150+k*260)*S;d.rounded_rectangle([x-112*S,1140*S,x+112*S,1270*S],26*S,fill='white',outline=ink,width=6*S)
        d.ellipse([x-36*S,1096*S,x+36*S,1168*S],fill=K[k],outline=ink,width=5*S);d.text((x,1132*S),'ABCD'[k],font=g(42),fill='white',anchor='mm')
        d.text((x,1220*S),str(o),font=g(66),fill=ink,anchor='mm')
    return im.resize((W,H),Image.LANCZOS)
if __name__=='__main__':
    for i in map(int,sys.argv[1:] or range(len(D))): ve(i,int(os.environ.get('MODE','1'))).save(f'anh-nam-an-0{i+1}.png',optimize=True)
