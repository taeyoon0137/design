# A small PNG reader for measuring: px.py FILE row Y | col X   prints where the color changes
import sys,subprocess
f,kind,at=sys.argv[1],sys.argv[2],int(sys.argv[3]); t=int(sys.argv[4]) if len(sys.argv)>4 else 24
w,h=map(int,subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=width,height','-of','csv=p=0:s=x',f]).decode().strip().split('x'))
crop=f'{w}:1:0:{at}' if kind=='row' else f'1:{h}:{at}:0'
b=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vf',f'format=rgba,crop={crop}','-f','rawvideo','-pix_fmt','rgba','-'])
p=[tuple(b[i:i+4]) for i in range(0,len(b),4)]
print(' '.join(f'{i}:{p[i][:3]}/{p[i][3]}' for i in range(1,len(p)) if max(abs(a-c) for a,c in zip(p[i],p[i-1]))>t))
