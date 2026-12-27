"""Does every letter in a formula stand somewhere on the picture of the same step?"""
import re
from shot import start
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b,pg=start(p,1360,760); miss=[]
    for d in range(min(3,pg.deep),pg.deep+1):
        for i,id in enumerate(pg.evaluate("d=>lessonTest.count(TREE.id,d)",d)):
            f=pg.evaluate("id=>{const d=document.createElement('div');d.innerHTML=BY[id].f||'';d.querySelectorAll('.op').forEach(e=>e.remove());return[...d.querySelectorAll('.sz>b,i.w,i.q,i.k,i.v')].map(e=>e.textContent.trim())}",id)
            if not f: continue
            pic=pg.evaluate("""([d,i])=>{const real=CanvasRenderingContext2D.prototype.fillText;let l=[];CanvasRenderingContext2D.prototype.fillText=function(s,...a){if(this.globalAlpha>.15)l.push(String(s));return real.call(this,s,...a)};for(const t of[.3,.6,.85,1]){lessonTest.set(TREE.id,d,i,t);draw()}CanvasRenderingContext2D.prototype.fillText=real;return l.join(' ')}""",[d,i])
            for s in dict.fromkeys(f):
                w=re.sub(r"\[.*\]","",s).strip(); ok=all(re.search(r"(^|[^A-Za-z])"+re.escape(x)+r"($|[^A-Za-z])",pic) for x in([w[0],w[1:]] if re.match(r"W[QKVO]$",w) else [w]))
                if not ok: miss.append((d,id,s))
    print(sorted(set((x[1],x[2]) for x in miss))); print(pg.errs); b.close()
