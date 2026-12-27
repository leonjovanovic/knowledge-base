"""Makes the pictures of docs/02-ideas.md from the app, so they stay true when the app changes.
python3 scripts/ideas.py [name …] makes all of them, or only these. A new idea is one more line in PICTURES.
The pictures called before-… are from the old drafts and can't be made again."""
import io,sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent/'checks'))
from shot import start,full_home

OUT=Path(__file__).resolve().parents[1]/'docs'/'ideas'
WINDOW=(1440,820)
"""name: part, depth, step, how much of it has played, and which part of the picture to keep (left, top, right, bottom, from 0 to 1).
A question by its key opens its drawing. whole = the picture after "See the whole", with the timeline."""
PICTURES={
 'towers':('tf',1,'enc',1,(0,0,1,1)),
 'open-in-place':('tf',4,'att',.5,(0,0,1,1)),
 'where-am-i':('tf',5,'score',1,'whole'),
 'columns':('tf',3,'more',.6,(0,0,1,1)),
 'rows':('tf',6,'soft.share',1,(0,0,1,1)),
 'loop':('tf',2,'loop',.3,(0,0,1,1)),
 'weights-in-place':('tf',6,'cross.k',.6,(0,0,1,.78)),
 'two-jobs':('tf',6,'cross.v',.76,(0,0,1,.92)),
 'fit':('tf',6,'score.mult',1,(0,.3,1,1)),
 'shares':('tf',6,'sum.add',.7,(0,.15,1,.665)),
 'big-table':('tf',4,'lin.mul',.9,(0,.3,1,1)),
 'lookup':('tf',3,'emb.look',.66,(0,.4,1,1)),
 'bars':('tf',6,'an1.std',1,(0,.2,1,.72)),
 'waves':('tf',3,'pos.wave',.75,(0,.3,1,.86)),
 'switched-off':('tf',5,'ffn.relu',1,(0,.2,1,1)),
 'one-then-all':('tf',6,'score.all',1,(0,0,1,1)),
 'adding':('tf',5,'an1.add',.62,(0,.45,1,1)),
 'hidden-before':('tf',5,'mask.hide',.4,(0,.2,1,.95)),
 'hidden-after':('tf',5,'mask.hide',1,(0,.2,1,.95)),
 'pieces':('tf',4,'tok.join',.45,(0,.62,1,1)),
 'heads':('tf',6,'heads.cat',1,(0,.1,1,1)),
 'paths':('tf',4,'pick.beam',1,(0,0,1,.8)),
 'labels':('tf',3,'tok.id',1,(0,.3,1,1)),
 'question-two-rows':('tf',5,'an1.add',1,'highway'),
 'question-one-thing':('tf',6,'heads.cat',1,'heads8'),
 'question-growth':('tf',4,'att',1,'long'),
 'question-results':('tf',5,'heads',1,'tried'),
 'question-partners':('tf',4,'cross',1,'match'),
}
WIDE=960

def picture(pg,part,depth,step,time,keep):
    pg.evaluate('a=>lessonTest.set(...a)',[part,depth,step,time,'atlas']); pg.evaluate('noPointer=true;draw()')
    left,top,right,bottom=0,0,1,1
    if keep=='whole': pg.evaluate('lessonTest.speed(20)'); pg.click('#whole'); pg.wait_for_function('!lessonTest.where()[3]')
    elif isinstance(keep,str): pg.click(f'#qs .qr[data-q="{pg.evaluate("k=>TOPIC.questions[now().id].indexOf(k)",keep)}"]'); pg.evaluate('document.activeElement.blur()')
    else: left,top,right,bottom=keep
    pg.wait_for_timeout(700)
    im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); s=pg.evaluate('devicePixelRatio'); box=pg.evaluate("(()=>{const r=$('stage').getBoundingClientRect();return[box.left,r.top,box.right+16,r.bottom]})()")
    if keep=='whole': box[0]=0
    elif isinstance(keep,str): p=pg.evaluate('(({x,y,w,h})=>[x,y,w,h])(panelPlace())'); box=[p[0]-14,box[1]+p[1]-14,p[0]+p[2]+14,box[1]+p[1]+p[3]+20]
    w,h=box[2]-box[0],box[3]-box[1]
    im=im.crop([int(v*s) for v in(box[0]+left*w,box[1]+top*h,box[0]+right*w,box[1]+bottom*h)])
    return im.resize((WIDE,round(im.height*WIDE/im.width)),Image.LANCZOS)

def home_map(p):
    """The home screen with 10 invented booklets, while you look at GPT."""
    b=p.chromium.launch(args=['--allow-file-access-from-files']); pg=b.new_page(viewport=dict(width=1440,height=755),device_scale_factor=2)
    pg.goto(full_home()+'#ten'); pg.wait_for_timeout(400); pg.click('.stop[data-id=gpt]'); pg.mouse.move(400,30); pg.wait_for_timeout(700)
    im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((0,108,2880,1510)); b.close(); return im.resize((WIDE,round(im.height*WIDE/im.width)),Image.LANCZOS)

if __name__=='__main__':
    names=sys.argv[1:] or [*PICTURES,'home-map']; OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        for name in names:
            if name=='home-map': home_map(p).save(OUT/f'{name}.jpg',quality=82,optimize=True); continue
            b,pg=start(p,*WINDOW,device_scale_factor=2)
            picture(pg,*PICTURES[name]).save(OUT/f'{name}.jpg',quality=82,optimize=True)
            if pg.errs: print(name,pg.errs)
            b.close()
    print(len(names),'pictures,',sum(f.stat().st_size for f in OUT.glob('*.jpg'))//1024,'KB in docs/ideas')
