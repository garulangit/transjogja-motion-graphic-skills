import json,sys,subprocess,re
from fractions import Fraction
from pathlib import Path
path,cfg=sys.argv[1:]
c=json.loads(Path(cfg).read_text(encoding='utf8'))
streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',path]))['streams']
v=next(x for x in streams if x['codec_type']=='video')
a=next(x for x in streams if x['codec_type']=='audio')
assert (v['codec_name'],v['pix_fmt'],v['width'],v['height'])==('h264','yuv420p',c['width'],c['height'])
assert Fraction(v['avg_frame_rate'])==c['fps'] and int(v['nb_frames'])==round(c['seconds']*c['fps'])
assert (a['codec_name'],a['channels'],a['sample_rate'])==('aac',2,'48000')
assert all(abs(float(x['duration'])-c['seconds'])<.06 for x in [a,v])
log=subprocess.run(['ffmpeg','-nostdin','-xerror','-i',path,'-af','volumedetect','-f','null','-'],stderr=subprocess.PIPE,text=True,check=True).stderr
peak=float(re.search(r'max_volume: ([-.0-9]+) dB',log)[1])
assert -65<peak<=-1,peak
print('OK',v['width'],v['height'],v['nb_frames'],'frames, AAC stereo, peak',peak,'dBFS')
