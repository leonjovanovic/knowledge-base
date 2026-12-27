/* The sentence and its toy numbers. The shapes are real, the values are made up. */
/* The colour of each English word, and grey for the start token. WEIGHT = how much each one counts when colours are mixed: "cat" and "tired" carry the story. */
const HUE=['#9fabb2','#f0862a','#3b82dd','#9a63dc','#b3bcc1','#74aaa1','#1c9f70','#6f7a80'].map(rgb), WEIGHT=[.25,1.2,1,.6,.15,.3,1.1,.3];
setColours(HUE,WEIGHT);
const N=7, IT=4, CAT=1;
const EN='The cat slept because it was tired'.split(' ');
const IDS=[464,3797,16984,780,340,373,10032];
/* Byte-pair merges: letters, then two rounds of joining. */
const PIECES=[['T.h.e','T.he','The'],['c.a.t','c.at','cat'],['s.l.e.p.t','sl.e.pt','slept'],['b.e.c.a.u.s.e','be.ca.use','because'],['i.t','it','it'],['w.a.s','w.as','was'],['t.i.r.e.d','t.ir.ed','tired']].map(w=>w.map(s=>s.split('.')));

/* SELF[f][i][j]: how much word i takes from word j on floor f, averaged over the 8 heads. */
const SELF=[
 [[0.47,0.18,0.074,0.1,0.024,0.03,0.122],[0.148,0.335,0.231,0.102,0.039,0.029,0.117],[0.03,0.313,0.218,0.211,0.029,0.027,0.171],[0.032,0.048,0.204,0.31,0.147,0.023,0.236],[0.037,0.312,0.026,0.191,0.199,0.141,0.094],[0.045,0.13,0.028,0.107,0.276,0.176,0.238],[0.03,0.12,0.057,0.11,0.155,0.139,0.388]],
 [[0.465,0.195,0.067,0.099,0.028,0.038,0.107],[0.147,0.318,0.243,0.13,0.033,0.019,0.11],[0.032,0.317,0.218,0.19,0.027,0.032,0.185],[0.025,0.055,0.255,0.305,0.144,0.03,0.188],[0.041,0.339,0.02,0.18,0.171,0.139,0.111],[0.033,0.08,0.026,0.139,0.321,0.157,0.244],[0.018,0.139,0.069,0.106,0.143,0.15,0.375]],
 [[0.436,0.163,0.089,0.131,0.03,0.032,0.12],[0.135,0.31,0.236,0.129,0.037,0.04,0.113],[0.026,0.329,0.232,0.209,0.02,0.024,0.161],[0.03,0.065,0.246,0.291,0.139,0.026,0.204],[0.025,0.279,0.027,0.214,0.2,0.141,0.113],[0.026,0.172,0.023,0.135,0.24,0.173,0.231],[0.022,0.153,0.055,0.123,0.135,0.134,0.377]],
 [[0.435,0.177,0.108,0.105,0.032,0.027,0.116],[0.154,0.346,0.23,0.105,0.026,0.026,0.112],[0.034,0.289,0.271,0.199,0.023,0.04,0.143],[0.022,0.073,0.246,0.308,0.143,0.03,0.178],[0.024,0.33,0.015,0.178,0.166,0.149,0.138],[0.024,0.11,0.021,0.107,0.288,0.205,0.247],[0.032,0.139,0.056,0.114,0.153,0.133,0.372]],
 [[0.413,0.203,0.096,0.11,0.03,0.028,0.122],[0.142,0.315,0.242,0.143,0.021,0.023,0.113],[0.032,0.286,0.256,0.195,0.033,0.022,0.176],[0.027,0.067,0.254,0.275,0.143,0.025,0.211],[0.034,0.304,0.024,0.197,0.187,0.138,0.116],[0.028,0.112,0.02,0.1,0.293,0.231,0.216],[0.022,0.139,0.048,0.13,0.143,0.146,0.373]],
 [[0.426,0.181,0.105,0.122,0.032,0.024,0.11],[0.135,0.36,0.22,0.119,0.032,0.024,0.111],[0.039,0.318,0.203,0.199,0.035,0.023,0.183],[0.02,0.06,0.228,0.327,0.135,0.034,0.196],[0.028,0.305,0.034,0.201,0.22,0.129,0.083],[0.025,0.106,0.031,0.104,0.295,0.202,0.236],[0.014,0.187,0.063,0.119,0.103,0.137,0.376]]];
/* Queries and keys of the head that the lesson opens. */
const QUERY=[[-2.1,-1.9,-0.6,0.6],[-1.7,-0.4,1.1,-0.2],[-2.0,1.4,-0.2,-1.6],[-0.9,1.1,2.0,1.6],[-0.9,-0.9,1.5,-0.8],[0.2,-1.0,1.6,-1.5],[0.0,-0.9,1.6,-1.6]];
QUERY[IT]=[-1.2,1.4,1.6,-1];
const KEY=[[.5,-.6,-.4,.9],[-1.3,1.5,1.8,-.9],[1.1,.3,-1.2,-.4],[.2,-1.3,.6,.8],[-.4,.3,1.5,.6],[.9,.6,-.5,1],[1.3,-.2,.3,-1.1]];
const SCORE=KEY.map(k=>k.reduce((s,x,d)=>s+x*QUERY[IT][d],0)/2);
const EXPO=SCORE.map(Math.exp), TOTAL=EXPO.reduce((a,b)=>a+b), SHARE=EXPO.map(x=>x/TOTAL);
const PRODUCT=QUERY[IT].map((x,d)=>x*KEY[CAT][d]), DOT=PRODUCT.reduce((a,b)=>a+b);

/* The vector of "it" and a matrix that really turns it into its query. */
const X_IT=[1,-1,2,1,-2,1];
const WQ=(()=>{for(let s=1;;s++){const r=rng(s),m=grid(6,4,()=>Math.round((r()*1.6-.8)*10)/10);m[5]=QUERY[IT].map((q,c)=>Math.round((q-X_IT.slice(0,5).reduce((a,x,n)=>a+x*m[n][c],0))*10)/10);if(m[5].every(v=>Math.abs(v)<=.9&&v))return m}})();

/* Whose meaning a vector carries. This is what gives a tile its colour. */
const eye=i=>Array.from({length:N},(_,j)=>+(i===j));
const blend=(a,b,t)=>a.map((x,n)=>mix(x,b[n],t));
const through=(A,m)=>A.map(row=>m[0].map((_,n)=>row.reduce((s,w,j)=>s+w*m[j][n],0)));
const MEAN=[EN.map((_,i)=>eye(i))];
SELF.forEach((A,f)=>{const take=through(A,MEAN[f]);MEAN.push(MEAN[f].map((m,i)=>blend(m,take[i],f?.2:.45)))});
const TAKE=through(SELF[0],MEAN[0]), ONE=MEAN[0].map((m,i)=>blend(m,TAKE[i],.45));

/* Six numbers per word to normalise. "it" gets round ones, because its steps are shown with numbers. */
const RAW=EN.map((_,i)=>{if(i===IT)return[2.1,-.4,1.6,.3,-1,1];const r=rng(i*17+3),m=r()*1.6-.8,s=.5+r();return Array.from({length:6},()=>clamp(m+(r()*2-1)*1.6*s,-2.1,2.1))});
const STAT=RAW.map(v=>{const m=v.reduce((a,b)=>a+b)/6;return{m,s:Math.sqrt(v.reduce((a,x)=>a+(x-m)**2,0)/6)}});
const GAMMA=[1.1,.8,1.2,.9,1,1.1], BETA=[.1,-.1,.2,0,-.2,.1];

/* Six of the 512 real position waves: sine and cosine at three speeds. */
const WAVE=[0,0,64,64,128,128].map((d,n)=>({speed:10000**(-d/512),fn:n%2?Math.cos:Math.sin}));
const wave=(n,p)=>WAVE[n].fn(p*WAVE[n].speed);
