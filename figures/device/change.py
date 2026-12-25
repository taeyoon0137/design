# When does the screen above the bar change? Prints the seconds at which the top part of the crop differs from the frame before.
import subprocess,sys
for f in sys.argv[1:]:
    b=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vf','fps=60,crop=1206:270:0:2070,scale=60:14,format=gray','-f','rawvideo','-']); n=840
    c=[b[i:i+n] for i in range(0,len(b),n)]
    print(f,len(c)/60,[round(i/60,3) for i in range(1,len(c)) if max(abs(a-d) for a,d in zip(c[i],c[i-1]))>4][:40])
