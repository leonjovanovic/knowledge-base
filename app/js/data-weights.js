/* Toy matrices that really turn one vector into the numbers you see. Every vector ends with 1, so the last row can make it exact. */
const turning=(vec,target,seed)=>{for(let s=seed;;s++){const r=rng(s),m=grid(6,4,()=>Math.round((r()*1.6-.8)*10)/10);m[5]=target.map((q,n)=>Math.round((q-vec.slice(0,5).reduce((a,x,i)=>a+x*m[i][n],0))*10)/10);if(m[5].every(v=>Math.abs(v)<=.9&&v))return m}};
const X_BILA=[2,-1,1,-1,2,1], E_TIRED=[-1,2,1,2,-1,1];
const maker=(who,vec,out,seed)=>({who,vec,out,W:turning(vec,out,seed)});
const MAKE={
 att:{q:{who:'“it”',vec:X_IT,out:QUERY[IT],W:WQ},k:maker('“it”',X_IT,KEY[IT],40),v:maker('“it”',X_IT,[.8,-.5,1.2,.3],80)},
 cross:{q:maker('“bila”',X_BILA,OVER.query[BILA],120),k:maker('“tired”',E_TIRED,OVER.key[6],160),v:maker('“tired”',E_TIRED,[1.1,-.7,.4,1.3],200)}};
MAKE.mask=MAKE.att;
const RESULT={q:'query',k:'key',v:'value'};
