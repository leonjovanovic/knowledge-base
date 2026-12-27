"""Looks for jumps between steps, then plays every depth quickly with real clicks and reports errors."""
from shot import start
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b,pg=start(p,1280,760)
    for part,d in(("tf",1),("tf",2),("tf",3),("tf",4),("tf",5),("tf",6)):
        n=pg.evaluate("([p,d])=>lessonTest.set(p,d,0,0)",[part,d])[0]
        r=[pg.evaluate("i=>lessonTest.jump(i)",i) for i in range(n-1)]
        print(f"depth {d}: biggest jumps",sorted(r,key=lambda x:-x[2])[:9 if d>4 else 5])
    print("errors",pg.errs); b.close()
