/* ---- The overview of RLHF: a picture in each box (draft 46, A). Ranking and Reward model use the egg answers and the last numbers of their own pages.
   PPO is too big for a small picture (his words), so its box only says what PPO does: more good answers, fewer bad ones. The bars are only a sketch, as in New answers. ---- */
const VW=[268,268,366],VH=[274,274,404];
const va=(x,y,w,h,c,t='',s='')=>`<div class="va ${c}" style="left:${x}px;top:${y}px;${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}${s}">${t}</div>`;
const vHead=(t,s,f)=>va(0,12,0,0,'vt',t)+va(0,35,0,0,'vs',s)+`<div class="va vf">${f}</div>`;
const VT={B:'7 for soft, 10 for hard',D:'7 minutes.',C:'That depends.',A:'About 45 minutes.'},VC={B:'#1D9E75',D:'#7cc3a6',C:'#e8a48c',A:'#d8603a'};
const vRank=()=>vHead('Ranking','Which answer is better?','humans put them in order')+va(14,64,240,28,'vq vm','How long do I cook an egg?')+WO.map((k,i)=>va(14,100+i*33,240,27,'vm',va(0,4,0,0,'vn',i+1)+va(27,0,213,27,'vr',`<div class="va vk">${k}</div>${VT[k]}`))).join('');
const vRew=()=>vHead('Reward model','A number for each answer','trained with the rankings')+va(14,64,240,28,'vo vm','reward model')+va(151,100,0,126,'vm','','border-left:1.3px solid #c9d0cd')+
 WO.map((k,i)=>{const v=WE[k],w=Math.abs(v)*31.5,y=104+i*33;return va(14,y-3,24,27,'vm','<div class="va vk">'+k+'</div>')+va(v>0?152:151-w,y,w,19,'vm vg','',`background:${VC[k]};border-radius:${v>0?'0 6px 6px 0':'6px 0 0 6px'};transform-origin:${v>0?'left':'right'}`)+va(v>0?159+w:110-w,y,36,0,'vm',(v>0?'+':'−')+Math.abs(v).toFixed(1),`font-size:13.5px;font-weight:700;line-height:20px;text-align:${v>0?'left':'right'}`)}).join('');
const VB=[['good answers',35,62,'#0f7a58','#5fb594'],['bad answers',65,38,'#b34a28','#e38f74']];
const vBars=(y,k,t)=>va(28,y,0,0,'vm vp'+k,t,'font-size:14px;color:var(--soft)')+VB.map(([n,a,b,c,f],i)=>{const p=k?b:a,z=y+26+i*28;return va(28,z-1,0,0,'vm vp'+k,n,`font-size:14.5px;line-height:20px;font-weight:700;color:${c}`)+va(138,z,200,18,'vm vp'+k,`<div class="va vb" data-f="${a*2}" style="left:0;top:0;height:18px;width:${p*2}px;border-radius:6px;background:${f}"></div>`,'border-radius:6px;background:#edf0ef')}).join('');
const vPPO=()=>vHead('PPO','Training with the reward model','about 500 times, always with new answers')+va(28,72,310,0,'','The chat model writes new answers, the reward model scores them, and the chat model gets better.','font-size:15px;line-height:22px;text-align:center')+
 vBars(160,0,'before PPO')+`<svg class="va vm vp1" style="left:0;top:246px" width="366" height="30"><path d="M238 2V22" fill="none" stroke="#6f7875" stroke-width="1.6" marker-end="url(#a)"/></svg>`+vBars(272,1,'after PPO');
const NRM=[vRank,vRew,vPPO].map((f,i)=>`<div class="norm nv" style="--w:${VW[i]}px;--h:${VH[i]}px">${f()}</div>`);
/* What is new, compared with SFT */
const RCP=[['','SFT','RLHF'],['who writes the answers','humans','the model itself'],['what humans do','write one good answer','say which answer is better'],['what it learns','to answer','which answers people like'],['how much (InstructGPT)','13,000 chats','33,000 questions with rankings']];
const RTAB=RCP.map((r,i)=>(i?`<div class="p" style="left:612px;top:${571+i*31}px;width:604px;border-top:1px solid #dfe3e1"></div>`:'')+r.map((t,k)=>P('t',[612,790,968][k],577+i*31,0,0,`white-space:nowrap;line-height:19px;font-size:${k?14.5:14}px;${k?'':'color:var(--soft);'}${!i||i==1&&k==2?'font-weight:700;':''}${i==1&&k==2?'color:#8a5813':''}`,t)).join('')).join('');
/*--*/
const vEl=(k,s='.vm')=>[...$('c'+k).querySelectorAll('.nv '+s)],vOn=e=>{e.style.opacity='';e.animate([{opacity:0,transform:'translateX(-6px)'},{opacity:1,transform:'none'}],{duration:320})};
function still(){lit(-1);lines(-1);[0,1,2].forEach(k=>vEl(k).forEach(e=>e.style.opacity=''));$('out').style.opacity=1;say('<b>Humans can’t judge every answer.</b> So a reward model learns from them which answers they like, and then it trains the chat model in their place.')}
/* First the boxes are empty. Each one gets its picture when the flow comes to it. */
async function whole(ok){still();inst(()=>{[0,1,2].forEach(k=>vEl(k).forEach(e=>e.style.opacity=0))});$('out').style.opacity=.15;const w=async ms=>{await wait(ms);return !ok()};
 if(await w(700))return;lines(0);if(await w(600))return;lit(0);for(const e of vEl(0)){vOn(e);if(await w(e.matches('.vq')?800:420))return}if(await w(500))return;
 lines(1);if(await w(600))return;lit(1);const R=vEl(1);vOn(R[0]);if(await w(600))return;vOn(R[1]);for(let i=0;i<4;i++){const [c,b,n]=R.slice(2+i*3);vOn(c);if(await w(180))return;b.style.opacity='';b.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:420,easing:'ease-out'});if(await w(380))return;vOn(n);if(await w(200))return}if(await w(500))return;
 lines(2);if(await w(600))return;lines(3);if(await w(700))return;lit(2);vEl(2,'.vp0').forEach(vOn);if(await w(1300))return;vEl(2,'.vp1').forEach(vOn);vEl(2,'.vp1 .vb').forEach(b=>b.animate([{width:b.dataset.f+'px'},{width:b.dataset.f+'px',offset:.3},{width:b.style.width}],{duration:1500,easing:'ease-in-out'}));if(await w(2100))return;
 lit(-1);lines(4);if(await w(600))return;$('out').style.opacity=1;await wait(700)}
