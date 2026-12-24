// A standalone, silent scene renderer. No network calls or campaign assets.
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas')
const { spawn } = require('node:child_process')
const { once } = require('node:events')
const { pipeline } = require('node:stream/promises')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')

const options = require('node:util').parseArgs({
  options: {
    config: { type: 'string', default: path.join(__dirname, 'brief.json') },
    format: { type: 'string' }, preview: { type: 'boolean' }, frames: { type: 'boolean' },
    out: { type: 'string', default: 'out' }
  }
}).values
const brief = JSON.parse(fs.readFileSync(options.config, 'utf8'))
const { colors: palette, scenes, slug, series } = brief
const formats = {'9:16': [720,1280], '16:9': [1280,720], '1:1': [720,720]}
const format = options.format || brief.format
const nonempty = x => typeof x === 'string' && x.trim().length > 0
const valid = (ok, msg) => assert(ok, 'brief.json — '+msg)
valid(Object.hasOwn(formats,format), 'format harus 9:16, 16:9 atau 1:1')
valid(nonempty(slug) && /^[a-z0-9][a-z0-9-]{0,63}$/.test(slug),'slug memakai huruf kecil, angka, dan tanda hubung')
valid(nonempty(series),'isi series')
valid([24,25,30,50,60].includes(brief.fps), 'fps harus 24, 25, 30, 50 atau 60')
valid(['ink','paper','primary','accent'].every(k=>/^#[A-Fa-f0-9]{6}$/.test(palette?.[k])),'empat warna wajib #RRGGBB')
valid(Array.isArray(scenes) && scenes.length > 0 && scenes.length <= 32,'sediakan 1 sampai 32 adegan')
for (const [i,s] of scenes.entries()) {
  valid(Number.isFinite(s.seconds) && s.seconds>=1 && s.seconds<=60, 'durasi adegan '+(i+1)+' di luar 1–60 detik')
  valid(['ink','paper','primary','accent'].includes(s.theme),'theme adegan '+(i+1))
  valid(['eye','list','timer','flower','number'].includes(s.art), 'art adegan '+(i+1))
  valid(nonempty(s.label) && nonempty(s.detail) && Array.isArray(s.title) &&
    [1,2].includes(s.title.length) && s.title.every(nonempty),'cek label, title dan detail adegan '+(i+1))
  if(['timer','number'].includes(s.art)) valid(nonempty(s.value),'isi value berupa teks di adegan '+(i+1))
}
for(const weight of [700,800]) {
  const file = path.join(__dirname,'fonts','PlusJakartaSans-'+weight+'.ttf')
  assert(GlobalFonts.registerFromPath(file,'Focus'+weight), 'Font tidak ditemukan di '+file)
}

const [W,H] = formats[format]
const wide = W>H, square = W===H
const scale = options.preview ? .75 : 1.5
const fps = options.preview ? 24 : brief.fps
const canvas = createCanvas(W*scale,H*scale), c = canvas.getContext('2d')
const {ink,paper,primary,accent} = palette
const dir = path.resolve(options.out,slug)
fs.mkdirSync(dir,{recursive:true})
const base = path.join(dir,slug+'-'+format.replace(':','x')+(options.preview?'-preview':''))
const tau = Math.PI*2
const clamp = x=>Math.max(0,Math.min(1,x))
const ease = x=>1-(1-clamp(x))**4
const smooth = x=>clamp(x)**2*(3-2*clamp(x))
function group(x,y,rotation,size,fn,opacity=1){
  if(size<=0 || opacity<=0) return
  c.save()
  c.translate(x,y)
  c.rotate(rotation)
  c.scale(size,size)
  c.globalAlpha*=clamp(opacity)
  fn()
  c.restore()
}
function box(x,y,w,h,r,col){
  c.beginPath()
  c.roundRect(x-w/2,y-h/2,w,h,r)
  c.fillStyle=col
  c.fill()
}
function dot(x,y,r,col){
  c.fillStyle=col
  c.beginPath()
  c.arc(x,y,r,0,tau)
  c.fill()
}
function stroke(color,width) {
  c.strokeStyle=color
  c.lineWidth=width
  c.stroke()
}
function text(str,x,y,size,color,maxWidth,align='left',weight=800){
  c.font=size+'px Focus'+weight
  const actual=Math.min(size,size*maxWidth/Math.max(1,c.measureText(str).width))
  c.font=actual+'px Focus'+weight
  c.textAlign=align
  c.textBaseline='alphabetic'
  c.fillStyle=color
  c.fillText(str,x,y+actual*.34)
}
function star(x,y,r,color,angle){
  group(x,y,angle,r,()=>{
    c.beginPath()
    c.moveTo(0,-1)
    c.quadraticCurveTo(.08,-.08,1,0)
    c.quadraticCurveTo(.08,.08,0,1)
    c.quadraticCurveTo(-.08,.08,-1,0)
    c.quadraticCurveTo(-.08,-.08,0,-1)
    c.fillStyle=color
    c.fill()
  })
}
function art(scene,t,fg,accent2){
  const p=ease(t/.54)
  const appear=p+.09*Math.sin(Math.PI*p)
  group(0,6*Math.sin(t*3)+40*(1-p),-.23*(1-p),appear,()=>{
    const sets = {
      eye(){
        for(let i=0;i<14;i++){
          group(0,0,tau*i/14+t*.25,ease((t-i*.016)/.4),()=>box(0,-171,21,66,12,accent2))
        }
        group(0,0,-.13,1,()=>{
          c.scale(1,1-.92*Math.pow(Math.max(0,Math.cos((t-1.5)*2.4)),60))
          c.beginPath()
          c.moveTo(-191,0)
          c.bezierCurveTo(-100,-146,90,-146,191,0)
          c.bezierCurveTo(90,146,-100,146,-191,0)
          c.fillStyle=paper
          c.fill()
          const x=38*Math.sin(t*2.6)
          dot(x,0,96,ink)
          dot(x,0,65,primary)
          dot(x,0,44,ink)
          dot(x+25,-22,17,paper)
        })
      },
      list(){
        group(0,0,-.12+.04*Math.sin(t*2),1,()=>{
          box(-16,16,298,348,32,ink)
          box(0,0,298,348,32,primary)
          box(0,-157,136,58,18,accent)
          for(let i=0;i<3;i++){
            const y=-68+85*i
            box(-83,y,50,50,14,paper)
            box(36,y,[132,100,153][i],17,9,paper)
          }
          group(-83,-68,.1,ease((t-.4)/.28),()=>{
            dot(0,0,51,accent)
            c.beginPath()
            c.moveTo(-23,-1); c.lineTo(-6,16); c.lineTo(28,-20)
            stroke(ink,12)
          })
        })
      },
      timer(){
        dot(0,0,178,paper)
        for(let i=0;i<60;i++)group(0,0,tau*i/60,1,()=>box(0,-148,i%5?3:6,i%5?9:19,4,ink))
        c.beginPath()
        c.arc(0,0,193,-tau/4,-tau/4+tau*.83*ease((t-.1)/2.4))
        stroke(accent2,21)
        text(scene.value,0,-6,145,ink,218,'center')
        dot(0,-118,7,primary)
      },
      flower(){
        group(0,0,t*.34,1,()=>{
          for(let i=0;i<10;i++)group(0,0,i*tau/10,ease((t-i*.037)/.4),()=>box(0,-113,95,176,48,primary))
        })
        dot(0,0,99,paper)
        dot(-30,-10,10,ink);dot(30,-10,10,ink)
        c.beginPath();c.arc(0,4,45,.24,Math.PI-.24);stroke(ink,9)
      },
      number(){
        dot(0,0,175,accent2)
        text(scene.value,0,0,140,scene.theme==='ink'||scene.theme==='primary'?ink:paper,288,'center')
      }
    }
    sets[scene.art]()
    star(-181,-155,32,fg,t*.55)
    star(181,107,24,fg,-t*.72)
  })
}
const starts=[0]
for(const scene of scenes)starts.push(starts.at(-1)+scene.seconds)
function frame(time) {
  const i=scenes.findIndex((_,i)=>time<starts[i+1])
  const s=scenes[i], t=time-starts[i], left=starts[i+1]-time
  const dark=s.theme==='primary'||s.theme==='ink'
  const fg=dark?paper:ink, hi=dark?accent:primary
  c.save()
  c.scale(scale,scale)
  c.lineJoin=c.lineCap='round'
  c.fillStyle=palette[s.theme]
  c.fillRect(0,0,W,H)
  const x=wide?84:58, y=wide?67:square?58:109
  const label=(i+1).toString().padStart(2,'0')+'  /  '+String(scenes.length).padStart(2,'0')
  group(x+14,y,t*.48,1,()=>{
    for(let j=0;j<4;j++) group(0,0,j*tau/4,1,()=>box(0,-9,9,16,5,fg))
  })
  text(series,x+44,y,25,fg,W-2*x-195)
  text(label,W-x,y,22,fg,135,'right',700)
  group(wide?935:W/2,square?235:wide?H/2:382,0,square?.57:wide?1.17:1.03,()=>art(s,t,fg,hi))
  const size=square?71:wide?98:98
  const width=wide?568:595
  const start=square?442:wide?291:751
  const end=start+size*1.09
  group(x,start-size*.94,0,1,()=>{
    box(105,0,210,40,21,hi)
    text(s.label,105,-1,18,dark?ink:paper,180,'center')
  })
  s.title.forEach((word,j)=>{
    const k=ease((t-.04-j*.075)/.39)
    const yy=s.title.length===1?(start+end)/2:j?end:start
    group(x,yy+50*(1-k),0,1,()=>text(word,0,0,size,j?hi:fg,width),k)
  })
  const pop=ease((t-.19)/.37)
  group(x,end+size*.93+22*(1-pop),0,1,()=>text(s.detail,0,0,square?26:30,fg,width,'left',700),pop)
  const length=W-x*2
  const baseline=square?654:wide?650:1067
  group(x,baseline,0,1,()=>box(length/2,0,length,8,4,fg),.21)
  const progress=length*time/starts.at(-1)
  if(progress>0)box(x+progress/2,baseline,progress,8,4,hi)
  if(i+1<scenes.length && left<.31) {
    dot(W*.92,H*.93,Math.hypot(W,H)*smooth(1-left/.31),palette[scenes[i+1].theme])
  }
  c.restore()
  return canvas
}

async function main(){
  if(options.frames){
    scenes.forEach((s,i)=>{
      const stamp=starts[i]+Math.min(1.15,s.seconds*.6)
      fs.writeFileSync(base+'-'+String(i+1).padStart(2,'0')+'.png',frame(stamp).toBuffer('image/png'))
    })
    console.log('PNG',dir)
    return
  }
  const target=base+'.mp4'
  const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pixel_format','rgba',
    '-video_size',canvas.width+'x'+canvas.height,'-framerate',String(fps),'-i','pipe:0',
    '-an','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-c:v','libx264','-threads','2','-crf','16','-preset','veryfast','-colorspace','bt709',
    '-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',target],
    {stdio:['pipe','inherit','inherit']})
  async function* frames(){
    for(let i=0; i<Math.round(starts.at(-1)*fps);i++){
      yield Buffer.from(frame(i/fps).data())
    }
  }
  const [[code]]=await Promise.all([once(ff,'close'),pipeline(frames(),ff.stdin)])
  assert.equal(code,0,'FFmpeg gagal')
  console.log(target)
}
main().catch(err=>{console.error(err.message);process.exitCode=1})
