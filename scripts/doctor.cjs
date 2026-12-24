const {execFileSync} = require('node:child_process')
const assert = require('node:assert/strict')
function inspect(name, fn){
  try { console.log('OK',name,fn() || '') }
  catch(error){ console.error('GAGAL',name,error.message); process.exitCode=1 }
}
inspect('Node.js',()=>{assert(Number(process.versions.node.split('.')[0])>=20,'pakai Node.js 20+'); return process.version})
inspect('Canvas',()=>{
  const {createCanvas}=require('@napi-rs/canvas')
  assert(createCanvas(4,4).toBuffer('image/png').length>0)
  return require('@napi-rs/canvas/package.json').version
})
for(const cmd of ['ffmpeg','ffprobe']){
  inspect(cmd,()=>execFileSync(cmd,['-version'],{encoding:'utf8',stdio:['ignore','pipe','inherit']}).split('\n')[0])
}
inspect('Encoder',()=>{
  const all=execFileSync('ffmpeg',['-hide_banner','-encoders'],{encoding:'utf8',stdio:['ignore','pipe','inherit']})
  for(const codec of ['libx264','aac'])assert(new RegExp('\\s'+codec+'\\s').test(all),'perlu '+codec)
  return 'libx264 + AAC'
})
