"""Does the shared part really work without the Transformer? Runs a tiny topic, a thermostat with 3 steps in a loop, on app/js/shared alone.
python3 topic.py [OUT.jpg] makes a sheet with pictures too."""
import io,re,sys,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent; APP=HERE.parents[1]/'app'
html=(APP/'transformer.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="transformer.css">\n','',html)
html=re.sub(r'(<script src="js/transformer/[^\n]*\n)+',f'<script src="{(HERE/"topic"/"thermostat.js").as_uri()}"></script>\n',html).replace('<head>',f'<head><base href="{APP.as_uri()}/">').replace('<title>Transformer','<title>Thermostat')
assert 'transformer/' not in html
page=Path(tempfile.mkdtemp())/'index.html'; page.write_text(html); ims=[]; bad=[]
def check(name,got,want):
    print('ok ' if got==want else 'BAD',name,got if got==want else f'{got}, but it should be {want}')
    if got!=want: bad.append(name)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    for w,h,k in((1440,755,{}),(1100,680,{}),(390,844,dict(has_touch=True,is_mobile=True))):
        pg=b.new_page(viewport=dict(width=w,height=h),**k); errs=[]; pg.on('pageerror',lambda e:errs.append(e.stack[:300])); pg.goto(page.as_uri()); pg.wait_for_timeout(500)
        st=lambda:pg.evaluate('lessonTest.where()')[1]; idle=lambda:pg.wait_for_function('!lessonTest.where()[3]',timeout=20000); keep=lambda:w==1440 and (pg.wait_for_timeout(700),ims.append(pg.screenshot()))
        print(f'{w}x{h}'); pg.evaluate('lessonTest.speed(10)'); idle(); keep()
        def walk():
            ids=[st()]
            while pg.inner_text('#next')=='Next':
                pg.click('#next'); idle(); ids.append(st()); r=pg.evaluate("(()=>{const n=$('note').getBoundingClientRect(),m=$('stage').getBoundingClientRect();return n.top>=m.top-1&&n.bottom<=m.bottom+1})()")
                if not r: bad.append('note outside at '+ids[-1])
                keep()
            return ids
        check('depth 1',walk(),['measure','compare','heat'])
        pg.click('#next'); idle(); check('starts again',st(),'measure')
        pg.click('#depth button:nth-child(2)'); idle(); check('depth 2',walk(),['measure','compare.minus','compare.switch','heat'])
        pg.keyboard.press('Home'); idle(); pg.click('#next'); idle(); pg.click('#more'); idle(); check('open',st(),'compare.minus'); pg.click('#less'); idle(); check('close',st(),'compare')
        pg.click('#more'); idle()
        if w>1060: pg.click('#whole'); idle(); keep(); check('see the whole',pg.inner_text('#whole'),'Go back in'); pg.click('#whole'); idle(); pg.click('#way .row[data-id="heat"]'); idle(); check('timeline',st(),'heat')
        pg.keyboard.press('Home'); idle(); pg.click('#qs .qr'); pg.wait_for_timeout(500); keep(); check('question',pg.evaluate('[asked,seeing()]'),[0,True]); pg.keyboard.press('Escape'); check('answer closed',pg.evaluate('asked'),-1)
        pg.keyboard.press('ArrowRight'); idle(); check('key',st(),'compare'); pg.click('#look'); pg.wait_for_timeout(300); keep(); check('look',pg.evaluate('look'),'blocks'); pg.click('#auto'); idle(); pg.wait_for_timeout(1500); check('play all stops at the end',[st(),pg.inner_text('#auto')],['heat','Play all'])
        if w>=820: pg.keyboard.press('Home'); idle(); pg.click('#next'); idle(); pg.click('#again'); r=pg.evaluate('lessonTest.where()'); idle(); check('replay',[r[1],r[2]<1,r[3],st()],['compare',True,True,'compare']); pg.evaluate('lessonTest.speed(1);writeSpeed()'); check('speed',[pg.click('#slow') or pg.inner_text('#slow') for _ in range(3)],['0.5×','2×','1×']); pg.evaluate('lessonTest.speed(10)')
        go=lambda end='':(pg.goto('about:blank'),pg.goto(page.as_uri()+end),pg.wait_for_timeout(300),pg.evaluate('lessonTest.speed(10)'),idle())
        pg.keyboard.press('Home'); idle(); pg.click('#depth button:nth-child(2)'); idle(); pg.click('#next'); idle(); was=pg.evaluate('[now().id,depth,start.id]'); go(); check('goes on where I stopped',pg.evaluate('[now().id,depth,start.id]'),was)
        go('#heat'); check('opens at a step',[st(),pg.evaluate('location.hash')],['heat','']); go('#start'); check('opens at the start',pg.evaluate('[now().id,depth]'),['measure',1])
        pg.evaluate("localStorage.setItem(PLACES_KEY,JSON.stringify({[TREE.id]:{step:'gone',part:'gone',depth:9,byHand:[]}}))"); go(); check('an old place that is gone',st(),'measure')
        check('errors',errs,[]); pg.close()
    b.close()
if len(sys.argv)>1:
    from PIL import Image
    P=[Image.open(io.BytesIO(x)).convert('RGB') for x in ims]; w,h=P[0].size; S=Image.new('RGB',(3*(w+8),-(-len(P)//3)*(h+8)),'red')
    for i,im in enumerate(P): S.paste(im,(i%3*(w+8),i//3*(h+8)))
    S.thumbnail((2400,2400)); S.save(sys.argv[1],quality=88)
print('Everything works' if not bad else f'Problems: {bad}'); sys.exit(bool(bad))
