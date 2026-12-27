"""Opens the app from this folder in Chromium. The other checks use start()."""
from pathlib import Path
PAGE=(Path(__file__).resolve().parents[2]/'app'/'index.html').as_uri()
def start(p,w,h,theme="light",**k):
    b=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=b.new_page(viewport={"width":w,"height":h},color_scheme=theme,**k); pg.errs=[]
    pg.on("pageerror",lambda e:(pg.errs.append(str(e)),print("ERR",str(e)[:300])))
    pg.goto(PAGE); pg.wait_for_timeout(500); return b,pg
