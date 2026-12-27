/* The decoder as a tree, and the root that holds both towers. Parts that work exactly like in the encoder are one step here. */
const camsMask=camsOf('mask'), camsCross=camsOf('cross');

const sameNorm=(id,say,f)=>({id,name:'Add and normalise',ms:3600,say,f:`LayerNorm( x + ${f}(x) )`,w:'2 × 512 = 1,024',
 run:t=>({[id]:{u:line01(t,0,.55),v:line01(t,.55,1)}}),cam:()=>CAM.norm(id),at:goes(byRow(()=>NORM[id].by()),byRow(()=>mid(id),48),.1,.4)});

const MASKED={id:'mask',name:'Masked attention',ms:5200,
 say:'Every word looks at itself and at the words before it, but never at the words after it. “bila” takes most from “Mačka”, because the next word has to agree with it: “umorna”, and not “umoran”.',
 w:'4 × 512 × 512 = 1.05 million',
 run:t=>({shut:t,z:'mask'}),cam:camsMask.closed,at:goes(byRow(()=>xin('mask')),byRow(()=>xout('mask')),.45,.8),
 kids:[
  {id:'mask.qkv',name:'Query, key and value',ms:9000,say:`This works like in the encoder, but with new weights. X are now the words of the translation. The query ${Q}, the key ${K} and the value ${V} are all made from X. That is why it is also called self-attention.`,w:'3 × 512 × 64 = 98,304 per head',
   run:t=>({z:'mask',a:1+line01(t,.08,1),ent:line01(t,0,.08)}),cam:camsMask.qkv,at:t=>allWays('mask')(t)},
  {id:'mask.score',name:'Scores',ms:4200,say:'“bila” compares its query with the keys, the same way as “it” did in the encoder. The key of “Mačka” fits best and gets the highest score.',w:'none',
   run:t=>({z:'mask',a:2+t}),cam:camsMask.score,at:goes(inRow('mask',ROW.k),inRow('mask',ROW.bar+38),.5,.85)},
  {id:'mask.hide',name:'Hide the later words',ms:6200,say:'In training, “umorna” already stands in the next place, and its key fits even better than “Mačka”. The mask sets this score to −∞. The table shows all words at once: a row asks, a column answers, and everything right of the diagonal is hidden.',w:'none',
   run:t=>({z:'mask',a:3,hide:t,grid:line01(t,.28,.42)}),cam:camsMask.score,at:t=>t<.26?using('mask',()=>{const y=row(ROW.bar+30);return[COL(7)+34,y,y,line01(t,.04,.1)*(1-line01(t,.2,.25))]}):tableEnd('mask',line01(t,.36,.44))},
  {id:'mask.soft',name:'Softmax',ms:3000,say:`Softmax turns the scores into shares, as before. The hidden word gets exactly 0%, and the shares of the other words still add up to 100%. In this head “Mačka” gets ${pc(BACK.share[1])}.`,w:'none',
   run:t=>({z:'mask',a:3+line01(t,.1,1),hide:1,grid:1-line01(t,0,.12)}),cam:camsMask.score,at:goes(inRow('mask',ROW.bar+30,130),inRow('mask',ROW.share+30,130),.4,.8)},
  {id:'mask.sum',name:'Mix the values and join the heads',short:'Mix the values',ms:6400,say:'Every value is multiplied by its share, and the results are added. Then the 8 heads are put side by side and mixed by W<sup>O</sup>. “bila” now carries a part of “Mačka”.',w:'512 × 512 = 262,144',
   run:t=>({z:'mask',a:4+2*line01(t,.08,1),hide:t<.14?1:0}),cam:t=>t<.4?zoomTo(camsMask.score,camsMask.sum,t,0,.16):zoomTo(camsMask.sum,camsMask.heads,t,.5,.64),at:t=>t<.52?rowEnd('mask',ROW.z,1-line01(t,.46,.5))():[COL(6)+26,xout('mask'),xout('mask'),line01(t,.62,.68)]}]};

const CROSSED={id:'cross',name:'Attention to the encoder',ms:5600,
 say:'The Serbian words ask with their queries. The English words answer with keys and values, which are made here from the encoder’s vectors. “bila” takes most from “tired”, because that is the word it has to translate next. This part is also called cross-attention.',
 w:'4 × 512 × 512 = 1.05 million',
 run:t=>({shut:t,z:'cross'}),cam:camsCross.closed,at:goes(byRow(()=>xin('cross')),byRow(()=>xout('cross')),.45,.8),
 kids:[
  {id:'cross.qkv',name:'Query, key and value',ms:8600,say:`X are the vectors of the translation, and E is the result of the encoder. The queries ${Q} are made from X. The keys ${K} and the values ${V} are both made from E, so its lines split in two. All the weights belong to this decoder floor.`,w:'3 × 512 × 64 = 98,304 per head',
   run:t=>({z:'cross',a:1+line01(t,.07,1),ent:line01(t,0,.07)}),cam:camsCross.qkv,at:t=>allWays('cross')(t),
   kids:[
    {id:'cross.q',name:'The query comes from the decoder',short:'Query from decoder',say:`X comes from below: the 7 vectors of the translation. The weights W<sup>Q</sup> turn each of them into a query ${Q}. Every number is a dot product of the vector with one column. The query of “bila” asks: which English word do I need for the next word?`,w:'512 × 64 = 32,768 per head',
     ...oneWay('cross','q',1,1.26)},
    {id:'cross.k',name:'The encoder’s vector becomes a key',short:'Key from encoder',say:`E comes in from the left: the 7 vectors of the encoder, one for each English word. The encoder didn’t make any keys. This decoder floor does it now, with its own weights W<sup>K</sup>. Every number of a key is the dot product of one vector with one column.`,w:'512 × 64 = 32,768 per head',
     ...oneWay('cross','k',1.26,1.54)},
    {id:'cross.v',name:'The same vector also becomes a value',short:'Value from encoder',say:`The lines of E split, and the same 7 vectors go a second way, through other weights, W<sup>V</sup>. They become the values ${V}. So the key and the value of “tired” come from the same vector, but they have different jobs.`,w:'512 × 64 = 32,768 per head',
     ...oneWay('cross','v',1.54,2)}]},
  {id:'cross.score',name:'Scores',ms:7000,say:'“bila” compares its query with the keys of all 7 English words. “tired” fits best, and “it” comes second. Remember that “it” already carries a part of “cat”.',w:'none',
   run:t=>({z:'cross',a:2+line01(t,0,.72),grid:line01(t,.82,.95)}),cam:camsCross.score,at:goes(inRow('cross',ROW.k),inRow('cross',ROW.bar+38),.35,.6)},
  {id:'cross.soft',name:'Softmax',ms:3800,say:`The scores become shares. “tired” gets ${pc(OVER.share[6])}, “it” gets ${pc(OVER.share[4])}, and the words that are already translated get little.`,w:'none',
   run:t=>({z:'cross',a:3+line01(t,.12,1),grid:1-line01(t,0,.12)}),cam:camsCross.score,at:goes(inRow('cross',ROW.bar+30),inRow('cross',ROW.share+30),.4,.8)},
  {id:'cross.sum',name:'Mix the values and join the heads',short:'Mix the values',ms:6400,say:'The values of the English words move over to “bila”, each one with its share. After the 8 heads are joined, the vector knows two things: the next word is about being tired, and it describes “Mačka”.',w:'512 × 512 = 262,144',
   run:t=>({z:'cross',a:4+2*line01(t,.08,1)}),cam:t=>t<.4?zoomTo(camsCross.score,camsCross.sum,t,0,.16):zoomTo(camsCross.sum,camsCross.heads,t,.5,.64),at:t=>t<.52?rowEnd('cross',ROW.z,1-line01(t,.46,.5))():[COL(6)+26,xout('cross'),xout('cross'),line01(t,.62,.68)]}]};

const DECODER={id:'dec',name:'Decoder',ms:8200,
 say:'The decoder writes the translation, one word at a time. It reads the words it has already written, looks at the 7 vectors of the encoder, and gives every possible next word a score. Here “Mačka je spavala jer je bila” is written, and the next word is “umorna”.',
 w:'25.2 million in the floors, and the same table again',
 run:t=>({ride:line01(t,0,.7),lin:2*line01(t,.7,.88),best:line01(t,.87,1)}),cam:()=>VIEW.both(),at:t=>{const y=t<.8?mid('d3'):mid('pick');return[COL(6)+(t<.8?60:Math.max(58,33*TS/cam.k)),y,y,1-Math.max(0,1-Math.abs(t-.8)/.04)]},
 kids:[
 {id:'dtok',name:'Words so far',ms:4600,
  say:'The decoder reads its own output. The input is a special start token, and then the 6 words that are already written. So every word stands one place further to the right, and every place can predict the next word: [start] predicts “Mačka”, and “bila” has to predict “umorna”.',
  w:'none',
  run:t=>({shift:t}),cam:()=>VIEW.foot(mix(-112,-13,smooth(o('dtok'))),R.demb.b+R.demb.h+20),at:t=>{const w=win(t),y=mix(mix(shiftRow('Text'),shiftRow('Tokens'),w(.21,.51,glide)),shiftRow('Ids'),w(.56,.8,glide));return[mix(COL(5)+30,COL(6)+47,w(.21,.5)),y,y]}},
 {id:'demb',name:'Embedding',ms:4200,say:'This is the same step as in the encoder, with the very same table. Every id takes its column, and the numbers are multiplied by √512. “je” appears twice, so it takes the same column twice.',w:'none new, it is the same table',
  run:t=>({emb:2*t}),cam:()=>VIEW.zone('demb'),at:goes(byRow(()=>embRow('Ids'),47),byRow(()=>embRow('Vectors')),.4,.75)},
 {id:'dpos',name:'Position',ms:4400,say:'The same waves as in the encoder are added, so every word knows its place. From here on, the two “je” are different, because they stand in different places.',w:'none, it is a fixed formula',
  run:t=>({pos:2*t}),cam:()=>VIEW.zone('dpos'),at:goes(byRow(()=>posRow('Meaning')),byRow(()=>posRow('X + P')),.2,.82)},
 {id:'dfloors',name:'6 floors',flat:true,ms:6500,
  say:'The decoder also has 6 floors, but each one has three parts instead of two. Masked attention looks back at the words written so far. Attention to the encoder looks at the English sentence. Then feed-forward works on each word alone.',
  w:'6 × 4.20 million = 25.2 million',
  run:t=>({climb:[0,6,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('d6'),60),
  kids:[
   {id:'d1',name:'Floor 1',ms:3200,say:'One decoder floor has three parts: masked attention, attention to the encoder, and feed-forward. After each part comes add and normalise, as in the encoder.',w:'2 × 1.05 + 2.10 million, and a few for the normalisation = 4.20 million',run:t=>({climb:[0,1,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('d1'),60),
    kids:[MASKED,
     sameNorm('dn1','The vector from before is added to the new one, and the numbers are normalised. These are the same two steps as in the encoder, where you can open them.','Attention'),
     CROSSED,
     sameNorm('dn2','Again the old vector is added, so nothing gets lost. “bila” now carries itself, a part of “Mačka” and a part of “tired”.','Attention'),
     {id:'dffn',name:'Feed-forward',ms:4200,say:'Every word is processed alone, by the same kind of network as in the encoder: from 512 numbers to 2048, the negative ones become 0, and back to 512. The weights are its own.',w:'2 × 512 × 2048 + biases = 2.1 million',run:t=>({ffn:t}),cam:CAM.ffn,at:goes(byRow(()=>normOut('dn2')),byRow(()=>ffnRow('dffn','back')),.2,.95)},
     sameNorm('dn3','Add and normalise for the third time, and the floor is finished. The vectors go up to floor 2.','FFN')]},
   {id:'dmore',name:'Floors 2 to 6',ms:5200,say:'The other 5 floors do the same, each with its own weights, and each one looks at the encoder again. At the top, the vector of “bila” has almost the colour of “tired”. It no longer describes the word that was read, but the word that comes next.',w:'5 × 4.20 million = 21.0 million',run:t=>({climb:[1,6,t]}),cam:()=>VIEW.floors(),at:rightOf(()=>mid('d6'),60)}]},
 {id:'lin',name:'Scores for every word',short:'Score every word',ms:6000,
  say:`Only the last vector is needed to write the next word. We call it x. It is compared with all 37,000 columns of the table T, so every token gets a score. Softmax turns the scores into probabilities, and “umorna” gets ${pc(NEXT[0].share)}.`,
  w:'none new, it is the embedding table again',
  run:t=>({lin:2*t}),cam:()=>VIEW.zone('lin'),at:goes(()=>[COL(6)+26,SCORES().seat],()=>[SX(6)+34,SCORES().share+34],.4,.85),
  kids:[
   {id:'lin.mul',name:'Compare with the table',short:'Compare with the table',ms:4600,say:`The vector x is compared with every column of the table T. Each score is a dot product, as in attention. A column that points in the same direction as x gets a high score. The paper calls this the linear layer.`,w:'none new, 18.9 million are shared',
    run:t=>({lin:t}),cam:()=>VIEW.zone('lin'),at:goes(()=>[COL(6)+26,SCORES().seat],()=>[SX(6)+34,SCORES().base+34],.4,.8)},
   {id:'lin.soft',name:'Softmax',ms:2800,say:`It is the same formula as in attention, but now over 37,000 tokens. All probabilities together make 100%. “umorna” gets ${pc(NEXT[0].share)}, and “umoran”, the masculine form, only ${pc(NEXT[2].share)}. The numbers are made up, but the idea is real.`,f:`${fr('e<sup>9.2</sup>','Σ e<sup>s</sup>')} = ${pc(NEXT[0].share)}`,w:'none',
    run:t=>({lin:1+t}),cam:()=>VIEW.zone('lin'),at:goes(()=>[SX(6)+34,SCORES().base+34],()=>[SX(6)+34,SCORES().share+34],.25,.75)}]},
 {id:'pick',name:'Choose the word',ms:3200,
  say:'Now one token is chosen. The simplest way is to take the one with the highest probability. The paper does a bit more: it keeps the 4 best sentences at the same time and decides at the end.',
  w:'none',
  run:t=>({best:t}),cam:()=>VIEW.band(R.lin.b-20,R.pick.b+R.pick.h+44),at:()=>[COL(6)+Math.max(50,33*TS/cam.k),OUTPUT()[1],OUTPUT()[1]],
  kids:[
   {id:'pick.best',name:'Take the best one',ms:3000,say:'“umorna” has the highest probability, so it is written. This is called greedy decoding. It is fast, but it never goes back, even when a word turns out to be a bad choice later.',w:'none',
    run:t=>({best:t}),cam:()=>VIEW.band(R.d4.b-20,R.pick.b+R.pick.h+30),at:()=>[COL(6)+Math.max(50,33*TS/cam.k),OUTPUT()[1],OUTPUT()[1]]},
   {id:'pick.beam',name:'Or keep the best few',ms:8000,say:'Beam search keeps several sentences alive. After every word, each of them is continued, the probabilities are multiplied, and only the best ones stay. Here 2 stay, in the paper 4.',f:`60%${X_}95%${X_}90%${X_}71% = 36%`,w:'none',
    run:t=>({best:1,beam:t}),cam:()=>VIEW.band(part('pick',0)-30,part('pick',1)+24),at:t=>{const l=clamp((t-.12)/.23,0,3),y=levelY(l);return[mix(BEAM[0][2][2],BEAM[1][2][2],clamp(l))+52,y,y,line01(t,.1,.16)]}}]},
 {id:'loop',name:'Write it and repeat',ms:8200,
  say:'“umorna” is written and becomes a part of the input. The decoder runs again from the bottom, and this time the best token is [end]. The translation is finished: “Mačka je spavala jer je bila umorna”.',
  w:'none new',
  run:t=>({loop:t,ride:line01(t,.34,.82),n:8,lin:2*(1-line01(t,.28,.38)),best:1}),cam:()=>shot([LEFT-14,LEFT+area.wide+80,-122,roof()+96]),at:()=>[LEFT+area.wide+52,mid('d3'),mid('d3')]}]};

plantTree({id:'tf',name:'Transformer',kids:[ENCODER,DECODER]});
const towerOf=n=>chain(n).includes(DECODER)?DEC:ENC;
/* Parts that are already open when you are at them, so that their weights and letters are visible. */
for(const id of['emb','pos','dtok','demb','dpos','ffn','dffn','lin'])BY[id].opens=true;
/* The best word needs no more place than a closed part. */
BY['pick.best'].closed=true;
/* A part of floor 1 as one step. The next one shows other rows, so the old picture fades. */
for(const[id]of[...ENC.rooms,...DEC.rooms])BY[id].fades=true;
