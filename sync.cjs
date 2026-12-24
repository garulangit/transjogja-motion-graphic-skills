const fs=require('node:fs')
for(const name of fs.readdirSync('skills')){
 const src='skills/'+name+'/SKILL.md'
 for(const dir of ['.agents','.claude']){
 const dest=dir+'/skills/'+name
 fs.mkdirSync(dest,{recursive:true})
 fs.copyFileSync(src,dest+'/SKILL.md')
 }
}
