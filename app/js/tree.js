/* The lesson as one tree: this file has the tools and the encoder, tree-decoder.js has the decoder and the root.
   The app never lists steps by hand: you pick a part and a depth, and the steps are read from here.
   say = the note, f = formula, w = learned weights.
   ms = how long it plays, run(t) = what the picture shows, cam(t) = where the camera looks, at() = what the note points to. */
const Q='<i class="q">Q</i>',K='<i class="k">K</i>',V='<i class="v">V</i>',KT='<i class="k">K<sup>T</sup></i>';
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`, rt=x=>`√<span class="rt">${x}</span>`;
const DOT_='<span class="d">·</span>', X_='<span class="d">×</span>';
const n2=x=>num(x,2), pc=x=>x<.01?'<1%':Math.round(x*100)+'%';
/* The rows of an attention room, from bottom to top. */
const ROW={q:590,k:730,bar:850,wait:870,exp:985,share:1115,v:1300,small:1425,z:1555,cat:1670,gate:1795};
const itX=COL(IT);
const line01=(t,a,b)=>clamp((t-a)/(b-a));
/* Where the camera looks inside an attention room. It moves up with the rows, but it never goes closer to a single number. */
const camsOf=id=>{const y=v=>row(v,id);return{qkv:()=>VIEW.full(R[id].b-24,y(1000)),make:()=>id==='cross'?VIEW.full(R.cross.b-130,R.cross.b+783):VIEW.full(R[id].b-150,R[id].b+655),
 score:()=>VIEW.band(y(538),y(ROW.v)+118),sum:()=>VIEW.band(y(ROW.share-28),y(ROW.z)+125),heads:()=>VIEW.band(y(ROW.z)-56,R[id].b+R[id].h+24),closed:()=>VIEW.band(R[id].b-70,R[id].b+R[id].h+60)}};
const CAM={...camsOf('att'),
 /* The part below stays visible, because both vectors come from there. */
 norm:id=>{const n=NORM[id],from=NET(id)?R[n.room].b-R[T.rooms[1][0]].h*(o(id)>.5?1:1)-24:R[n.room].b;return VIEW.band(from-10,R[id].b+R[id].h+12)},ffn:()=>{const{id,from}=WIDEN[T.id];return VIEW.band(R[from].b-6,part(id,1)+14)}};
const zoomTo=(a,b,t,t0,t1)=>between(a(),b(),win(t)(t0,t1,glide));
/* The line from the note runs level. rightOf = to the right end of a row, over = above the row and then down to one word. */
const rightOf=(y,dx=26)=>()=>{const v=y();return[COL(6)+dx,v,v]};
/* First the line ends at what goes in, and then at what comes out. */
const goes=(a,b,t0=.45,t1=.6)=>t=>{const m=(t0+t1)/2,[x,y]=(t<m?a:b)();return[x,y,y,t<m?1-line01(t,t0,m):line01(t,m,t1)]};
const inRow=(id,y,dx=30)=>()=>using(id,()=>[KCOL(6)+dx,row(y)]), byRow=(y,dx=26)=>()=>[COL(6)+dx,y()];
const rowEnd=(id,y,seen=1,dx=30)=>()=>using(id,()=>{const v=row(y);return[KCOL(6)+dx,v,v,seen]});
const pairEnd=(x,seen)=>using('att',()=>{const v=row(PAIR.y);return[x,v,v,seen]});
const tableEnd=(id,seen)=>using(id,()=>{const{n,h,top}=tablePlace(),v=top-(Z.me+.5)*h;return[KCOL(n-1)+51,v,v,seen]});
/* One way of the three: the lines grow, the weights open and one word is calculated, and then all 7 results appear.
   The last way ends with the move up to the rows. */
const oneWay=(id,l,a,b)=>{const last=l==='v',s=l==='q'?.16:l==='k'?.26:.18,e=last?.68:.78,m=last?.8:.92,mid1=last?1.67:mix(a,b,.5),made=last?1.8:b;return{ms:last?11000:9600,
 run:t=>({z:id,a:mix(a,mid1,line01(t,l==='q'?.05:0,s))+(made-mid1)*line01(t,e,m)+(b-made)*line01(t,m,1),ent:l==='q'?line01(t,0,.05):1,one:t>s&&t<e?{l,t:line01(t,s,e)}:null}),
 cam:t=>{const c=camsOf(id);return last?zoomTo(c.make,c.qkv,t,m-.02,.95):c.make()},at:t=>last&&t>m?using(id,()=>[KCOL(6)+30,row(ROW.wait),row(ROW.wait),line01(t,m+.1,m+.16)]):wayPoint(id,l,t,s,e)}};

/* Both "add and normalise" parts work the same way, so they come from one place. */
const addNorm=id=>{const two=id==='an2',onNumbers=()=>{const y=normNumbers(id);return[COL(6)+44,y,y]};return{id,name:'Add and normalise',ms:3600,
 say:two?'The same two steps as after attention. The vector from before feed-forward is added to the result, and then the numbers are normalised. After this the floor is finished.':'Two small steps that make deep models trainable. First the old vector is added to the new one, so nothing the word already knew gets lost. Then the numbers are brought back to a normal size.',
 f:`LayerNorm( x + ${two?'FFN':'Attention'}(x) )`,w:'2 × 512 = 1,024',
 run:t=>({[id]:{u:line01(t,0,.55),v:line01(t,.55,1)}}),cam:()=>CAM.norm(id),at:goes(byRow(()=>NORM[id].by()),byRow(()=>mid(id),48),.1,.4),
 kids:[
  {id:id+'.add',name:'Residual: add the old vector',short:'Add the old vector',ms:2800,
   say:two?'The vector from before feed-forward skips it and is added to the result. “it” keeps what it learned from “cat”, plus what feed-forward found.':'This is the residual connection. The old vector skips attention, goes straight up, and is added to the result. So attention doesn’t have to rebuild the word, it only adds what was missing. “it” is still “it”, but now with some of the colour of “cat”.',
   f:`x + ${two?'FFN':'Attention'}(x)`,w:'none',
   run:t=>({[id]:{u:t,v:0}}),cam:()=>CAM.norm(id),at:goes(byRow(()=>NORM[id].by()),byRow(()=>normSum(id)),.2,.85)},
  {id:id+'.norm',name:'Layer normalisation',ms:3400,
   say:'Each word is handled separately. Its 512 numbers are shifted so that their mean is 0, and scaled so that their spread is 1. Then learned numbers can stretch and shift them again.',
   f:`γ${X_}${fr('x − μ','σ')} + β`,w:'γ and β: 2 × 512 = 1,024',
   run:t=>({[id]:{u:1,v:t}}),cam:()=>CAM.norm(id),at:t=>{const y=mix(normNumbers(id),normOut(id),win(t)(.93,1));return[mix(COL(6)+44,COL(6)+26,win(t)(.93,1)),y,y]},
   kids:[
    {id:id+'.mean',name:'Subtract the mean',ms:2600,say:`Take the mean of the word’s own numbers. That is the dashed line, here ${n2(STAT[IT].m)}. Subtract it from every number, so that they are centred around 0.`,f:`x − μ`,w:'none',run:t=>({[id]:{u:1,v:t/3}}),cam:()=>CAM.norm(id),at:onNumbers},
    {id:id+'.std',name:'Divide by the spread',ms:2600,say:`Divide by the standard deviation σ, which says how far the numbers are spread out. Here it is ${n2(STAT[IT].s)}. Now the spread is 1, no matter how big the numbers were.`,f:fr('x − μ','σ'),w:'none',run:t=>({[id]:{u:1,v:(1+t)/3}}),cam:()=>CAM.norm(id),at:onNumbers},
    {id:id+'.gb',name:'Stretch and shift again',short:'Stretch and shift',ms:2800,say:'Every one of the 512 positions has two learned numbers: γ stretches it and β shifts it. If the next part works better with another range, the model can learn it here.',f:`γ${X_}x + β`,w:'2 × 512 = 1,024',run:t=>({[id]:{u:1,v:(2+t)/3}}),cam:()=>CAM.norm(id),at:t=>{const u=win(t)(.8,1),y=mix(normNumbers(id),normOut(id),u);return[mix(COL(6)+44,COL(6)+26,u),y,y]}}]}]}};

/* The tokenizer stands at the bottom of the screen, so the next parts are visible above it. */
const tokCam=()=>VIEW.foot(mix(-112,-13,smooth(o('tok'))),R.emb.b+R.emb.h+20),
 /* The line from the note stays at the last word while it goes up. */
 tokAt=(a,b)=>t=>{const p=mix(a,b,t),w=win(p),y=p<1?mix(tokRow('Text'),tokRow('Letters'),w(.26,.7,glide)):p<2?mix(tokRow('Letters'),tokRow('Tokens'),w(1.02,1.28,glide)):mix(tokRow('Tokens'),tokRow('Ids'),w(2.12,2.48,glide));return[COL(6)+mix(38,47,w(1.88,1.98)),y,y]};

const ENCODER={id:'enc',name:'Encoder',ms:7000,
 say:'The encoder reads the English sentence. Every word becomes a vector, and 6 floors let the words share information. At the end there are 7 vectors, one for each word, and each of them also knows the context of its word.',
 w:'18.9 million in the floors + 18.9 million in the table',
 run:t=>({ride:line01(t,0,.76),link:line01(t,.76,1)}),cam:()=>VIEW.both(),at:t=>{/* The line runs between two blocks of the decoder, not over them. */const y=t<.76?R.d3.b-GAP/2:R.lin.b-GAP/2;return[t<.76?COL(6)+60:LEFT+ENC.wide+128,y,y]},kids:[
 {id:'tok',name:'Tokenizer',ms:4200,
  say:'The tokenizer cuts the text into tokens, which are words or pieces of words, and gives each token its number in a fixed vocabulary. Our sentence becomes 7 tokens.',
  w:'none, it is built before training',
  run:t=>({tok:3*t}),cam:tokCam,at:tokAt(0,3),
  kids:[
   {id:'tok.char',name:'Cut into characters',ms:2200,say:'The paper uses byte-pair encoding, or BPE. It starts from the smallest pieces, so every word is first cut into its characters.',w:'none',run:t=>({tok:t}),cam:tokCam,at:tokAt(0,1)},
   {id:'tok.join',name:'Join the pairs',ms:3200,say:'Then neighbours are joined, following a fixed list of merges. That list comes from counting: the pair that appears most often in the training text was added first. Common words end up as one token, and rare words stay in several pieces.',w:'none',run:t=>({tok:1+t}),cam:tokCam,at:tokAt(1,2)},
   {id:'tok.id',name:'Look up the number',ms:2400,say:'Every token is replaced by its number in the vocabulary. From here on the model only sees numbers. The paper uses one shared vocabulary of about 37,000 tokens for both languages.',w:'none',run:t=>({tok:2+t}),cam:tokCam,at:tokAt(2,3)}]},
 {id:'emb',name:'Embedding',ms:4200,
  say:`Each id picks one column of a big table, T. That column is the token’s vector: 512 numbers that stand for its meaning. All 7 vectors together are X. The table is learned during training.`,
  w:'37,000 × 512 = 18.9 million',
  run:t=>({emb:2*t}),cam:()=>VIEW.zone('emb'),at:goes(byRow(()=>embRow('Ids'),47),byRow(()=>embRow('Vectors')),.4,.75),
  kids:[
   {id:'emb.look',name:'Take the column',ms:3600,say:`The table T has one column for every token in the vocabulary. The id says which one to take, so this is a lookup and not a calculation. Tokens that are used in similar ways end up with similar columns.`,w:'37,000 × 512 = 18.9 million',run:t=>({emb:t}),cam:()=>VIEW.zone('emb'),at:t=>{const u=win(t)(.55,.8),y=mix(embRow('Table'),embRow('Columns'),u);return[mix(343,COL(6)+26,u),y,y]}},
   {id:'emb.scale',name:'Make it stronger',ms:2400,say:'Every number in the vector is multiplied by √512, which is about 22.6. After that, the meaning is loud enough for the next step, where the position is added on top.',w:'none',run:t=>({emb:1+t}),cam:()=>VIEW.zone('emb'),at:t=>{const y=mix(embRow('Columns'),embRow('Vectors'),win(t)(.1,.5,glide));return[COL(6)+26,y,y]}}]},
 {id:'pos',name:'Position',ms:4400,
  say:`Attention looks at all words at once, so by itself it can’t know their order. The model adds a second vector, P, that only says where the word stands. It is made of waves, and nothing in it is learned.`,
  w:'none, it is a fixed formula',
  run:t=>({pos:2*t}),cam:()=>VIEW.zone('pos'),at:goes(byRow(()=>posRow('Meaning')),byRow(()=>posRow('X + P')),.2,.82),
  kids:[
   {id:'pos.wave',name:'Read the waves',ms:3600,say:'Each of the 512 numbers follows its own wave. Fast waves change from word to word, slow ones only over long distances. A word reads all waves at its own position, so each position gets its own pattern. You see 6 real waves.',f:`sin( ${fr('pos','10000<sup>2i/512</sup>')} ) , cos( ${fr('pos','10000<sup>2i/512</sup>')} )`,w:'none',run:t=>({pos:t}),cam:()=>VIEW.zone('pos'),at:()=>{const y=waveAt(3,6.3);return[COL(6)+35,y,y]}},
   {id:'pos.add',name:'Add meaning and position',short:'Add the position',ms:2800,say:'The position vector is added to the meaning vector, number by number. The size stays 512. During training, 10% of the numbers in the result are then set to zero at random. This is called dropout, and it is off when the model is used.',w:'none',run:t=>({pos:1+t}),cam:()=>VIEW.zone('pos'),at:goes(byRow(()=>posRow('Position')),byRow(()=>posRow('X + P')),.2,.5)}]},
 {id:'floors',name:'6 floors',flat:true,ms:6500,
  say:'The vectors go through 6 floors with the same design. In each floor, attention lets the words share information, and feed-forward then works on each word alone. Every floor has its own weights, so each one can learn a different job.',
  w:'6 × 3.15 million = 18.9 million',
  run:t=>({climb:[0,6,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('f6'),60),
  kids:[
   {id:'f1',name:'Floor 1',ms:3200,
    say:'One floor has two parts: attention, where words share information, and feed-forward, where every word is processed alone. After each part comes a small step called add and normalise.',
    w:'1.05 + 2.10 million, and a few for the normalisation = 3.15 million',run:t=>({climb:[0,1,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('f1'),60),
    kids:[
     {id:'att',name:'Attention',ms:5200,
      say:`Every word looks at all 7 words, itself included, and takes information from the ones that matter to it. A thicker line means it takes more. “it” takes most from “cat”. This happens 8 times side by side, in 8 heads.`,
      w:'4 × 512 × 512 = 1.05 million',
      run:t=>({shut:t}),cam:CAM.closed,at:goes(byRow(()=>xin('att')),byRow(()=>xout('att')),.45,.8),
      kids:[
       {id:'qkv',name:'Query, key and value',ms:9000,
        say:`X goes three ways, and each way has its own learned weights. A matrix product turns the 512 numbers of a word into 64. The query ${Q} says what the word is looking for, the key ${K} says what it offers, and the value ${V} is what it passes on.`,
        w:'3 × 512 × 64 = 98,304 per head',
        run:t=>({a:1+line01(t,.08,1),ent:line01(t,0,.08)}),cam:CAM.qkv,at:t=>allWays('att')(t),
        kids:[
         {id:'qkv.one',name:'One number of the query',short:'One number',ms:5600,say:'This is how one number is made. Take the vector of “it” and one column of the weights W<sup>Q</sup>. Multiply them number by number, and add everything up. Both have 512 numbers, so every number has a partner.',f:`${X_IT.slice(0,3).map((x,r)=>`${num(x)}${X_}${num(WQ[r][0])}`).join(' + ')} + … = ${num(QUERY[IT][0])}`,w:'none',run:t=>({a:1+.13*line01(t,.06,.2),ent:line01(t,0,.06),one:t>.2?{l:'q',t:line01(t,.2,1),only:'first'}:null}),cam:CAM.make,at:t=>{const q=t>.3;return using('att',()=>{const y=q?plainRow(low().made):xin();return[q?openPlace().left+openPlace().cell*4+2:COL(6)+26,y,y,q?line01(t,.34,.37):line01(t,.05,.07)*(1-line01(t,.24,.28))]})}},
         {id:'qkv.all',name:'The whole query',ms:4600,say:'The other columns do the same, each with its own weights. 4 columns give 4 numbers here, and that is the whole query of “it”. In the real model W<sup>Q</sup> has 64 columns, so a query has 64 numbers. The 512 is gone, because every column adds up 512 products to 1 number.',w:'512 × 64 = 32,768',run:t=>({a:1.13+.13*line01(t,.76,1),one:t<.76?{l:'q',t:line01(t,0,.76),only:'rest'}:null}),cam:CAM.make,at:t=>using('att',()=>{const y=plainRow(low().made),u=t>.72;return[u?madeAt('q',6)[0]:openPlace().left+openPlace().cell*4+2,y,y,u?line01(t,.8,.84):1-line01(t,.66,.7)]})},
         {id:'qkv.k',name:'The key',short:'Key',say:'The same vector is used again. It goes a second way, through other weights, W<sup>K</sup>. Each of the 4 columns gives one number of the key, with the same dot product as before.',w:'512 × 64 = 32,768',...oneWay('att','k',1.26,1.54)},
         {id:'qkv.v',name:'The value',short:'Value',say:'And a third time, through the weights W<sup>V</sup>. Now every word has a query, a key and a value. They move up to their own rows, back to the columns of their words. All 7 words do this at the same time, which is why Transformers are fast on a GPU.',w:'512 × 64 = 32,768',...oneWay('att','v',1.54,2)}]},
       {id:'score',name:'Scores',ms:7000,
        say:`“it” compares its query with the key of every word, with a dot product. The better the two shapes fit, the higher the score. “cat” fits almost perfectly. All words do this at once, and that gives the table S.`,
        w:'none',
        run:t=>({a:2+line01(t,0,.72),grid:line01(t,.82,.95)}),cam:CAM.score,at:goes(inRow('att',ROW.k),inRow('att',ROW.bar+38),.35,.6),
        kids:[
         {id:'score.mult',name:'Multiply pair by pair',ms:5600,say:'The query of “it” moves next to every key. Let’s look at “cat”. The numbers are multiplied in pairs. If both are positive or both are negative, the result is positive and raises the score.',f:`q<sub>1</sub>${X_}k<sub>1</sub> = ${num(QUERY[IT][0])}${X_}${num(KEY[CAT][0])} = ${n2(PRODUCT[0])}`,w:'none',run:t=>({a:2+.67*line01(t,0,.4),m:1+line01(t,.55,1),pair:line01(t,.38,.54)}),cam:CAM.score,at:t=>t<.4?rowEnd('att',ROW.k,1-line01(t,.33,.37))():pairEnd(PAIR.product+42,line01(t,.6,.66))},
         {id:'score.add',name:'Add them up',ms:2200,say:`The four products are added. This is called the dot product. Here it gives ${n2(DOT)}, which is high, because the query and the key agree in all 4 numbers.`,f:`q${DOT_}k = ${PRODUCT.map(n2).join(' + ')} = ${n2(DOT)}`,w:'none',run:t=>({a:2.67,m:2+t,pair:1}),cam:CAM.score,at:t=>pairEnd(PAIR.sum+46,line01(t,.45,.6))},
         {id:'score.scale',name:'Divide by √d',ms:4400,say:`The score is divided by the square root of the key length. Our keys have 4 numbers, so we divide by 2. Real keys have 64 numbers, so it is divided by 8. The result, ${n2(SCORE[CAT])}, is the height of the bar.`,f:`${fr(n2(DOT),rt(4))} = ${n2(SCORE[CAT])}`,w:'none',run:t=>({a:2.67+.33*line01(t,.62,1),m:3+line01(t,0,.72),pair:1-line01(t,.42,.68)}),cam:CAM.score,at:t=>t<.34?pairEnd(PAIR.score+46,line01(t,.2,.24)*(1-line01(t,.29,.33))):rowEnd('att',ROW.bar+38,line01(t,.85,.95))()},
         {id:'score.all',name:'All words at once',short:'All 7 × 7 scores',ms:4600,say:'Until now we followed one word. The other 6 words do the same with their own queries, so there are 7 × 7 scores. As maths this is one matrix product, Q × K<sup>T</sup>. The row of “it” is the one you have just seen.',w:'none',run:t=>({a:3,grid:line01(t,.1,.45)}),cam:CAM.score,at:t=>tableEnd('att',line01(t,.3,.45))}]},
       {id:'soft',name:'Softmax',ms:3800,
        say:`Softmax turns every row of S into shares. All shares are positive, and a row adds up to 100%. In the row of “it”, “cat” gets ${pc(SHARE[CAT])}. So in this head “it” takes ${pc(SHARE[CAT])} of its information from “cat”.`,
        w:'none',
        run:t=>({a:3+line01(t,.12,1),grid:1-line01(t,0,.12)}),cam:CAM.score,at:goes(inRow('att',ROW.bar+30),inRow('att',ROW.share+30),.4,.8),
        kids:[
         {id:'soft.exp',name:'Raise e to the score',ms:3400,say:`Every score s becomes e<sup>s</sup>. That makes all numbers positive, and it stretches the differences: ${n2(SCORE[CAT])} becomes ${num(EXPO[CAT])}, while ${n2(SCORE[0])} becomes only ${num(EXPO[0])}.`,f:`e<sup>${n2(SCORE[CAT])}</sup> = ${num(EXPO[CAT])}`,w:'none',run:t=>({a:3+.5*line01(t,.18,1),grid:1-line01(t,0,.16)}),cam:CAM.score,at:goes(inRow('att',ROW.bar+30),inRow('att',ROW.exp+30),.4,.75)},
         {id:'soft.share',name:'Divide by the total',ms:2200,say:`Each number is divided by the sum of all 7, here ${num(TOTAL)}. The bars keep their shape. Now they are shares of 100%.`,f:`${fr(num(EXPO[CAT]),num(TOTAL))} = ${pc(SHARE[CAT])}`,w:'none',run:t=>({a:3.5+.5*t}),cam:CAM.score,at:goes(inRow('att',ROW.exp+30),inRow('att',ROW.share+30),.25,.75)}]},
       {id:'sum',name:'Mix the values',ms:4400,
        say:`Each value is multiplied by its share, and the results are added. The new vector of “it” is ${pc(SHARE[CAT])} “cat”, ${pc(SHARE[IT])} “it” itself, and a little of the rest. For all words together this is one matrix product, A × V. The result of this head is Z.`,
        w:'none',run:t=>({a:4+t}),cam:t=>zoomTo(CAM.score,CAM.sum,t,0,.2),at:goes(inRow('att',ROW.v),inRow('att',ROW.z),.3,.85),
        kids:[
         {id:'sum.shrink',name:'Multiply by the share',ms:2200,say:'Every value is multiplied by its share. The value of “cat” keeps almost its full size, and the others nearly disappear. In the picture, a smaller share is a shorter tile.',f:`${n2(SHARE[CAT])}${X_}v<sub>cat</sub>`,w:'none',run:t=>({a:4+.27*line01(t,.3,1)}),cam:t=>zoomTo(CAM.score,CAM.sum,t,0,.34),at:goes(inRow('att',ROW.v),inRow('att',ROW.small),.35,.75)},
         {id:'sum.add',name:'Add them together',ms:3400,say:'The 7 scaled values go to “it” and are added, number by number. In the picture they stack up to exactly one tile, because the shares add up to 100%. This is the result of one head for the word “it”.',f:`z<sub>it</sub> = ${n2(SHARE[CAT])}${X_}v<sub>cat</sub> + ${n2(SHARE[IT])}${X_}v<sub>it</sub> + …`,w:'none',run:t=>({a:4.27+.73*t}),cam:CAM.sum,at:goes(inRow('att',ROW.small),inRow('att',ROW.z),.3,.75)}]},
       {id:'heads',name:'Join the 8 heads',ms:4600,
        say:`All 8 heads did this at the same time, each with its own weights, so each one found something different. The 8 results are put side by side, which gives C. Then the weights W<sup>O</sup> mix them.`,
        w:'512 × 512 = 262,144',run:t=>({a:5+line01(t,.12,1)}),cam:t=>zoomTo(CAM.sum,CAM.heads,t,0,.2),at:goes(inRow('att',ROW.z),byRow(()=>xout('att')),.3,.85),
        kids:[
         {id:'heads.cat',name:'Put them side by side',ms:2600,say:'Every head gives each word 64 numbers. Side by side that is 8 × 64 = 512 numbers, the same size as at the start. Nothing is calculated here.',w:'none',run:t=>({a:5+.48*line01(t,.25,1)}),cam:t=>zoomTo(CAM.sum,CAM.heads,t,0,.32),at:goes(inRow('att',ROW.z),inRow('att',ROW.cat,50),.4,.75)},
         {id:'heads.mix',name:'Mix them with Wᴼ',ms:2800,say:`Until now every head sits in its own part of the vector. The weights W<sup>O</sup> mix them, so the next parts can use what all heads found together.`,w:'512 × 512 = 262,144',run:t=>({a:5.48+.52*t}),cam:CAM.heads,at:goes(inRow('att',ROW.cat,50),byRow(()=>xout('att')),.15,.7)}]}]},
     addNorm('an1'),
     {id:'ffn',name:'Feed-forward',ms:4200,
      say:`Now every word is processed alone, with the same small network. The weights W₁ widen the vector from 512 to 2048 numbers, H. The negative ones become 0. Then W₂ brings it back to 512. Two thirds of a floor’s weights are here.`,
      w:'2 × 512 × 2048 + biases = 2.1 million',
      run:t=>({ffn:t}),cam:CAM.ffn,at:goes(byRow(()=>normOut('an1')),byRow(()=>ffnRow('ffn','back')),.2,.95),
      kids:[
       {id:'ffn.up',name:'Make it wider',ms:2800,say:`X is multiplied by the weights W₁, and the numbers b₁ are added. 512 numbers become 2048, and we call them H. You can see each of the 2048 as a small detector that reacts to one pattern in the vector.`,w:'512 × 2048 + 2048 = 1.05 million',run:t=>({ffn:.42*t}),cam:CAM.ffn,at:goes(byRow(()=>normOut('an1')),byRow(()=>ffnRow('ffn','wide'),44),.2,.9)},
       {id:'ffn.relu',name:'Switch off the negatives',ms:1800,say:'This is ReLU. Every negative number becomes 0, and positive numbers stay the same. So for each word only some of the detectors are active, and for another word it’s a different set.',w:'none',run:t=>({ffn:.42+.18*t}),cam:CAM.ffn,at:byRow(()=>ffnRow('ffn','wide'),44)},
       {id:'ffn.down',name:'Make it narrow again',ms:2800,say:`The active detectors in H write their result back through the weights W₂, and b₂ is added. The 2048 numbers become 512 again, so the result can be added to the old vector.`,w:'2048 × 512 + 512 = 1.05 million',run:t=>({ffn:.6+.4*t}),cam:CAM.ffn,at:goes(byRow(()=>ffnRow('ffn','wide'),44),byRow(()=>ffnRow('ffn','back')),.2,.92)}]},
     addNorm('an2')]},
   {id:'more',name:'Floors 2 to 6',ms:5200,say:'The other 5 floors run exactly the same steps, each with its own weights. After every floor a word knows more about its context. “it” still carries some of the colour of “cat” at the top.',w:'5 × 3.15 million = 15.75 million',run:t=>({climb:[1,6,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('f6'),60)}]},
 {id:'out',name:'To the decoder',ms:4200,
  say:`The encoder’s result is E: one vector for each word, and nothing else. It doesn’t send keys or values. Every decoder floor makes both by itself from E: the keys with its own weights W<sup>K</sup>, and the values with its own weights W<sup>V</sup>. The queries come from the decoder’s own words.`,
  w:'none here',
  run:t=>({out:line01(t,0,.35),link:line01(t,.3,1)}),cam:()=>VIEW.both(),at:()=>{const y=R.lin.b-GAP/2;return[LEFT+T.wide+128,y,y]}}]};
