/* For every step: the operation, and the formula with the size under each letter. The letters are the same as on the picture.
   X = vectors that come into a part, T = the table, P = positions, Q K V = queries, keys, values, S = scores, A = shares,
   Z = result of one head, C = all 8 heads side by side, H = detectors, E = the result of the encoder, W and b = learned weights. */
const sz=(s,size)=>`<span class="sz"><b>${s}</b><small>${size}</small></span>`, op_=s=>`<span class="d">${s}</span>`;
const W_=(l,size)=>sz(`<i class="w">W<sup>${l}</sup></i>`,size), B_=(s,size)=>sz(`<i class="w">${s}</i>`,size);
const Xs=sz('X','7 × 512'), Es=sz('E','7 × 512'), Qs=sz(Q,'7 × 64'), Ks=sz(K,'7 × 64'), KTs=sz(KT,'64 × 7'), Vs=sz(V,'7 × 64'), Ss=sz('S','7 × 7'), As=sz('A','7 × 7'), Zs=sz('Z','7 × 64'), Cs=sz('C','7 × 512'), Out=sz('new X','7 × 512');
const T_=x=>op_('×')+x, EQ=op_('='), PL=op_('+'), ROOT=`${op_('/')}${sz('√64','= 8')}`;
const makes=(from,l,out)=>from+T_(W_(l,'512 × 64'))+EQ+out;
const three=(q,kv)=>`<span class="three">${[[Q,q,'Q'],[K,kv,'K'],[V,kv,'V']].map(([a,b,l])=>`<span>${a} = ${b} <i class="w">W<sup>${l}</sup></i></span>`).join('')}</span><small class="op">each: 7 × 512 times 512 × 64 = 7 × 64</small>`;
const normed=['Addition, then normalisation',f=>`Norm( ${Xs}${PL}${sz(f,'7 × 512')} )`];
const FORMULA={
 emb:['Lookup, then every number × 22.6',`${Xs}${EQ}${sz('√512','22.6')}${T_(B_('T [ids]','7 columns'))}`],
 'emb.look':['Lookup: no calculation',`${sz('x','512')}${EQ}${B_('T [id]','1 column')}`],
 'emb.scale':['Every number × √512',`${sz('√512','22.6')}${T_(Xs)}`],
 pos:['Addition, number by number',`${Xs}${PL}${sz('P','7 × 512')}${EQ}${Out}`],
 'pos.wave':['A fixed formula, nothing is learned',BY['pos.wave'].f],
 'pos.add':['Addition, number by number',`${Xs}${PL}${sz('P','7 × 512')}${EQ}${Out}`],
 qkv:['3 matrix products, one for each',three('X','X')],
 'qkv.one':['Dot product: “it” with column 1 of W<sup>Q</sup>',BY['qkv.one'].f],
 'qkv.all':['Matrix product, for one word',`${sz('x','1 × 512')}${T_(W_('Q','512 × 64'))}${EQ}${sz('<i class="q">q</i>','1 × 64')}`],
 'qkv.k':['Matrix product',makes(Xs,'K',Ks)],
 'qkv.v':['Matrix product',makes(Xs,'V',Vs)],
 score:['Matrix product, then a division',`${Qs}${T_(KTs)}${ROOT}${EQ}${Ss}`],
 'score.mult':['Multiplication, number by number',BY['score.mult'].f],
 'score.add':['Addition. Both steps together: dot product',BY['score.add'].f],
 'score.scale':['Division',BY['score.scale'].f],
 'score.all':['Matrix product, then a division',`${Qs}${T_(KTs)}${ROOT}${EQ}${Ss}`],
 soft:['Softmax, for each row',`softmax( ${Ss} )${EQ}${As}`],
 'soft.exp':['e to the power of the score',BY['soft.exp'].f],
 'soft.share':['Division by the sum of the row',BY['soft.share'].f],
 sum:['Matrix product',`${As}${T_(Vs)}${EQ}${Zs}`],
 'sum.shrink':['Share × value, for each word',BY['sum.shrink'].f],
 'sum.add':['Addition, number by number',BY['sum.add'].f],
 heads:['Put side by side, then a matrix product',`${Cs}${T_(W_('O','512 × 512'))}${EQ}${sz('result','7 × 512')}`],
 'heads.cat':['Put side by side: no calculation',`${sz('Z<sub>1</sub>','7 × 64')} … ${sz('Z<sub>8</sub>','7 × 64')}${EQ}${Cs}`],
 'heads.mix':['Matrix product',`${Cs}${T_(W_('O','512 × 512'))}${EQ}${sz('result','7 × 512')}`],
 ffn:['2 matrix products, with ReLU between',`${Xs} → ${sz('H','7 × 2048')} → ${sz('result','7 × 512')}`],
 'ffn.up':['Matrix product, then an addition',`${Xs}${T_(B_('W₁','512 × 2048'))}${PL}${B_('b₁','2048')}${EQ}${sz('H','7 × 2048')}`],
 'ffn.relu':['ReLU: negative numbers become 0',`max( 0, ${sz('H','7 × 2048')} )`],
 'ffn.down':['Matrix product, then an addition',`${sz('H','7 × 2048')}${T_(B_('W₂','2048 × 512'))}${PL}${B_('b₂','512')}${EQ}${sz('result','7 × 512')}`],
 out:['No calculation here',`${Es}${EQ}the vectors after floor 6`],
 dpos:['Addition, number by number',`${Xs}${PL}${sz('P','7 × 512')}${EQ}${Out}`],
 demb:['Lookup, then every number × 22.6',`${Xs}${EQ}${sz('√512','22.6')}${T_(B_('T [ids]','7 columns'))}`],
 'mask.qkv':['3 matrix products, one for each',three('X','X')],
 'mask.score':['Matrix product, then a division',`${Qs}${T_(KTs)}${ROOT}${EQ}${Ss}`],
 'mask.hide':['Addition: 0 or −∞',`${sz('S','8 × 8')}${PL}${sz('mask','8 × 8')}`],
 'mask.soft':['Softmax, for each row',`softmax( ${Ss} )${EQ}${As}`],
 'mask.sum':['2 matrix products',`${As}${T_(Vs)}${EQ}${Zs}<br>${Cs}${T_(W_('O','512 × 512'))}${EQ}${sz('result','7 × 512')}`],
 'cross.qkv':['3 matrix products, one for each',three('X','E')],
 'cross.q':['Matrix product',makes(Xs,'Q',Qs)],
 'cross.k':['Matrix product',makes(Es,'K',Ks)],
 'cross.v':['Matrix product',makes(Es,'V',Vs)],
 'cross.score':['Matrix product, then a division',`${Qs}${T_(KTs)}${ROOT}${EQ}${Ss}`],
 'cross.soft':['Softmax, for each row',`softmax( ${Ss} )${EQ}${As}`],
 'cross.sum':['2 matrix products',`${As}${T_(Vs)}${EQ}${Zs}<br>${Cs}${T_(W_('O','512 × 512'))}${EQ}${sz('result','7 × 512')}`],
 dffn:['2 matrix products, with ReLU between',`${Xs} → ${sz('H','7 × 2048')} → ${sz('result','7 × 512')}`],
 lin:['Matrix product, then softmax',`softmax( ${sz('x','1 × 512')}${T_(B_('T','512 × 37,000'))} )`],
 'lin.mul':['Matrix product',`${sz('x','1 × 512')}${T_(B_('T','512 × 37,000'))}${EQ}${sz('scores','1 × 37,000')}`],
 'lin.soft':['Softmax',BY['lin.soft'].f],
 'pick.beam':['Multiplication of the probabilities',BY['pick.beam'].f]};
for(const[id,part]of[['an1','attention'],['an2','network'],['dn1','attention'],['dn2','attention'],['dn3','network']]){FORMULA[id]=[normed[0],normed[1](part)];
 FORMULA[id+'.add']=['Addition, number by number',`${Xs}${PL}${sz(part,'7 × 512')}`];FORMULA[id+'.norm']=['For each word alone',`${B_('γ','512')}${T_(fr('x − μ','σ'))}${PL}${B_('β','512')}`];
 FORMULA[id+'.mean']=['Subtraction',`${sz('x','512')} − ${sz('μ','1 number')}`];FORMULA[id+'.std']=['Division',fr('x − μ','σ')+' &nbsp;μ and σ: 1 number each'];FORMULA[id+'.gb']=['Multiplication, then an addition',`${B_('γ','512')}${T_(sz('x','512'))}${PL}${B_('β','512')}`]}
for(const id in FORMULA)if(BY[id])[BY[id].op,BY[id].f]=FORMULA[id];
/* The whole attention in one line. Its letters are only on the picture once you open the steps, so it stands behind "Why?". */
const LINE=(inner)=>`<div class="line"><small class="op">Everything in one line, for one head</small>${Zs}${EQ}softmax( ${inner} )${T_(Vs)}</div>`;
for(const id of['att','cross','mask']){BY[id].f='';BY[id].why+=LINE(id==='mask'?`${Ss}${PL}${sz('mask','7 × 7')}`:`${Qs}${T_(KTs)}${ROOT}`)}
