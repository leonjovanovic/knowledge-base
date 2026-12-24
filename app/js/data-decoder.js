/* The translation and its toy numbers. A Serbian word has the colour of the English word with the same meaning.
   Meanings are lists of 8: the 7 English words, and the start token as number 7. */
const SR=['[start]','Mačka','je','spavala','jer','je','bila','umorna'], SR_IDS=[1,21480,312,9127,655,312,1893,14062];
const BILA=6;
const only=i=>Array.from({length:8},(_,j)=>+(i===j)), halfway=(a,b)=>only(a).map((x,n)=>(x+only(b)[n])/2);
const SAME=[only(7),only(1),halfway(2,5),only(2),only(3),only(5),only(5),only(6)];

/* LOOK_BACK[f][i][j]: how much word i takes from the earlier word j on floor f. Later words get nothing. */
const LOOK_BACK_1=[[1],[.35,.65],[.12,.48,.4],[.08,.47,.2,.25],[.08,.1,.1,.42,.3],[.07,.35,.08,.1,.22,.18],[.05,.46,.05,.08,.06,.1,.2],[.04,.4,.03,.06,.05,.07,.2,.15]].map(r=>Array.from({length:8},(_,j)=>r[j]||0));
/* LOOK_OVER[f][i][j]: how much word i takes from the English word j. It looks for what it has to write next. */
const LOOK_OVER_1=[[.25,.45,.08,.04,.04,.04,.1],[.05,.3,.34,.08,.04,.11,.08],[.03,.22,.5,.08,.04,.05,.08],[.03,.06,.22,.49,.05,.05,.1],[.02,.1,.05,.14,.28,.31,.1],[.02,.08,.04,.08,.18,.42,.18],[.02,.09,.04,.05,.14,.12,.54],[.06,.06,.06,.06,.1,.1,.56]];
/* The higher floors choose more clearly than the first one. */
const sixFloors=(first,seed)=>Array.from({length:6},(_,f)=>f?first.map((r,i)=>{const n=rng(seed+f*13+i),v=r.map(x=>x**1.8*(.75+.5*n())),s=v.reduce((a,b)=>a+b);return v.map(x=>x/s)}):first);
const LOOK_BACK=sixFloors(LOOK_BACK_1,900), LOOK_OVER=sixFloors(LOOK_OVER_1,700);

/* The query of "bila" and the keys, in the head that the lesson opens. */
const others=(seed,me,q)=>Array.from({length:7},(_,i)=>{const r=rng(seed+i);return i===me?q:Array.from({length:4},()=>Math.round((r()*3.4-1.7)*10)/10)});
const headOf=(query,key,me)=>{const score=key.map(k=>k.reduce((s,x,d)=>s+x*query[me][d],0)/2),expo=score.map(Math.exp),total=expo.reduce((a,b)=>a+b);return{query,key,me,score,expo,total,share:expo.map(x=>x/total)}};
const BACK=headOf(others(41,BILA,[1.3,-1.2,1.5,.8]),[[-.5,.6,-.3,.2],[1.4,-1.1,1.3,.9],[-.3,-.6,.4,.5],[.9,.5,.4,-.6],[.2,1.1,.6,-.5],[.3,-.5,.7,.1],[.6,-.4,.9,-.3]],BILA);
const OVER=headOf(others(77,BILA,[-1.1,1.5,.9,1.2]),[[.7,-.3,.2,.1],[.4,.6,.8,-.5],[.5,-.8,.6,.9],[.9,.3,-.6,-.4],[-.6,.8,.7,.2],[-.2,.9,-.3,.6],[-1.2,1.4,1,1.1]],BILA);
/* "umorna" as it stands there in training, before the mask hides it. */
const PEEK={key:[1.2,-1.3,1.6,.9]};PEEK.score=PEEK.key.reduce((s,x,d)=>s+x*BACK.query[BILA][d],0)/2;

/* What every vector carries on its way up. */
const ENGLISH=MEAN[6].map(m=>[...m,0]);
const HEARD=through(LOOK_BACK[0],SAME), AFTER_BACK=SAME.map((m,i)=>blend(m,HEARD[i],.45));
const SEEN=through(LOOK_OVER[0],ENGLISH), AFTER_OVER=AFTER_BACK.map((m,i)=>blend(m,SEEN[i],.5));
const DMEAN=[SAME,AFTER_OVER];
for(let f=1;f<6;f++){const back=through(LOOK_BACK[f],DMEAN[f]),half=DMEAN[f].map((m,i)=>blend(m,back[i],.1));DMEAN.push(half.map((m,i)=>blend(m,through(LOOK_OVER[f],ENGLISH)[i],.42)))}

/* The end: a few of the 37,000 tokens with their scores. "rest" is what all the others get together. */
const NEXT=[['umorna',9.2,only(6),61],['pospana',7.4,halfway(6,2),30],['umoran',6.3,only(6),63],['gladna',5.9,only(0),14],['bila',1.1,only(5),44],['tired',.8,only(6),49]].map(([word,score,m,column])=>({word,score,m,column}));
const REST=1500, ALL=NEXT.reduce((s,n)=>s+Math.exp(n.score),REST);
NEXT.forEach(n=>n.share=Math.exp(n.score)/ALL);

/* Beam search with 2 sentences. Every step multiplies the probability. [word, chance, x, meaning, stays] */
const BEAM=[[['jer',.6,-120,3,1],['zato',.35,190,3,1],['pošto',.04,385,3,0]],[['je',.95,-120,5,1,0],['bila',.03,-290,5,0,0],['što',.98,190,3,1,1]],[['bila',.9,-120,5,1,0],['umorna',.07,-290,6,0,0],['je',.97,190,5,1,2]],[['umorna',.71,-120,6,1,0],['pospana',.12,-290,6,0,0],['bila',.9,190,5,1,2]]];
BEAM.forEach((level,l)=>level.forEach(n=>{n.p=l?BEAM[l-1][n[5]].p*n[1]:n[1]}));
