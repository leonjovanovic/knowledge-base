"""Every question with a drawing: ask.py OUT LOOK W H THEME COLS [only…]. Also says which questions don't fit on one line, which notes scroll, and which answers were never opened."""
import io,sys
from shot import start
from PIL import Image
from playwright.sync_api import sync_playwright
out,look,W,H,th,cols,*only=sys.argv[1:]; W,H,cols=int(W),int(H),int(cols); ims=[]
with sync_playwright() as p:
    b,pg=start(p,W,H,th); two=[]; long=[]; seen=set()
    q=pg.evaluate("()=>[Object.keys(TOPIC.questions).filter(id=>!BY[id]),Object.entries(TOPIC.questions).filter(([,l])=>l.some(k=>!TOPIC.answers[k])||l.filter(k=>!TOPIC.answers[k].star).length>4||l.filter(k=>TOPIC.answers[k].star).length>1).map(([k])=>k),Object.keys(TOPIC.answers).filter(k=>!Object.values(TOPIC.questions).flat().includes(k)),Object.values(TOPIC.answers).filter(a=>a.show&&!DRAWINGS[a.show]).length]"); print("no such step, wrong list, never used, no drawing:",q)
    for id,ks in pg.evaluate("()=>Object.entries(TOPIC.questions)"):
        for d in range(pg.deep,0,-1):
            if id in pg.evaluate("d=>lessonTest.count(TREE.id,d)",d): break
        pg.evaluate("a=>lessonTest.set(...a)",[pg.root,d,id,1,look])
        r=pg.evaluate("()=>[[...document.querySelectorAll('.qr')].filter(e=>e.offsetHeight>36).map(e=>e.innerText),$('note').scrollHeight-$('note').clientHeight]")
        two+=[x for x in r[0]]
        if r[1]>2: long.append((id,r[1]))
        for i,k in enumerate(ks):
            show=pg.evaluate("k=>TOPIC.answers[k].show||''",k); new=k not in seen; seen.add(k)
            if (only and k not in only) or (not only and not new): continue
            pg.click(f'#qs .qr[data-q="{i}"]'); pg.wait_for_timeout(450 if show else 60)
            o=pg.evaluate("()=>[$('note').scrollHeight-$('note').clientHeight,$('note').offsetTop+$('note').offsetHeight-vh]")
            if o[0]>2 or o[1]>0: long.append((id,k,o))
            if show or only: ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((244 if W>1060 else 0,54,W,H-62)))
            pg.click(f'#qs .qr[data-q="{i}"]')
    print("two lines:",sorted(set(two))); print("scroll or too low:",long); print(pg.errs); b.close()
w,h=ims[0].size; S=Image.new('RGB',(cols*(w+6),-(-len(ims)//cols)*(h+6)),'red')
for i,m in enumerate(ims): S.paste(m,(i%cols*(w+6),i//cols*(h+6)))
S.save(out)
