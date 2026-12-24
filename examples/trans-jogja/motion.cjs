// Motion graphic – Trans Jogja. Layout uses a 720 unit short edge in both formats.
const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas')
const {spawn}=require('node:child_process')
const path=require('node:path')
const fs=require('node:fs')
process.chdir(__dirname)
for(const w of [550,700,800]) GlobalFonts.registerFromPath('fonts/PlusJakartaSans-'+w+'.ttf','TJ'+w)
const V=process.argv.includes('--vertical'), W=V?720:1280, H=V?1280:720, X=W/2,Y=H/2
const Q=Number(process.env.SCALE||1.5),fps=Number(process.env.FPS||60),T=22
const screen=createCanvas(W*Q,H*Q); let c=screen.getContext('2d')
const pine='#003F33',ink='#062921',grass='#008759',leaf='#00AC6B',lime='#FFCA20',sun='#FFCB45',grey='#587268',white='#FFFFFF'
const pi=Math.PI,tau=2*pi,min=Math.min,max=Math.max, sin=Math.sin,cos=Math.cos
let t=0
const clamp=x=>min(1,max(0,x)), mix=(a,b,k)=>a+(b-a)*k
const smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**4, ease=x=>x<.5?8*x**4:1-8*(1-x)**4
const back=x=>1+2.25*(x-1)**3+1.25*(x-1)**2
const at=(a,b,f=smooth)=>f(clamp((t-a)/(b-a)))
function group(x,y,s,r,f,alpha=1){if(s<=0||alpha<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.globalAlpha*=clamp(alpha);f();c.restore()}
function shadow(blur=0,dy=0,color='#003E3238'){c.shadowColor=blur?color:'transparent';c.shadowBlur=blur*Q;c.shadowOffsetY=dy*Q}
function rect(x,y,w,h,r,color){c.beginPath();c.roundRect(x,y,w,h,min(r,w/2,h/2));if(color){c.fillStyle=color;c.fill()}}
function box(x,y,w,h,r,col){rect(x-w/2,y-h/2,w,h,r,col)}
function dot(x,y,r,col){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function stroke(col,w,p){c.lineWidth=w;c.strokeStyle=col;if(p)c.stroke(p);else c.stroke()}
function pathDraw(d,fill,outline,w=1){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(outline)stroke(outline,w,p)}
function line(d,col,w){pathDraw(d,null,col,w)}
function ring(x,y,r,a,b,col,w){c.beginPath();c.arc(x,y,r,a,b);stroke(col,w)}
function grad(x,y,x1,y1,stops){let g=c.createLinearGradient(x,y,x1,y1);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function halo(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,0,g)}
function font(sz,w=800,tracking=-.045){c.font=sz+'px TJ'+w;c.letterSpacing=sz*tracking+'px'}
function width(s,sz,w,tracking){font(sz,w,tracking);return c.measureText(s).width}
function type(s,x,y,sz,col=ink,w=800,align='center',tracking=-.045){
 font(sz,w,tracking);c.textBaseline='alphabetic';c.fillStyle=col;c.textAlign=align;c.fillText(s,x,y+sz*.35)
}
function arrow(x,y,s,col){group(x,y,s,0,()=>line('M-13 0H13M2 -11L13 0L2 11',col,4))}
function pin(x,y,s,color,inside=white){group(x,y,s,0,()=>{pathDraw('M0 20C-3 20 -16 3 -16 -5A16 16 0 0 1 16 -5C16 3 3 20 0 20Z',color);dot(0,-5,6,inside)})}
function lens(x,y,s,col){group(x,y,s,0,()=>{ring(-2,-2,10,0,tau,col,3.3);line('M5 5L13 13',col,3.3)})}
function bus(x,y,s,col,bg,accent){group(x,y,s,0,()=>{
 rect(-16,-19,32,35,7,col)
 for(const v of [-1,1]){
  box(10*v,16,5,9,2,col);box(v*18,-4,3.5,9,2,col);dot(v*10,10,2.4,bg)
 }
 box(0,-14,13,2.8,1.4,accent||bg);box(0,-3,24,14,3,bg)
 box(0,10,8,2,1,bg)
})}
// Original Trans Jogja assets embedded in the supplied presentation.
let identity,armada,approvedStill,illustration,ami,ngi
function logo(x,y,s,invert=false){group(x,y,s,0,()=>{
 if(invert)box(0,0,520,146,31,white)
 c.drawImage(identity,-225,-47.32,450,94.64)
})}
// Use a clean crop from the original lockup. No wordmark in the watermark.
function symbol(x,y,w){
 c.drawImage(identity,0,0,220,220,x-w/2,y-w/2,w,w)
}
function partner(image,x,y,h){
 const w=h*image.width/image.height
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(image,x-w/2,y-h/2,w,h)
 c.restore()
}
function watermark(){
 const visible=at(3,3.28)*(1-at(19.1,19.32))
 if(visible===0)return
 // Composite the full row first, so fading it never changes the logos' contrast.
 group(X,(V?83:38)-7*(1-visible),V?1:.81,0,()=>{
  c.drawImage(brandRow,-127,-52,254,110)
 },visible*.97)
}
let brandRow
function makeBrandRow(){
 const old=c, res=3
 brandRow=createCanvas(254*res,110*res)
 c=brandRow.getContext('2d')
 c.scale(res,res);c.translate(127,52)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.shadowColor='#002B2226';c.shadowBlur=8*res;c.shadowOffsetY=3*res
 box(0,0,202,62,18,'#FFFFFFF7')
 c.shadowColor='transparent';c.shadowBlur=c.shadowOffsetY=0
 for(const x of [-33,33])box(x,0,1.2,30,.6,'#D6E5DB')
 partner(ami,-66,0,46)
 symbol(0,0,41)
 partner(ngi,66,0,36)
 c=old
}
function partnerCredits(){
 const show=at(20.03,20.37)
 group(X,(V?958:627)+12*(1-show),V?1:.9,0,()=>{
  partner(ami,-54,0,65)
  box(-4,0,1.5,43,.75,'#B7CEBF')
  partner(ngi,50,0,49)
 },show)
}
function base(){
 rect(0,0,W,H,0,grad(0,H,W,0,['#ECFAF2','#FCFDF9','#E2F8E8']))
 halo(X-170+30*sin(t*1.6),Y+140,530,'#bcffde5e')
 halo(W-60,H-10,370,'#f4ffbc63')
}
// Original repeating four-petal kawung accent.
function motif(x,y,n,s,alpha,color=grass){
 group(x,y,s,0,()=>{
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
 const k=1-Math.hypot(i,j)/(n+.5);if(k<0)continue
 group(i*68,j*68,1,0,()=>{for(let a=0;a<4;a++)group(0,0,1,pi/2*a,()=>{
  line('M4 4C3 23 14 30 29 29C30 13 22 4 4 4Z',color,2.2)
  dot(16,16,2.3,color)
 });dot(0,0,2.1,color)},k)
 }
 },alpha)
}
function pointer(x,y,s,r=-.28){
 group(x,y,s,r,()=>{
  shadow(7,4,'#07282145')
  pathDraw('M1 -2L1 37Q1 43 6 39L15 30L22 45Q23 48 27 46L33 43Q36 42 34 38L27 24L40 23Q45 22 41 18L6 -5Q1 -8 1 -2Z',ink,white,3.5)
  shadow()
 })
}
function tugu(x,y,s){group(x,y,s,0,()=>{
 c.fillStyle='#00382125';c.beginPath();c.ellipse(0,0,58,9,0,0,tau);c.fill()
 for(let i=0;i<3;i++)rect(-45+i*5,-7-i*6,90-i*10,8,2,['#88B49D','#D7EADF','#FCFFF4'][i])
 const edge='#145C43'
 pathDraw('M-25 -20L-22 -64L-12 -73L-8 -121L8 -121L12 -73L22 -64L25 -20Z','#FEFFEB',edge,2.7)
 pathDraw('M6 -120L11 -73L21 -63L23 -22L10 -22Z','#B6D8B4')
 for(let [w,h] of [[56,25],[57,64],[39,72],[29,119],[21,128]]){box(0,-h,w,6,1,sun);stroke(edge,2.2)}
 pathDraw('M-7 -132L0 -161L7 -132Z',sun,edge,2)
 box(0,-44,18,22,2,edge);dot(0,-45,5,sun);dot(0,-45,2.5,edge)
})}

function tree(x,y,s){group(x,y,s,0,()=>{
 box(0,-9,4,21,2,'#236546');dot(0,-20,12,'#69CE79');dot(-5,-22,7,'#99E888')
})}
// North-up local projection in metres, shared by the phone and both map views.
const city=require('./assets/peta.json')
const {tugu:mon,station:stn,shelter:sh}=city.landmarks
let mapCache
function makeMap(){
 const old=c,k=Math.min(1.2,Q*.82)
 mapCache=createCanvas(Math.ceil(2650*k),Math.ceil(1780*k));c=mapCache.getContext('2d')
 c.scale(k,k);c.translate(1325,890);c.lineCap='round';c.lineJoin='round'
 rect(-1325,-890,2650,1780,0,'#EBF1E9')
 function layer(name,color,w=0){
  c.beginPath()
  for(const part of city.features[name]){
   c.moveTo(...part[0])
   for(let i=1;i<part.length;i++)c.lineTo(...part[i])
   if(!w)c.closePath()
  }
  if(w)stroke(color,w);else{c.fillStyle=color;c.fill()}
 }
 layer('block','#DCE8DF');layer('park','#ADE5BC')
 layer('river','#C7EAD8',54);layer('river','#95D8F0',37);layer('river','#ACE1F2',20)
 layer('lane','#F7FAF3',3.5);layer('street',white,9)
 layer('connector','#FDFEFA',16);layer('major','#DDE6D9',27)
 layer('major',white,24);layer('major','#FFE4A3',14)
 layer('rail','#FFFFFF',7);layer('rail','#B4C7BD',4.5)
 c.setLineDash([4,8]);layer('rail','#F5F8F1',2.8);c.setLineDash([])
 c=old
}
function map(x,y,s){
 if(!mapCache)makeMap()
 c.drawImage(mapCache,x-1325*s,y-890*s,2650*s,1780*s)
}
function sign(x,y,str,sz,primary=false,align='center'){
 const w=width(str,sz,800,-.022)+sz*1.5
 const px=x+(align==='left'?w/2:align==='right'?-w/2:0)
 shadow(8,3,'#00302624');box(px,y,w,sz*1.94,sz*.56,primary?pine:white);shadow()
 type(str,px,y-1,sz,primary?white:pine,800,'center',-.022)
}
function station(x,y,s){group(x,y,s,0,()=>{
 c.fillStyle='#00422D25';c.beginPath();c.ellipse(0,1,83,9,0,0,tau);c.fill()
 // Station facade with the distinctive stepped gable and clock.
 rect(-70,-36,140,34,2,'#FAFCF7');stroke('#285E55',2.5)
 rect(-74,-42,148,8,2,'#156044')
 for(const j of [-1,1]){
  for(let z=0;z<3;z++){
   const a=j*(32+14*z)
   box(a,-18,8,22,1,'#1B5654');line('M'+(a-4)+' -21h8',white,1.4)
  }
  box(j*45,-4,51,6,1,'#C6DBCC')
 }
 pathDraw('M-23 0V-47H-17V-55H-11V-62H11V-55H17V-47H23V0Z',white,'#295950',2.5)
 box(0,-15,29,29,1,'#124643');box(0,-15,2,29,1,'#CED9BA')
 box(0,-31,41,4,1,sun)
 dot(0,-45,8.5,pine);dot(0,-45,6.6,white);line('M0 -50V-45L4 -43',pine,1.6)
 box(0,-1,149,4,2,'#38675B')
})}
function compass(x,y,size=1){
 group(x,y,size,0,()=>{
 shadow(10,4,'#154C2834');dot(0,0,37,white);shadow()
 type('U',0,-17,14,pine,800)
 pathDraw('M0 -7L14 22L0 15L-14 22Z',pine)
 pathDraw('M0 -7L14 22L0 15Z',sun)
 })
}
function credit(x,y,s){
 group(x,y,s,0,()=>{
 box(0,0,319,32,7,'#FFFFFFEA')
 type('© OpenStreetMap contributors',0,-1,18,'#3B564E',700,'center',-.005)
 })
}
// Travel along the final section of 1B, not from the monument.
const coords=city.route,distances=[0]
for(let i=1;i<coords.length;i++)distances.push(distances.at(-1)+Math.hypot(coords[i][0]-coords[i-1][0],coords[i][1]-coords[i-1][1]))
const total=distances.at(-1)
function point(p){
 const d=clamp(p)*total
 let i=1
 while(i<coords.length-1 && distances[i]<d)i++
 const f=clamp((d-distances[i-1])/Math.max(.0001,distances[i]-distances[i-1]))
 return coords[i].map((v,j)=>mix(coords[i-1][j],v,f))
}
function routeLine(p,col,w){
 c.beginPath();c.moveTo(...coords[0])
 for(let i=1;i<coords.length&&distances[i]<p*total;i++)c.lineTo(...coords[i])
 c.lineTo(...point(p));stroke(col,w)
}
function phoneMap(){
 rect(-186,14,372,790,0,'#EBF1E9')
 let s=.238,px=0,py=423
 map(px,py,s)
 group(px,py,s,0,()=>{
 routeLine(1,white,40);routeLine(1,grass,24)
 })
 tugu(px+mon[0]*s,py+mon[1]*s,.364)
 sign(px+mon[0]*s-26,py+mon[1]*s-12,'Tugu Jogja',12.4,false,'right')
 station(px+stn[0]*s,py+stn[1]*s-3,.466)
 sign(-35,py+stn[1]*s-56,'Stasiun Tugu',13.4)
 const [bx,by]=point(at(2.08,4.66,smooth)*.69)
 badge(px+bx*s,py+by*s,.73)
 group(px+sh[0]*s,py+sh[1]*s,at(2.98,3.44,back),0,()=>{
 dot(0,0,7.5,white);dot(0,0,5,pine)
 sign(-51,17,'Intermoda',13.4,true)
 })
 type('Gowongan',-106,383,12,'#729386',700)
 group(84,411,1,-1.448,()=>type('Jl. Margo Utomo',0,0,10.4,'#58766B',700))
 credit(-94,603,.54)
}
function mapCamera(q){
 const k=at(8.07,8.89,out),s=(V?.613:.511)+.028*k+.011*sin(q*pi)
 return {cx:X+(V?-21:0)+mix(-18,22,q),cy:V?mix(666,628,q):mix(381,373,q),s}
}
function route(){
 const q=at(8.35,10.56,smooth)
 const {cx,cy,s}=mapCamera(q)
 const loc=([x,y])=>[cx+x*s,cy+y*s]
 const [bx,by]=loc(point(q)), [tx,ty]=loc(mon),[sx,sy]=loc(stn),[dx,dy]=loc(sh)
 rect(0,0,W,H,0,'#EBF1E9');map(cx,cy,s)
 rect(0,0,W,H,0,'#F5FCF421')
 // Soft falloff at the edge of the bounded map.
 for(const [x,y,x2,y2] of [[0,0,0,V?222:76],[0,H,0,H-(V?245:40)],[0,0,85,0],[W,0,W-85,0]]){
 rect(0,0,W,H,0,grad(x,y,x2,y2,['#EBF1E9','#EBF1E900']))
 }
 group(cx,cy,s,0,()=>{
 shadow(10,4,'#004C3022');routeLine(1,white,24/s);shadow()
 routeLine(1,'#96D6B1',14/s);routeLine(q,grass,14/s)
 })
 const [mx,my]=loc([235,-72])
 group(mx+19,my,1,-1.448,()=>type('Jl. Margo Utomo',0,0,17,'#557669',700,'center',-.01))
 let label=loc([-265,-97])
 type('GOWONGAN',...label,V?18:20,'#749589',700,'center',.122)
 if(!V){
 type('KOTABARU',...loc([783,-56]),19,'#749589',700,'center',.12)
 type('BUMIJO',...loc([-750,-42]),19,'#749589',700,'center',.12)
 }
 const [rx,ry]=loc([-8,375])
 group(rx+(V?35:0),ry+51,1,.047,()=>type('Jl. Pasar Kembang',0,0,V?17.4:19,'#395E55',700,'center',-.01))
 group(tx,ty,at(8.01,8.63,back),0,()=>{
  tree(-44,-3,.91);tree(43,-3,.79);tugu(0,-2,V?.682:.661)
  sign(V?-54:54,-46,'Tugu Jogja',V?22:24,false,V?'right':'left')
 })
 group(sx,sy,at(8.08,8.62,back),0,()=>{
  station(0,-2,V?.82:.75)
  sign(0,-83,'Stasiun Tugu',V?23:24)
 })
 group(dx,dy,at(8.14,8.73,back),0,()=>{
  if(V){
    line('M0 0V59',pine,3.6);sign(4,79,'Intermoda',24,true)
  }else{
    line('M0 0H-69',pine,4);sign(-53,0,'Shelter Intermoda',24,true,'right')
  }
  dot(0,0,23,white);dot(0,0,18,pine);dot(0,0,9,lime)
 })
 const [ax,ay]=loc(coords[0])
 dot(ax,ay,12,white);dot(ax,ay,8,grass)
 const arrival=at(10.31,10.74,out)
 if(arrival>0)group(dx,dy,1,0,()=>ring(0,0,39+20*arrival,0,tau,leaf,6),1-arrival)
 group(bx,by,at(8.19,8.53,back)*(1+.08*sin(pi*arrival)),0,()=>{
 shadow(14,6,'#004C3452');dot(0,0,37,white);shadow();dot(0,0,32,pine);bus(0,0,.93,lime,pine)
 })
 group(V?X-18:284,V?179:86,at(8.13,8.63,back)*(V?1:.968),0,()=>{
 shadow(12,5,'#00443213');box(0,0,V?511:485,88,46,pine);shadow()
 type('Pantau posisi bus.',0,-2,V?45:42,white)
 })
 compass(V?77:W-82,V?297:86,.89)
 credit(V?X-16:W-170,V?1012:H-33,V?.89:.92)
}

function intro(){
 base()
 motif(35,H-10,5,1.25,.2);motif(W-35,10,5,1.25,.2)
 let leave=at(1.43,1.99,ease)
 group(X,Y-10,1+.018*t+leave*.58,0,()=>{
 let size=V?73:87
 let first=width('Turun',size),second=width('di Stasiun',size)
 let words=[['Turun',-second/2-11,-size*.67,-.075],['di Stasiun',first/2+11,-size*.67,.22],['Yogyakarta?',0,size*.57,.48]]
 words.forEach(([str,x,y,st],i)=>{
 let p=at(st,st+.38,back)
 group(x,y+54*(1-p)-leave*100*(i===2?-1:1),.64+.36*p,(1-p)*.065,()=>type(str,0,0,size,i===2?grass:ink),at(st,st+.13))
 })
 let len=at(.68,1.09,out)
 if(len>0)group(-size*2.66,size*1.44,size/71,0,()=>{
 c.setLineDash([420*len,460]);line('M0 0Q135 -25 354 -8',lime,9);c.setLineDash([])
 })
 },1-at(1.47,1.76))
 let pop=at(1.43,1.88,back)
 if(pop>0)group(X,Y,pop,(1-pop)*.12,()=>{
 dot(0,0,105,white);c.drawImage(identity,0,0,219,220,-74,-74,148,148)
 ring(0,0,130,-1.65,1.1,grass,5);dot(130*cos(1.1),130*sin(1.1),10,lime)
 },at(1.43,1.68))
}
// The close-up of the phone and the search panel share a single search field.
function searchBar(x,y,w,h,typed,focus=0){
 group(x,y,1,0,()=>{
 shadow(17,5,'#025E3617');box(0,0,w,h,h/2,white);shadow()
 stroke(focus?grass:'#E2EEE6',focus?2.6:1.6)
 const left=-w/2
 pin(left+h*.53,1,h/92,grass,lime)
 type(typed,left+h*.99,-1,h*.367,focus?ink:grey,700,'left',-.031)
 if(focus&&t<5.98)box(left+h*.99+width(typed,h*.367,700,-.031)+3,0,2.5,h*.46,1,grass)
 dot(-left-h/2,0,h*.386,focus?pine:lime)
 lens(-left-h/2,0,h/77,focus?white:pine)
 })
}
function badge(x,y,s){group(x,y,s,0,()=>{
 shadow(14,5);dot(0,0,29,white);shadow();dot(0,0,25,pine);bus(0,0,.75,lime,pine)
})}
function phone(){
 let p=at(2.00,2.82,out), zoom=at(4.03,4.83,ease),pop=at(3.02,3.35,back)
 let cy=(V?404:94)+(1-p)*280+sin((t-2)*2.9)*4-zoom*(V?135:9)
 let scale=(V?1.28:1.055)*(.64+.36*p)*(1+zoom*.88)
 rect(0,0,W,H,0,grad(0,H,W,0,['#00A35F','#00855B','#026448']))
 halo(X,Y+15,660,'#53F68EAF')
 const orb=t*2.5-7.5
 group(X,V?Y+55:Y+80,V?1.13:1.25,0,()=>{
 c.scale(1,.8)
 // Fade the orbit beneath the two side headings.
 const fade=col=>V?col:grad(0,-158,0,-2,[col,'#FFFFFF00','#FFFFFF00','#FFFFFF00',col])
 ring(0,0,324,0,tau,fade('#C2FFBB57'),1.3)
 for(const v of [0,pi]){
 const angle=orb+v,col=v?white:lime
 const glow=fade(col)
 ring(0,0,324,angle-.54,angle,glow,8)
 dot(324*cos(angle),324*sin(angle),9,glow)
 }
 },p*(1-zoom))
 let side1=at(2.67,3.16,back),side2=at(3.07,3.51,back)
 if(V){
 group(X,181+45*(1-side1),side1,0,()=>type('Lanjut naik',0,0,73,white),1-zoom)
 group(X,264+45*(1-side2),side2,0,()=>type('Trans Jogja.',0,0,73,lime),1-zoom)
 }else{
 group(X-425+57*(1-side1),Y,side1,0,()=>type('Lanjut naik',0,0,51,white),1-zoom)
 group(X+425-57*(1-side2),Y,side2,0,()=>type('Trans Jogja.',0,0,52,lime),1-zoom)
 }
 group(X,cy,scale,.16*(1-p)-.013*sin(t*2),()=>{
 shadow(49,23,'#002C237A');rect(-199,0,398,820,59,'#141B1B');shadow()
 rect(-197.5,1.5,395,817,57.5,grad(-200,0,194,7,['#4C5557','#E7F2F0','#657571','#DCEBE6','#41514F']))
 rect(-194,5,388,809,54,'#080D10')
 for(let [x,y,h] of [[-200,143,30],[-200,203,57],[-200,276,57],[200,213,82]])box(x,y,h?3:2,h,1,'#465453')
 c.save();rect(-185,14,370,790,47);c.clip()
 phoneMap()
 rect(-185,13,370,212,24,pine);rect(-185,13,370,110,0,pine)
 motif(177,183,3,.75,.21,lime)
 logo(0,117,.58,true)
 type('18.29',-122,41,13.7,white,800,'center',-.01)
 box(0,43,104,29,15,'#050908');dot(36,43,6,'#192829');dot(36,43,2.5,'#293D4F')
 for(let i=0;i<4;i++)rect(94+i*4.5,46-i*2.3,3.2,3.4+i*2.3,1,white)
 rect(129,39,20,10,2.2,white);rect(150,42,1.7,4,1,white)
 searchBar(0,216,322,58,'Cari halte')
 rect(-184,708,368,151,26,white)
 type('Halte terdekat',-152,745,22,pine,800,'left')
 
 box(0,791,100,4,2,ink)
 c.restore()
 })
 let drive=at(2.8,3.73,out)
 let busWidth=V?406:415
 group((V?X+166:X+322)+(1-drive)*780+zoom*(-1300)-39*at(3.5,4.31),V?H-107:H-131,1,0,()=>{
 c.drawImage(armada,-busWidth/2,-busWidth*.395,busWidth,busWidth*.666)
 })
}
function wipe(u,col,reverse=false){
 if(u<=0)return
 group(X,Y,1,reverse?-.34:-.52,()=>{
 const edge=-940+u*2040
 pathDraw('M-1400 -1150H'+edge+' Q'+(edge-488)+' 0 '+edge+' 1150H-1400Z',col)
 })
}
function chips(x,y,size=1){
 group(x,y,size,0,()=>{for(const [i,[code,color]] of [['1B','#D85569'],['3B','#C56216'],['8','#025B95'],['L-1','#AE4B98']].entries()){
 box(i*53,0,46,42,8,color);type(code,i*53,-1,20,white,800)
 }})
}
function search(){
 base();halo(X,Y,500,'#97F2BD87')
 const select=at(6.69,7.28,ease),leave=at(7.69,8.34,ease)
 const s=V?.8:1.04,x=X-(V?15:0),y=Y-(V?31:0)
 let typed='Intermoda'.slice(0,Math.floor(at(4.92,5.59,x=>x)*9.93))
 group(x,y,s*(1+.28*leave),0,()=>{
 const show=at(5.59,6.2,back)
 c.save();c.globalAlpha*=1-select*.97
 if(select>.05)c.filter='blur('+select*6*Q+'px)'
 type('Cek rute bus.',0,-176,62,pine)
 searchBar(0,-48,640,92,typed,1)
 c.restore()
 let press=sin(pi*at(6.64,6.90))
 group(0,116*(1-select)+55*(1-show),show*(1+.109*select-.069*press),0,()=>{
 shadow(19+select*16,5+select*14,'#015A4420');box(0,0,640,170,32,white);shadow()
 stroke(select>.1?grass:'#DEEDE4',select>.1?2.5:1.2)
 dot(-254,-7,38,'#D8FBE6');bus(-254,-7,1.02,grass,'#D8FBE6')
 type('Intermoda St. Yogya',-190,-32,38,ink,800,'left',-.03)
 chips(-163,33,1)
 dot(250,0,35,lime);arrow(250,0,1.16,pine)
 },show)
 const cursor=at(6,6.69,out)
 let click=at(6.707,7.05,out)
 group(247+(1-cursor)*159,123+(1-cursor)*240-select*112,1,0,()=>{
 if(click>0&&click<1)ring(1,-4,click*51,0,tau,'#0EC878'+Math.round((1-click)*255).toString(16).padStart(2,'0'),3)
 pointer(0,0,1.38-.22*sin(pi*at(6.63,6.87)))
 },cursor*(1-at(6.97,7.34)))
 },1-leave)
}

function green(){
 rect(0,0,W,H,0,pine)
 halo(X,Y,670,'#00A956AB')
 motif(W-46,0,6,1.47,.17,lime);motif(46,H,6,1.47,.17,lime)
}
function arrivals(){
 green()
 const leave=at(12.27,12.55,x=>x*x)
 group(X,Y-(V?296:101)*leave,(V?.88:1.12)*(1-.19*leave),0,()=>{
  let p=at(10.66,11.1,back)
  group(0,-155+(1-p)*60,p,0,()=>type('Bus tiba kapan?',0,0,68,white))
  group(0,53,at(10.72,11.19,back),0,()=>{
   shadow(16,10,'#002C2333');box(0,0,620,305,37,white);shadow()
   pin(-260,-102,.84,grass);type('Intermoda St. Yogya',-227,-103,30,pine,800,'left')
   type('Estimasi tiba',262,-103,22,grey,700,'right',-.02)
   line('M-275 -60H275M-275 39H275','#E5EEE9',1.8)
   for(let i=0;i<2;i++){
    const k=at(10.96+i*.39,11.4+i*.39,back)
    group(0,(i?91:-10)+39*(1-k),1,0,()=>{
     box(-238,0,66,66,16,i?'#D85569':'#025B95')
     type(i?'1B':'8',-238,0,30,white)
     type(i?'Ngabean':'Terminal Jombor',-172,0,28,ink,700,'left',-.03)
     type(i?'1 menit':'< 1 menit',266,-3,38,grass,800,'right')
    },k)
   }
  })
  type('Contoh estimasi',0,252,21,'#D2E8DC',550,'center',-.01)
 },1-at(12.33,12.55))
 if(t>12.48){
 const a=at(12.51,12.98,back),b=at(13.01,13.5,back)
 group(X,Y,1+.045*at(13.1,14.56),0,()=>{
 group(0,-62+56*(1-a),a,0,()=>type('Kalau haltenya,',0,0,V?68:84,white))
 group(0,44+72*(1-b),b,0,()=>type('ramai nggak?',0,0,V?77:100,lime))
 },1-at(14.29,14.83))
 }
}
function camera(x,y,s,col){
 group(x,y,s,0,()=>{
 rect(-17,-10,34,24,5,col);box(0,-10,17,8,2,col)
 dot(0,2,8.3,pine);dot(0,2,4.4,col)
 })
}
// A deliberately still, illustrated snapshot, not a simulated security stream.
function still(){
 c.save();rect(-243,-74,486,219,15);c.clip()
 if (approvedStill) {
  // Fit the approved frame without cropping its timestamp or distorting people.
  const k = Math.min(486 / approvedStill.width, 219 / approvedStill.height)
  const w = approvedStill.width * k, h = approvedStill.height * k
  rect(-243,-74,486,219,0,pine)
  c.drawImage(approvedStill,-w/2,35.5-h/2,w,h)
  c.restore()
  return
 }
 c.drawImage(illustration,-243,-74,486,219)
 box(156,-44,142,34,12,'#061F2BE8')
 type('ILUSTRASI',156,-45,17,white,800,'center',.05)
 c.restore()
}
function snapshot(){
 const entry=at(14.68,15.47,back),snap=at(15.36,16.1,ease),review=at(16.49,16.98,out)
 group(0,(1-entry)*166,entry*(1+.058*snap),0,()=>{
 shadow(30,17,'#022B2248');rect(-270,-282,540,564,36,white);shadow()
 rect(-270,-282,540,85,32,'#00644E');rect(-270,-235,540,38,0,'#00644E')
 pin(-229,-239,.8,white,'#00644E')
 type('Intermoda St. Yogya',-201,-240,27,white,800,'left',-.025)
 chips(95,-239,.74)
 type('Halte Snapshot',-239,-158,32,ink,800,'left',-.025)
 box(174,-157,126,37,18,'#FFF3EF');stroke('#D98B8B',1.6)
 type('CCTV',161,-158,21,'#AC3D40',800,'center',.01);dot(216,-157,5.5,'#D3494E')
 box(0,-108,486,44,11,'#FFF7DA')
 group(-213,-110,.78,0,()=>{
 for(let i of [-1,1,0]){dot(i*12,i?1:-4,i?5:6,'#976611');box(i*12,i?10:7,13,8,4,'#976611')}
 })
 type('SEDANG',-184,-110,19,'#87560D',800,'left',.015)
 box(80,-108,294,10,6,'#FBEAAF')
 rect(-67,-113,155*review,10,5,'#EFA800')
 still()
 if(snap<1){
  const h=220*(1-snap)
  rect(-244,-75,488,h/2+1.6,0,pine);rect(-244,146-h/2-1.6,488,h/2+1.6,0,pine)
  camera(0,34,(1-snap)*2.4,lime)
 }
 group(0,0,1,0,()=>rect(-244,-75,488,221,14,white),.64*(1-at(16.04,16.34))*at(15.95,16.04))
 const last=at(16.34,16.91,back)
 group(0,200+13*(1-last),1,0,()=>{
 ring(-219,1,15,0,tau,grass,3);line('M-219 -8V1L-212 5',grass,3)
 type('Foto diperbarui tiap',-187,-1,25,pine,700,'left',-.02)
 const p=at(17.09,17.52,back)
 group(133,0,1+.13*sin(pi*at(17.09,17.55)),0,()=>{
 box(0,0,135,46,13,'#DDF3D5')
 type('10 detik',0,-1,25,grass,800,'center',-.02)
 },.45+.55*clamp(p))
 },last)
 box(0,253,110,5,3,'#C5D5D0')
 })
}
function feature(){
 const enter=at(14.35,14.94,back),k=at(14.62,15.17,out)
 const bg=grad(0,0,W*.65,H,['#00523E','#008455','#006252'])
 rect(0,0,W,H,0,bg)
 motif(W-5,0,6,1.43,.19,lime);motif(0,H-2,5,1.25,.14,lime)
 halo(V?X:X+298,Y+80,580,'#73FFB171')
 let x=V?X-15:334
 group(x,V?177:202,enter,0,()=>{
 box(0,0,228,52,26,lime);camera(-80,0,.86,pine);dot(-80,1.7,6,lime);dot(-80,1.7,3,pine)
 type('FITUR BARU',17,-1,22,pine,800,'center',.045)
 })
 group(x,V?295:341,1,0,()=>{
 group(0,-39+43*(1-k),1,0,()=>type('Pantau CCTV',0,0,V?70:71,white),k)
 group(0,43+43*(1-k),1,0,()=>type('Shelter Intermoda',0,0,V?58:60,white),k)
 group(0,116+50*(1-k),1,0,()=>type('Stasiun Yogyakarta',0,0,V?37:39,'#FFE367',700,'center',-.026),k)
 })
 group(V?X-19:938,V?744:374,V?.947:.982,0,()=>snapshot())
}
function end(){
 base()
 motif(22,H,5,1.3,.18);motif(W,3,5,1.3,.16)
 const a=at(19.24,19.84,back),b=at(19.82,20.39,back)
 group(X,Y-(V?91:74)+(1-a)*80,a*(V?1.08:1.34),0,()=>logo(0,0,1))
 group(X,Y+(V?69:79)+(1-b)*30,b,0,()=>{
 box(0,0,V?551:609,91,46,pine)
 type('Cek Halte Snapshot',-25,-1,V?39:44,white,800,'center',-.026)
 type('di aplikasi Trans Jogja',0,94,V?30:32,pine,700,'center',-.02)
 dot(V?230:258,0,31,lime);arrow((V?230:258)+3*sin(t*5),0,.98,pine)
 })
 partnerCredits()
}
function frame(time){
 t=time
 c.save();c.scale(Q,Q);c.lineJoin='round';c.lineCap='round'
 if(t<2.45){
  intro()
  if(t>1.9){
   c.save();let k=at(1.9,2.45,ease);c.beginPath();c.arc(X,Y,875*k,0,tau);c.clip();phone();c.restore()
  }
 }else if(t<4.69)phone()
 else if(t<8.17)search()
 else if(t<10.94)route()
 else if(t<14.6)arrivals()
 else if(t<19.46)feature()
 else end()
 if(t>=14.19&&t<14.6)dot(X,Y,820*at(14.19,14.6,ease),lime)
 if(t>=14.6&&t<15.09){
 c.save();c.beginPath();c.rect(-5,-5,W+10,H+10);c.arc(X,Y,820*at(14.60,15.09,out),0,tau,true);c.fillStyle=lime;c.fill('evenodd');c.restore()
 }
 if(t>=19.01&&t<19.46)wipe(at(19.01,19.46),lime)
 if(t>=19.46&&t<19.85){c.save();c.translate(W,H);c.rotate(pi);wipe(1-at(19.46,19.85),lime);c.restore()}
 if(t>=4.25&&t<5.05){
  let k=(t-4.25)/.8
  if(t<4.69){
   wipe(clamp(k*2.13),lime);wipe(clamp(k*2.13-.09),grass)
  }else{
   c.save();c.translate(W,H);c.rotate(pi)
   wipe(clamp((1-k)*2.38),grass)
   c.restore()
  }
 }
 if(t>7.81&&t<8.49){
  let k=(t-7.81)/.68
  if(t<8.17){wipe(clamp(k*2.4),pine,true);wipe(clamp(k*2.4-.155),lime,true)}
  else{c.save();c.translate(W,H);c.rotate(pi);wipe(clamp((1-k)*2.73),lime,true);c.restore()}
 }
 if(t>=10.51&&t<10.94){
  const k=at(10.51,10.94,ease)
  const {cx,cy,s}=mapCamera(1);let x=mix(cx+s*sh[0],X,k),y=mix(cy+s*sh[1],Y,k)
  dot(x,y,870*k,lime);c.save();c.beginPath();c.arc(x,y,870*at(10.55,10.94,ease),0,tau);c.clip();arrivals();c.restore()
 }
 watermark()
 c.restore()
 return screen
}
async function render(){
 const {loadImage}=require('@napi-rs/canvas')
 ;[identity,armada,illustration]=await Promise.all(['transjogja','bus','ilustrasi-halte'].map(f=>loadImage('assets/'+f+'.png')))
 ;[ami,ngi]=await Promise.all(['pt-ami','ngi'].map(f=>loadImage('assets/'+f+'.svg')))
 makeBrandRow()
 if (fs.existsSync('assets/snapshot.png')) approvedStill = await loadImage('assets/snapshot.png')
 const flag=process.argv.indexOf('--frames')
 if(flag>=0){
  for(let stamp of process.argv[flag+1].split(',')){
   let file=path.join(process.env.FRAMES_DIR||'.',(V?'v':'h')+stamp+'.png')
   fs.writeFileSync(file,frame(+stamp).toBuffer('image/png'))
  }
  return
 }
 const dst=process.env.OUTPUT||(V?'Trans-Jogja-Logo-9x16.mp4':'Trans-Jogja-Logo-16x9.mp4')
 const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',screen.width+'x'+screen.height,'-framerate',''+fps,'-i','pipe:0','-i','sfx.wav','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','2','-preset','veryfast','-crf','15','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','224k','-movflags','+faststart','-t',''+T,dst],{stdio:['pipe','inherit','inherit']})
 const done=new Promise((resolve,reject)=>{ff.on('error',reject);ff.on('close',v=>v===0?resolve():reject(new Error('ffmpeg exited with '+v)))})
 for(let i=0;i<T*fps;i++){
  const surface=frame(i/fps)
  const buf=Buffer.from(surface.data())
  if(!ff.stdin.write(buf))await new Promise(resolve=>ff.stdin.once('drain',resolve))
  if(i%fps===0)console.log(dst,i/fps+'/'+T+'s')
 }
 ff.stdin.end()
 await done
}
render().catch(e=>{console.error(e);process.exitCode=1})
