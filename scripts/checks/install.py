"""Tests the built app: can it be installed, does it work offline, does a new version arrive, does the back button close the names first.
Works on a copy, so it never changes this folder. Needs node."""
import subprocess,threading,shutil,os,http.server,functools,time,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parents[2]; T=tempfile.mkdtemp(); R=T+'/repo'; W=T+'/www'
for d in('app','scripts','booklets'): shutil.copytree(HERE/d,R+'/'+d)
U='http://localhost:8123/knowledge-base/'
def build():
    print(subprocess.run(['node','scripts/build.mjs'],cwd=R,capture_output=True,text=True).stdout.strip())
    shutil.rmtree(W+'/knowledge-base',ignore_errors=True); os.makedirs(W,exist_ok=True); shutil.copytree(R+'/dist',W+'/knowledge-base')
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(s): s.send_header('Cache-Control','max-age=600'); super().end_headers()
    def log_message(s,*a): pass
build()
srv=http.server.ThreadingHTTPServer(('localhost',8123),functools.partial(H,directory=W)); threading.Thread(target=srv.serve_forever,daemon=True).start()
ver="document.documentElement.dataset.version"; keys="caches.keys()"
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':384,'height':780},device_scale_factor=2,has_touch=True,is_mobile=True); pg=ctx.new_page(); errs=[]; outside=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type in('error','warning') and errs.append(m.text)); pg.on('request',lambda r:'localhost' in r.url or outside.append(r.url))
    pg.goto(U); pg.wait_for_function("navigator.serviceWorker.controller!==null",timeout=8000); pg.wait_for_timeout(800)
    cdp=ctx.new_cdp_session(pg); print('install errors',cdp.send('Page.getInstallabilityErrors')); m=cdp.send('Page.getAppManifest'); print('manifest errors',m.get('errors'))
    v1=pg.evaluate(ver); print('v1',v1,pg.evaluate(keys)); print('theme',pg.evaluate("document.querySelector('meta[name=theme-color]').content"),'fonts',pg.evaluate("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)"))
    # offline
    srv.shutdown(); srv.server_close(); pg2=ctx.new_page(); pg2.on('pageerror',lambda e:errs.append('off '+str(e))); pg2.goto(U); pg2.wait_for_timeout(700); print('offline home',pg2.title()); pg2.click('#note .main'); pg2.wait_for_timeout(1500); print('offline lesson',pg2.title(),pg2.url[len(U):],pg2.evaluate("lessonTest.where()")); pg2.goto('about:blank'); pg2.goto(U+'transformer.html#att'); pg2.wait_for_timeout(900); print('offline at a step',pg2.evaluate("now().id")); pg2.goto(U+'gone.html'); pg2.wait_for_timeout(400); print('a page that is gone shows',pg2.title()); pg2.close()
    # new version after a push
    s=open(R+'/app/app.css').read(); open(R+'/app/app.css','w').write(s+'/* x */\n'); build(); open(R+'/app/app.css','w').write(s)
    srv=http.server.ThreadingHTTPServer(('localhost',8123),functools.partial(H,directory=W)); threading.Thread(target=srv.serve_forever,daemon=True).start()
    pg3=ctx.new_page(); n=[]; pg3.on('load',lambda *_:n.append(time.time())); t=time.time(); pg3.goto(U); print('opens with',pg3.evaluate(ver)); pg3.wait_for_timeout(3500); print('after 3.5 s',pg3.evaluate(ver),'loads',[round(x-t,2) for x in n],pg3.evaluate(keys)); pg3.close()
    # while in use: must not reload
    pg4=ctx.new_page(); pg4.goto(U+'transformer.html'); pg4.wait_for_timeout(600); pg4.tap('#next'); s2=s+'/* y */\n'; open(R+'/app/app.css','w').write(s2); build(); open(R+'/app/app.css','w').write(s)
    was=pg4.evaluate(ver); pg4.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())"); pg4.wait_for_timeout(3000); print('in use: stays',was==pg4.evaluate(ver),pg4.evaluate("lessonTest.where()"))
    pg4.close(); pg5=ctx.new_page(); pg5.goto(U+'transformer.html'); pg5.wait_for_timeout(800); print('next opening is new',pg5.evaluate(ver)!=was)
    # back button and touch
    pg5.tap('#rows',position={'x':10,'y':200}); pg5.wait_for_timeout(500); print('names open',pg5.evaluate("document.body.classList.contains('names')")); pg5.keyboard.press('Escape'); pg5.wait_for_timeout(500); print('after back',pg5.evaluate("document.body.classList.contains('names')"))
    pg5.tap('#rows',position={'x':10,'y':200}); pg5.wait_for_timeout(400); pg5.touchscreen.tap(300,300); pg5.wait_for_timeout(400); print('tap outside closes',not pg5.evaluate("document.body.classList.contains('names')")); pg5.tap('#rows',position={'x':10,'y':200}); pg5.wait_for_timeout(400); print('opens again',pg5.evaluate("document.body.classList.contains('names')"))
    print('outside requests',outside,'errors',errs); b.close()
shutil.rmtree(T)
