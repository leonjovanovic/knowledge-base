/* "In" and "Out" on the picture, at the places where the data enters and leaves the part you are in. The note uses the same two signs.
   "In" is there from the beginning. "Out" appears when the part is finished. */
function mark(kind,y,size,side,a){const k=cam.k,tight=!size&&k<.62&&k>.25,py=Y(y),name=kind==='in'?'In':'Out',f=tight?9.5:clamp(15*k,10.5,13.5),h=f*1.62;if(a<=.02||py<-h||py>box.bottom+h)return;
  c.font=`${S.w} ${f}px "${S.font}"`;const w1=c.measureText(name).width+f*(tight?.75:1.1);c.font=`${S.soft} ${f}px "${S.font}"`;const w2=size?c.measureText(size).width+f*.9:0,w=w1+w2,
   x=side==='left'?Math.max(X(LEFT)+4,box.left+4):side==='lines'?Math.max(X(LEFT-70)-w/2,box.left+4):Math.min(X(LEFT+T.wide)+(size?-2:6),box.right-(tight?1:4))-w,y0=py-h/2;
  withA(a,()=>{rect(x-2,y0-2,w+4,h+4,{f:P.bg,r:h*.62});rect(x,y0,w,h,{f:kind==='in'?P.plate:P.go,s:P.go,lw:1.8,r:h/2});if(size&&kind==='in'){rect(x,y0,w1,h,{f:P.go,r:h/2});c.fillStyle=P.go;c.fillRect(x+w1-h/2,y0,h/2,h)}
   text(name,x+w1/2,py,f,{col:size||kind==='out'?P.plate:P.go});if(size)text(size,x+w1+f*.35,py,f,{al:'left',w:S.soft,col:kind==='in'?P.ink:P.plate})})}
const showMarks=(n,inA,outA)=>{if(!closeUp()){const seen={in:0,out:0},letters=LETTERS[n.id]||[];ABOUT[n.id].marks().forEach(([kind,y,size,side])=>{const l=(letters[kind==='in'?0:1]||[])[seen[kind]++],own=l&&/^[A-Z]$/i.test(l)&&size&&!size.startsWith(l)?l+'  ':'';mark(kind,y,cam.k<.25||!size?'':own+size,side,kind==='in'?inA:outA)})}};
/* The marks of the step before fade out while the new ones come in. */
let marksOf=null;
function marks(n,moving){const old=marksOf&&marksOf!==n?1-clamp((moving?camMix:t)/.12):0;if(old>0&&(moving||t<.12))inside(towerOf(marksOf),()=>showMarks(marksOf,old,old));if(away<.3)inside(towerOf(n),()=>showMarks(n,moving?0:win(t)(.02,.1),moving?0:win(t)(.84,.96)));if(!moving&&t>=.12)marksOf=n}
