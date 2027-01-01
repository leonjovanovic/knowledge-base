"""Builds preference.html, the first page of Preference tuning: the two ways, RLHF and DPO. A click on one opens its own page.

Run it after rlhf.py:  python3 booklets/llm-training/build/preference.py
Never change preference.html by hand. It has no parts of its own, so it takes only the look, the clock and the buttons from rlhf.html."""
from pathlib import Path
HERE=Path(__file__).resolve().parent
src=(HERE.parent/'rlhf.html').read_text(encoding='utf-8');L=src.split('\n')
def line(prefix,*rep):
    m=[x for x in L if x.startswith(prefix)];assert len(m)==1,(prefix,len(m));t=m[0]
    for a,b in rep: assert t.count(a)>=1,(prefix,a);t=t.replace(a,b)
    return t
def block(a,b): i=src.index(a);return src[i:src.index(b,i)]
head=src[:src.index('</style></head>')].replace('How LLMs are trained: RLHF','How LLMs are trained: Preference tuning')
css='''
/* ---- Preference tuning ---- */
.pw{left:0;top:0;width:100%;height:100%;pointer-events:none}.pw>*{position:absolute;box-sizing:border-box}.pw h3{left:30px;top:32px;margin:0;font-size:25px;line-height:32px;white-space:nowrap}.pw h3 small{font-size:15px;font-weight:400;color:var(--soft);margin-left:12px}.pw p{left:30px;top:74px;width:290px;margin:0;font-size:15.5px;line-height:22px}
.ps{top:47px;height:84px;width:164px;border-radius:12px;border:1.4px solid #d5d9d7;background:#fff;text-align:center;font-size:14px;line-height:18px;padding-top:14px;transition:box-shadow .3s,opacity .4s}.ps b{display:block;font-size:16px;line-height:20px;margin-bottom:3px}.ps.g{background:#cdebdf;border-color:#cdebdf;color:#08402f}.ps.o{background:#fbecd0;border-color:#fbecd0;color:#6e450c}.ps.m{border:2px solid #0F6E56;color:#0b4f3e}.ps.lit{box-shadow:0 0 0 3px #a9cdf0}
.pw svg{left:0;top:0;width:966px;height:178px}
'''
body=block('</style></head>','<script>').replace('See all three','Preference tuning')
js=[line('const $=i=>document')]
js.append(r"""const NM=['RLHF','DPO'],URL=['rlhf.html','dpo.html'],NOTES={},HINT=()=>'';
/* Each way: name, year, what it does, and its parts [name, what happens there, colour]. Decided: draft 29, A1. */
const WAY=[['RLHF','used for InstructGPT, 2022','A second model, the reward model, learns what people like. Then it trains the chat model.',[['Ranking','people say:<br>B is better than A','g'],['Reward model','learns to give<br>answers a number','o'],['PPO','trains the chat model<br>with these numbers','m']]],
 ['DPO','2023','The chat model learns directly from what people like. There is no second model that has to be trained.',[['Ranking','people say:<br>B is better than A','g'],['DPO','trains the chat model<br>directly with the pairs','m']]]];
const BX=[{x:236,y:160,w:966,h:178},{x:236,y:372,w:966,h:178}],SX=[366,566,766];
const at0=(w,i)=>w[3].length==2&&i?2:i; /* DPO has nothing in the middle, so its second part stands under PPO */
const step=0,waiting=true,stepsNow=()=>0,lastStep=()=>true;
const forward=()=>go(1),backward=()=>location.href='index.html#3',again=()=>go(0);
const mod3=(x,n,T,id)=>`<div class="mt3" id="${id}" style="left:${x}px;top:176px;width:140px;height:358px"><b>${n}</b>${T.map(t=>`<i>${t}</i>`).join('')}</div>`;
$('fix').innerHTML=NAV(2)+P('frame',200,92,1040,650)+P('t',224,102,0,0,'font-size:23px;font-weight:700','Preference tuning','ttl')+
 mod3(24,'Chat model',['pretraining','SFT'],'inm')+mod3(1276,'Assistant',['pretraining','SFT','preferences'],'out')+P('t',24,146,140,0,'text-align:center;color:#2f7fd0;font-weight:700;font-size:16px','In')+P('t',1276,146,140,0,'text-align:center;color:#0f7a58;font-weight:700;font-size:16px','Out')+
 P('',224,580,960,0,'font-size:17px;line-height:1.5','<b>The chat model can already answer, but not every answer is good.</b> So people compare its answers, and the model learns to write the ones that they prefer. This is called preference tuning. There are two ways to do it, and both start with the same comparisons.','note');
$('cards').innerHTML=WAY.map((w,k)=>`<div class="card" id="c${k}" tabindex="0" role="button" aria-label="Open ${w[0]}" onclick="go(${k+1})" style="left:${BX[k].x}px;top:${BX[k].y}px;width:${BX[k].w}px;height:${BX[k].h}px"><div class="pw"><h3>${w[0]}<small>${w[1]}</small></h3><p>${w[2]}</p><svg></svg>${w[3].map(([n,t,c],i)=>`<div class="ps ${c}" style="left:${SX[at0(w,i)]}px"><b>${n}</b>${t}</div>`).join('')}</div></div>`).join('');""")
i=src.index('let at=-1,run=0');j=src.index('function lines(hot)');js.append(src[i:j])
js.append(r"""/* Way k, arrow i: 0 goes in, the last one goes out, and the others are between the parts. lines(k,i) makes one of them blue. */
const PA=(d,h)=>`<path d="${d}" fill="none" stroke="${h?'#2f7fd0':'#6f7875'}" stroke-width="${h?2.6:1.6}" marker-end="url(#${h?'b':'a'})"/>`;
function lines(k=-1,h=-1){$('lines').innerHTML=`<defs>${['a','b'].map(m=>`<marker id="${m}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="${m=='a'?7:5}" markerHeight="${m=='a'?7:5}" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="${m=='a'?'#6f7875':'#2f7fd0'}" stroke-width="1.6"/></marker>`).join('')}</defs>`+BX.map((b,i)=>PA(`M168 ${b.y+89}H232`,k==i&&h==0)+PA(`M1206 ${b.y+89}H1272`,k==i&&h==WAY[i][3].length)).join('');
 WAY.forEach((w,i)=>$('c'+i).querySelector('svg').innerHTML=w[3].slice(1).map((_,m)=>PA(`M${SX[at0(w,m)]+167} 89H${SX[at0(w,m+1)]-4}`,k==i&&h==m+1)).join(''))}
const lit=(k,i)=>WAY.forEach((w,a)=>$('c'+a).querySelectorAll('.ps').forEach((e,b)=>e.classList.toggle('lit',a==k&&b==i)));
function still(){lit(-1);lines();$('out').style.opacity=1}
async function whole(ok){still();$('out').style.opacity=.15;await wait(900);if(!ok())return;for(const [k,w] of WAY.entries()){for(let i=0;i<w[3].length;i++){lines(k,i);await wait(600);if(!ok())return;lit(k,i);await wait(1000);if(!ok())return}lit(-1);lines(k,w[3].length);await wait(600);if(!ok())return;$('out').style.opacity=1;await wait(1000);if(!ok())return}}
async function go(n){if(n<0||n>NM.length)return;if(n){location.href=URL[n-1];return}const me=++run;at=0;playing=false;paused=false;controls();if(calm.matches){still();stops();return}starts();await whole(()=>me==run);if(me==run){still();stops()}}""")
t=block('const stage=$(','</script></body>').replace("if(e.key=='Escape')at?go(0):location.href='preference.html'","if(e.key=='Escape')location.href='index.html#3'")
i=t.index('\ngo(');t=t[:i]+'\ngo(0);\n';js.append(t)
(HERE.parent/'preference.html').write_text(head+css+body+'<script>\n'+'\n'.join(js)+'\n</script></body></html>\n',encoding='utf-8')
