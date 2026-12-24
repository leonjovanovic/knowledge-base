/* For every part: what it is for, what goes in, and what comes out. in and out are lists of [words, size].
   marks says where the same "In" and "Out" stand on the picture: [kind, height, size, side]. Without a side they stand at the right edge. */
const S512='7 × 512', S64='7 × 64', vectors=(what='')=>[`1 vector for each word${what}`,S512];
/* Marks between two slabs or below and above a room carry the size. Marks on a row inside a room are only the word. */
const slabs=(a,b,from=S512,to=S512)=>()=>[['in',rest(a),from,a==='tok'||a==='dtok'?'left':''],['out',rest(b),to]];
const around=id=>()=>[['in',R[id].b-12*R[id].s,S512],['out',R[id].b+R[id].h+12*R[id].s,S512]];
const levels=(ins,outs)=>()=>[...ins().map(y=>['in',y]),...outs().map(y=>['out',y])];
/* The result leaves through the top of the room. */
const leaving=(id,ins)=>()=>[...ins().map(y=>['in',y]),['out',R[id].b+R[id].h+12*R[id].s,S512]];
const inside3=id=>({q:()=>row(ROW.q,id),k:()=>row(ROW.k,id),wait:()=>row(ROW.wait,id),v:()=>row(ROW.v,id),bar:()=>row(ROW.bar+22,id),z:()=>row(ROW.z,id),down:()=>xin(id),made:()=>row(MADE,id)});
const A1=inside3('att'), M1=inside3('mask'), C1=inside3('cross');
const guestMark=()=>['in',lane('d1',6)-26,'E  '+S512,'left'];
const nothing=()=>[];

/* Steps that look the same in every "add and normalise". */
const aboutNorm=(id,from)=>({
 [id]:{goal:'Keep what the word already knew, and keep the numbers in a normal range.',in:[['the old vectors, from before '+from,S512],['the new vectors, from '+from,S512]],out:[vectors()],marks:around(id)},
 [id+'.add']:{goal:'Add the new information without losing the old.',in:[['the old vectors',S512],['the new vectors',S512]],out:[['their sum',S512]],marks:()=>[['in',R[id].b-12*R[id].s,S512]]},
 [id+'.norm']:{goal:'Keep the numbers in a range where every floor can work well.',in:[['the sum, for each word','512']],out:[['the same vector, normalised','512']],marks:nothing},
 [id+'.mean']:{goal:'Centre the numbers around 0.',in:[['1 vector','512']],out:[['1 vector with mean 0','512']],marks:nothing},
 [id+'.std']:{goal:'Give every vector the same spread.',in:[['1 vector with mean 0','512']],out:[['1 vector with mean 0 and spread 1','512']],marks:nothing},
 [id+'.gb']:{goal:'Let the model choose the range that works best.',in:[['1 vector with mean 0 and spread 1','512']],out:[['1 vector, ready for the next part','512']],marks:nothing}});

const ABOUT={
 enc:{goal:'Understand the English sentence, so that the decoder can translate it.',in:[['the English sentence','text']],out:[vectors(', which also knows the context')],marks:()=>[['in',TEXT+48,'text','left'],['out',roof()+118,S512]]},
 tok:{goal:'Turn text into numbers, because a model can only calculate.',in:[['the sentence','text']],out:[['1 number for each token','7 ids']],marks:slabs('tok','emb','text','7 ids')},
 'tok.char':{goal:'Start with small pieces that can build any word.',in:[['the sentence','text']],out:[['its letters','28 pieces']],marks:levels(()=>[],()=>[part('tok',.2)])},
 'tok.join':{goal:'Get few pieces, without needing a list of all words.',in:[['letters','28 pieces']],out:[['words or parts of words','7 tokens']],marks:levels(()=>[part('tok',.2)],()=>[part('tok',.8)])},
 'tok.id':{goal:'Give every token a number that the model can look up.',in:[['tokens','7 tokens']],out:[['1 number for each token','7 ids']],marks:()=>[['in',part('tok',.5)],['out',rest('emb'),'7 ids']]},
 emb:{goal:'Give every token a meaning the model can calculate with.',in:[['1 number for each token','7 ids']],out:[vectors(', its meaning')],marks:slabs('emb','pos','7 ids')},
 'emb.look':{goal:'Fetch the vector that belongs to each id.',in:[['1 number for each token','7 ids']],out:[['1 column of the table for each token',S512]],marks:()=>[['in',rest('emb'),'7 ids'],['out',part('emb',.8)]]},
 'emb.scale':{goal:'Make the meaning strong enough for the next step.',in:[vectors()],out:[['the same vectors, 22.6 times bigger',S512]],marks:()=>[['in',part('emb',.8)],['out',rest('pos'),S512]]},
 pos:{goal:'Tell the model in which order the words stand.',in:[vectors(', its meaning')],out:[vectors(', meaning + position')],marks:slabs('pos','f1')},
 'pos.wave':{goal:'Make a different pattern for every position.',in:[['the positions 0 to 6','7 numbers']],out:[['1 position vector for each word',S512]],marks:levels(()=>[],()=>[part('pos',.48)])},
 'pos.add':{goal:'Put meaning and position into one vector.',in:[['meaning vectors',S512],['position vectors',S512]],out:[vectors(', meaning + position')],marks:()=>[['in',part('pos',.48)],['out',rest('f1'),S512]]},
 floors:{goal:'Let every word understand its context.',in:[vectors(', meaning + position')],out:[vectors(', which also knows the context')],marks:slabs('f1','out')},
 f1:{goal:'Collect information from the other words once, and work on it.',in:[vectors()],out:[vectors(', a bit smarter')],marks:slabs('f1','f2')},
 att:{goal:'Let every word take what it needs from the other words.',in:[vectors()],out:[['for each word, what it took from the others',S512]],marks:around('att')},
 qkv:{goal:'Give every word three roles: to ask, to be found, and to pass something on.',in:[vectors()],out:[['1 query, 1 key and 1 value for each word','3 times '+S64]],marks:levels(()=>[A1.down()],()=>[A1.q(),A1.k(),A1.wait()])},
 'qkv.one':{goal:'See how a single number of a query is made.',in:[['the vector of “it”','512'],['1 column of the weights','512']],out:[['1 number of the query','1']],marks:nothing},
 'qkv.all':{goal:'Get the whole query of “it”.',in:[['the vector of “it”','512']],out:[['the query of “it”','64']],marks:nothing},
 'qkv.k':{goal:'Make every word findable.',in:[vectors(', the same as before')],out:[['1 key for each word',S64]],marks:levels(()=>[A1.down()],()=>[A1.made()])},
 'qkv.v':{goal:'Prepare what every word can pass on.',in:[vectors(', the same again')],out:[['1 value for each word',S64]],marks:levels(()=>[A1.down()],()=>[A1.wait()])},
 'score.all':{goal:'See that one matrix product makes all scores at once.',in:[['all queries',S64],['all keys',S64]],out:[['1 score for each pair of words','7 × 7']],marks:nothing},
 score:{goal:'Find out how well every word fits to what “it” is looking for.',in:[['the queries',S64],['the keys',S64]],out:[['1 score for each pair of words','7 × 7']],marks:levels(()=>[A1.q(),A1.k()],()=>[A1.bar()])},
 'score.mult':{goal:'Compare a query and a key, number by number.',in:[['1 query','64'],['1 key','64']],out:[['1 product for each pair of numbers','64']],marks:nothing},
 'score.add':{goal:'Turn the comparison into one number.',in:[['the products','64']],out:[['the dot product','1']],marks:nothing},
 'score.scale':{goal:'Keep the scores small, so the model can learn well.',in:[['the dot product','1']],out:[['the score','1']],marks:levels(()=>[],()=>[A1.bar()])},
 soft:{goal:'Turn the scores into shares that add up to 100%.',in:[['7 scores for each word','7 × 7']],out:[['7 shares for each word','7 × 7']],marks:levels(()=>[],()=>[A1.bar()])},
 'soft.exp':{goal:'Make every score positive.',in:[['the scores of “it”','7']],out:[['positive numbers','7']],marks:levels(()=>[],()=>[A1.bar()])},
 'soft.share':{goal:'Make them add up to 100%.',in:[['positive numbers','7']],out:[['shares','7']],marks:levels(()=>[],()=>[A1.bar()])},
 sum:{goal:'Bring the information to the word that asked for it.',in:[['the shares','7 × 7'],['the values',S64]],out:[['1 new vector for each word',S64]],marks:levels(()=>[A1.bar(),A1.v()],()=>[A1.z()])},
 'sum.shrink':{goal:'Let every value count only as much as its share.',in:[['the shares of “it”','7'],['the values',S64]],out:[['smaller values',S64]],marks:levels(()=>[A1.bar()],()=>[A1.v()])},
 'sum.add':{goal:'Make one vector out of seven.',in:[['the smaller values',S64]],out:[['the new vector of “it”','64']],marks:levels(()=>[A1.v()],()=>[A1.z()])},
 heads:{goal:'Combine what the 8 heads have found.',in:[['the results of 8 heads','8 times '+S64]],out:[['1 vector for each word',S512]],marks:leaving('att',()=>[A1.z()])},
 'heads.cat':{goal:'Get back to 512 numbers for each word.',in:[['the results of 8 heads','8 times '+S64]],out:[['the same numbers, side by side',S512]],marks:levels(()=>[],()=>[A1.z()])},
 'heads.mix':{goal:'Let the next parts use the results of all heads together.',in:[['8 results, side by side',S512]],out:[['the mixed vectors',S512]],marks:leaving('att',()=>[A1.z()])},
 ...aboutNorm('an1','attention'),
 ffn:{goal:'Work on the information that each word has collected.',in:[vectors()],out:[['for each word, what feed-forward found',S512]],marks:around('ffn')},
 'ffn.up':{goal:'Look for many patterns at the same time.',in:[vectors()],out:[['1 number for each detector','7 × 2048']],marks:()=>[['in',R.ffn.b-12,S512],['out',mid('ffn')]]},
 'ffn.relu':{goal:'Keep only the patterns that were found.',in:[['all detectors','7 × 2048']],out:[['the active detectors, the others are 0','7 × 2048']],marks:levels(()=>[],()=>[mid('ffn')])},
 'ffn.down':{goal:'Write what was found back into the size of the vector.',in:[['the active detectors','7 × 2048']],out:[['for each word, what feed-forward found',S512]],marks:()=>[['in',mid('ffn')],['out',R.ffn.b+R.ffn.h+12,S512]]},
 ...aboutNorm('an2','feed-forward'),
 more:{goal:'Understand the context better with every floor.',in:[['the vectors from floor 1',S512]],out:[vectors(', which knows the whole context')],marks:slabs('f2','out')},
 out:{goal:'Give the decoder everything the encoder has understood.',in:[['the vectors from floor 6',S512]],out:[['the same 7 vectors, to every decoder floor',S512]],marks:()=>[['in',rest('out'),S512],['out',roof()+118,S512]]},

 dec:{goal:'Write the translation, one word at a time.',in:[['the words written so far','7 tokens'],['the vectors of the encoder',S512]],out:[['the next word','1 token']],marks:()=>[['in',TEXT+48,'7 tokens','left'],['in',mid('d3'),S512,'lines'],['out',roof()+30,'1 token']]},
 dtok:{goal:'Let the decoder read what it has already written.',in:[['the words so far','text']],out:[['1 number for each token','7 ids']],marks:slabs('dtok','demb','text','7 ids')},
 demb:{goal:'Give every token a meaning the model can calculate with.',in:[['1 number for each token','7 ids']],out:[vectors(', its meaning')],marks:slabs('demb','dpos','7 ids')},
 dpos:{goal:'Tell the model in which order the words stand.',in:[vectors(', its meaning')],out:[vectors(', meaning + position')],marks:slabs('dpos','d1')},
 dfloors:{goal:'Work out what the next word has to be.',in:[vectors(' so far'),['the vectors of the encoder',S512]],out:[['for each word, what should come after it',S512]],marks:()=>[['in',rest('d1'),S512],['in',mid('d3'),S512,'lines'],['out',rest('lin'),S512]]},
 d1:{goal:'Look back at the translation, look at the English sentence, and work on both.',in:[vectors(' so far'),['the vectors of the encoder',S512]],out:[vectors()],marks:()=>[['in',rest('d1'),S512],['in',mid('d3'),S512,'lines'],['out',rest('d2'),S512]]},
 mask:{goal:'Let every word look back at the words before it.',in:[vectors(' so far')],out:[['for each word, what it took from earlier words',S512]],marks:around('mask')},
 'mask.qkv':{goal:'Prepare the words so far to ask and to answer.',in:[vectors(' so far')],out:[['1 query, 1 key and 1 value for each word','3 times '+S64]],marks:levels(()=>[M1.down()],()=>[M1.q(),M1.k(),M1.wait()])},
 'mask.score':{goal:'Find out which earlier words matter for “bila”.',in:[['the queries',S64],['the keys',S64]],out:[['1 score for each pair of words','7 × 7']],marks:levels(()=>[M1.q(),M1.k()],()=>[M1.bar()])},
 'mask.hide':{goal:'Stop the model from copying the next word in training.',in:[['all scores','8 × 8']],out:[['the scores, with −∞ for later words','8 × 8']],marks:levels(()=>[],()=>[M1.bar()])},
 'mask.soft':{goal:'Turn the scores into shares that add up to 100%.',in:[['the scores of each word','7']],out:[['shares, and 0% for hidden words','7']],marks:levels(()=>[],()=>[M1.bar()])},
 'mask.sum':{goal:'Bring the information to the word that asked for it.',in:[['the shares','7 × 7'],['the values',S64]],out:[['for each word, what it took from earlier words',S512]],marks:leaving('mask',()=>[M1.bar(),M1.v()])},
 ...aboutNorm('dn1','masked attention'),
 cross:{goal:'Let the translation take what it needs from the English sentence.',in:[['from the decoder',S512],['from the encoder',S512]],out:[['for each Serbian word, what it took from the English ones',S512]],marks:()=>[['in',R.cross.b-12*R.cross.s,'X  '+S512],guestMark(),['out',R.cross.b+R.cross.h+12*R.cross.s,S512]]},
 'cross.qkv':{goal:'Let the Serbian words ask, and the English words answer.',in:[['from the decoder',S512],['from the encoder',S512]],out:[['for each Serbian word',S64],['for each English word','2 × '+S64]],marks:()=>[['in',C1.down()],guestMark(),['out',C1.q()],['out',C1.k()],['out',C1.wait()]]},
 'cross.q':{goal:'Say what every Serbian word is looking for.',in:[['from the decoder: 1 vector for each Serbian word',S512]],out:[['1 query for each Serbian word',S64]],marks:levels(()=>[C1.down()],()=>[C1.made()])},
 'cross.k':{goal:'Make every English word findable.',in:[['from the encoder: 1 vector for each English word',S512]],out:[['1 key for each English word',S64]],marks:()=>[guestMark(),['out',C1.made()]]},
 'cross.v':{goal:'Prepare what every English word can pass on.',in:[['from the encoder: the same vectors again',S512]],out:[['1 value for each English word',S64]],marks:()=>[guestMark(),['out',C1.wait()]]},
 'cross.score':{goal:'Find out which English words matter for the next word.',in:[['the queries, from the decoder',S64],['the keys, from the encoder',S64]],out:[['1 score for each Serbian and English word','7 × 7']],marks:levels(()=>[C1.q(),C1.k()],()=>[C1.bar()])},
 'cross.soft':{goal:'Turn the scores into shares that add up to 100%.',in:[['7 scores for each Serbian word','7 × 7']],out:[['7 shares for each Serbian word','7 × 7']],marks:levels(()=>[],()=>[C1.bar()])},
 'cross.sum':{goal:'Bring the English information to the Serbian word.',in:[['the shares','7 × 7'],['the values, from the encoder',S64]],out:[['for each Serbian word, what it took',S512]],marks:leaving('cross',()=>[C1.bar(),C1.v()])},
 ...aboutNorm('dn2','attention to the encoder'),
 dffn:{goal:'Work on what both attentions have collected.',in:[vectors(' so far')],out:[['for each word, what feed-forward found',S512]],marks:around('dffn')},
 ...aboutNorm('dn3','feed-forward'),
 dmore:{goal:'Get closer to the next word with every floor.',in:[['the vectors from floor 1',S512],['the same vectors of the encoder',S512]],out:[['for each word, what should come after it',S512]],marks:()=>[['in',rest('d2'),S512],['in',mid('d4'),S512,'lines'],['out',rest('lin'),S512]]},
 lin:{goal:'Find out which word should come next.',in:[['the last vector, the one of “bila”','1 × 512']],out:[['1 probability for each token','37,000']],marks:()=>[['in',rest('lin'),'1 × 512'],['out',SCORES().base+34]]},
 'lin.mul':{goal:'Find the tokens that fit the vector best.',in:[['the last vector','1 × 512']],out:[['1 score for each token','37,000']],marks:()=>[['in',SCORES().seat],['out',SCORES().base+34]]},
 'lin.soft':{goal:'Turn the scores into probabilities.',in:[['1 score for each token','37,000']],out:[['1 probability for each token','37,000']],marks:()=>[['out',SCORES().base+34]]},
 pick:{goal:'Decide for one word.',in:[['1 probability for each token','37,000']],out:[['the chosen word','1 id']],marks:()=>[['in',SCORES().base+34],['out',OUTPUT()[1]]]},
 'pick.best':{goal:'Decide fast, with the most likely word.',in:[['1 probability for each token','37,000']],out:[['the most likely word','1 id']],marks:()=>[['in',SCORES().base+34],['out',OUTPUT()[1]]]},
 'pick.beam':{goal:'Don’t lose a good sentence because of one early choice.',in:[['the best sentences so far','2']],out:[['the best sentences, one word longer','2']],marks:()=>[['in',part('pick',.25)],['out',levelY(3)]]},
 loop:{goal:'Go on until the sentence is finished.',in:[['the words so far, with “umorna”','8 tokens']],out:[['the next word, here the end','1 token']],marks:()=>[['in',TEXT+48,'8 tokens','left'],['out',roof()+24,'1 token']]}};
/* The letter of every input and output, the same as on the picture and in the formula, and the learned weights with their letters. */
const inFloor=where=>`512 × 64 = 32,768 for each head, learned in ${where}`;
const LETTERS={emb:[['ids'],['X'],['T','512 × 37,000 = 18.9 million']],'emb.look':[['ids'],['X'],['T','512 × 37,000 = 18.9 million']],'emb.scale':[['X'],['X']],pos:[['X'],['X']],'pos.wave':[[''],['P']],'pos.add':[['X','P'],['X']],
 floors:[['X'],['E']],f1:[['X'],['X']],more:[['X'],['E']],out:[['E'],['E']],
 att:[['X'],[''],['','1.05 million for all 8 heads']],qkv:[['X'],['Q K V'],['W<sup>Q</sup> W<sup>K</sup> W<sup>V</sup>','each 512 × 64 = 32,768 for each head']],
 'qkv.one':[['x','W<sup>Q</sup>'],['q<sub>1</sub>']],'qkv.all':[['x'],['q'],['W<sup>Q</sup>',inFloor('this floor')]],'qkv.k':[['X'],['K'],['W<sup>K</sup>',inFloor('this floor')]],'qkv.v':[['X'],['V'],['W<sup>V</sup>',inFloor('this floor')]],
 score:[['Q','K'],['S']],'score.all':[['Q','K'],['S']],'score.mult':[['q','k'],['']],'score.scale':[[''],['']],soft:[['S'],['A']],'soft.exp':[['S'],['']],'soft.share':[[''],['A']],sum:[['A','V'],['Z']],'sum.shrink':[['A','V'],['']],'sum.add':[[''],['Z']],
 heads:[['Z'],[''],['W<sup>O</sup>','512 × 512 = 262,144']],'heads.cat':[['Z'],['C']],'heads.mix':[['C'],[''],['W<sup>O</sup>','512 × 512 = 262,144']],
 ffn:[['X'],[''],['W₁ b₁ W₂ b₂','2.1 million together']],'ffn.up':[['X'],['H'],['W₁ b₁','512 × 2048 + 2048 = 1.05 million']],'ffn.relu':[['H'],['H']],'ffn.down':[['H'],[''],['W₂ b₂','2048 × 512 + 512 = 1.05 million']],
 dec:[['','E'],['']],demb:[['ids'],['X'],['T','the same table as in the encoder']],dpos:[['X'],['X']],dfloors:[['X','E'],['X']],d1:[['X','E'],['X']],dmore:[['X','E'],['X']],
 mask:[['X'],[''],['','1.05 million for all 8 heads']],'mask.qkv':[['X'],['Q K V'],['W<sup>Q</sup> W<sup>K</sup> W<sup>V</sup>','each 512 × 64 = 32,768 for each head']],'mask.score':[['Q','K'],['S']],'mask.hide':[['S'],['S']],'mask.soft':[['S'],['A']],'mask.sum':[['A','V'],[''],['W<sup>O</sup>','512 × 512 = 262,144']],
 cross:[['X','E'],[''],['','1.05 million, all in this decoder floor']],'cross.qkv':[['X','E'],['Q','K V'],['W<sup>Q</sup> W<sup>K</sup> W<sup>V</sup>','each 512 × 64, all in this decoder floor']],
 'cross.q':[['X'],['Q'],['W<sup>Q</sup>',inFloor('this decoder floor')]],'cross.k':[['E'],['K'],['W<sup>K</sup>',inFloor('this decoder floor, not in the encoder')]],'cross.v':[['E'],['V'],['W<sup>V</sup>',inFloor('this decoder floor')]],
 'cross.score':[['Q','K'],['S']],'cross.soft':[['S'],['A']],'cross.sum':[['A','V'],[''],['W<sup>O</sup>','512 × 512 = 262,144']],
 dffn:[['X'],[''],['W₁ b₁ W₂ b₂','2.1 million, only for this floor']],lin:[['x'],[''],['T','the embedding table again']],'lin.mul':[['x'],[''],['T','512 × 37,000, the embedding table again']],enc:[[''],['E']]};
for(const id of['an1','an2','dn1','dn2','dn3']){LETTERS[id]=[['X',''],['X'],['γ β','2 × 512 = 1,024']];LETTERS[id+'.norm']=[[''],['X'],['γ β','2 × 512 = 1,024']];LETTERS[id+'.gb']=[[''],['X'],['γ β','2 × 512 = 1,024']]}
{const missing=Object.keys(BY).filter(id=>id!=='tf'&&!ABOUT[id]);if(missing.length)console.error('No goal, in and out for',missing)}
