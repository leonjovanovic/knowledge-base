"""Did a change in the code change a picture? Compares two copies of the project, moment by moment.
python3 same.py OLD NEW [quick] [BOOKLET], for example: same.py ~/before ~/knowledge-base quick transformer
It looks at every step at every depth, and it also films real clicks with a clock of its own, so both copies see the same moments."""
import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BOOKLET=next((x for x in sys.argv[3:] if x!='quick'),'transformer')
SIZES=[(1440,820),(1440,755),(1100,680),(390,844)]
TIMES=[0,.12,.3,.47,.62,.78,.9,1]
CLOCK="""(()=>{let clock=1000,waiting=[];window.requestAnimationFrame=f=>waiting.push(f);performance.now=()=>clock;
 window.film=async(ms,step=33)=>{const seen=[];for(let gone=0;gone<ms;gone+=step){clock+=step;const all=waiting;waiting=[];for(const f of all)f(clock);await new Promise(r=>setTimeout(r));seen.push(picture())}return seen}})()"""
PICTURE="""window.picture=()=>{const v=document.querySelector('#cv'),d=new Uint32Array(v.getContext('2d').getImageData(0,0,v.width,v.height).data.buffer);let h=2166136261;for(let i=0;i<d.length;i++)h=Math.imul(h^d[i],16777619);return h>>>0};
 window.words=()=>[...document.querySelectorAll('#note,#way,#count,#depth,#part,#whole,#next')].map(e=>e.innerHTML.replace(/ style="[^"]*"/g,'')+(e.value??'')).join('|')+[...document.querySelectorAll('.tl')].map(e=>e.style.cssText)+$('note').style.top"""
CLICKS=[['start',None,2500],['next','#next',700],['next again','#next',2600],['depth 2','#depth button:nth-child(2)',2200],['next step','#next',2500],['open','#more',1700],['next deep','#next',2500],['close','#less',1500],['whole','#whole',1300],['back in','#whole',1600],
 ['question','#qs .qr',500],['answer closed','.qback',400],['depth 6','#depth button:nth-child(6)',2600],['play all','#auto',9000],['pause','#auto',300],['back','#back',1500],['jump','#way .row[data-id="%s"]',2600],['next there','#next',6000],['jump far','#way .row[data-id="%s"]',2600],['whole from there','#whole',1300],['next from the whole','#next',2600],
 ['look','#look',300],['start again','js:window.startAgain?startAgain():goHome()',2400]]
"""Two steps in different parts, for the clicks in the timeline."""
JUMPS=dict(transformer=['cross','ffn'])

def page(p,folder,w,h,clock=False,**k):
    b=p.chromium.launch(args=['--allow-file-access-from-files']); pg=b.new_page(viewport=dict(width=w,height=h),**k); pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]))
    if clock: pg.add_init_script(CLOCK)
    app=Path(folder).expanduser().resolve()/'app'; lesson=app/f'{BOOKLET}.html'
    pg.goto((lesson if lesson.exists() else app/'index.html').as_uri()); pg.wait_for_timeout(600); pg.evaluate(PICTURE); return b,pg

def stills(p,folder,quick):
    seen={}
    for w,h in SIZES[1:2] if quick else SIZES:
        for theme in('light','dark'):
            b,pg=page(p,folder,w,h,color_scheme=theme)
            for look in('atlas','blocks'):
                if theme=='dark' and look=='atlas' and not quick and h!=755: continue
                for depth in range(1,pg.evaluate('TREE.deep')+1):
                    r=pg.evaluate("""([part,d,look,times])=>lessonTest.count(part,d).flatMap((id,i)=>times.map(t=>{lessonTest.set(part,d,i,t,look);return[id+' '+t,picture(),t===1?words():'']}))""",[pg.evaluate('TREE.id'),depth,look,[.3,1] if quick else TIMES])
                    for key,pic,text in r: seen[f'{w}x{h} {theme} {look} depth {depth} {key}']=[pic,text]
            if pg.errs: print(folder,w,h,theme,pg.errs[:3])
            b.close()
    return seen

def films(p,folder,quick):
    seen={}
    for w,h in SIZES[:1] if quick else SIZES[:3]:
        b,pg=page(p,folder,w,h,clock=True)
        for name,click,ms in CLICKS:
            if click and '%s' in click: click=click%JUMPS[BOOKLET][name.endswith('far')]
            if click and click.startswith('js:'): pg.evaluate(click[3:])
            elif click: pg.evaluate("s=>document.querySelector(s).click()",click)
            for i,pic in enumerate(pg.evaluate("ms=>film(ms)",ms)): seen[f'film {w}x{h} {name} {i*33} ms']=[pic,'']
            seen[f'film {w}x{h} {name} text']=[0,pg.evaluate("words()")]
        if pg.errs: print(folder,w,h,'film',pg.errs[:3])
        b.close()
    return seen

def look(folder,quick):
    with sync_playwright() as p: return {**stills(p,folder,quick),**films(p,folder,quick)}

if __name__=='__main__':
    old,new=sys.argv[1:3]; quick='quick' in sys.argv
    a=json.load(open(old)) if old.endswith('.json') else look(old,quick)
    if new.endswith('.json'): json.dump(a,open(new,'w')); print(len(a),'moments saved'); sys.exit()
    b=look(new,quick)
    pics=[k for k in b if a.get(k,[None])[0]!=b[k][0]]; texts=[k for k in b if a.get(k,[0,None])[1]!=b[k][1]]; gone=[k for k in a if k not in b] if not old.endswith('.json') or not quick else []
    print(f'{len(b)} moments: {len(pics)} pictures and {len(texts)} texts are different, {len(gone)} are missing')
    steps=list(dict.fromkeys(k.split()[-2] for k in pics if not k.startswith('film')))
    if steps: print('steps with another picture:',', '.join(steps))
    for k in(pics[:8]+texts[:4]+gone[:4]): print('  ',k)
