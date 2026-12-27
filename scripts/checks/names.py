"""Are all names in the timeline readable: inside the bar, and never on top of each other?"""
from shot import start
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for w,h in((1360,760),(1280,640),(390,844),(390,667)):
        b,pg=start(p,w,h); out=set(); low=99
        for look,d in (('atlas',min(4,pg.deep)),('atlas',pg.deep),('blocks',pg.deep)):
            for i in range(pg.evaluate("d=>lessonTest.count(TREE.id,d).length",d)):
                pg.evaluate("a=>lessonTest.set(...a)",[pg.root,d,i,1,look]); pg.evaluate("unfold(true)"); pg.wait_for_timeout(650)
                r=pg.evaluate("""()=>{const box=document.querySelector('#time').getBoundingClientRect(),s=[...document.querySelectorAll('#way .row span')].filter(e=>getComputedStyle(e).visibility!=='hidden'&&e.getClientRects().length).map(e=>[e.textContent,e.getBoundingClientRect()]),o=[];let gap=99;s.forEach(([n,r],i)=>{if(r.right>box.right-11)o.push('wide: '+n);if(i){const g=(r.top+r.bottom-s[i-1][1].top-s[i-1][1].bottom)/2;gap=Math.min(gap,g);if(g<16)o.push('tight: '+n+' '+g.toFixed(0))}});return[o,gap]}""")
                out|=set(r[0]); low=min(low,r[1])
        print(w,h,sorted(out),"closest names",round(low),"px apart",pg.errs); b.close()
