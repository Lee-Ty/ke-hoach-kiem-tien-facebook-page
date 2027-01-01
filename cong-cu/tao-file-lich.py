import re,datetime as D
tz=D.timezone(D.timedelta(hours=7));now=D.datetime.now(tz)
esc=lambda s:s.replace('\\','\\\\').replace(',','\\,').replace(';','\\;')
def fold(l):
    out=[];cur=''
    for c in l:
        if len((cur+c).encode())>73: out.append(cur);cur=' '
        cur+=c
    return out+[cur]
L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//lich dang bai//VI','CALSCALE:GREGORIAN'];n=0
for l in open('nhac.txt',encoding='utf8'):
    d,m,y,h=map(int,re.match(r'(\d+)/(\d+)/(\d+) (\d+):00',l).groups())
    s=D.datetime(y,m,d,h,tzinfo=tz)-D.timedelta(minutes=10)
    if s<now+D.timedelta(minutes=2): continue
    parts=[re.sub(r' \[.*?\]','',p.strip()) for p in l.split('|')]
    if 'không có bài' in l: continue
    parts=parts[1:]
    f=lambda t:t.astimezone(D.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    L+=['BEGIN:VEVENT',f'UID:dang-{y}{m:02d}{d:02d}-{h}@lich-dang-bai','DTSTAMP:'+f(now),'DTSTART:'+f(s),'DTEND:'+f(s+D.timedelta(minutes=10)),
     'SUMMARY:'+esc('Đăng bài '+'. '.join(parts)),'DESCRIPTION:'+esc('Mở lịch: https://claude.ai/artifact/S1VMNSiWMTDWg1uAyKUw9n'),
     'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc('Sắp đến giờ đăng bài'),'TRIGGER:PT0M','END:VALARM','END:VEVENT'];n+=1
L.append('END:VCALENDAR')
open('nhac-dang-bai.ics','w',encoding='utf8',newline='').write('\r\n'.join(x for l in L for x in fold(l))+'\r\n');print(n,now)
