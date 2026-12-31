/* ---- DPO: from the pairs directly to a better chat model. One page below Preference tuning, with nothing deeper.
   In: the pairs and the chat model. Out: the better chat model. Paper: Rafailov 2023 (2305.18290).
   A reader may open only this page and have forgotten PPO (his wish, 31 Dec). So nothing here leans on the PPO page.
   The percentages 1, 2, 4 and 8 are invented. Scores, percentages of the sigmoid, losses and pushes are calculated from them.
   "1" only means that an answer hasn't changed. It doesn't mean that two answers are equally probable (he stopped there). ---- */
const KTX='font-size:16px;line-height:23px;white-space:normal;width:776px;',DGN='#0f7a58',DRD='#b34a28',DBL='#2f7fd0',DGR='#59635f',DBX='background:#fafbfa;border:1.3px solid #e6eae8';
const dTx=t=>kG(0,Y(0,22,104,t,KTX)),dAr=(...d)=>kV(0,d.map(p=>`<path d="${p}" fill="none" stroke="#6f7875" stroke-width="1.8" marker-end="url(#a)"/>`).join('')),dLn=y=>Y(0,22,y,'','width:776px;border-top:1px solid #dfe3e1');
const dAns=(x,y,w,h,k)=>Y(0,x,y,k=='B'?'<b>B</b>About 7 minutes for a soft egg, 10 for a hard one.':'<b>A</b>About 45 minutes.',`width:${w}px;height:${h}px`,'dan'+(k=='A'?' bad':''));
const dBar=(x,y,w,c,f,h=18)=>`<div class="wy ${f==null?'':'lgw'}" data-g="0" ${f==null?'':`data-f="${f}"`} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:6px;background:${c}"></div>`;
const dPair=(x,y)=>lB(x,y,150,76,'lgn','<span><b>pairs</b><br>B is better than A</span>'),dH=(x,y,t)=>lT(x,y,`<b style="font-size:17px">${t}</b>`);
const dSig=d=>1/(1+Math.exp(-d)),dLoss=d=>-Math.log(dSig(d)),dNum=v=>(v<0?'−':v>0?'+':'')+Math.abs(v).toFixed(v?1:0),dPc=v=>Math.round(v*100)+'%';
/* 1 what we want, what we have, what is missing */
const d1=()=>{const R=[['B',35,70,'#7dbfa6','#3f9d7c'],['A',35,8,'#e0a591','#cf7a55']],y=i=>190+i*58,hd=(x,t)=>lC(x,166,190,t,`font-size:13.5px;color:${DGR}`);
 return dTx('<b>The chat model can already answer, but not every answer is good.</b> We want it to write the answers that humans like more often, and the other ones less often.')+
 kG(1,lT(22,164,'“How long do I cook an egg?”','color:#1f4f80;font-weight:700')+hd(300,'how often now')+R.map(([k,a,b,c],i)=>dAns(22,y(i),258,48,k)+dBar(300,y(i)+15,190,'#edf0ef')+dBar(300,y(i)+15,a*1.9,c)).join(''))+
 kG(2,hd(568,'after the training')+R.map(([k,a,b,c,e],i)=>dAr(`M502 ${y(i)+24}H554`)+dBar(568,y(i)+15,190,'#edf0ef')+dBar(568,y(i)+15,b*1.9,e,a*1.9)).join(''))+
 kG(3,dLn(316)+kBox(22,332,378,180,'background:#edf6f1')+dH(42,346,'What we already have: pairs')+lT(42,376,'Humans compared two answers of the chat model<br>to the same question.','line-height:21px'))+
 kG(4,lB(42,434,166,40,'',`<span><b style="color:${DGN}">B</b> is better than <b style="color:${DRD}">A</b></span>`).replace('style="','style="border-color:#8fcfb6;')+lT(222,444,'and many thousand more',`font-size:14.5px;color:${DGR}`))+
 kG(5,kBox(420,332,378,180,'border:2px solid #1d2322')+dH(440,346,'What is missing')+lT(440,376,'A training needs a loss: one number that says how<br>wrong the model still is. A pair is only a comparison.','font-size:14.5px;line-height:21px')+lT(440,442,'<b>How do we turn a pair into a loss?</b>','font-size:16px'))};
/* 2 the long way and the direct way */
const d2=()=>dTx('<b>There are two ways, and both start with the same pairs.</b> RLHF puts a second model in between. DPO goes directly from the pairs to the chat model.')+
 kG(1,dH(22,166,'RLHF, the long way')+dPair(22,196))+
 kG(2,dAr('M175 234H196')+lB(200,196,176,76,'lyl','<span><b>reward model</b><br>learns to give every<br>answer a number</span>'))+
 kG(3,dAr('M379 234H400')+lB(404,196,226,76,'lgy','<span><b>PPO</b><br>the chat model writes answers<br>and gets numbers for them</span>'))+
 kG(4,kV(0,'<path d="M604 275V288Q604 296 596 296H438Q430 296 430 288" fill="none" stroke="#6f7875" stroke-width="1.8"/>')+dAr('M430 290V276')+lC(404,300,226,'about 500 times','font-size:14px'))+
 kG(5,dAr('M633 234H654')+lB(658,196,140,76,'lmd','better<br>chat model'))+
 kG(6,dLn(336)+dH(22,350,'DPO, the direct way')+dPair(22,380))+
 kG(7,dAr('M175 418H400')+lB(404,380,226,76,'lnw','<span>one loss,<br>calculated from the pair</span>'))+
 kG(8,dAr('M633 418H654')+lB(658,380,140,76,'lmd','better<br>chat model'))+
 kG(9,lC(22,478,776,'DPO means <b>direct preference optimization</b>. The preferences are the pairs: which answer do humans prefer?','font-size:15px;color:#3a4441'));
/* 3 the first try: only a direction, and nothing that holds it back */
const d3=()=>dTx('<b>We make the better answer more probable, and the worse one less probable.</b> The direction is right. But nothing holds it back.')+
 kG(1,dAns(22,170,300,60,'B')+kV(0,`<path d="M352 222V194" stroke="${DGN}" stroke-width="7"/><path d="M339 197h26l-13 -17z" fill="${DGN}"/>`)+lT(378,190,`<b style="color:${DGN}">more probable</b>`))+
 kG(2,dAns(22,244,300,60,'A')+kV(0,`<path d="M352 252V280" stroke="${DRD}" stroke-width="7"/><path d="M339 277h26l-13 17z" fill="${DRD}"/>`)+lT(378,264,`<b style="color:${DRD}">less probable</b>`))+
 kG(3,kBox(540,170,258,134,DBX)+lT(556,180,'<b>The probability of A</b>','font-size:14.5px'))+
 [['now','4%'],['later','0.01%'],['much later','0.000001%']].map(([a,b],i)=>kG(4+i,lT(556,206+i*22,a,`font-size:14.5px;color:${DGR}`)+Y(0,660,206+i*22,`<b>${b}</b>`,'width:122px;text-align:right;font-size:14.5px;line-height:20px'))).join('')+
 kG(7,lT(556,276,'and even less is still “better”',`font-size:13.5px;color:${DRD}`))+
 kG(8,dLn(326)+lT(22,342,'<b style="font-size:16px">What happened when people tried it</b>')+lB(22,378,200,78,'lbl','a normal question'))+
 kG(9,dAr('M226 417H262')+lB(266,378,140,78,'lmd','<span>chat model<br><i>after this training</i></span>'))+
 kG(10,dAr('M410 417H446')+kBox(450,378,348,78,'background:#fdf1ec;border:1.4px solid #e9b5a2')+Y(0,450,398,`“${'when,'.repeat(5).split(',').slice(0,5).map(t=>`<span class="dwh">${t} </span>`).join('')}<span class="dwh">…”</span>`,'width:348px;text-align:center;font-size:19px;line-height:38px;font-weight:700;color:#8a3417'))+
 kG(11,lC(22,480,776,'It changed so much that it couldn’t write normal text any more. So <b>something has to hold it back.</b>','font-size:15.5px'));
/* 4 the copy. It begins with "nothing has changed", because 1 and 1 looked to him as if both answers were equal. */
const DW=[['B',2,8,'4 times',DGN,256],['A',4,1,'1/4',DRD,352]],dChip=(x,y,w,t,i)=>`<div class="wy dch" role="button" tabindex="0" data-g="0" data-i="${i}" style="left:${x}px;top:${y}px;width:${w}px">${t}</div>`;
const d4=()=>dTx('<b>We keep a copy of the chat model from before the training, and never change it.</b> Then we can always compare: how probable was this answer before, and how probable is it now?')+
 kG(1,lB(478,166,140,44,'lmd','chat model').replace('class="','id="d4m" class="')+lC(478,214,140,'now',`color:${DGR}`))+
 kG(2,lB(300,166,140,44,'dcp','the copy').replace('class="','id="d4c" class="')+lC(300,214,140,'before',`color:${DGR}`)+lC(660,178,138,'<b>now / before</b>','font-size:16px')+dLn(242))+
 DW.map(([k,a,b,t,c,y],i)=>kG(3+i,dAns(22,y,258,74,k)+dBar(310,y+18,120,'#e8edf2',null,16)+dBar(310,y+18,a*10,'#8fbbe6',null,16)+lC(300,y+40,140,`<b>${a}%</b>`,'font-size:18px;line-height:24px')+
  dBar(488,y+18,120,'#e8edf2',null,16)+dBar(488,y+18,b*10,DBL,null,16).replace('class="wy','id="d4w'+i+'" class="wy dnw')+lC(478,y+40,140,'',`font-size:18px;line-height:24px;font-weight:700`).replace('class="',`id="d4p${i}" class="`)+lC(660,y+10,138,'',`color:${DGR}`).replace('class="',`id="d4r${i}" class="`)+dLn(y+85))).join('')+
 kG(5,dChip(22,176,122,'at the start',0)+dChip(152,176,122,'later',1)+Y(0,22,452,'',KTX).replace('class="','id="d4t" class="'));
const dNow=on=>{DW.forEach(([k,a,b,t,c],i)=>{$('d4w'+i).style.width=(on?b:a)*10+'px';$('d4p'+i).textContent=(on?b:a)+'%';$('d4r'+i).innerHTML=`<b style="font-size:24px;line-height:32px;color:${on?c:'#1d2322'}">${on?t:1}</b><br>${on?'as probable':'nothing changed'}`});
 $('d4t').innerHTML=on?'<b>B is 4 times as probable as before, and A only 1/4.</b> The further these numbers are from 1, the further the chat model has moved away from its copy.':'<b>At the start both models are the same, so both answers have a 1.</b> It doesn’t mean that A and B are equally probable: A has 4% and B has 2%. Each answer is only compared with itself.';dOn(4,on)};
const dOn=(n,i)=>$('d0s'+n).querySelectorAll('.dch').forEach(e=>e.classList.toggle('on',+e.dataset.i==i));
/* 5 ln on one number line */
const d5=()=>{const X=v=>434+v*184,sm=`font-size:14px;color:${DGR}`,up=(v,c,a,t)=>lC(X(v)-80,196,160,a,`font-size:22px;line-height:28px;font-weight:700;color:${c}`)+lC(X(v)-80,228,160,t,sm),dn=(v,c,b,t)=>kV(0,`<path d="M${X(v)} 252V372" stroke="${c}" stroke-width="1.6" stroke-dasharray="4 4"/><circle cx="${X(v)}" cy="312" r="8" fill="${c}"/>`)+lC(X(v)-80,378,160,b,`font-size:26px;line-height:34px;font-weight:700;color:${c}`)+lC(X(v)-90,416,180,t,sm);
 return dTx('<b>We take ln, the logarithm.</b> It turns “4 times” into a plus and “1/4” into a minus, and both are the same distance from 0. We call this number the score of the answer.')+
 kG(1,lT(22,203,'now / before',`font-size:14.5px;color:${DGR}`)+up(1.4,DGN,'4 times','answer B')+up(-1.4,DRD,'1/4','answer A')+up(0,'#6f7875','1','nothing changed'))+
 kG(2,kV(0,'<path d="M130 312H738" stroke="#8b9591" stroke-width="2"/>')+lT(22,386,'ln = <b style="color:#1d2322">score</b>',`font-size:14.5px;color:${DGR}`)+dn(0,'#6f7875','0',''))+
 kG(3,dn(1.4,DGN,'+1.4','more probable than before'))+kG(4,dn(-1.4,DRD,'−1.4','less probable than before'))+
 kG(5,dLn(448)+lC(22,466,776,'score = ln( probability <b>now</b> / probability <b>before</b> )','font-size:19px;line-height:32px;font-weight:700'))};
/* 6 and 7: three situations. Each one: B from, to, times, score, then the same for A, and what it means */
const DS=[['at the start',2,2,'1',0,4,4,'1',0,'<b>Neither of them has changed yet, so B isn’t ahead.</b> It doesn’t matter that A is the more probable one here. We only look at what the training has changed.','strong'],
 ['the wrong way',2,1,'1/2',-.7,4,8,'2 times',.7,'<b>B went down and A went up.</b> That is the opposite of what humans want, so the loss is big.','very strong'],
 ['the right way',2,8,'4 times',1.4,4,1,'1/4',-1.4,'<b>B went up and A went down.</b> That is what humans want, so the loss is almost 0.','almost nothing left']];
const dChips=y=>lT(22,y+6,'<b>Situation</b>','font-size:14.5px')+DS.map(([t],i)=>dChip(104+i*140,y,130,t,i)).join('');
const DC={s:{x:368,y:258,w:160,h:96,f:dSig,mx:1,c:DBL},l:{x:610,y:258,w:160,h:96,f:dLoss,mx:3.1,c:'#cf7a55'},b:{x:44,y:232,w:330,h:162,f:dLoss,mx:3.1,c:'#cf7a55'}},dXv=(p,v)=>p.x+(v+3)/7*p.w,dYv=(p,v)=>p.y+p.h-Math.min(p.mx,p.f(v))/p.mx*(p.h-6);
const dCrv=k=>{const p=DC[k];return kV(0,`<path d="M${p.x} ${p.y}V${p.y+p.h}H${p.x+p.w}" fill="none" stroke="#8b9591" stroke-width="1.3"/><path d="M${[...Array(71).keys()].map(i=>dXv(p,-3+i/10).toFixed(1)+' '+dYv(p,-3+i/10).toFixed(1)).join('L')}" fill="none" stroke="${p.c}" stroke-width="2.6"/>`)+`<div class="wy ddl" id="dl${k}" data-g="0"></div><div class="wy kdt" id="dd${k}" data-g="0"></div>`};
const dDot=(k,v)=>{const p=DC[k],x=dXv(p,v),y=dYv(p,v);$('dd'+k).style.transform=`translate(${x}px,${y}px)`;Object.assign($('dl'+k).style,{left:x-.6+'px',top:y+'px',height:p.y+p.h-y+'px'})};
const dId=(id,h)=>h.replace('class="',`id="${id}" class="`),dBig=(id,x,w,c='#1d2322')=>dId(id,lC(x,370,w,'',`font-size:32px;line-height:42px;font-weight:700;color:${c}`)),dSm=(x,w,t)=>lC(x,420,w,t,`font-size:13.5px;line-height:18px;color:${DGR}`);
const d6=()=>{const B=(x,w,t)=>kBox(x,212,w,262,DBX)+lC(x,222,w,`<b>${t}</b>`,'font-size:15.5px');
 return dTx('<b>The better answer should gain more than the worse one.</b> So we take the difference of the two scores. The further B is ahead, the smaller the loss.')+
 kG(1,dChips(166)+B(22,290,'1. How far is B ahead?')+['b','a'].map((k,i)=>lT(38,260+i*38,`<b>${i?'A':'B'}</b>`,`font-size:17px;line-height:24px;color:${i?DRD:DGN}`)+dId('d6w'+k,lT(62,260+i*38,'',`line-height:24px;color:${DGR}`))+dId('d6t'+k,Y(0,144,260+i*38,'','width:70px;text-align:right;font-size:16px;line-height:24px'))+dId('d6s'+k,Y(0,226,260+i*38,'',`width:70px;text-align:right;font-size:19px;line-height:24px;font-weight:700;color:${i?DRD:DGN}`))).join('')+dId('d6x',Y(0,22,482,'',KTX+'font-size:15.5px;line-height:22px')))+
 kG(2,Y(0,38,334,'','width:258px;border-top:1px solid #cfd6d3')+dId('d6e',lC(22,346,290,'',`font-size:15px;color:${DGR}`))+dBig('d6d',22,290)+dSm(22,290,'score of B − score of A<br>above 0: B is ahead'))+
 kG(3,dAr('M315 340H336')+B(340,216,'2. As a percentage')+dCrv('s')+dBig('d6p',340,216,DBL)+dSm(340,216,'The sigmoid turns every<br>number into 0 to 100%.'))+
 kG(4,dAr('M559 340H578')+B(582,216,'3. The loss')+dCrv('l')+dBig('d6l',582,216,'#b9512c')+dId('d6f',dSm(582,216,'')))};
const d7=()=>dTx('<b>Never by itself.</b> When B is far ahead, the loss is almost flat. So the push gets smaller and smaller, but it never gets exactly 0.')+
 kG(1,dChips(160)+lT(22,206,'<b>loss</b>','font-size:14px')+dCrv('b')+lC(44,400,330,'how far B is ahead →',`font-size:14px;color:${DGR}`))+
 kG(2,kBox(424,204,374,132,DBX)+lT(442,214,'<b>What if B gets 0.1 further ahead?</b>','font-size:15.5px;line-height:22px')+['how far ahead','the loss','it gets lower by'].map((l,i)=>lT(442,244+i*28,l,`line-height:22px;color:${DGR}`)+dId('d7v'+i,Y(0,600,244+i*28,'','width:180px;text-align:right;font-size:17px;line-height:22px'))).join(''))+
 kG(3,dId('d7h',lT(424,348,'','font-size:16px;line-height:22px'))+dBar(424,376,374,'#edf0ef',null,20)+dBar(424,376,10,'#e0a07f',null,20).replace('class="wy','id="d7b" class="wy dnw')+dId('d7p',lT(424,400,'',`color:${DGR}`)))+
 kG(4,dLn(434)+Y(0,22,446,'<b>When is the push small enough?</b><br>There is no number for that. But a pair with a small push hardly changes the model any more. The pairs that are still wrong change it most.','width:374px;white-space:normal;font-size:15px;line-height:21px'))+
 kG(5,Y(0,424,446,'<b>So who ends the training? We do.</b><br>Normally the model goes through all pairs one to three times, and then we stop.','width:374px;white-space:normal;font-size:15px;line-height:21px'));
const dCase=(n,i)=>{const [,b0,b1,bt,b,a0,a1,at,a,x,w]=DS[i],D=b-a,p=dSig(D),L=dLoss(D),L2=dLoss(D+.1),S=(id,h)=>$(id).innerHTML=h;dOn(n,i);
 if(n==6){S('d6wb',`${b0}% → ${b1}%`);S('d6wa',`${a0}% → ${a1}%`);S('d6tb',bt);S('d6ta',at);S('d6sb',dNum(b));S('d6sa',dNum(a));S('d6x',x);S('d6e',`${dNum(b)} − ${a?`(${dNum(a)})`:0}`);S('d6d',dNum(D));S('d6p',dPc(p));S('d6l',L.toFixed(2));S('d6f',`−ln( ${p.toFixed(2)} )<br>100% would be a loss of 0`);dDot('s',D);dDot('l',D)}
 else{S('d7v0',`${dNum(D)} → ${dNum(D+.1)}`);S('d7v1',`${L.toFixed(3)} → ${L2.toFixed(3)}`);S('d7v2',`<b style="color:#b9512c">${(L-L2).toFixed(3)}</b>`);S('d7h',`<b>The push:</b> ${w}`);$('d7b').style.width=374*(1-p)+'px';S('d7p',`${dPc(1-p)} &nbsp;(100% − ${dPc(p)})`);dDot('b',D)}};
/* 8 the formula of the paper. It is explained from the inside to the outside, and beta comes last, because only beta is new. */
const DF=['<b>The chat model now.</b> π<sub>θ</sub>( y | x ) is the probability of the answer y to the question x, and θ are the weights of the chat model. y<sub>w</sub> is the better answer (w = winner), and y<sub>l</sub> is the worse one (l = loser).',
 '<b>The chat model before.</b> π<sub>ref</sub> gives the same probabilities, but from the frozen copy of step 4 (ref = reference).','<b>The logarithm.</b> It turns now / before into the score, as in step 5.',
 '<b>The sigmoid.</b> σ turns how far B is ahead into a percentage, as in step 6.','<b>The loss.</b> 100% gives a loss of 0, and a small percentage gives a big loss, as in step 6.',
 '<b>The only new piece: how far may the model go?</b> β (beta) makes both scores smaller. Then B has to get further ahead before the push gets small. The DPO paper normally takes 0.1.'];
const dFp=(i,t,c='inherit')=>`<span class="dfp" role="button" tabindex="0" data-i="${i}" style="color:${c}">${t}</span>`,dFr=(y,c)=>`<span class="dfr"><span>${dFp(0,`π<sub>θ</sub>( y<sub>${y}</sub> | x )`,c)}</span><span>${dFp(1,`π<sub>ref</sub>( y<sub>${y}</sub> | x )`,c)}</span></span>`;
const d8=()=>dTx('<b>One line, and you already know every piece of it except β.</b> β decides how far the chat model may move away from its copy.')+
 kG(1,kBox(22,158,776,98,DBX)+Y(0,22,173,`L = ${dFp(4,'−ln')} ${dFp(3,'σ')}( ${dFp(5,'β')} ${dFp(2,'ln')}${dFr('w',DGN)} − ${dFp(5,'β')} ${dFp(2,'ln')}${dFr('l',DRD)} )`,'width:776px;text-align:center;font-size:23px;line-height:68px','dfm')+lC(270,260,220,'score of B, the better one',`font-size:14px;color:${DGN}`)+lC(500,260,220,'score of A, the worse one',`font-size:14px;color:${DRD}`))+
 kG(2,kBox(22,286,776,62,'background:#fbf3e2')+dId('d8x',Y(0,38,294,'','width:744px;white-space:normal;font-size:15.5px;line-height:23px','dfx')))+
 kG(3,lT(22,364,'<b>What β changes,</b> when B is 4 times as probable and A 1/4 as probable','line-height:22px'))+
 [['β = 1',1,'It stays close to the copy.'],['β = 0.1',.1,'It may move much further.']].map(([t,be,s],i)=>{const p=1-dSig(2.8*be),x=22+i*398;return kG(4+i,kBox(x,394,378,130,DBX)+lT(x+20,404,`<b>${t}</b>`,'font-size:19px;line-height:26px')+Y(0,x+118,406,`B is ahead by 2.8 × ${be} = <b>${(2.8*be).toFixed(be<1?2:1)}</b>`,'width:240px;text-align:right;font-size:15px;line-height:24px')+dBar(x+20,438,338,'#edf0ef')+dBar(x+20,438,338*p,'#e0a07f',0)+lT(x+20,462,`the push that is left: <b>${dPc(p)}</b>`)+lT(x+20,488,s,`color:${DGR}`))}).join('');
const dPiece=i=>{$('d0s8').querySelectorAll('.dfp').forEach(e=>e.classList.toggle('on',+e.dataset.i==i));$('d8x').innerHTML=DF[i]};
/* 9 the two ways again, and what each one wins and loses */
const D9=[['PPO',168,[['new answers','the chat model<br>writes them','lgn'],['scores','from the<br>reward model','lyl'],['advantages','better than<br>expected?','lgn'],['loss','one number','lnw'],['update','changes the<br>weights','lgy']],'It learns from its own new answers, also from new mistakes.','Four models, and a lot of computing.'],
 ['DPO',368,[['pairs','were already<br>there','lgn'],['loss','one number','lnw'],['update','changes the<br>weights','lgy']],'Two models and one loss. It is almost as simple as SFT.','It learns only from answers that were already there.']];
const d9=()=>dTx('<b>DPO is much simpler. But during the training, the chat model never writes an answer itself.</b> So it never finds out which new mistakes it makes.')+
 D9.map(([h,y,b,p,m],k)=>{const g=k?8:1;return b.map(([t,s,c],i)=>kG(g+i,(i?dAr(`M${87+i*138} ${y+36}H${107+i*138}`):(k?dLn(352):'')+lT(22,y+22,`<b style="font-size:21px;line-height:30px">${h}</b>`))+lB(110+i*138,y,112,72,c,`<span><b>${t}</b><br><span class="dsm">${s}</span></span>`))).join('')+
  (k?'':kG(6,kV(0,`<path d="M718 ${y+75}V${y+84}Q718 ${y+92} 710 ${y+92}H174Q166 ${y+92} 166 ${y+86}" fill="none" stroke="#6f7875" stroke-width="1.8"/>`)+dAr(`M166 ${y+88}V${y+76}`)+lC(300,y+96,284,'about 500 times','font-size:14px')))+
  kG(k?11:7,Y(0,110,y+(k?88:122),`<b style="color:${DGN}">✓</b> ${p}<br><b style="color:${DRD}">✗</b> ${m}`,'font-size:15.5px;line-height:25px'))}).join('');
const DPO=()=>[d1,d2,d3,d4,d5,d6,d7,d8,d9].map((f,i)=>`<div class="wst" id="d0s${i+1}">${f()}</div>`).join('');
/*--*/
/* A copy of a leaves its place, grows over t, and fades when t is there. */
const dFly=async(a,t,ms=1150)=>{const f=$('flies'),o=f.getBoundingClientRect(),z=stage.getBoundingClientRect().width/1440,R=e=>{const r=e.getBoundingClientRect();return {left:(r.x-o.x)/z+'px',top:(r.y-o.y)/z+'px',width:r.width/z+'px',height:r.height/z+'px'}},A=R(a),B=R(t),e=a.cloneNode(true);e.removeAttribute('id');
 Object.assign(e.style,{position:'absolute',right:'auto',margin:0,opacity:1,...A});f.append(e);if(a.closest('.th'))a.animate([{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{duration:500});
 e.animate([{...A,opacity:1,easing:'ease-in-out'},{...B,opacity:1,offset:.5},{...B,opacity:1,offset:.84},{...B,opacity:0}],{duration:ms+250,fill:'forwards'}).finished.then(()=>e.remove(),()=>e.remove());await wait(ms*.86)};
const dIn=k=>inT.querySelector('.dk'+k),dTo=g=>(ok,c)=>dFly(dIn(1),c.S.querySelector(`[data-g="${g}"] .lbx`));
const dThree=n=>async ok=>{for(const i of [1,2]){await wait(1500);if(!ok())return;dCase(n,i)}await wait(1900)};
const dpoP=stepsPart('d0',0,9,[[1500,1500,1900,1500,1300,900],[2200,1100,1400,1500,900,1300,1200,1400,1200,900],[2000,1100,1100,900,800,800,800,1000,1300,1100,1500,900],[2600,900,1500,1100,1300,1500],[2200,1700,1000,1100,1100,900],[2200,1700,1500,1700,1500],[1900,1500,1700,1000,2000,900],[1900,1500,1600,1200,1500,900],[2300,900,900,1000,800,900,1000,1500,900,800,900,900]],{
 1:{2:(ok,c)=>lGrow(ok,c,2),4:dTo(4)},2:{1:dTo(1),6:dTo(6)},
 3:{pre:()=>document.querySelectorAll('.dwh').forEach(e=>e.style.opacity=''),10:async(ok,c)=>c.S.querySelectorAll('.dwh').forEach((e,i)=>e.animate([{opacity:0},{opacity:0,offset:.9},{opacity:1}],{duration:300+i*260}))},
 4:{pre:()=>dNow(0),1:()=>dFly(dIn(2),$('d4m')),2:()=>dFly($('d4m'),$('d4c')),last:async ok=>{await wait(1900);if(!ok())return;dNow(1);await wait(1500)}},
 6:{pre:()=>dCase(6,0),last:dThree(6)},7:{pre:()=>dCase(7,0),4:dThree(7),last:async()=>{dOut(1);await wait(500)}},
 8:{pre:()=>dPiece(0),3:async ok=>{for(const i of [1,2,3,4,5]){await wait(i==1?2600:i==5?1700:1900);if(!ok())return;dPiece(i)}await wait(2600)},4:(ok,c)=>lGrow(ok,c,4),5:(ok,c)=>lGrow(ok,c,5)}},
 n=>{dOut(n>6);if(n==4)dNow(1);if(n==6||n==7)dCase(n,2);if(n==8)dPiece(5)});
const dOut=v=>{const e=outT&&outT.querySelector('.dk2');if(e)e.style.opacity=v?1:0};
/* A click while the step still plays ends the step first. */
const dTap=e=>{const t=e.target.closest('.dch,.dfp');if(!t)return;if(playing){run++;moving().forEach(a=>{if(!(a instanceof CSSTransition))a.cancel()});dpoP.state(step);waiting=true;stops()}const i=+t.dataset.i;step==4?dNow(i):step==8?dPiece(i):dCase(step,i)};
$('cards').addEventListener('click',dTap);
