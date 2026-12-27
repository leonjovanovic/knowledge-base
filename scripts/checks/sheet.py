"""Pictures of chosen moments on one sheet.
python3 sheet.py OUT.jpg WxH light|dark atlas|blocks COLUMNS part:depth:step:time ...
Example: sheet.py a.jpg 1360x760 light atlas 2 tf:6:cross.k:.66 tf:3:cross:1"""
import sys,io
from PIL import Image
from shot import start
from playwright.sync_api import sync_playwright
out,size,theme,look,cols,*ms=sys.argv[1:]; w,h=map(int,size.split("x")); cols=int(cols); ims=[]
with sync_playwright() as p:
    b,pg=start(p,w,h,theme,**(dict(has_touch=True,is_mobile=True) if w<500 else {}))
    for m in ms:
        part,d,s,t=m.split(":"); pg.evaluate("a=>lessonTest.set(...a)",[part,int(d),int(s) if s.isdigit() else s,float(t),look]); pg.wait_for_timeout(650); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert("RGB"))
    print(pg.errs); b.close()
rows=-(-len(ims)//cols); S=Image.new("RGB",(cols*(w+8),rows*(h+8)),"red")
for i,im in enumerate(ims): S.paste(im,((i%cols)*(w+8),(i//cols)*(h+8)))
S.thumbnail((2000,2000)); S.save(out,quality=88)
