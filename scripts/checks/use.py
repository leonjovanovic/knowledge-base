"""Uses the page like a person: every depth with Next, open and close by hand, parts, the map, keys and Play all."""
from shot import start
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b,pg=start(p,1280,760); st=lambda:pg.evaluate("lessonTest.where()"); idle=lambda:pg.wait_for_function("!lessonTest.where()[3]",timeout=60000)
    pg.evaluate("lessonTest.speed(12)"); idle(); print("start",st()); first=lambda:(pg.evaluate("setAuto(false);go(0)"),idle())
    for d in(1,2,3,4,5,6):
        pg.click(f"#depth button:nth-child({d})"); idle(); first(); seen=[st()[1]]; bad=[]
        while pg.inner_text("#next")=="Next":
            pg.click("#next"); idle(); seen.append(st()[1]); r=pg.evaluate("(()=>{const n=document.querySelector('#note'),r=n.getBoundingClientRect(),m=document.querySelector('main').getBoundingClientRect();return [r.bottom<=m.bottom+1, r.top>=m.top-1, n.scrollHeight-n.clientHeight]})()")
            if not(r[0] and r[1]) or r[2]>2: bad.append((seen[-1],r))
        print("depth",d,len(seen),"steps, last:",seen[-1],"note problems:",bad)
    pg.click("#depth button:nth-child(2)"); idle(); pg.click('#way .row[data-id="dfloors"]'); idle(); print("closed floors",st())
    for _ in range(3): pg.click("#more"); idle(); print(" open ->",st())
    for _ in range(3): pg.click("#less"); idle(); print(" close ->",st())
    pg.select_option("#part","att"); idle(); print("part attention",st()); pg.click("#depth button:nth-child(2)"); idle(); print(" depth 2",st())
    pg.click('#way .row[data-id="enc"]') if pg.is_visible('#way .row[data-id="enc"] .dot') else pg.click('#way .row[data-id="tok"]'); idle(); print("to the encoder",st(),pg.input_value("#part")); pg.evaluate("jump(BY.cross)"); idle(); print("jump to cross",st(),pg.input_value("#part"))
    pg.click("#whole"); idle(); print("stepped back",st(),pg.inner_text("#whole")); pg.click("#next"); idle(); print("next from there",st(),pg.inner_text("#whole"))
    ask=lambda:pg.evaluate("[asked,document.querySelectorAll('.qa').length,$('note').classList.contains('asking'),getComputedStyle($('say')).display]")
    pg.evaluate("jump(BY.att)"); idle(); pg.click('#qs .qr[data-q="0"]'); print("question open",ask()); pg.click('#qs .qr[data-q="1"]'); print("another one",ask()); pg.click(".qback"); print("back",ask()); pg.click('#qs .qr[data-q="2"]'); pg.keyboard.press("Escape"); print("escape",ask())
    pg.click('#qs .qr[data-q="0"]'); pg.mouse.click(620,300); print("click on the drawing",ask(),st()); pg.click('#qs .qr[data-q="0"]'); pg.click("#next"); idle(); print("next while open",ask(),st()); pg.evaluate("lessonTest.speed(1);go(current)"); pg.wait_for_timeout(300); pg.click('#qs .qr[data-q="0"]'); print("question while it plays",ask(),st()); pg.evaluate("lessonTest.speed(12)"); pg.click(".qback")
    pg.keyboard.press("ArrowUp"); idle(); print("key deeper",st()); pg.keyboard.press("ArrowRight"); idle(); print("key next",st()); pg.keyboard.press("m"); idle(); print("key m",pg.inner_text("#whole")); pg.keyboard.press("m"); idle(); pg.click("#look"); print("look",pg.inner_text("#look"))
    pg.click("#depth button:nth-child(5)"); idle(); pg.evaluate("jump(BY['cross.k'])"); idle(); print("deep",st()); pg.keyboard.press("Home"); idle(); print("home",st(),pg.input_value("#part"),pg.inner_text("#depth [aria-pressed=true]")); pg.evaluate("jump(BY['cross.k'])"); idle(); pg.click("#whole"); idle(); pg.keyboard.press("Home"); idle(); print("home from outside",st(),pg.inner_text("#whole")); pg.select_option("#part","dec"); idle(); pg.click("#depth button:nth-child(1)"); idle(); first(); pg.evaluate("lessonTest.speed(5)"); pg.click("#auto"); pg.wait_for_timeout(16000); print("play all ended",st(),pg.inner_text("#auto"))
    for _ in range(4): pg.click("#next",delay=5)
    idle(); print("fast taps",st())
    ms=pg.evaluate("()=>{const o=[];for(const [d,s] of [[1,'enc'],[1,'dec'],[2,'floors'],[6,'score.mult'],[2,'dfloors'],[5,'mask.hide'],[5,'cross.sum'],[5,'cross.qkv'],[6,'cross.k'],[4,'cross'],[4,'pick.beam'],[2,'loop']]){const a=performance.now();for(let i=0;i<30;i++)lessonTest.set(TREE.id,d,s,.3+i*.01);o.push(s+' '+((performance.now()-a)/60).toFixed(1))}return o}"); print("ms per frame",ms); print("errors",pg.errs); b.close()
