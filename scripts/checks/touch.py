"""Does any text on the picture run over something, or over another text? Every text needs a calm ground: one colour under the whole text.
touch.py SIZES DEPTHS [TIMES] [LOOK], for example: touch.py 1440x760,1280x700 123456 0.5,1 atlas"""
import sys,collections
from shot import start
from playwright.sync_api import sync_playwright
SETUP="""()=>{const C=CanvasRenderingContext2D.prototype,real=C.fillText,line=C.strokeText;window.__log=null;window.__mute=false;
 C.fillText=function(s,x,y,...r){if(window.__log&&this===c&&this.globalAlpha>.2&&String(s).trim()){const m=this.measureText(s),f=+this.font.match(/([\\d.]+)px/)[1],w=m.width,l=this.textAlign==='center'?x-w/2:this.textAlign==='right'?x-w:x;window.__log.push([String(s),l,y-f*.36,w,f*.7,this.globalAlpha,f])}if(!window.__mute)return real.call(this,s,x,y,...r)};
 C.strokeText=function(...r){if(!window.__mute)return line.apply(this,r)}}"""
LOOK="""([d,i,t,look])=>{lessonTest.set(TREE.id,d,i,t,look);window.__log=[];noPointer=false;draw();const L=window.__log;window.__log=null;const full=c.getImageData(0,0,cv.width,cv.height).data;window.__mute=true;draw();window.__mute=false;
 const D=dpr,img=c.getImageData(0,0,cv.width,cv.height).data,W=cv.width,H=cv.height,out=[],left=box.left,note=$('note'),nx=box.wide?note.offsetLeft:1e9;
 /* A text that something else covers doesn't count. */const shows=([,x,y,w,h])=>{let n=0,d=0;for(let py=Math.max(0,Math.round(y*D));py<Math.min(H,(y+h)*D);py++)for(let px=Math.max(0,Math.round(x*D));px<Math.min(W,(x+w)*D);px++){const q=(py*W+px)*4;n++;if(Math.abs(full[q]-img[q])+Math.abs(full[q+1]-img[q+1])+Math.abs(full[q+2]-img[q+2])>30)d++}return n&&d/n>.08};
 const T0=L.filter(shows).filter(([s,x,y,w,h])=>x+w>left&&x<nx-4&&y+h>0&&y<box.bottom&&x<box.right+30);
 for(const[s,x,y,w,h,a]of T0){const x0=Math.max(left,x),x1=Math.min(nx,x+w),count=new Map();let n=0;for(let py=Math.max(0,Math.round((y-1)*D));py<Math.min(H,(y+h+1)*D);py++)for(let px=Math.round(x0*D);px<Math.min(W,x1*D);px+=1){const q=(py*W+px)*4,key=(img[q]>>3)<<10|(img[q+1]>>3)<<5|img[q+2]>>3;count.set(key,(count.get(key)||0)+1);n++}
  if(!n)continue;const top=[...count].sort((p,q)=>q[1]-p[1])[0],c0=[(top[0]>>10)*8+4,(top[0]>>5&31)*8+4,(top[0]&31)*8+4];let bad=0;for(const[k,v]of count){const e=Math.abs((k>>10)*8+4-c0[0])+Math.abs((k>>5&31)*8+4-c0[1])+Math.abs((k&31)*8+4-c0[2]);if(e>20)bad+=v}
  if(bad/n>.035)out.push(['ground',s,Math.round(bad/n*100),Math.round(x),Math.round(y)])
  if(x<left-1&&x+w>left+3||x+w>Math.min(nx,vw)+1)out.push(['cut',s,0,Math.round(x),Math.round(y)])}
 for(let i=0;i<T0.length;i++)for(let j=i+1;j<T0.length;j++){const[p,x,y,w,h]=T0[i],[q,X1,Y1,W1,H1]=T0[j];const ox=Math.min(x+w,X1+W1)-Math.max(x,X1),oy=Math.min(y+h,Y1+H1)-Math.max(y,Y1);if(ox>1&&oy>1&&!(p===q&&Math.abs(x-X1)<2))out.push(['text',p+' | '+q,Math.round(ox),Math.round(x),Math.round(y)]);else if(oy>3&&ox>-4&&ox<=1&&Math.max(T0[i][6],T0[j][6])>0&&x!==X1&&!/^[QKVWOTa-z]$|^[−\\d.]+$/.test(p)&&!/^[QKVOTa-z]$/.test(q))out.push(['close',p+' | '+q,Math.round(-ox),Math.round(x),Math.round(y)])}
 return[now().id,+cam.k.toFixed(2),out]}"""
if __name__=="__main__":
    sizes=[tuple(map(int,s.split('x'))) for s in sys.argv[1].split(',')]; depths=list(map(int,sys.argv[2])); times=list(map(float,sys.argv[3].split(','))) if len(sys.argv)>3 else [1]; look=sys.argv[4] if len(sys.argv)>4 else 'atlas'; full='-v' in sys.argv
    allof=collections.defaultdict(set)
    with sync_playwright() as p:
        for w,h in sizes:
            b,pg=start(p,w,h); pg.evaluate(SETUP); seen=set(); tot=0
            for d in depths:
                for i,id in enumerate(pg.evaluate("d=>lessonTest.count(TREE.id,d)",d)):
                    for t in times:
                        s,k,out=pg.evaluate(LOOK,[d,i,t,look])
                        for kind,what,n,x,y in out:
                            key=(kind,what); 
                            if (s,kind,what) in seen: continue
                            seen.add((s,kind,what)); tot+=1; allof[(kind,what)].add((f"{w}x{h}",s,k,n))
            print(f"{w}x{h}: {tot} places",pg.errs); b.close()
    for (kind,what),v in sorted(allof.items(),key=lambda x:(-len(x[1]),x[0])):
        ss=sorted({a[1] for a in v}); zz=sorted({a[0] for a in v}); print(f"{kind:6} {what[:60]:60} {len(v):3}  max {max(a[3] for a in v):3}  {len(zz)} sizes  {' '.join(ss[:7])}{' …' if len(ss)>7 else ''}")
