/* The questions in the note. They stand under the explanation as a list. Opening one folds the explanation away,
   and when the question has a drawing, a block with it opens in front of the picture. */
let asked=-1, keepTop=null, drawing=null;
const questions=()=>(QUESTIONS[now().id]||[]).map(k=>ASK[k]);
/* Is a drawing in front of the picture? */
const seeing=()=>asked>=0&&!!questions()[asked].show;
const MARK_Q='<i class="qi">?</i>', MARK_STAR='<i class="qi star"><svg viewBox="0 0 20 20" role="img" aria-label="Good to know"><path d="M10 2.6l2.2 4.7 5.1.6-3.8 3.5 1 5.1L10 14l-4.5 2.5 1-5.1L2.7 7.9l5.1-.6z"/></svg></i>';
function writeQuestions(){const list=questions();if(asked<0)keepTop=null;$('note').classList.toggle('asking',asked>=0);
  $('qs').innerHTML=(asked>=0?'<button class="qback" data-q="-1">‹ Back to the explanation</button>':'')+list.map((x,i)=>`<button class="qr${i===asked?' open':''}" data-q="${i}" aria-expanded="${i===asked}">${x.star?MARK_STAR:MARK_Q}<span>${x.q}</span><b></b></button>${i===asked?`<div class="qa">${x.a}${x.f||''}</div>`:''}`).join('')}
function ask(i){if(i===asked)i=-1;if(i<0&&asked<0)return;const el=$('note');if(asked<0)keepTop=el.offsetTop;setAuto(false);atOnce();asked=i;writeQuestions();el.scrollTop=0;
  if(seeing())drawing=DRAWINGS[questions()[i].show]();$('qs').querySelector(i<0?'.qr':`[data-q="${i}"].qr`)?.focus({preventScroll:true});paint()}
$('qs').onclick=e=>{const b=e.target.closest('[data-q]');if(b)ask(+b.dataset.q)};
/* The drawing, with the picture pale behind it, and the line from the note to it. */
function answer(){const a=ease('answer',+seeing());if(a<=.01)return;withA(a*.86,()=>rect(0,0,vw,vh,{f:P.bg}));withA(a,()=>panel(drawing));if(!seeing())return;
  const p=PANEL(),el=$('note');if(!box.wide)return;const y=clamp((keepTop??12)+34,p.y+26,p.y+p.h-26),want=noteTop(y-34,y);el.style.maxHeight=vh-24+'px';el.style.top=want+'px';noteY=want;
  withA(a,()=>{const x=p.x+p.w-2,x1=el.offsetLeft+2,to=()=>{c.beginPath();c.moveTo(x1,y);c.lineTo(x,y);c.stroke()};ink(P.bg,5);to();ink(P.ink,2);to();c.beginPath();c.arc(x,y,5,0,7);c.fillStyle=P.ink;c.fill();ink(P.plate,2);c.stroke()})}
