const fs=require('node:fs')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
function walk(root){
  return fs.readdirSync(root,{withFileTypes:true}).flatMap(f=>{
    if(['out','projects','node_modules','.git','__pycache__'].includes(f.name))return []
    const name=path.join(root,f.name)
    if(f.isSymbolicLink())return []
    return f.isDirectory()?walk(name):[name]
  })
}
let links=0
for(const file of walk('.')){
  if(file.endsWith('.cjs'))execFileSync(process.execPath,['--check',file],{stdio:'inherit'})
  if(!file.endsWith('.md'))continue
  for(const [,ref] of fs.readFileSync(file,'utf8').matchAll(/\]\(([^)\s]+)\)/g)){
    if(/^(https?:|#|mailto:)/.test(ref))continue
    const dest=path.join(path.dirname(file),decodeURIComponent(ref.split('#')[0]))
    assert(fs.existsSync(dest),file+' → '+dest)
    links++
  }
}
const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'motion-qa-'))
try {
  for(const ratio of ['9:16','16:9','1:1']){
    execFileSync(process.execPath,['examples/fokus/motion.cjs','--frames','--preview','--format',ratio,'--out',temp],{stdio:'inherit'})
    const name=ratio.replace(':','x')
    const frames=fs.readdirSync(path.join(temp,'fokus')).filter(f=>f.includes(name+'-preview-'))
    assert.equal(frames.length,4)
  }
  for(const view of ['--vertical','--horizontal']){
    execFileSync(process.execPath,['examples/trans-jogja/motion.cjs',view,'--frames','2.9,3.7,9.55,17.9,21'],
      {stdio:'inherit',env:{...process.env,FRAMES_DIR:temp,SCALE:'.5'}})
  }
  assert.equal(fs.readdirSync(temp).filter(f=>f.endsWith('.png')).length,10)
} finally { fs.rmSync(temp,{recursive:true,force:true}) }
console.log('OK',links,'tautan lokal dan 22 gambar uji')
