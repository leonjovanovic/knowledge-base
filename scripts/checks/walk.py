"""Walks every step with real clicks: note inside the screen, pointer on the picture, timeline full and readable.
python3 walk.py SIZES DEPTHS, for example: walk.py abcd 123456 (a = laptop, b = small laptop, c = narrow window, d = phone)"""
import sys
from shot import start
from playwright.sync_api import sync_playwright
CHECK="""()=>{const n=now(),W=TOPIC.areaOf(n),r=document.querySelector('#note').getBoundingClientRect(),m=document.querySelector('main').getBoundingClientRect(),note=document.querySelector('#note');
 const [px,py]=inArea(W,()=>{const[a,b]=n.at(1);return[X(a),Y(b)]});
 const q=document.querySelector('#rows').getBoundingClientRect(),on=[...document.querySelectorAll('#rows .on')],dots=[...document.querySelectorAll('#way .tl')].filter(x=>!x.classList.contains('open')&&x.firstElementChild.getBoundingClientRect().height>3&&getComputedStyle(x.firstElementChild).visibility!=='hidden').map(x=>{const b=x.querySelector('.dot').getBoundingClientRect();return b.top+b.height/2});
 const gaps=dots.slice(1).map((y,i)=>y-dots[i]);const bad=[];
 if(r.bottom>m.bottom+1||r.top<m.top-1)bad.push('note outside');if(box.wide&&note.scrollHeight-note.clientHeight>2)bad.push('note scrolls '+(note.scrollHeight-note.clientHeight));
 if(px<box.left||px>box.right||py<0||py>box.bottom)bad.push(`pointer off ${px|0},${py|0}`);
 if(on.length!==1||on[0].dataset.id!==n.id)bad.push('timeline row');const head=[...document.querySelectorAll('#way .l0.open')].map(x=>x.querySelector('.row span').getBoundingClientRect()).filter(r=>r.top-q.top<9)[0],tip=head?head.top+head.height/2+4:dots[0];if(Math.abs(tip-q.top-12)>14||Math.abs(q.bottom-dots.at(-1)-20)>3)if(document.querySelector('#rows').scrollHeight<=q.height+1)bad.push('timeline not full');
 if(document.querySelector('#rows').scrollHeight>q.height+1)bad.push('timeline scrolls');
 return[bad,Math.round(Math.min(...gaps)),dots.length]}"""
with sync_playwright() as p:
    SIZES=dict(a=(1360,760,{}),b=(1100,680,{}),c=(940,700,{}),d=(390,844,dict(has_touch=True,is_mobile=True)))
    for w,h,k in[SIZES[x] for x in sys.argv[1]]:
        b,pg=start(p,w,h,**k); idle=lambda:(pg.wait_for_function("!lessonTest.where()[3]",timeout=60000),pg.wait_for_timeout(470)); pg.evaluate("lessonTest.speed(16)"); idle(); total=0
        for d in map(int,sys.argv[2]):
            pg.click(f"#depth button:nth-child({d})"); idle(); pg.evaluate("setAuto(false);go(0)"); idle(); gap=99
            while True:
                total+=1; bad,g,_=pg.evaluate(CHECK); gap=min(gap,g)
                if bad: print(f"  {w}x{h} depth {d} {pg.evaluate('now().id')}: {bad}")
                if pg.inner_text("#next")!="Next": break
                pg.click("#next"); idle()
        print(f"{w}x{h}: {total} steps, closest dots at depth 6: {gap}px, errors {pg.errs}"); b.close()
