"""Builds clip.html, the page one level below Loss. It takes the engine and the look from ppo.html, and has only one part, which is always open.

Run it after ppo.py:  python3 booklets/llm-training/build/clip.py
Never change clip.html by hand. Change this file or clip.js."""
from pathlib import Path
HERE=Path(__file__).resolve().parent
read=lambda p:p.read_text(encoding='utf-8')
src=read(HERE.parent/'ppo.html');L=src.split('\n')
def line(prefix,*rep):
    m=[x for x in L if x.startswith(prefix)];assert len(m)==1,(prefix,len(m));t=m[0]
    for a,b in rep: assert t.count(a)>=1,(prefix,a);t=t.replace(a,b)
    return t
def block(a,b): i=src.index(a);return src[i:src.index(b,i)]
head=src[:src.index('</style></head>')].replace('How LLMs are trained: PPO','How LLMs are trained: Clip')
css='''
/* ---- Clip ---- */
.sh,.wst{width:820px}.kgr{left:0;top:0;width:820px;height:0}#fix .frame{left:24px;width:1392px}#ttl{left:48px}.th .hd{white-space:nowrap}
.kup{width:20px;display:flex;align-items:center;justify-content:center}.kup span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:14px;font-weight:700;line-height:18px;color:#59635f}
.kdt{left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:#4e5e5a;box-shadow:0 0 0 2.5px #fff;transition:transform .6s,opacity .3s;pointer-events:none}.klb{left:0;top:0;font-size:14.5px;line-height:20px;font-weight:700;color:#4e5e5a;transition:transform .6s,opacity .3s;pointer-events:none;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff,0 0 3px #fff}#k0s5 .kdt,#k0s5 .klb{transition:none}
.kcs{height:24px;border-radius:8px;cursor:pointer;font-size:14px;line-height:24px;transition:background .3s,opacity .4s}.kcs span{position:absolute;top:0}.kcs:hover{background:#f3f5f4}.kcs.on{background:#fbf3e2}.kch{width:72px;height:30px;box-sizing:border-box;border:1.3px solid #d5dbd8;text-align:center;line-height:27px}.kch.on{border-color:#d9b676}
.ksl{position:absolute;margin:0;height:18px;cursor:pointer;appearance:none;-webkit-appearance:none;background:linear-gradient(#a9cfc0,#a9cfc0) 0 50%/var(--f,50%) 5px no-repeat,linear-gradient(#e3e8e6,#e3e8e6) 0 50%/100% 5px no-repeat;border-radius:3px}.ksl::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#6fa893;border:2.5px solid #fff;box-shadow:0 0 0 1px #b9cfc6}.ksl::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#6fa893;border:2.5px solid #fff;box-shadow:0 0 0 1px #b9cfc6}.ksl::-moz-range-track{background:none}.ksl:focus-visible{outline:2px solid #2f7fd0;outline-offset:3px}.kio{position:absolute;left:12px;right:12px;height:62px;border-radius:11px;text-align:center;font-size:14.5px;line-height:19px;padding-top:9px;box-sizing:border-box}.kio b{display:block;font-size:19px;line-height:25px}.kio.i1{top:17px}.kio.i2{top:91px}.kio.k1{background:#e3effb;color:#1f4f80}.kio.k2{background:#dff0e8;color:#1c5643}.kio.k3{background:#f4f5f4;color:#3a4441}#kout{transition:opacity .4s}
'''
body=block('</style></head>','<script>').replace('See all five','Back to Loss')
js=[line('const $=i=>document')]
js.append(r"""const NM=['Clip'];
const TLS={1:[['Two wishes','<b>What should the formula do?</b>'],['r · A','<b>First try: is r · A enough?</b>'],['Clip','<b>Second try: what if the ratio can’t count above 1.2 or below 0.8?</b>'],['Min','<b>How do we get the good half of both?</b>'],['Try it','<b>What happens when the ratio or the advantage changes?</b>']]};
const NOTES={1:[['What we already know','In Loss we saw what PPO does in the four cases. Here you see how the formula does it. We build it from the beginning, with two simple tries.'],
 ['A straight line','r · A is the score from Loss. As a graph it is a straight line, so its gradient is the same everywhere: +2 for the good token “softly”, and −2 for the bad token “on”.'],
 ['What clip does','clip( r, 0.8, 1.2 ) gives back the ratio, but never less than 0.8 and never more than 1.2. Outside of these two borders the score stays the same, so the line is flat and its gradient is 0. The ratio itself can still go further.'],
 ['Why the smaller one is right','“softly” with ratio 0.5: r · A gives 1.0 and the clip gives 1.6. The smaller one is r · A, and its line goes up, so the gradient is +2. With ratio 1.5 it is the other way: 3.0 and 2.4. The smaller one is the clip, and its line is flat.'],
 ['All together','The dot moves in all six graphs. Between 0.8 and 1.2, both scores are the same, so min changes nothing there. When you change the advantage, the borders stay where they are. Only the lines get steeper or flatter.']]};
const HINT=()=>step>1&&step<5?'Click on a case':step==5?'Move the two sliders':'';
const tline=a=>{const T=TLS[a],w=136,d=(776-w)/(T.length-1);return `<div class="p tl" style="left:22px;top:62px;width:776px;height:48px"><div class="tln" style="left:${w/2}px;width:${776-w}px"><u></u></div>${T.map((t,i)=>`<div class="n" tabindex="0" role="button" aria-label="Step ${i+1}: ${t[0]}" onclick="jump(${i+1})" style="left:${i*d}px;width:${w}px"><i>${i+1}</i>${t[0]}</div>`).join('')}</div><div class="p tsay" style="left:22px;top:112px;width:776px"></div>`};""")
js.append(line('const part=(a,t,inner)'))
js.append(line('const tShow=n=>',('(602-(L.length>5?92:130))','(776-136)')))
js.append(line('const Y=(g,x,y'))
for p in ('const LTK=','const lB=(x','const lK=(i'): js.append(line(p,*([(line(p)[line(p).index(",LAD="):],';')] if p=='const LTK=' else [])))
js.append(line('const LCS='))
K0,K1=read(HERE/'clip.js').split('/*--*/')
js.append(K0)
js.append(r"""const THING={ci:['of one token','',()=>'<div class="kio i1 k1">ratio<b id="kir"></b></div><div class="kio i2 k2">advantage<b id="kia"></b></div>'],co:['of one token','',()=>'<div id="kout"><div class="kio i1 k3">score<b id="kos"></b></div><div class="kio i2 k3">gradient<b id="kog"></b></div></div>']},FLOW=[['ci','co']];""")
js.append(line('const thing=t=>'));js.append(block('let inT=null','let seq=[];').replace("t==inT&&at==4","false"))
js.append(r"""let seq=[];
function place(){box=[{x:372,y:134,w:820,h:596,v:0}];seq=[{x:130,w:132,v:'in'},box[0],{x:1244,w:132,v:'out'}];const e=$('c0');Object.assign(e.style,{left:'372px',top:'134px',width:'820px',height:'596px'});e.classList.add('open');onLine(130,1244);controls()}""")
js.append(line('let step=0,waiting'));js.append(line('const stepsNow=()=>'))
js.append(block('function writeNotes()','const say2=(e,t)').replace("left:R?x+676+'px':'40px',top:R?'440px':'482px',width:R?Math.min(520,1404-x-676)+'px':Math.min(430,x-60)+'px'","left:'40px',top:'440px',width:'318px'").replace("else if(at>0)go(at-1,1);else location.href='rlhf.html#2'}","else location.href='ppo.html#4'}"))
js.append(block('/* Two kinds of change. SET:','const INB='))
js.append(r"""$('fix').innerHTML=NAV(2)+P('frame',24,92,1392,650)+P('t',48,102,0,0,'font-size:23px;font-weight:700;z-index:3','<a href="preference.html">Preference tuning</a> › <a href="rlhf.html">RLHF</a> › <a href="ppo.html">PPO</a> › <a href="ppo.html#4">Loss</a> › Clip','ttl');
$('cards').innerHTML=`<div class="card" id="c0"><div class="wide">${part(1,NM[0],CLIP())}</div></div>`;""")
js.append(block('let at=-1,run=0','/* A part made of steps').split('\n\n')[0].replace("$('all').onclick=()=>go(0)","$('all').onclick=()=>location.href='ppo.html#4'"))
js.append(block('/* A part made of steps','const pick0='))
js.append(K1+"\nconst DEEP={0:clipP};\n"+line('Object.values(DEEP).forEach'))
js.append(r"""function lines(){const a=d=>`<path d="${d}" fill="none" stroke="#6f7875" stroke-width="1.6" marker-end="url(#a)"/>`;$('lines').innerHTML='<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="#6f7875" stroke-width="1.6"/></marker></defs>'+a('M264 300H369')+a('M1194 300H1241')}
const still=()=>{},whole=async()=>{};""")
js.append(line('async function go(n,fin)'))
js.append(block(" $('lines').style.opacity=1;if(calm.matches||fin)",'</script></body>').replace("at?go(0):location.href='rlhf.html'","location.href='ppo.html#4'").replace("go(+location.hash.slice(1)||0,!!location.hash)","go(1)").replace("if(e.key=='ArrowRight')forward()","if(e.target.matches&&e.target.matches('.ksl'))return;if(e.key=='ArrowRight')forward()"))
(HERE.parent/'clip.html').write_text(head+css+body+'<script>\n'+'\n'.join(js)+'\n</script></body></html>\n',encoding='utf-8')
