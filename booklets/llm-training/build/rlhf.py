"""Builds rlhf.html. It takes the engine and the look from sft.html, and adds the parts of RLHF.

Run it from anywhere:  python3 booklets/llm-training/build/rlhf.py   (run sft.py first when pretraining.html changed)
Never change rlhf.html by hand. Change this file, rlhf-overview.js (the pictures of the overview), rlhf-ranking.js (Ranking) or rlhf-reward.js (Reward model).
RLHF has three parts on two lanes: Ranking and Reward model on the top lane, the chat model itself on the bottom lane, both go into PPO."""
from pathlib import Path
HERE=Path(__file__).resolve().parent
read=lambda p:p.read_text(encoding='utf-8')
src=read(HERE.parent/'sft.html');L=src.split('\n')
def line(prefix,*rep):
    m=[x for x in L if x.startswith(prefix)];assert len(m)==1,(prefix,len(m));t=m[0]
    for a,b in rep: assert t.count(a)>=1,(prefix,a);t=t.replace(a,b)
    return t
def block(a,b): i=src.index(a);return src[i:src.index(b,i)]
head=src[:src.index('</style></head>')].replace('How LLMs are trained: SFT','How LLMs are trained: RLHF').replace('#c3{border-color:#a2691a;border-width:1.6px}','')
css='''
/* ---- RLHF ---- */
/* the pictures of the overview */
.norm.nv{display:block!important;width:var(--w)!important;height:var(--h)!important;text-align:left}.va{position:absolute;box-sizing:border-box}.vm{transition:opacity .3s}.vt,.vs,.vf{left:0!important;right:0;text-align:center}.vt{font-size:17px;font-weight:700;line-height:22px}.vs{font-size:13.5px;line-height:18px;color:var(--soft)}.vf{bottom:12px;font-size:13.5px;line-height:18px;font-weight:700}
.vq{border-radius:12px 12px 12px 4px;background:#e3effb;color:#1f4f80;font-size:13.5px;line-height:28px;text-align:center}.vo{border-radius:9px;background:#f8ebd2;border:1.6px solid #a2691a;color:#6e450c;font-weight:700;font-size:14px;line-height:25px;text-align:center}.vr{border-radius:8px;background:#e6f4ee;border:1.2px solid #9fd0bd;font-size:13px;line-height:24px;white-space:nowrap;padding-left:30px}.vk{left:4px;top:2.5px;width:20px;height:20px;border-radius:6px;background:#fff;border:1.2px solid #9fd0bd;text-align:center;line-height:17px;font-size:12px;font-weight:700}.vn{width:19px;height:19px;border-radius:50%;background:#1d2322;color:#fff;font-size:11.5px;font-weight:700;text-align:center;line-height:19px}
#ttl a{color:#2f7fd0;text-decoration:none}#ttl a:hover{text-decoration:underline}
.norm{width:100%!important;height:100%!important;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.norm b{font-size:20px}.norm span{font-size:15px;line-height:21px;color:var(--soft);padding:6px 18px 0}.norm em{font-style:normal;font-size:13px;margin-top:11px;border-radius:7px;padding:3px 11px;background:#f8ebd2;color:#6e450c;box-shadow:inset 0 0 0 1.4px #a2691a}
.mt3{position:absolute;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:13px;background:var(--model);transition:opacity .6s}.mt3 b{font-size:17px}.mt3 i{font-style:normal;border-radius:99px;font-size:12.5px;padding:1px 10px;background:#2b8a72;color:#d8f1e7}.mt3 i:last-child{background:var(--tag);color:#04342C}
#rk1,#rkw,#rk2,#rkr,#rk3,#rk4,.rbw,#rsum,#rk3 .t{transition:opacity .4s}.rc{box-sizing:border-box;border-radius:11px;background:#e6f4ee;border:1.3px solid #9fd0bd;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:14.5px;line-height:19px;transition:left .7s,top .7s,width .7s,opacity .35s,box-shadow .3s}.rc.w{position:absolute}.rc>b{flex:none;width:24px;height:24px;border-radius:7px;background:#fff;border:1.3px solid #9fd0bd;box-sizing:border-box;text-align:center;line-height:21px;font-size:13.5px}.rc.lo{opacity:.4}.rc.hi{box-shadow:0 0 0 2.5px #a2691a}
.rr{position:absolute;transition:left .8s,width .8s,opacity .35s}.rr>i{position:absolute;left:0;top:30px;width:26px;height:26px;border-radius:50%;background:#1d2322;color:#fff;font-style:normal;font-weight:700;font-size:14px;line-height:26px;text-align:center}.rr .rc{position:absolute;left:34px;right:0;top:0;height:100%}.rbw{font-size:14px;font-weight:700;transition:left .8s,opacity .4s!important}
.rp{position:absolute;left:384px;width:240px;height:50px;border-radius:11px;border:1px solid #dfe3e1;background:#fff;cursor:pointer;transition:opacity .4s,box-shadow .3s}.rp:hover{border-color:var(--ink)}.rp.pk{box-shadow:0 0 0 2.5px #1d2322}.rp b{position:absolute;top:8px;width:34px;height:34px;border-radius:9px;text-align:center;line-height:32px;box-sizing:border-box;border:1.3px solid}.rp .up{left:14px;background:#cdebdf;border-color:#1D9E75;color:#08402f}.rp .dn{right:14px;background:#fbdcd2;border-color:#d8603a;color:#6d2208}.rp span{position:absolute;left:0;right:0;top:15px;text-align:center;font-size:14.5px;color:var(--soft)}
.rw4{position:absolute;left:22px;width:602px;height:46px;border-top:1px solid #dfe3e1;transition:opacity .4s}.rw4 .q{position:absolute;left:0;top:13px;font-size:14px;width:290px}.rw4 b{position:absolute;top:10px;width:26px;height:26px;border-radius:7px;background:#e6f4ee;border:1.2px solid #9fd0bd;box-sizing:border-box;text-align:center;line-height:23px;font-size:13px}.rm2{position:absolute;height:30px;border-radius:5px;background:linear-gradient(#5fb594 0 46%,#fff 46% 54%,#e38f74 54%);transition:opacity .3s}
.kq .dq{height:14px;padding-top:4px}.kq .km{position:absolute;left:12px;top:122px;width:108px;height:38px;border-radius:9px;background:var(--model);color:#fff;text-align:center;line-height:38px;font-size:13.5px}
.wst,.wy{transition:opacity .4s}.wst{position:absolute;left:0;top:0;width:650px;height:548px}.wy{position:absolute;white-space:nowrap}.wbk{border-radius:12px;text-align:center;font-size:15px;font-weight:700;box-sizing:border-box}.wbk.g1{background:#0F6E56;color:#fff}.wbk.g2{background:#2b8a72;color:#fff}.wbk.o1{background:#f8ebd2;color:#6e450c;box-shadow:inset 0 0 0 2px #a2691a}.wold{transition:opacity .4s,filter .6s}.wold.off{opacity:.5;filter:grayscale(1)}.wbk.wold.off{background:#dfe3e1;color:#1d2322;opacity:.8}
.wc{box-sizing:border-box;border-radius:11px;border:1.3px solid #9fd0bd;background:#e6f4ee;padding:0 11px;display:flex;flex-direction:column;justify-content:center;white-space:normal}.wc em{font-style:normal;font-size:12.5px;line-height:16px;color:#2f7fd0;margin-bottom:5px}.wc div{display:flex;gap:9px;font-size:13.5px;line-height:17px;align-items:center}.wc b{flex:none;width:23px;height:23px;border-radius:7px;background:#fff;border:1.2px solid #9fd0bd;box-sizing:border-box;text-align:center;line-height:20px;font-size:13px}.wc.gd{background:#cdebdf;border:1.6px solid #1D9E75}.wc.rd{background:#fdeae4;border:1.6px solid #d8603a}.wc.sm{padding:0 8px}.wc.sm div{font-size:13px;line-height:16px;gap:7px}
.wn{display:flex;gap:8px;align-items:center;font-size:16.5px;font-weight:700}.wn b{width:26px;height:26px;border-radius:7px;text-align:center;line-height:23px;font-size:14px;box-sizing:border-box;border:1.3px solid;background:#e6f4ee;border-color:#9fd0bd}.wn.gd b{background:#cdebdf;border-color:#1D9E75;color:#08402f}.wn.rd b{background:#fbdcd2;border-color:#d8603a;color:#6d2208}.wh{font-size:17px;font-weight:700;line-height:22px}.wh small{display:block;font-weight:400;font-size:14.5px;color:var(--ink)}
.wlb{width:134px;white-space:normal}.wlb b{display:block;font-size:16px;line-height:21px}.wlb span{display:block;margin-top:3px;font-size:13px;line-height:17px;color:var(--soft)}.wfm{font-size:15px;line-height:26px}.wrs{font-size:15px;line-height:30px}.wrs b{font-size:23px}.wfr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;font-size:13.5px;line-height:18px}.wfr i{font-style:normal;padding:0 4px}.wfr i+i{border-top:1.3px solid var(--ink)}.wfr sup{font-size:10px;line-height:0}
.wpc{width:76px;height:66px;border-radius:10px;background:#fff;border:1px solid #dfe3e1;box-sizing:border-box;cursor:pointer;transition:opacity .4s,box-shadow .3s}.wpc:hover{border-color:var(--ink)}.wpc.pk{box-shadow:0 0 0 2.5px #1d2322}.wpc small{position:absolute;left:8px;top:6px;font-size:12px;color:var(--soft)}.wpc>b{position:absolute;left:8px;top:30px;font-size:15px}
.kcp{position:absolute;left:0;right:0;top:172px;text-align:center;font-size:13.5px;line-height:17px;z-index:2;opacity:0;transition:opacity .5s}.kcp hr{border:0;border-top:1px solid #dfe3e1;margin:0 12px 9px}.kcp div{margin:0 12px;height:42px;border-radius:9px;background:var(--model);color:#fff;padding-top:4px;box-sizing:border-box}.th.in.k-pairs .bx{bottom:-66px}.th.in.k-pairs .fo{opacity:0}.th.in .kcp{opacity:1}
.kr{position:absolute;left:12px;right:12px;top:52px;height:68px;border-radius:10px;background:#f8ebd2;box-shadow:inset 0 0 0 2px #a2691a;color:#6e450c;text-align:center;padding-top:15px;box-sizing:border-box;font-size:14.5px;line-height:19px;font-weight:700;transition:opacity .4s}#view.set .th .kr{transition:none!important}
'''
body=block('</style></head>','<script>').replace('See all five','See all three')
js=[line('const $=i=>document')]
js.append(r"""const NM=['Ranking','Reward model','PPO'];
const TLS={2:[['Goal','A good answer should get a high number, and a bad one a low number.'],['The model','We take a copy of the chat model, and change only its last layer.'],['First numbers','At the start its numbers mean nothing. Here the worse answer gets more.'],['Loss','The loss is big when a pair is in the wrong order.'],['Push','In each pair, the better answer is pushed up, and the worse one down.'],['All pairs','Pair after pair, the numbers come into the order of the human.']],
 1:[['Answers','The chat model writes four answers to one question.'],['Order','A human puts them in order, from best to worst.'],['Pairs','Each two of them make a pair: one answer is better than the other.'],['All questions','The same for 33,000 questions, and all pairs go out.']]};""")
for p in ('const tline=a=>','const part=(a,t,inner)','const tShow=n=>','const A$=s=>','const pop=(e','const list=(t,s)'): js.append(line(p))
js.append("const arr=(d,id)=>`<svg class=\"dar\" id=\"${id}\" width=\"650\" height=\"548\"><path d=\"${d}\" fill=\"none\" stroke=\"#6f7875\" stroke-width=\"1.8\" marker-end=\"url(#a)\"/></svg>`;")
js.append(line('const bar=(w,c)=>'))
js.append(read(HERE/'rlhf-ranking.js').split('let rPick=-1;')[0])
js.append(read(HERE/'rlhf-reward.js').split('/*--*/')[0])
js.append(r"""const PAIR=(x,y,s='')=>`<div class="qa" style="left:${x}px;top:${y}px;${s}">${bar(37,'#5fb594')}${bar(30,'#5fb594')}${bar(34,'#e38f74')}</div>`;
const WIDE=[part(1,NM[0],RANK()),part(2,NM[1],REW()),...[2].map(i=>list(NM[i],'This one comes next.'))];
const THING={qm:['questions and<br>the chat model','',()=>`<div class="kq">${[66,88,72,84].map((w,i)=>`<div class="dq" style="top:${11+i*26}px">${bar(w,'#7fb2e3')}</div>`).join('')}<div class="km">chat model</div></div>`],pairs:['pairs of answers','a better one<br>and a worse one',()=>[0,1,2,3,4,5].map(i=>PAIR(10+(i%2)*57,10+Math.floor(i/2)*51)).join('')],rm:['the reward model','it gives each answer<br>one number','<div class="kr">reward<br>model</div>'],as:['the assistant','','']};
const FLOW=[['qm','pairs'],['pairs','rm'],['rm','as']];""")
js.append(line('const thing=t=>',("${t=='lists'?exS():''}","${t=='pairs'?'<div class=\"kcp\"><hr><div>a copy of the<br>chat model</div></div>':''}")))
js.append(block('let inT=null','let seq=[];').replace('.ol,.bn','.ol,.bn,.kr'))
js.append(r"""let seq=[];
/* The overview has two lanes. Open, the parts stand in one row, and the open one is wide. */
const OV=[{x:224,y:150,w:268,h:274},{x:530,y:150,w:268,h:274},{x:850,y:150,w:366,h:404}];
function place(){box=[];seq=[];const o=at-1,N=NM.length;if(!at){OV.forEach(b=>{box.push({...b});seq.push(b)})}
 else{const it=[];for(let i=0;i<N;i++)i==o?it.push('in',i,'out'):it.push(i);const W=v=>typeof v=='string'?132:v==o?650:82,G=(a,b)=>[a,b].every(v=>typeof v=='number'&&v!=o)?12:24;let T=0;it.forEach((v,i)=>T+=W(v)+(i?G(it[i-1],v):0));let x=(1440-T)/2;
  it.forEach((v,i)=>{if(i)x+=G(it[i-1],v);const b={x,y:v==o?134:258,w:W(v),h:v==o?596:84,v};if(typeof v=='number')box[v]=b;seq.push(b);x+=b.w})}
 box.forEach((b,i)=>{const e=$('c'+i);Object.assign(e.style,{left:b.x+'px',top:b.y+'px',width:b.w+'px',height:b.h+'px'});e.classList.toggle('open',i==o);e.classList.toggle('shut',!!at&&i!=o);e.classList.remove('lit')});
 const F=document.querySelector('.frame'),big=at>0;F.style.left=big?'24px':'200px';F.style.width=big?'1392px':'1040px';document.querySelectorAll('#fix>*').forEach(e=>{if(e.classList.contains('chip')||e==F)return;if(e.id=='ttl')e.style.left=big?'48px':'224px';else{e.style.opacity=big?0:'';e.style.visibility=big?'hidden':''}});
 if(!stepsNow())step=0;onLine(...['in','out'].map(v=>(seq.find(b=>b.v==v)||{}).x));$('low').style.display=at?'none':'';if(!stepsNow())writeNotes();controls()}
const NOTES={2:[['Humans gave only an order','No human can read all the answers that the chat model will write later. So we need a model that says how good an answer is. High means that a human would like it, and low means that they wouldn’t.'],
 ['How a transformer gives one number','The copy already understands language, so we keep its layers. Only the last one goes out, the one with a probability for each token. The new one gives a single number, and it starts random. The training then changes all of them.'],
 ['One answer at a time','The reward model never compares two answers. It reads the question with one answer and gives it a number, and then it does the same with the other one. B is better, so it should have more than D.'],
 ['Only the difference counts','No human ever said “this is a 0.8”. We only know that B is better than D. So the loss looks at the difference. At the right you see the same two numbers the other way round, and the loss is much smaller.'],
 ['Why each answer finds its place','The push is 1 − probability, as in pretraining. B wins all three pairs and goes far up. D wins two and loses one, so it hardly moves. A loses all three and goes far down.'],
 ['The push gets smaller','When a pair is in the right order, its probability is near 100%, so there is almost no push left and the numbers stop moving. Only their distance means something. Now the model can also score answers that no human has read.']],
 1:[['Now the model writes itself','In SFT, humans wrote one good answer to each question. Now the chat model writes the answers, and it writes several to the same question. They are different, because the model picks each next token by its probability.'],
 ['Comparing is easier than writing','The human asks: which answer is helpful, true and without harm? B says everything we need. D is right but short, C doesn’t really answer, and A is wrong. It is faster to compare answers than to write a perfect one. But people don’t always agree: for InstructGPT, two of them agreed in about 73% of the cases.'],
 ['Only better or worse','Four answers give six pairs. A pair says which answer is better, but not how much better. That is all the reward model gets to learn from.'],
 ['Do it for many questions','InstructGPT did this for about 33,000 questions, with 4 to 9 answers each, so it had even more pairs. Today many labs show only two answers for each question, and that gives one pair. All pairs now go on to the reward model.']]};
const HINT=()=>at==1&&step==3?'Click on a pair to see its two answers':at==2?wHint():'';""")
js.append(line('let step=0,waiting'));js.append(line('const stepsNow=()=>'))
js.append(block('function writeNotes()','const say2=(e,t)').replace('at<5)go','at<NM.length)go').replace('else if(at>0)go(at-1,1)}',"else if(at>0)go(at-1,1);else location.href='preference.html'}"))
js.append(line('const say2=(e,t)'))
js.append('let rPick=-1;'+read(HERE/'rlhf-ranking.js').split('let rPick=-1;')[1])
js.append(read(HERE/'rlhf-reward.js').split('/*--*/')[1])
js.append(block('/* Two kinds of change. SET:','const DEEP={'))
js.append('const DEEP={0:ranking,1:rewardM};\n'+line('Object.values(DEEP).forEach'))
js.append(read(HERE/'rlhf-overview.js').split('/*--*/')[0])
js.append(r"""const mod3=(x,n,T,id)=>`<div class="mt3" id="${id}" style="left:${x}px;top:150px;width:140px;height:404px"><b>${n}</b>${T.map(t=>`<i>${t}</i>`).join('')}</div>`;
$('fix').innerHTML=NAV(2)+P('frame',200,92,1040,650)+P('t',224,102,0,0,'font-size:23px;font-weight:700;z-index:3','<a href="preference.html">Preference tuning</a> › RLHF','ttl')+
 mod3(24,'Chat model',['pretraining','SFT'],'inm')+mod3(1276,'Assistant',['pretraining','SFT','RLHF'],'out')+P('t',24,120,140,0,'text-align:center;color:#2f7fd0;font-weight:700;font-size:16px','In')+P('t',1276,120,140,0,'text-align:center;color:#0f7a58;font-weight:700;font-size:16px','Out')+
 `<div id="low">${P('',224,580,330,0,'font-size:17px;line-height:1.5','','note')}${RTAB}</div>`;
$('cards').innerHTML=NM.map((n,i)=>`<div class="card" id="c${i}" tabindex="0" role="button" aria-label="Open ${n}" onclick="if(at!=${i+1})go(${i+1})">${NRM[i]}<div class="mini"><span>${n.replace('Reward ','Reward<br>')}</span></div><div class="wide">${WIDE[i]}</div></div>`).join('');""")
i=src.index('let at=-1,run=0');j=src.index('function lines(hot,x)');e=src[i:j]
for a,b in (("$('nx').disabled=at>4&&","$('nx').disabled=at>=NM.length&&"),("${at} of 5","${at} of ${NM.length}"),("$('bk').disabled=at<1","$('bk').disabled=false")): assert e.count(a)==1,a;e=e.replace(a,b)
js.append(e)
js.append(r"""function lines(hot){const a=(d,c)=>`<path d="${d}" fill="none" stroke="${c||'#6f7875'}" stroke-width="${c?2.6:1.6}" marker-end="url(#${c?'b':'a'})"/>`,H=i=>hot==i?'#2f7fd0':0,T=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="#59635f">${t}</text>`;let L='';
 if(!at)L=a('M168 281H220',H(0))+a('M494 281H526',H(1))+a('M800 281H846',H(2))+a('M168 492H846',H(3))+a('M1218 352H1272',H(4))+T(508,480,'the chat model itself');
 else for(let i=0;i<seq.length-1;i++){const p=seq[i],q=seq[i+1];L+=a(`M${p.x+p.w+2} 300H${q.x-3}`,H(i))}
 $('lines').innerHTML=`<defs>${['a','b'].map(k=>`<marker id="${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="${k=='a'?7:5}" markerHeight="${k=='a'?7:5}" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="${k=='a'?'#6f7875':'#2f7fd0'}" stroke-width="1.6"/></marker>`).join('')}</defs>`+L}""")
js.append(line('const lit=i=>'));js.append(line('const say=t=>'))
js.append(read(HERE/'rlhf-overview.js').split('/*--*/')[1])
js.append(line('function fly(html'))
js.append(line('async function go(n,fin)',('n>5','n>NM.length'),('const me=++run',"if(n==3){location.href='ppo.html';return}const me=++run")))
js.append(block(" $('lines').style.opacity=1;if(calm.matches||fin)",'</script></body>').replace("if(e.key=='Escape')go(0)","if(e.key=='Escape')at?go(0):location.href='preference.html'").replace('\ngo(0);',"\ngo(+location.hash.slice(1)||0,!!location.hash);"))
# PPO has its own page. #2 opens the reward model with its last step, for the way back.
(HERE.parent/'rlhf.html').write_text(head+css+body+'<script>\n'+'\n'.join(js)+'\n</script></body></html>\n',encoding='utf-8')
