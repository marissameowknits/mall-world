import sys,os
from PIL import Image
n=sys.argv[2:];c=int(sys.argv[1]);w=1560//c;im=[Image.open(f's_{k}.png').convert('RGB') for k in n if os.path.exists(f's_{k}.png')];h=max(int(i.height*w/i.width) for i in im)
S=Image.new('RGB',(c*w,((len(im)+c-1)//c)*(h+2)))
for i,k in enumerate(im):S.paste(k.resize((w-2,int(k.height*w/k.width))),((i%c)*w,(i//c)*(h+2)))
S.save('sheet.png')
