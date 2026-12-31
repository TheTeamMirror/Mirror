# contact sheets without any library: ffmpeg does the tiling
import os, subprocess, sys
out, sirka, stlpce, *subory = sys.argv[1:]
chyba=[f for f in subory if not os.path.exists(f)]; subory=[f for f in subory if os.path.exists(f)]
if chyba: print('chyba:', *chyba)
if not subory: sys.exit()
args=['ffmpeg','-y','-v','error']
for f in subory: args+=['-i',f]
n=len(subory); st=int(stlpce); r=(n+st-1)//st
flt=''.join(f'[{i}:v]scale={sirka}:-2,pad=iw+8:ih+8:4:4:0x444444[v{i}];' for i in range(n))
if n>1:
    pos=[]
    for i in range(n):
        x='+'.join(['w0']*(i%st)) or '0'; y='+'.join(['h0']*(i//st)) or '0'; pos.append(f'{x}_{y}')
    flt+=''.join(f'[v{i}]' for i in range(n))+f'xstack=inputs={n}:layout={"|".join(pos)}:fill=0x222222[o]'
else: flt+='[v0]copy[o]'
subprocess.run(args+['-filter_complex',flt,'-map','[o]','-frames:v','1','-update','1',out],check=True)
