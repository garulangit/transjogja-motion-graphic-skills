from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from pathlib import Path
import subprocess
from reportlab import rl_config

# Rebuild the public storyboard solely from local fonts, the logo and the two demo MP4s.
# Encode images as native binary PDF streams. No third-party metadata or attachments.
rl_config.useA85 = False
rl_config.invariant = True
base = Path(__file__).resolve().parent
stills = base / 'out' / 'storyboard'
stills.mkdir(parents=True, exist_ok=True)
for layout, ratio, times in [('v', '9x16', [17.9]), ('h', '16x9', [1, 3.7, 6.48, 9.55, 12, 14, 17.9, 21])]:
    video = base / 'materi' / f'Trans-Jogja-Logo-{ratio}.mp4'
    for t in times:
        subprocess.run([
            'ffmpeg', '-loglevel', 'error', '-y', '-ss', str(t), '-i', str(video),
            '-frames:v', '1', '-vf', 'scale=1120:630:flags=lanczos' if layout=='h' else 'scale=648:1152:flags=lanczos',
            str(stills / f'{layout}{t}.png')
        ], check=True)

W,H=1200,730
for i in (550,700,800):
 pdfmetrics.registerFont(TTFont('J'+str(i),str(base/'fonts'/f'PlusJakartaSans-{i}.ttf')))
d=canvas.Canvas(str(base/'out'/'Storyboard-Trans-Jogja.pdf'),pagesize=(W,H),pageCompression=1)
d.setTitle('Trans Jogja  |  Busnya kapan? Haltenya ramai?')
d.setAuthor('Promosi aplikasi Trans Jogja')
pine='#073F32';teal='#00835B';yellow='#FFC522';cream='#F8FAF5';ink='#103730';grey='#45645E';white='#FFFFFF';mint='#DBF4E6';light='#BDD5CC'
def fill(color):d.setFillColor(HexColor(color))
def rect(x,y,w,h,col,r=0):
 fill(col);d.roundRect(x,H-y-h,w,h,r,stroke=0,fill=1)
def circle(x,y,r,col):
 fill(col);d.circle(x,H-y,r,stroke=0,fill=1)
def txt(x,y,st,size=20,weight=550,col=ink,align='left',mx=None):
 f='J'+str(weight)
 if mx and pdfmetrics.stringWidth(st,f,size)>mx:size=mx*size/pdfmetrics.stringWidth(st,f,size)
 fill(col);d.setFont(f,size)
 {'left':d.drawString,'right':d.drawRightString,'center':d.drawCentredString}[align](x,H-y,st)
def para(x,y,st,w,size=19,lead=28,col=grey,weight=550):
 cur=''
 for chunk in st.split(' '):
  s=(cur+' '+chunk).strip()
  if cur and pdfmetrics.stringWidth(s,'J'+str(weight),size)>w:
   txt(x,y,cur,size,weight,col);y+=lead;cur=chunk
  else:cur=s
 if cur:txt(x,y,cur,size,weight,col)
 return y
def im(path,x,y,w,h=None,r=0):
 i=ImageReader(str(path));ow,oh=i.getSize();h=h or w*oh/ow
 d.saveState()
 if r:
  p=d.beginPath();p.roundRect(x,H-y-h,w,h,r);d.clipPath(p,stroke=0)
 d.drawImage(i,x,H-y-h,w,h,mask='auto');d.restoreState()
def still(id,x,y,w,r=13):
 im(stills/f'{id}.png',x,y,w,r=r)
def under(n,dark=False):
 col=light if dark else grey
 rect(58,677,1084,1,'#3B6C60' if dark else '#C5D9D0')
 txt(58,706,'TRANS JOGJA     /     PROMOSI APLIKASI',13,800,col)
 txt(1142,706,'0'+str(n)+'   /   05',14,800,col,'right')
 d.showPage()
def head(n,title,eyebrow,dark=False):
 rect(0,0,W,H,pine if dark else cream)
 rect(58,42,22,10,yellow,5);txt(93,53,eyebrow,15,800,yellow if dark else teal)
 txt(58,109,title,44,800,white if dark else pine)
def phone(id,x,y,w):
 h=w*16/9
 rect(x-11,y-11,w+22,h+22,'#0E2C28',37)
 rect(x-8,y-8,w+16,h+16,'#2C4942',33)
 rect(x-6,y-6,w+12,h+12,'#081C19',32)
 still(id,x,y,w,27)
 rect(x+w/2-35,y+7,70,12,'#081C19',6)
# 1
rect(0,0,W,H,cream)
im(base/'assets'/'transjogja.png',58,48,222)
txt(58,177,'VIDEO CONTOH   /   22 DETIK',17,800,teal)
txt(55,264,'Busnya kapan?',74,800,pine)
txt(55,347,'Haltenya ramai?',74,800,teal)
rect(59,373,114,8,yellow,4)
para(58,436,'Setelah turun di Stasiun Yogyakarta, penumpang bisa cek rute dan waktu tiba bus di aplikasi Trans Jogja. Sebelum berjalan ke halte, mereka juga bisa melihat seberapa ramai tempat menunggunya.',590,21,31,grey)
txt(58,582,'FITUR BARU',15,800,teal)
txt(58,624,'Pantau CCTV Shelter Intermoda',33,800,pine)
circle(964,342,273,mint);circle(1062,233,115,yellow)
phone('v17.9',777,73,307)
under(1)
# 2
head(2,'Dari turun kereta sampai menunggu bus','ALUR VIDEO     /     00–14,6 DETIK')
cards=[
 ('h1','00–02 dtk','Pertanyaan pembuka','Tiga bunyi pop mengiringi kata yang muncul. Garis kuning menegaskan lokasi.'),
 ('h3.7','02–04,7 dtk','Aplikasi dan armada','Setelah ponsel muncul, tiga logo masuk di tengah atas pada detik ke-3.'),
 ('h6.48','04,7–08,2 dtk','Pilih halte','Kata “Intermoda” muncul di kolom pencarian. Satu ketukan memperbesar kartu halte.'),
 ('h9.55','08,2–10,8 dtk','Posisi bus','Bus menyusuri Jl. Pasar Kembang ke Shelter Intermoda di sisi stasiun.'),
 ('h12','10,8–12,6 dtk','Estimasi tiba','Dua baris kedatangan muncul bergantian, masing-masing dengan bunyi pendek.'),
 ('h14','12,6–14,6 dtk','Pertanyaan kedua','Pertanyaan tentang kepadatan halte menjadi pengantar fitur baru.')]
for k,(fr,tm,title,desc) in enumerate(cards):
 x=58+(k%3)*368;y=139+267*(k//3)
 still(fr,x,y,290,10)
 rect(x,y+174,6,18,yellow,3)
 txt(x+16,y+189,title,17,800,pine)
 txt(x+340,y+189,tm,13.7,700,teal,'right')
 para(x,y+215,desc,338,15.3,20.4,grey)
under(2)
# 3
head(3,'Pantau CCTV Shelter Intermoda','FITUR BARU     /     14,6–22 DETIK',True)
still('h17.9',58,163,656,19)
txt(58,581,'Halte Snapshot',31,800,white)
para(58,616,'Penumpang bisa melihat kondisi Shelter Intermoda Stasiun Yogyakarta lewat foto CCTV yang diperbarui tiap 10 detik.',620,18,26,'#D8EFE5')
for tm,title,body,y in [
 ('14,6–16,0 DETIK','Kenalkan fiturnya','Lingkaran kuning membuka judul. Kartu Halte Snapshot muncul dengan ikon kamera.',180),
 ('16,0–19,5 DETIK','Perlihatkan kondisi halte','Bunyi rana mengiringi ilustrasi halte. Indikator “Sedang” menunjukkan contoh kepadatan. Foto diperbarui tiap 10 detik.',330),
 ('19,5–22,0 DETIK','Ajak penonton mencoba','Logo Trans Jogja tampil di atas ajakan. Logo kecil PT AMI dan NGI muncul di tengah bawah.',514)]:
 txt(761,y,tm,14,800,yellow)
 txt(761,y+34,title,23,800,white)
 para(761,y+66,body,366,17.8,25,'#D8EFE5')
under(3,True)

head(4,'Peta dan materi unggahan','CATATAN PRODUKSI     /     TRANS JOGJA')
still('h9.55',58,148,558,10)
txt(58,509,'Tiga penanda lokasi',25,800,pine)
para(58,548,'Tugu Jogja berada di timur laut Stasiun Tugu. Shelter Intermoda terletak di sisi barat daya stasiun. Peta memperlihatkan contoh segmen jalur 1B menuju shelter lewat Jalan Pasar Kembang.',568,18.2,26,grey)
txt(58,650,'Peta © OpenStreetMap contributors',14,700,teal)
d.linkURL('https://www.openstreetmap.org/copyright',(58,H-655,420,H-626))
rect(661,148,481,392,pine,24)
txt(691,192,'CAPTION TIKTOK / REELS',15,800,yellow)
y=para(691,234,'Turun di Stasiun Yogyakarta, lanjut naik Trans Jogja?',412,23,30,white,800)
y=para(691,y+42,'Cek rute, pantau posisi bus, dan lihat perkiraan waktu tibanya. Kalau haltenya, ramai nggak?',410,19,26,white)
y=para(691,y+37,'Sekarang kamu bisa intip kondisi Shelter Intermoda Stasiun Yogyakarta lewat Halte Snapshot. Foto CCTV diperbarui tiap 10 detik.',408,18.5,25,white)
txt(691,505,'#TransJogja   #HalteSnapshot   #Yogyakarta',16,700,yellow)
para(665,579,'Video 22 detik, 60 fps, format 9:16 dan 16:9. Ilustrasi AI pada kartu CCTV dan angka estimasi menunjukkan contoh penggunaan aplikasi.',456,17.6,25,grey)
under(4)
head(5,'Penempatan logo','IDENTITAS VISUAL     /     TRANS JOGJA')
for x,fr,tag,title,copy in [
(58,'h3.7','03,00 DETIK','Tiga logo di tengah atas','PT AMI, ikon Trans Jogja, dan NGI mulai muncul setelah ponsel terlihat. Ketiganya tetap di atas sampai transisi penutup.'),
(616,'h21','20,03 DETIK','Dua logo di tengah bawah','PT AMI dan NGI tampil kecil di bawah ajakan. Logo lengkap Trans Jogja tetap menjadi fokus utama di atasnya.')]:
 still(fr,x,145,526,14)
 txt(x,486,tag,15,800,teal)
 txt(x,528,title,26,800,pine)
 para(x,568,copy,505,18.2,26,grey)
under(5)
d.save()
