"""Opens a booklet from this folder in Chromium. The other checks use start().
All checks look at the Transformer, unless you name another booklet: BOOKLET=llm-training python3 walk.py a 123"""
import os,tempfile
from pathlib import Path
APP=Path(__file__).resolve().parents[2]/'app'
BOOKLET=os.environ.get('BOOKLET','transformer')
PAGE=(APP/f'{BOOKLET}.html').as_uri()
def start(p,w,h,theme="light",**k):
    """pg.root = the id of the whole booklet, pg.deep = how many depths it has."""
    b=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=b.new_page(viewport={"width":w,"height":h},color_scheme=theme,**k); pg.errs=[]
    pg.on("pageerror",lambda e:(pg.errs.append(str(e)),print("ERR",str(e)[:300])))
    pg.goto(PAGE); pg.wait_for_timeout(500); pg.root,pg.deep=pg.evaluate("[TREE.id,TREE.deep]"); return b,pg
def full_home():
    """The home screen with the 29 invented booklets. Add #ten for only 10."""
    examples=Path(__file__).resolve().parent/'home'/'examples.js'
    html=(APP/'index.html').read_text().replace('<head>',f'<head><base href="{APP.as_uri()}/">').replace('src="js/home/booklets.js"',f'src="{examples.as_uri()}"'); assert 'examples.js' in html
    page=Path(tempfile.mkdtemp())/'index.html'; page.write_text(html); return page.as_uri()
