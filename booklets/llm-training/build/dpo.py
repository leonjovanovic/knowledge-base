"""Builds dpo.html, one page below Preference tuning. It has one part, which is always open, like clip.html. So it takes the engine and the look from there.

Run it after clip.py:  python3 booklets/llm-training/build/dpo.py
Never change dpo.html by hand. Change this file or dpo.js."""
from pathlib import Path
import re
HERE=Path(__file__).resolve().parent
read=lambda p:p.read_text(encoding='utf-8')
s=read(HERE.parent/'clip.html');ppo=read(HERE.parent/'ppo.html').split('\n')
def cut(a,b,new):
    """Puts new in the place of everything from a up to b."""
    global s
    assert s.count(a)==1 and s.count(b)>=1,(a,s.count(a),s.count(b));i=s.index(a);s=s[:i]+new+s[s.index(b,i):]
def swap(a,b,n=None):
    global s
    assert s.count(a)>=1 and (n is None or s.count(a)==n),(a,s.count(a));s=s.replace(a,b)
clip=s.split('\n');one=lambda L,p:next(x for x in L if x.startswith(p))
css='''/* ---- DPO ---- */
.dan{border:1.4px solid #8fcfb6;background:#e9f6f0;border-radius:12px;box-sizing:border-box;padding:0 12px;display:flex;align-items:center;gap:10px;font-size:14.5px;line-height:19px;white-space:normal;text-align:left}.dan.bad{border-color:#e9b5a2;background:#fdf1ec}.dan b{flex:none;width:24px;height:24px;border-radius:7px;background:#fff;border:1.3px solid currentColor;text-align:center;line-height:22px;font-size:14px;box-sizing:border-box;color:#0f7a58}.dan.bad b{color:#b34a28}
.lbx.dcp,.dpl.dcp{background:#fff;border:2px solid #1D9E75;color:#0f7a58;font-weight:700}.dsm{font-size:13px;line-height:17px;font-weight:400}.dnw{transition:width .9s ease-in-out}.ddl{width:0;border-left:1.3px dashed #4e5e5a;transition:left .6s,top .6s,height .6s}
.dch{height:32px;box-sizing:border-box;border:1.3px solid #d5dbd8;border-radius:9px;background:#fff;text-align:center;font-size:14.5px;line-height:29px;cursor:pointer;transition:background .3s,border-color .3s}.dch:hover{background:#f3f5f4}.dch.on{background:#fbf3e2;border-color:#d9b676;font-weight:700}
.dfm,.dfx sub{font-family:"STIX Two Math","Cambria Math",Georgia,serif}.dfm sub,.dfx sub{font-size:.68em;line-height:0}.dfr{display:inline-block;vertical-align:middle;text-align:center;line-height:31px;font-size:20px;margin:0 3px}.dfr>span{display:block}.dfr>span+span{border-top:1.5px solid currentColor}.dfp{cursor:pointer;border-radius:6px;padding:1px 4px;transition:background .3s}.dfp:hover{background:#eef1f0}.dfp.on{background:#f7dda6}.dch:focus-visible,.dfp:focus-visible{outline:2px solid #2f7fd0;outline-offset:2px}
.dmi{position:absolute;width:50px;height:42px;border:1.4px solid #8fcfb6;border-radius:8px;box-sizing:border-box;background:#fff;display:flex;flex-direction:column;justify-content:center;gap:10%}.dmi i{display:block;height:10%;border-radius:3px;background:#5fb594;width:70%;margin-left:13%}.dmi i:nth-child(2){width:52%}.dmi i:nth-child(3){width:64%;background:#e38f74}
.dpl{position:absolute;left:10px;right:10px;height:36px;border-radius:9px;box-sizing:border-box;text-align:center;font-size:13.5px;font-weight:700;line-height:36px;background:var(--model);color:#fff;transition:opacity .6s}.th.in.k-di .bx{height:160px;bottom:auto}.card.open:hover{border-color:#dfe3e1}
'''
swap('</style></head>',css+'</style></head>',1);swap('How LLMs are trained: Clip','How LLMs are trained: DPO')
cut("const NM=['Clip'];",'const tline=',"""const NM=['DPO'];
const TLS={1:[['The goal','<b>What do we want?</b>'],['Two ways','<b>How do we get from the pairs to a better chat model?</b>'],['First try','<b>What is the simplest way to use a pair?</b>'],['How far?','<b>How do we notice that it goes too far?</b>'],['Score','<b>How do we compare “4 times” with “1/4”?</b>'],['Loss','<b>How does a pair become one loss?</b>'],['Stop?','<b>When does it stop?</b>'],['Formula','<b>What does all of DPO look like in symbols?</b>'],['PPO or DPO','<b>What do we win, and what do we lose?</b>']]};
const NOTES={1:[['Where the pairs come from','The chat model wrote several answers to the same question, and humans said which one they like more. It is much easier to compare two answers than to write a perfect one.'],
 ['Why another way?','RLHF works, but it needs four models at the same time, and the chat model has to write 256,000 new answers (InstructGPT). DPO came in 2023 with the question: can’t we use the pairs directly?'],
 ['The probability of an answer','The chat model gives each token a probability. When we multiply them, we get the probability of the whole answer. The DPO paper tested this first try too, and that is where the text comes from.'],
 ['The copy has a name','It is the SFT model: the chat model as it was after the training with good examples. It only reads the two answers and gives their probabilities. The numbers here are invented. Real answers are longer, so their probabilities are much smaller.'],
 ['Why a logarithm?','Without it, 4 looks far away from 1, and 1/4 looks close to it. But both are the same change, only in the other direction. ln shows that: +1.4 and −1.4.'],
 ['What does “ahead” mean?','An answer gets a plus when it is more probable than before, and a minus when it is less probable. B is ahead when its score is higher than the score of A.'],
 ['Look at the slope','The training doesn’t look at how high the loss is. It looks at how much lower it gets with a small change. This slope is called the gradient, and it is the push. Here it is exactly 100% minus the percentage from step 6.'],
 ['This is how the paper writes it','It looks difficult, but it is only steps 4, 5 and 6 in one line. You can click on every piece of it. The formula is for one pair, and the training takes the average over many pairs.'],
 ['Which one is better?','It depends. DPO is easier to run, and many open models use it. PPO is harder, but the model gets feedback on what it writes now. Some labs also run DPO several times, with new answers and new pairs each time.']]};
const HINT=()=>step==4||step==6||step==7?'Click on a situation':step==8?'Click on a piece of the formula':'';
""")
swap('w=136,d=(776-w)','w=92,d=(776-w)',1);swap('(776-136)','(776-92)',1)
K0,K1=read(HERE/'dpo.js').split('/*--*/')
i=s.index('const LCS=');j=s.index('\n',i);s=s[:i]+s[j+1:]
cut('/* ---- The clip: how','const THING=',"/* From clip.js and ppo.js: an svg, a group and a box in the card, and bars that grow. */\n"+one(clip,'const kV=')+'\n'+one(ppo,'const lGrow=')+'\n'+K0)
cut('const THING=','const thing=',"""const THING={di:['pairs and a chat model','',()=>[[10,10],[68,10],[10,58],[68,58]].map(([x,y],i)=>`<div class="dmi ${i?'':'dk1'}" style="left:${x}px;top:${y}px"><i></i><i></i><i></i></div>`).join('')+'<div class="dpl dk2" style="top:112px">chat model</div>'],do:['a better chat model','',()=>'<div class="dpl dk2" style="top:66px">chat model</div>']},FLOW=[['di','do']];
""")
swap('${part(1,NM[0],CLIP())}','${part(1,NM[0],DPO())}',1)
cut('const kCases=','const DEEP=',K1+'\n');swap('const DEEP={0:clipP}','const DEEP={0:dpoP}',1)
swap('<a href="preference.html">Preference tuning</a> › <a href="rlhf.html">RLHF</a> › <a href="ppo.html">PPO</a> › <a href="ppo.html#4">Loss</a> › Clip','<a href="preference.html">Preference tuning</a> › DPO',1)
swap('Back to Loss','Preference tuning');swap("location.href='ppo.html#4'","location.href='preference.html'")
swap("if(e.target.matches&&e.target.matches('.ksl'))return;","if((e.key=='Enter'||e.key==' ')&&e.target.matches&&e.target.matches('.dch,.dfp')){e.preventDefault();e.target.click();return}",1)
(HERE.parent/'dpo.html').write_text(s,encoding='utf-8')
