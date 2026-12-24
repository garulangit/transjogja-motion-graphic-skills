const {execFileSync} = require('node:child_process')
const assert = require('node:assert/strict')
const path = require('node:path')
const example = name=>path.join(__dirname,'..','examples',name)
const tj = example('trans-jogja/materi/Trans-Jogja-Logo-')
const video = process.argv.slice(2)
const list = video.length ? video.map(file=>[file]) : [
  [tj+'9x16.mp4',1080,1920,60,22,true],
  [tj+'16x9.mp4',1920,1080,60,22,true],
  [example('fokus/materi/fokus-9x16.mp4'),1080,1920,30,12,false]
]
for (const [file,w,h,fps,duration,sound] of list) {
  const src=path.resolve(file)
  const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',src],{encoding:'utf8',stdio:['ignore','pipe','inherit']}))
  const stream=type=>probe.streams.find(s=>s.codec_type===type)
  const v=stream('video'), a=stream('audio')
  assert(v && v.codec_name==='h264' && v.pix_fmt==='yuv420p','Perlu H.264 yuv420p pada '+src)
  const [n,d]=v.avg_frame_rate.split('/').map(Number)
  const rate=n/d
  assert(rate>0 && Number.isFinite(rate) && Number(v.duration)>0,'Metadata video tidak lengkap')
  if(w){
    assert.deepEqual([v.width,v.height,rate,Number(v.nb_frames),Number(v.duration),Boolean(a)],
      [w,h,fps,duration*fps,duration,sound],src)
  }
  if(a){
    assert.equal(a.codec_name,'aac')
    assert(Math.abs(Number(a.duration)-Number(v.duration))<.06,'Durasi audio berbeda lebih dari 60 ms')
  }
  execFileSync('ffmpeg',['-v','error','-xerror','-i',src,'-map','0:v:0','-map','0:a:0?','-f','null','-'],{stdio:'inherit'})
  console.log('OK',file,v.width+'×'+v.height,rate+' fps',v.duration+' s',a?'AAC':'senyap')
}
