import json,numpy as np,math,subprocess,cv2,os
os.chdir('/home/claude/film2')
N=json.load(open('/tmp/figs.json'));F=N.index;print(N)
cam=(-10.6,4.3,-4.2);aim=(-11.3,0.9,-14)
yaw=math.atan2(-(aim[0]-cam[0]),-(aim[2]-cam[2]));pit=math.atan2(aim[1]-cam[1],math.hypot(aim[0]-cam[0],aim[2]-cam[2]))
fc=lambda x,z:math.atan2(cam[0]-x,cam[2]-z)
G=[(11,'coat_0',-11.9,0,-13.2,2.7),(11,'suit_0',-10.7,0,-17.8,3.5),(12,'coat_0',-11.9,0,-17.2,2.7)]
import random;random.seed(4)
P=[(-10.4,-9.0),(-12.0,-9.9),(-13.0,-11.6),(-10.9,-11.2),(-11.9,-12.6),(-10.2,-13.2),(-13.1,-14.2),(-11.3,-14.6),(-12.3,-16),(-10.4,-16.2),(-13.2,-17.6),(-11.4,-18),(-12.4,-20),(-10.6,-20.4),(-11.6,-22.6),(-12.8,-24.4)]
K=['coat_0','red_0','suit_0','gown_0','bare0_0','suit2_0','bare1_0','sheet_0']
for i,(x,z) in enumerate(P):G.append((13,K[(i*3+i//8)%8],x,0,z,fc(x,z)))
open('/tmp/figs_c.txt','w').write('\n'.join(f'{s} {F(n)} {x} {y} {z} {r}' for s,n,x,y,z,r in G)+'\n')
o=[]
for s in(11,12,10,13):o.append(' '.join(str(q) for q in[0,*cam,yaw,pit,0,66,3,1.0,1,1,1,1,0+100*s,*cam,yaw,pit]))
open('/tmp/cc.txt','w').write('\n'.join(o)+'\n')
