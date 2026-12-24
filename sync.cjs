// Run from any working directory. Canonical files live outside the agent adapters.
const fs=require('node:fs')
const path=require('node:path')
const check=process.argv.includes('--check')
process.chdir(__dirname)
const sources=fs.readdirSync('skills',{withFileTypes:true}).filter(e=>e.isDirectory())
  .map(({name})=>['.',name,'skills/'+name+'/SKILL.md'])
sources.push(['examples/trans-jogja','trans-jogja-motion','examples/trans-jogja/SKILL.md'])
for(const [root,name,src] of sources){
  const source=fs.readFileSync(src,'utf8')
  if(!source.startsWith('---\nname: '+name+'\ndescription: ') || !source.includes('\n---\n\n'))
    throw Error('Metadata skill perlu diperiksa di '+src)
  for(const dir of ['.agents','.claude']){
    const file=path.join(root,dir,'skills',name,'SKILL.md')
    if(check){
      if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==source)throw Error('Jalankan npm run sync untuk '+file)
    }else{
      fs.mkdirSync(path.dirname(file),{recursive:true})
      fs.copyFileSync(src,file)
    }
  }
}
console.log('OK',sources.length,'skill termasuk contoh, dua salinan per skill')
