"""Builds index.html, the first page of the booklet: all trainings on one line. The code is index.js.

Run it after preference.py:  python3 booklets/llm-training/build/index.py
Never change index.html by hand. It takes only the look, the clock and the buttons from preference.html.
When a training is built, give it its page in TR (index.js), and a link in NAV (pretraining.html)."""
from pathlib import Path
HERE=Path(__file__).resolve().parent
read=lambda p:p.read_text(encoding='utf-8')
src=read(HERE.parent/'preference.html');L=src.split('\n')
def block(a,b): i=src.index(a);return src[i:src.index(b,i)]
def swap(t,a,b): assert t.count(a)==1,(a,t.count(a));return t.replace(a,b)
head=src[:src.index('</style></head>')].replace('<title>How LLMs are trained: Preference tuning</title>','<title>How LLMs are trained</title>')
css='''
/* ---- The first page ---- */
.hid{opacity:0!important;pointer-events:none!important}#view.set *{transition:none!important}#lines{transition:opacity .25s}
.card.ztr{overflow:hidden;transition:left .75s ease-in-out,top .75s ease-in-out,width .75s ease-in-out,height .75s ease-in-out,border-color .3s,box-shadow .3s,opacity .3s}.card.ztr.open{border:2px solid var(--ink)}.card.ztr.dead{cursor:default}.card.ztr.lit{border-color:#2f7fd0;box-shadow:0 0 0 4px #cfe3f7}
.card>.zly{position:absolute;left:50%;top:0;transform:translateX(-50%);text-align:center;opacity:0;transition:opacity .35s}.zly .znm{font-weight:700}.zly .zyr,.zly .zsm{color:var(--soft);font-size:13.5px;line-height:18px}.zly .zpc{position:static;display:block;overflow:visible;transition:opacity .2s}
.zl0{width:150px;height:214px;padding-top:12px;box-sizing:border-box}.zl0 .znm{height:42px;font-size:16px;line-height:20px;display:flex;align-items:center;justify-content:center}.zl0 .zpc{margin:8px auto 7px}.zl0 .zsm{padding:0 8px}
.zl1{width:90px;height:86px;display:flex;align-items:center;justify-content:center;font-size:13.5px;line-height:18px;color:var(--soft)}.zl1 b{color:var(--ink);font-size:14px}
.zl2{width:326px;height:286px;padding-top:15px;box-sizing:border-box}.zl2 .znm{font-size:22px;line-height:28px}.zl2 .zyr{font-size:15px;line-height:20px}.zl2 .zpc{margin:13px auto 11px}.zl2 .zsm{font-size:15px;line-height:20px;color:var(--ink)}
.zgo2{display:inline-block;margin-top:13px;border:1.3px solid #2f7fd0;color:#2f7fd0;border-radius:9px;font-size:14.5px;font-weight:700;line-height:20px;padding:5px 16px}.zgo2.zno{border-color:transparent;color:var(--soft);font-weight:400}.card.ztr.open:hover .zgo2:not(.zno){background:#2f7fd0;color:#fff}
.ztr:not(.open):not(.shut)>.zl0,.ztr.shut>.zl1,.ztr.open>.zl2{opacity:1}
.zmd{position:absolute;box-sizing:border-box;border-radius:13px;background:var(--model);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;transition:left .75s ease-in-out,top .75s ease-in-out,width .75s ease-in-out,height .75s ease-in-out,opacity .3s}.zmd b{font-size:16px;line-height:20px}.zmd i{font-style:normal;border-radius:99px;font-size:12px;line-height:18px;padding:0 9px;background:#2b8a72;color:#d8f1e7}.zmd i:last-child{background:var(--tag);color:#04342C}.zmd.zrn{border:1.4px dashed #8b9591;background:#fbfbfa;color:#59635f;font-size:14px;line-height:19px;padding:0 10px}
.zan,.zqu,.ztt{position:absolute;box-sizing:border-box;transition:opacity .25s}.zan{background:#e6f4ee;border:1.2px solid #9fd0bd;border-radius:11px;font-size:13.5px;line-height:18px;padding:0 7px;display:flex;align-items:center;justify-content:center;text-align:center}.zan.zno{background:#f0f1ef;border-color:#dcdfdd;color:#59635f}.zan code{font:12px/17px ui-monospace,Menlo,monospace;color:#5b3fa0}
.zqu{background:#e3effb;color:#1f4f80;border-radius:12px;font-size:15px;line-height:34px;text-align:center}.ztt{text-align:center;top:498px;font-size:14.5px;line-height:20px}#tm{font-size:15px;line-height:21px}#ta{font-weight:700}#tx{left:270px;top:630px;width:900px;font-size:15px;line-height:22px;color:var(--soft)}#tx b{color:var(--ink)}#t0{left:270px;top:480px;width:900px;font-size:18px;line-height:28px}
'''
body=swap(block('</style></head>','<script>'),'>Preference tuning</button>','>See all seven</button>')
js=[next(x for x in L if x.startswith('const $=i=>document'))]
i=src.index('let at=-1,run=0');j=src.index('/* Way k, arrow i',i)
engine=swap(src[i:j],"e.closest('.wide,.norm,#flies,#out')","e.closest('#cards,#flies')")
engine=swap(engine,'Click on a part to open it','Click on a training to open it')
js+=[engine,read(HERE/'index.js')]
t=block('const stage=$(','</script></body>');i=t.index('\ngo(')
js.append(swap(t[:i],"location.href='index.html#3'","at?go(0):location.href='../../app/index.html'")+"\ngo(+location.hash.slice(1)||0,!!location.hash);\n")
(HERE.parent/'index.html').write_text(head+css+body+'<script>\n'+'\n'.join(js)+'\n</script></body></html>\n',encoding='utf-8')
