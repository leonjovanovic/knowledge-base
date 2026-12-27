"""Writes what Leon knows about a topic as text, so he can give it to an AI and learn more from there.
python3 scripts/export.py OUT.md [PART] [DEPTH]
PART is the id of a step, for example att, and DEPTH says how many levels below it are written. Without them, everything is written."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent/'checks'))
from shot import start

INTRO="""This is what I already know about {name}. It is exported from my own notes, so you know where I am.

- Don't explain these things again. Use them, and connect new things to them.
- Keep the names and the letters from here.
- Some sentences describe the pictures in my app, and the numbers in the examples can be made up.
- If something in here is wrong or out of date, tell me first.
"""

"""Reads the tree of steps in the app. Formulas become plain text: X (7 × 512) × W^Q (512 × 64)."""
READ="""([part,depth])=>{
 const plainText=html=>{const e=document.createElement('div');e.innerHTML=html||'';const swap=(css,write)=>e.querySelectorAll(css).forEach(x=>x.replaceWith(write(x)));
  swap('sup',x=>'^'+x.textContent);swap('sub',x=>'_'+x.textContent);swap('.rt',x=>'('+x.textContent+')');
  swap('.fr',x=>'('+x.children[0].textContent+') / ('+x.children[1].textContent+')');swap('.d',x=>' '+x.textContent+' ');
  swap('.sz',x=>x.querySelector('b').textContent+' ('+x.querySelector('small').textContent+')');swap('br',()=>'; ');swap('.three>span',x=>x.textContent+'; ');swap('.op',x=>x.textContent);
  return e.textContent.replace(/\\s+/g,' ').trim()};
 const root=BY[part]||TREE,seen=new Set();
 const rows=(list,letters=[])=>list.map(([what,size],i)=>[plainText(letters[i]),plainText(what),size]);
 const read=(step,level)=>{const about=TOPIC.about[step.id],[ins,outs,own]=TOPIC.letters[step.id]||[];
  const questions=(TOPIC.questions[step.id]||[]).filter(k=>!seen.has(k)&&seen.add(k)).map(k=>TOPIC.answers[k]).map(({q,a,f})=>[plainText(q),plainText(a+' '+(f||''))]);
  return{name:plainText(step.name),level,goal:about?.goal,in:about?rows(about.in,ins):[],out:about?rows(about.out,outs):[],weights:own?plainText(own[0]+' '+own[1]):step.w&&!step.w.startsWith('none')?step.w:'',
   say:plainText(step.say),op:plainText(step.op),formula:plainText(step.f),questions,kids:level<depth?(step.kids||[]).map(k=>read(k,level+1)):[]}};
 return[plainText(TREE.name),chain(root).slice(1).map(s=>plainText(s.name)).join(' › '),read(root,0)]}"""

def outline(step):
    line=[] if step['level']==0 else ['  '*(step['level']-1)+'- '+step['name']]
    return line+[x for kid in step['kids'] for x in outline(kid)]

def section(step):
    flows=lambda rows:'; '.join(' '.join(filter(None,[letter,what]))+f' ({size})' for letter,what,size in rows)
    lines=['',f"{'#'*min(6,step['level']+2)} {step['name']}",'']
    for name,value in(('Goal',step['goal']),('In',flows(step['in'])),('Out',flows(step['out'])),('Learned weights',step['weights']),('Formula',': '.join(filter(None,[step['op'],step['formula']])) if step['formula'] else '')):
        if value: lines.append(f'- {name}: {value}')
    if step['say']: lines+=['',step['say']]
    if step['questions']: lines+=['']+[f"- **{q}{'' if q.endswith('?') else '.'}** {a}" for q,a in step['questions']]
    return lines+[x for kid in step['kids'] for x in section(kid)]

def export(part,depth):
    with sync_playwright() as p:
        b,pg=start(p,1440,820); topic,place,tree=pg.evaluate(READ,[part,depth]); assert not pg.errs,pg.errs; b.close()
    name=f'"{topic}", the part "{place}"' if place else f'"{topic}"'
    return '\n'.join([f'# {topic}: what I already know','',INTRO.format(name=name),'## The parts','',*outline(tree),*section(tree)])+'\n'

if __name__=='__main__':
    out,part,depth=(sys.argv[1:]+[None,None])[:3]
    text=export(part,int(depth or 99)); Path(out).write_text(text,encoding='utf-8'); print(len(text.split()),'words in',out)
