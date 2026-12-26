import sys,math,json,wave,random,subprocess,tempfile,os
from array import array
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont

def sound(path,duration,cues):
    rate=48000
    pcm=array('h',[0])*(round(duration*rate)*2)
    rng=random.Random(32)
    for at,kind in cues:
        length={'tap':.07,'pop':.14,'swipe':.26}[kind]
        for k in range(round(rate*length)):
            i=2*(round(at*rate)+k)
            if i<0 or i+1>=len(pcm): continue
            t=k/rate
            u=t/length
            if kind=='swipe':
                v=rng.uniform(-.095,.095)*math.sin(math.pi*u)**2
            else:
                hz=1100 if kind=='tap' else 420
                v=.34*math.sin(2*math.pi*hz*t*(1-.35*u))*math.exp(-6*u)*min(1,k/65)
            for ch in (0,1):
                pcm[i+ch]=max(-24500,min(24500,pcm[i+ch]+round(v*32000)))
    if sys.byteorder=='big': pcm.byteswap()
    with wave.open(str(path),'wb') as f:
        f.setparams((2,2,rate,0,'NONE','NONE'))
        f.writeframes(pcm.tobytes())

def render(cfg,out):
    c=json.loads(Path(cfg).read_text(encoding='utf8'))
    w,h,f,s=[c[k] for k in ('width','height','fps','seconds')]
    scenes=c['scenes']
    assert scenes and s/len(scenes)>=1 and not (w%2 or h%2)
    dur=s/len(scenes)
    accent=c.get('accent','#B9F86A')
    for name in [c.get('font'),'DejaVuSans-Bold.ttf','arialbd.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf']:
        if not name: continue
        try: ImageFont.truetype(name,16); break
        except OSError: pass
    else: raise ValueError('Set font ke path TTF lokal')
    fonts={}
    for j,a in enumerate(scenes):
        for field,scale in [('label',.033),('title',.088),('value',.126)]:
            size=int(min(w,h)*scale)
            while size>5:
                font=ImageFont.truetype(name,size)
                if font.getlength(a[field])<w*.67: break
                size-=1
            if size<min(w,h)*.026: raise ValueError('Ringkas teks '+field)
            fonts[j,field]=font
    Path(out).parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        audio=Path(tmp)/'fx.wav'
        sound(audio,s,[(j*dur+t,k) for j in range(len(scenes)) for t,k in [(.02,'swipe'),(.27,'tap'),(.53,'pop')]])
        args=['ffmpeg','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(f),'-i','pipe:0','-i',str(audio),'-c:v','libx264','-threads','4','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart',out]
        def ease(t): return 1-(1-max(0,min(1,t)))**3
        with subprocess.Popen(args,stdin=subprocess.PIPE) as p:
            for n in range(round(s*f)):
                j=min(len(scenes)-1,int(n/f/dur))
                t=n/f-j*dur
                im=Image.new('RGB',(w,h),'#101D29')
                d=ImageDraw.Draw(im)
                r=min(w,h)*(.16+.06*math.sin(t*3))
                d.ellipse((w*.83-r,h*.09-r,w*.83+r,h*.09+r),fill=accent)
                shift=-(w*ease((t-dur+.22)/.22)) if j<len(scenes)-1 else 0
                for i,(field,y) in enumerate([('label',.28),('title',.37),('value',.56)]):
                    a=ease((t-i*.13)/.32)
                    x=w*(.1+1-a)+shift
                    if i==2:
                        d.rounded_rectangle((x,h*.48,x+.74*w,h*.64),int(.04*min(w,h)),accent)
                        x+=w*.035
                    d.text((x,h*y),scenes[j][field],font=fonts[j,field],fill=[accent,'white','#101D29'][i],anchor='lm')
                d.line((.1*w,.73*h,w*(.1+.74*(n+1)/(s*f)),.73*h),fill=accent,width=max(2,w//100))
                p.stdin.write(im.tobytes())
        if p.returncode: raise RuntimeError('FFmpeg gagal')
if __name__=='__main__': render(*sys.argv[1:])
