// Export frames from the committed videos so the README always shows the actual MP4s.
const { execFileSync } = require('node:child_process')
const { mkdirSync } = require('node:fs')
const path = require('node:path')
process.chdir(path.join(__dirname,'..'))
const tj = 'examples/trans-jogja/materi/Trans-Jogja-Logo-'
const focus = 'examples/fokus/materi/fokus-9x16.mp4'
const output = 'docs/screenshots/'
mkdirSync(output,{recursive:true})
function extract(name, frames, size, layout='hstack') {
  const inputs = frames.flatMap(([src,t])=>['-ss',String(t),'-i',src])
  const rows = frames.map((_,i)=>'['+i+':v]scale='+size+':flags=lanczos,setsar=1[p'+i+']')
  const clips = frames.map((_,i)=>'[p'+i+']').join('')
  const filter = rows.join(';')+';'+clips+layout+(layout.includes('=')?':':'=')+'inputs='+frames.length+'[x]'
  execFileSync('ffmpeg',['-v','error','-y',...inputs,'-filter_complex',filter,
    '-map','[x]','-frames:v','1','-q:v','2',output+name+'.jpg'],{stdio:'inherit'})
}
const portrait = tj+'9x16.mp4'
extract('contoh',[[portrait,3.7],[portrait,17.9],[focus,1.3],[focus,7.75]],'360:640')
extract('fokus',[1.3,4.3,7.75,10.4].map(t=>[focus,t]),'324:576')
extract('trans-jogja',[3.7,9.55,17.9,21].map(t=>[tj+'16x9.mp4',t]),'640:360','xstack=layout=0_0|640_0|0_360|640_360')
