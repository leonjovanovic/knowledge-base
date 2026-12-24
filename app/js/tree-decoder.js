/* The decoder as a tree, and the root that holds both towers. Parts that work exactly like in the encoder are one step here. */
const camsMask=camsOf('mask'), camsCross=camsOf('cross'), meX=COL(BILA);

/* One way of the three: the lines grow, the camera looks at one word and its weights, and then all 7 results appear.
   The last way ends with the move up to the rows. */
const zoomed=(l,a,b,at)=>{const last=l==='v',s=l==='k'?.3:.14,mid1=last?1.67:mix(a,b,.5),made=last?1.8:b,c=camsCross;return{ms:l==='q'?6800:8400,
 run:t=>({z:'cross',a:mix(a,mid1,line01(t,l==='q'?.06:0,s))+(made-mid1)*line01(t,.64,.78)+(b-made)*line01(t,.78,1),ent:l==='q'?line01(t,0,.06):1,one:t<.7?{l,t:line01(t,s,.7)}:null}),
 cam:t=>t<.5?zoomTo(c.make,()=>c.zoom(l),t,s-.04,s+.12):zoomTo(()=>c.zoom(l),last?c.qkv:c.make,t,.58,.76),at}};
const inRoom=(id,x,y)=>()=>[x,row(y,id)];
const sameNorm=(id,say,f)=>({id,name:'Add and normalise',ms:3600,say,f:`LayerNorm( x + ${f}(x) )`,w:'2 × 512 = 1,024',
 run:t=>({[id]:NORM[id].exit?{u:line01(t,0,.45),v:line01(t,.45,.8),leave:line01(t,.8,1)}:{u:line01(t,0,.55),v:line01(t,.55,1)}}),cam:()=>CAM.add(id),at:t=>[meX+26,NORM[id].exit?mix(mid(id),rest(NORM[id].exit),glide(line01(t,.8,1))):mid(id)]});

const MASKED={id:'mask',name:'Masked attention',ms:5200,
 say:'Every word looks at itself and at the words before it, but never at the words after it. “bila” takes most from “Mačka”, because the next word has to agree with it: “umorna”, and not “umoran”.',
 w:'4 × 512 × 512 = 1.05 million',
 why:'In training the whole translation is there from the start. Without the mask, every place could read the next word and copy it. The model would look perfect in training, and it would have learned nothing.',
 run:t=>({shut:t,z:'mask'}),cam:camsMask.closed,at:()=>[meX+26,xout('mask')],
 kids:[
  {id:'mask.qkv',name:'Query, key and value',ms:9000,say:`This works like in the encoder, but with new weights. X are now the words of the translation. The query ${Q}, the key ${K} and the value ${V} are all made from X. That is why it is also called self-attention.`,w:'3 × 512 × 64 = 98,304 per head',
   run:t=>({z:'mask',a:1+line01(t,.08,1),ent:line01(t,0,.08)}),cam:camsMask.qkv,at:inRoom('mask',meX+34,ROW.k)},
  {id:'mask.score',name:'Scores',ms:4200,say:'“bila” compares its query with the keys, the same way as “it” did in the encoder. The key of “Mačka” fits best and gets the highest score.',w:'none',
   run:t=>({z:'mask',a:2+t}),cam:camsMask.score,at:inRoom('mask',COL(1)+26,ROW.bar+45)},
  {id:'mask.hide',name:'Hide the later words',ms:6200,say:'In training, “umorna” already stands in the next place, and its key fits even better than “Mačka”. The mask sets this score to −∞. The table shows all words at once: a row asks, a column answers, and everything right of the diagonal is hidden.',w:'none',
   why:'Why −∞ and not 0? Softmax raises e to the score. e<sup>0</sup> is 1, so a score of 0 would still get a share. e to the −∞ is 0, so nothing is left.',
   more:'When the model writes, the later words don’t exist yet, so nothing has to be hidden from the last word. The mask still matters for the words before it. They must get the same vectors as in training, where they also could not see what comes next.',
   run:t=>({z:'mask',a:3,hide:t,grid:line01(t,.28,.42)}),cam:t=>zoomTo(camsMask.score,()=>camsMask.table(),t,.26,.42),at:t=>t<.34?[COL(7)+34,row(ROW.bar+40,'mask')]:[COL(7)+44,row(ROW.v+130,'mask')]},
  {id:'mask.soft',name:'Softmax',ms:3000,say:`Softmax turns the scores into shares, as before. The hidden word gets exactly 0%, and the shares of the other words still add up to 100%. In this head “Mačka” gets ${pc(BACK.share[1])}.`,w:'none',
   run:t=>({z:'mask',a:3+t,hide:1,grid:1-line01(t,0,.16)}),cam:t=>zoomTo(()=>camsMask.table(),camsMask.soft,t,.02,.2),at:inRoom('mask',COL(1)+26,ROW.bar+55)},
  {id:'mask.sum',name:'Mix the values and join the heads',short:'Mix the values',ms:6400,say:'Every value is multiplied by its share, and the results are added. Then the 8 heads are put side by side and mixed by W<sup>O</sup>. “bila” now carries a part of “Mačka”.',w:'512 × 512 = 262,144',
   run:t=>({z:'mask',a:4+2*t,hide:t<.1?1:0}),cam:t=>zoomTo(camsMask.sum,camsMask.heads,t,.48,.62),at:t=>[mix(meX+20,COL(6)+30,line01(t,.5,.6)),row(mix(ROW.z,ROW.gate,line01(t,.5,.6)),'mask')]}]};

const CROSSED={id:'cross',name:'Attention to the encoder',ms:5600,
 say:'The Serbian words ask with their queries. The English words answer with keys and values, which are made here from the encoder’s vectors. “bila” takes most from “tired”, because that is the word it has to translate next. This part is also called cross-attention.',
 w:'4 × 512 × 512 = 1.05 million',
 why:'There is no mask here. The English sentence is complete from the start, so every word of the translation may look at all of it.',
 more:'Nobody tells the model which words belong together. It learns that only from many pairs of sentences. “The” and “it” have no word of their own in the Serbian sentence, and the order could be different too. That is no problem, because every word is free to take a share from any other word.',
 run:t=>({shut:t,z:'cross'}),cam:camsCross.closed,at:()=>[meX+26,xout('cross')],
 kids:[
  {id:'cross.qkv',name:'Query, key and value',ms:8600,say:`X are the vectors of the translation, and E is the result of the encoder. The queries ${Q} are made from X. The keys ${K} and the values ${V} are both made from E, so its lines split in two. All the weights belong to this decoder floor.`,w:'3 × 512 × 64 = 98,304 per head',
   why:'E doesn’t change while the translation is written. So the keys and values are calculated once for every floor, and then used again for each new word.',
   run:t=>({z:'cross',a:1+line01(t,.07,1),ent:line01(t,0,.07)}),cam:camsCross.qkv,at:inRoom('cross',COL(6)+82,ROW.k),
   kids:[
    {id:'cross.q',name:'The query comes from the decoder',short:'Query from decoder',say:`X comes from below: the 7 vectors of the translation. The weights W<sup>Q</sup> turn each of them into a query ${Q}. Every number is a dot product of the vector with one column. The query of “bila” asks: which English word do I need for the next word?`,w:'512 × 64 = 32,768 per head',
     ...zoomed('q',1,1.26,t=>using('cross',()=>madeAtTime('q',t,.58)))},
    {id:'cross.k',name:'The encoder’s vector becomes a key',short:'Key from encoder',say:`E comes in from the left: the 7 vectors of the encoder, one for each English word. The encoder didn’t make any keys. This decoder floor does it now, with its own weights W<sup>K</sup>. Every number of a key is the dot product of one vector with one column.`,w:'512 × 64 = 32,768 per head',
     why:'Why doesn’t the encoder send finished keys? Because every floor and every head wants to look for something else. With its own W<sup>K</sup>, each of them can describe the same English word in its own way.',
     ...zoomed('k',1.26,1.54,t=>using('cross',()=>madeAtTime('k',t,.58)))},
    {id:'cross.v',name:'The same vector also becomes a value',short:'Value from encoder',say:`The lines of E split, and the same 7 vectors go a second way, through other weights, W<sup>V</sup>. They become the values ${V}. So the key and the value of “tired” come from the same vector, but they have different jobs.`,w:'512 × 64 = 32,768 per head',
     why:'The key is only used to compare it with the query, and then it’s not needed any more. The value is what really moves to the Serbian word.',
     ...zoomed('v',1.54,2,t=>t<.76?using('cross',()=>madeAtTime('v',t,.58)):[COL(6)+76,row(ROW.wait,'cross')])}]},
  {id:'cross.score',name:'Scores',ms:7000,say:'“bila” compares its query with the keys of all 7 English words. “tired” fits best, and “it” comes second. Remember that “it” already carries a part of “cat”.',w:'none',
   why:'The table has one row for each word of the translation, and one column for each English word. It is square only because both sides have 7 tokens at this moment. One word later it is 8 × 7.',
   run:t=>({z:'cross',a:2+line01(t,0,.62),grid:line01(t,.78,.9)}),cam:t=>zoomTo(camsCross.score,camsCross.table,t,.66,.86),at:t=>t<.7?[COL(6)+76,row(ROW.bar+45,'cross')]:[COL(6)+98,row(ROW.v+186,'cross')-(BILA+.5)*31+16]},
  {id:'cross.soft',name:'Softmax',ms:3800,say:`The scores become shares. “tired” gets ${pc(OVER.share[6])}, “it” gets ${pc(OVER.share[4])}, and the words that are already translated get little.`,w:'none',
   run:t=>({z:'cross',a:3+line01(t,.2,1),grid:1-line01(t,0,.2)}),cam:t=>zoomTo(camsCross.table,camsCross.soft,t,0,.22),at:inRoom('cross',COL(6)+76,ROW.bar+55)},
  {id:'cross.sum',name:'Mix the values and join the heads',short:'Mix the values',ms:6400,say:'The values of the English words move over to “bila”, each one with its share. After the 8 heads are joined, the vector knows two things: the next word is about being tired, and it describes “Mačka”.',w:'512 × 512 = 262,144',
   run:t=>({z:'cross',a:4+2*t}),cam:t=>zoomTo(camsCross.sum,camsCross.heads,t,.48,.62),at:t=>[mix(meX+20,COL(6)+30,line01(t,.5,.6)),row(mix(ROW.z,ROW.gate,line01(t,.5,.6)),'cross')]}]};

const DECODER={id:'dec',name:'Decoder',ms:8200,
 say:'The decoder writes the translation, one word at a time. It reads the words it has already written, looks at the 7 vectors of the encoder, and gives every possible next word a score. Here “Mačka je spavala jer je bila” is written, and the next word is “umorna”.',
 w:'25.2 million in the floors, and the same table again',
 why:'The paper translates from English to German and French. We use Serbian, because its endings show what the decoder has to remember. “umorna” ends in -a, because “mačka” is feminine.',
 more:'Many later models use only one half. BERT is only the encoder. GPT is only the decoder, without the part that looks at an encoder.',
 run:t=>({ride:line01(t,0,.7),lin:2*line01(t,.7,.88),best:line01(t,.87,1)}),cam:()=>VIEW.both(),at:()=>[COL(6)+40,mid('d3')],
 kids:[
 {id:'dtok',name:'Words so far',ms:4600,
  say:'The decoder reads its own output. The input is a special start token, and then the 6 words that are already written. So every word stands one place further to the right, and every place can predict the next word: [start] predicts “Mačka”, and “bila” has to predict “umorna”.',
  w:'none',
  why:'Without the start token, the decoder would have nothing to read before the first word exists. In the paper this input is called “shifted right”.',
  more:'In training the correct translation is already known. So all places are filled at once, and all of them learn to predict their next word in the same step, always with the correct words as input. This is called teacher forcing. It is much faster than writing word by word.',
  run:t=>({shift:t}),cam:()=>VIEW.zone('dtok'),at:()=>[COL(6)+45,mid('dtok')]},
 {id:'demb',name:'Embedding',ms:4200,say:'This is the same step as in the encoder, with the very same table. Every id takes its column, and the numbers are multiplied by √512. “je” appears twice, so it takes the same column twice.',w:'none new, it is the same table',
  why:'English and Serbian share one vocabulary, so one table is enough for both. In this picture, words with the same meaning have the same colour: “Mačka” is orange like “cat”.',
  run:t=>({emb:2*t}),cam:()=>VIEW.zone('demb'),at:()=>[COL(6)+30,part('demb',.8)]},
 {id:'dpos',name:'Position',ms:4400,say:'The same waves as in the encoder are added, so every word knows its place. From here on, the two “je” are different, because they stand in different places.',w:'none, it is a fixed formula',
  run:t=>({pos:2*t}),cam:()=>VIEW.zone('dpos'),at:()=>[COL(6)+30,part('dpos',.48)]},
 {id:'dfloors',name:'6 floors',flat:true,ms:6500,
  say:'The decoder also has 6 floors, but each one has three parts instead of two. Masked attention looks back at the words written so far. Attention to the encoder looks at the English sentence. Then feed-forward works on each word alone.',
  w:'6 × 4.20 million = 25.2 million',
  why:'The 7 coloured lines from the left are the encoder’s vectors. Every decoder floor gets the same 7, from the very top of the encoder, and not from the encoder floor at the same height.',
  run:t=>({climb:[0,6,t]}),cam:()=>VIEW.floors(),at:()=>[340,mid('d3')],
  kids:[
   {id:'d1',name:'Floor 1',ms:3200,say:'One decoder floor has three parts: masked attention, attention to the encoder, and feed-forward. After each part comes add and normalise, as in the encoder.',w:'2 × 1.05 + 2.10 million, and a few for the normalisation = 4.20 million',run:t=>({climb:[0,1,t]}),cam:()=>VIEW.floors(),at:()=>[340,mid('d1')],
    kids:[MASKED,
     sameNorm('dn1','The vector from before is added to the new one, and the numbers are normalised. These are the same two steps as in the encoder, where you can open them.','Attention'),
     CROSSED,
     sameNorm('dn2','Again the old vector is added, so nothing gets lost. “bila” now carries itself, a part of “Mačka” and a part of “tired”.','Attention'),
     {id:'dffn',name:'Feed-forward',ms:4200,say:'Every word is processed alone, by the same kind of network as in the encoder: from 512 numbers to 2048, the negative ones become 0, and back to 512. The weights are its own.',w:'2 × 512 × 2048 + biases = 2.1 million',why:'The two attentions only collected information. Here the model can combine it, for example “tired” and “feminine”, into something that points to “umorna”.',run:t=>({ffn:t}),cam:CAM.ffn,at:()=>[meX+50,part('dffn',.5)]},
     sameNorm('dn3','Add and normalise for the third time, and the floor is finished. The vectors go up to floor 2.','FFN')]},
   {id:'dmore',name:'Floors 2 to 6',ms:5200,say:'The other 5 floors do the same, each with its own weights, and each one looks at the encoder again. At the top, the vector of “bila” has almost the colour of “tired”. It no longer describes the word that was read, but the word that comes next.',w:'5 × 4.20 million = 21.0 million',run:t=>({climb:[1,6,t]}),cam:()=>VIEW.floors(),at:()=>[340,mid('d5')]}]},
 {id:'lin',name:'Scores for every word',short:'Score every word',ms:6000,
  say:`Only the last vector is needed to write the next word. We call it x. It is compared with all 37,000 columns of the table T, so every token gets a score. Softmax turns the scores into probabilities, and “umorna” gets ${pc(NEXT[0].share)}.`,
  w:'none new, it is the embedding table again',
  why:'In training all 7 vectors are used, because every place predicts its own next word. When the model writes, the other 6 words are already there, so only the last place matters.',
  run:t=>({lin:2*t}),cam:()=>VIEW.zone('lin'),at:()=>[SX(0)+26,SCORES().base+40],
  kids:[
   {id:'lin.mul',name:'Compare with the whole table',short:'Compare with the table',ms:4600,say:`The vector x is multiplied with every column of the table T, number by number, and the products are added up. So each score is a dot product. A column that points in the same direction as x gets a high score. The paper calls this the linear layer.`,w:'none new, 18.9 million are shared',
    why:'It is the same table that turned ids into vectors at the start. Here it is used the other way round, from a vector to the ids. Sharing it saves 18.9 million weights.',
    more:'“umorna” and “umoran” mean the same, so both get a high score. The ending makes the difference, and it comes from “Mačka”, which masked attention brought in. The English “tired” gets a low score, because the model has learned to answer in Serbian.',
    run:t=>({lin:t}),cam:()=>VIEW.zone('lin'),at:()=>[SX(0)+26,SCORES().base+90]},
   {id:'lin.soft',name:'Softmax',ms:2800,say:`It is the same formula as in attention, but now over 37,000 tokens. All probabilities together make 100%. “umorna” gets ${pc(NEXT[0].share)}, and “umoran”, the masculine form, only ${pc(NEXT[2].share)}. The numbers are made up, but the idea is real.`,f:`${fr('e<sup>9.2</sup>','Σ e<sup>s</sup>')} = ${pc(NEXT[0].share)}`,w:'none',
    run:t=>({lin:1+t}),cam:()=>VIEW.zone('lin'),at:()=>[SX(0)+26,SCORES().base+60]}]},
 {id:'pick',name:'Choose the word',ms:3200,
  say:'Now one token is chosen. The simplest way is to take the one with the highest probability. The paper does a bit more: it keeps the 4 best sentences at the same time and decides at the end.',
  w:'none',
  run:t=>({best:t}),cam:()=>VIEW.band(R.lin.b-20,R.pick.b+R.pick.h+44),at:()=>[COL(6)+48,OUTPUT()[1]],
  kids:[
   {id:'pick.best',name:'Take the best one',ms:3000,say:'“umorna” has the highest probability, so it is written. This is called greedy decoding. It is fast, but it never goes back, even when a word turns out to be a bad choice later.',w:'none',
    why:'Chat models usually don’t take the best word. They draw one at random, according to the probabilities. This is called sampling, and it is why the same question can get different answers.',
    more:'A “temperature” T divides the scores before softmax. With T below 1 the best words get even more, and with T above 1 the shares become more equal. T close to 0 is the same as taking the best one.',
    run:t=>({best:t}),cam:()=>VIEW.band(R.lin.b-20,part('pick',.2)),at:()=>[COL(6)+48,OUTPUT()[1]]},
   {id:'pick.beam',name:'Or keep the best few',ms:8000,say:'Beam search keeps several sentences alive. After every word, each of them is continued, the probabilities are multiplied, and only the best ones stay. Here 2 stay, in the paper 4.',f:`60%${X_}95%${X_}90%${X_}71% = 36%`,w:'none',
    why:'“jer” and “zato što” both mean “because”, so both sentences are correct. A greedy decoder would never see the second one.',
    more:'Every probability is below 1, so long sentences always look worse. The paper corrects this with a length penalty of α = 0.6. It also stops when a sentence is 50 tokens longer than the input.',
    run:t=>({best:1,beam:t}),cam:()=>VIEW.band(part('pick',.18),part('pick',1)+30),at:t=>[BEAM[0][0][2]+52,levelY(clamp((t-.12)/.23,0,3))]}]},
 {id:'loop',name:'Write it and repeat',ms:8200,
  say:'“umorna” is written and becomes a part of the input. The decoder runs again from the bottom, and this time the best token is [end]. The translation is finished: “Mačka je spavala jer je bila umorna”.',
  w:'none new',
  why:'A model that reads its own output to write the next word is called autoregressive. The encoder doesn’t run again. Its 7 vectors stay the same until the end.',
  more:'The mask makes a shortcut possible. Earlier words never look at later ones, so their vectors don’t change when a new word is added. Programs keep the keys and values of all floors, and calculate only the new word. This is called a KV cache.',
  run:t=>({loop:t,ride:line01(t,.34,.82),n:8,lin:2*(1-line01(t,.28,.38)),best:1}),cam:()=>shot([LEFT-14,LEFT+T.wide+80,-122,roof()+96]),at:()=>[LEFT+T.wide+52,mid('d3')]}]};

const TREE={id:'tf',name:'Transformer',kids:[ENCODER,DECODER]};
/* Every node learns its parent, its depth and how many levels are below it. */
const BY={};
(function link(n,p,d){n.up=p;n.depth=d;BY[n.id]=n;n.deep=0;for(const k of n.kids||[]){link(k,n,d+1);n.deep=Math.max(n.deep,k.deep+1)}})(TREE,null,0);
const chain=n=>{const a=[];for(;n;n=n.up)a.unshift(n);return a};
const towerOf=n=>chain(n).includes(DECODER)?DEC:ENC;
