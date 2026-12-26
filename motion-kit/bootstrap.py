import sys,subprocess,shutil,importlib.util
if not importlib.util.find_spec('PIL'):
    subprocess.check_call([sys.executable,'-m','pip','install','Pillow>=10,<14'])
for tool in ['ffmpeg','ffprobe']:
    if not shutil.which(tool): sys.exit('Pasang FFmpeg lengkap dan tambahkan ke PATH: '+tool)
assert 'libx264' in subprocess.check_output(['ffmpeg','-hide_banner','-encoders'],text=True)
print('Pillow, ffmpeg, libx264, ffprobe OK')
