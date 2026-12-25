import subprocess,sys
for f in ['first','first-dark','splash','splash-dark']:
    n=40*87
    b=subprocess.check_output(['ffmpeg','-v','error','-i',f'shots/{f}.mov','-vf','fps=30,crop=1206:2300:0:200,scale=40:87,format=gray','-f','rawvideo','-'])
    c=[b[i:i+n] for i in range(0,len(b),n)]; r=[i for i in range(1,len(c)) if max(abs(a-d) for a,d in zip(c[i],c[i-1]))>6]
    print(f,round(len(c)/30,2),[round(i/30,2) for i in r])
