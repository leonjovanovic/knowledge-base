"""The home screen: with the real booklets, and with 10 and 29 invented ones (home/examples.js). It measures the map in many windows, and uses it like a person.
python3 home.py [OUT.jpg] [quick] makes a sheet with pictures too."""
import io,sys
from playwright.sync_api import sync_playwright
from shot import APP,full_home
REAL=(APP/'index.html').as_uri(); ims=[]; bad=[]
MANY=full_home(); TEN=MANY+'#ten'
WINDOWS=[(1440,755)] if "quick" in sys.argv else [(850,700),(1024,700),(1180,900),(1280,700),(1440,755),(1440,820),(1440,1400),(1512,860),(1728,1000),(1920,1080),(2560,1300),(1300,1600)]
"""Do the lines end at their stops? Does a line or a name run over another name? Does a name fit in its strip?"""
MEASURE="""()=>{const out=[],svg=document.querySelector('.map svg'),m=svg.getScreenCTM(),dot={},name={},textOf=e=>{const g=document.createRange();g.selectNodeContents(e);return[...g.getClientRects()]};
for(const e of document.querySelectorAll('.stop')){const r=e.querySelector('i').getBoundingClientRect(),s=e.querySelector('span');dot[e.dataset.id]=[r.left+r.width/2,r.top+r.height/2];if(s.offsetWidth){name[e.dataset.id]=textOf(s);if(s.scrollWidth>s.clientWidth+1)out.push('too wide: '+e.dataset.id)}}
for(const s of document.querySelectorAll('.band:not(.closed) .strip')){const q=s.getBoundingClientRect(),[f]=textOf(s.firstElementChild);if(f.top<q.top||f.bottom>q.bottom)out.push('folder outside: '+s.textContent);for(const n in name)for(const t of name[n])if(t.left<f.right+4&&t.top<f.bottom&&t.bottom>f.top)out.push('folder over '+n)}
for(const l of roads){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',l.d);const L=e.getTotalLength(),at=i=>{const p=e.getPointAtLength(i);return[p.x+m.e,p.y+m.f]},near=q=>Math.min(...[l.a,l.b].map(n=>Math.hypot(dot[n][0]-q[0],dot[n][1]-q[1])));
 if(near(at(0))>6.6||near(at(L))>6.6)out.push(`line ${l.a} ${l.b} misses its stop`);const hit=new Set();for(let i=0;i<=L;i+=3){const[x,y]=at(i);for(const n in name)for(const r of name[n])if(x>r.left-1&&x<r.right+1&&y>r.top+4&&y<r.bottom-3)hit.add(n)}for(const n of hit)out.push(`line ${l.a} ${l.b} (${l.kind}) over ${n}`)}
if(!document.querySelector('.tight')&&$('shelf').scrollWidth>$('shelf').clientWidth+1)out.push('the map is cut off at the right');
const ids=Object.keys(name);ids.forEach((p,i)=>{for(const q of ids.slice(i+1))for(const r of name[p])for(const s of name[q])if(r.left<s.right-1&&s.left<r.right-1&&r.top+3<s.bottom-3&&s.top+3<r.bottom-3)out.push(p+' over '+q)});return out}"""
def check(name,got,want=True):
    if got!=want: bad.append(name)
    print('ok ' if got==want else 'BAD',name,'' if got==want else f'{got}, but it should be {want}')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']); errs=[]
    # the soft change between two pages complains only here, because of the switch above. In the app and in Chrome it doesn't.
    def new(url,w,h,**k):
        pg=b.new_page(viewport=dict(width=w,height=h),**k); pg.on('pageerror',lambda e:'ViewTransition opt-in' in str(e) or errs.append(str(e)[:300])); pg.goto(url); pg.wait_for_timeout(350); return pg
    keep=lambda pg:(pg.wait_for_timeout(450),ims.append(pg.screenshot()))
    # every booklet in the app has a page with this name, and every part is a step in it
    pg=new(REAL,1440,755); real=pg.evaluate("BOOKLETS"); check('no errors in the list',pg.evaluate("Object.values(BOOKLETS).every(b=>AREAS[b.area]?.folders.includes(b.folder)&&b.line)")); check('nothing opened yet',[pg.inner_text('#note .main'),pg.locator('.was').count()],['Open',0]); keep(pg)
    for id,x in real.items():
        if x['page'].startswith('../'): check(f'{x["name"]}: every page is there',[p for p in {x['page'].rsplit('/',1)[1],*x['parts'].values()} if not (APP/x['page']).with_name(p).is_file()],[]); continue   # not moved into the app yet
        l=new((APP/x['page']).as_uri(),1440,755); check(f'{x["name"]}: id, title and parts',l.evaluate("parts=>[TREE.id,document.title,...parts.filter(s=>!BY[s])]",list(x['parts'].values())),[id,x['name']]); l.close()
    # into a booklet and back
    pg.click('#note .main'); pg.wait_for_timeout(600); check('opens',pg.evaluate("[TREE.id,now().id===show[0].id]"),['tf',True]); pg.evaluate("lessonTest.speed(20);jump(BY.pos)"); pg.wait_for_function("!lessonTest.where()[3]"); pg.click('#home'); pg.wait_for_timeout(500)
    check('says where I was',pg.inner_text('.was'),'You were at Position'); keep(pg); pg.click('#note .main'); pg.wait_for_timeout(500); check('goes on there',pg.evaluate("now().id"),'pos'); pg.go_back(); pg.wait_for_timeout(500)
    pg.click('.part a >> text=Feed-forward'); pg.wait_for_timeout(500); check('a part opens there',pg.evaluate("now().id"),'ffn'); pg.keyboard.press('h'); pg.wait_for_timeout(500); check('the key H leads home',pg.title(),'Knowledge'); pg.click('#note .acts a:nth-child(2)'); pg.wait_for_timeout(500); check('from the start',pg.evaluate("[now().id,depth]"),[pg.evaluate("show[0].id"),1]); pg.click('#look'); pg.go_back(); pg.wait_for_timeout(500); check('the look is the same on both pages',pg.inner_text('#look'),'Blocks'); pg.close()
    # with 10 booklets: point, click, dots, find, close
    pg=new(TEN,1440,755); title=lambda:pg.inner_text('#note h2'); bright=lambda:pg.evaluate("[...document.querySelectorAll('.stop')].filter(e=>e.dataset.away==='0').length"); short=lambda:pg.evaluate("$('note').classList.contains('short')"); away=lambda:(pg.mouse.move(400,30),pg.wait_for_timeout(250))
    keep(pg); pg.hover('.stop[data-id=rag]'); pg.wait_for_timeout(200); check('point: a short note',[title(),short()],['RAG',True]); away(); check('leave: back again',[title(),short()],['Transformer',False])
    pg.click('.stop[data-id=gpt]'); away(); check('click: the full note, and no page opens',[title(),short(),pg.title()],['GPT',False,'Knowledge']); keep(pg)
    pg.hover('.others[data-part=Position]'); check('point at the dots',[bright(),pg.input_value('#words')],[4,'']); away(); check('leave the dots',bright(),1); pg.click('.others[data-part=Position]'); away(); check('click the dots',[bright(),pg.input_value('#words'),pg.inner_text('#found')],[4,'Position','in 4 booklets']); keep(pg); pg.click('.others[data-part=Position]'); away(); check('click them again',pg.input_value('#words'),'')
    pg.click('.link[data-go=agents]'); check('walk along a line',title(),'Agents'); pg.keyboard.press('Escape'); away(); check('escape',title(),'Transformer'); pg.fill('#words','embed'); check('find',pg.inner_text('#found'),'in 5 booklets'); pg.click('#clear'); check('clear',bright(),10)
    pg.click('[data-area=llm]'); pg.wait_for_timeout(450); check('close an area',[pg.get_attribute('[data-area=llm]','aria-expanded'),pg.evaluate(MEASURE)],['false',[]]); keep(pg); pg.click('[data-area=llm]'); check('open it again',pg.get_attribute('[data-area=llm]','aria-expanded'),'true')
    pg.set_viewport_size(dict(width=700,height=900)); pg.wait_for_timeout(300); check('narrow: a list',pg.locator('.item').count(),10); pg.set_viewport_size(dict(width=1200,height=800)); pg.wait_for_timeout(600); check('wide again: the map',pg.evaluate(MEASURE),[]); pg.close()
    pg=new(MANY,1440,755); keep(pg); pg.click('#look'); pg.emulate_media(color_scheme='dark'); pg.click('.stop[data-id=tf]'); keep(pg); pg.close()
    # on a phone
    pg=new(TEN,390,844,has_touch=True,is_mobile=True); keep(pg); pg.tap('.item[data-id=gpt]'); check('phone: tap',[title(),short()],['GPT',False]); keep(pg); check('phone: nothing wider than the screen',pg.evaluate("document.documentElement.scrollWidth<=innerWidth")); pg.close()
    n=0
    for w,h in WINDOWS:
        for url in(REAL,TEN,MANY):
            for look in(0,1):
                pg=new(url,w,h,device_scale_factor=2)
                if look: pg.click('#look')
                for shut in((),('llm',),('basics','image','build')):
                    for area in shut:
                        if pg.locator(f'[data-area={area}]').count(): pg.click(f'[data-area={area}]')
                    pg.wait_for_timeout(420); r=pg.evaluate(MEASURE); n+=1
                    if r: bad.append(f'{w}x{h}'); print('BAD',f'{w}x{h}',url[-9:],['atlas','blocks'][look],shut,r[:4])
                pg.close()
    print(n,'maps measured'); check('no errors',errs,[]); b.close()
if len(sys.argv)>1:
    from PIL import Image
    P=[Image.open(io.BytesIO(x)).convert('RGB') for x in ims]; w,h=P[0].size; S=Image.new('RGB',(3*(w+8),-(-len(P)//3)*(h+8)),'red')
    for i,im in enumerate(P): im.thumbnail((w,h)); S.paste(im,(i%3*(w+8),i//3*(h+8)))
    S.thumbnail((2600,2600)); S.save(sys.argv[1],quality=88)
print('Everything works' if not bad else f'Problems: {bad}'); sys.exit(bool(bad))
