/* Which rows of a step carry In and Out (shared/labels.js explains how). The note uses the same two.
   Outside the blocks: @words = the sentence at the foot, @E = the lines that leave the encoder, @lines = where they enter a floor, @roof = above the tower. */
const X7='X  7 × 512', E7='E  7 × 512';
const SIGNS={
 enc:{'@words':['In','text'],'@E':['Out',E7]},
 tok:{'@words':['In','text'],'@tok':['Out','7 ids']},'tok.char':{Text:'In',Letters:'Out'},'tok.join':{Letters:'In',Tokens:'Out'},'tok.id':{Tokens:'In',Ids:'Out'},
 emb:{Ids:'In',Vectors:'Out','@tok':['In','7 ids'],'@emb':['Out',X7]},'emb.look':{Ids:'In',Columns:'Out'},'emb.scale':{Columns:'In',Vectors:'Out'},
 pos:{Meaning:'In','X + P':'Out','@emb':['In',X7],'@pos':['Out',X7]},'pos.wave':{Places:'In',Position:'Out'},'pos.add':{Meaning:'In',Position:'In','X + P':'Out'},
 floors:{'#pos':['In',X7],'#f6':['Out',E7]},f1:{'#pos':['In',X7],'#f1':['Out',X7]},more:{'#f1':['In',X7],'#f6':['Out',E7]},out:{'#out':['In',E7],'@E':['Out',E7]},
 att:{Words:'In',Result:'Out'},qkv:{Words:'In',Query:'Out',Key:'Out',Value:'Out'},'qkv.one':{x:'In',Query:'Out'},'qkv.all':{x:'In',Query:'Out'},'qkv.k':{Words:'In',Key:'Out'},'qkv.v':{Words:'In',Value:'Out'},
 score:{Query:'In',Key:'In',Score:'Out'},'score.mult':{Query:'In',Key:'In',products:'Out'},'score.add':{products:'In',sum:'Out'},'score.scale':{sum:'In',Score:'Out'},'score.all':{Query:'In',Key:'In',All:'Out'},
 soft:{Score:'In',Share:'Out'},'soft.exp':{Score:'In',Power:'Out'},'soft.share':{Power:'In',Share:'Out'},
 sum:{Share:'In',Value:'In',Head:'Out'},'sum.shrink':{Share:'In',Value:'In',Smaller:'Out'},'sum.add':{Smaller:'In',Head:'Out'},
 heads:{Head:'In',Result:'Out'},'heads.cat':{Head:'In',Heads:'Out'},'heads.mix':{Heads:'In',Result:'Out'},
 ffn:{'#an1':['In',X7],Back:'Out'},'ffn.up':{'#an1':['In',X7],Detectors:'Out'},'ffn.relu':{Detectors:'Out'},'ffn.down':{Detectors:'In',Back:'Out'},
 dec:{'@words':['In','7 tokens'],'@E':['In',E7],'@roof':['Out','1 token']},
 dtok:{Text:'In',Ids:'Out','@words':['In','text'],'@dtok':['Out','7 ids']},
 demb:{Ids:'In',Vectors:'Out','@dtok':['In','7 ids'],'@demb':['Out',X7]},dpos:{Meaning:'In','X + P':'Out','@demb':['In',X7],'@dpos':['Out',X7]},
 dfloors:{'#dpos':['In',X7],'@lines':['In',E7],'#d6':['Out',X7]},d1:{'#dpos':['In',X7],'@lines':['In',E7],'#d1':['Out',X7]},dmore:{'#d1':['In',X7],'@lines':['In',E7],'#d6':['Out',X7]},
 mask:{Words:'In',Result:'Out'},'mask.qkv':{Words:'In',Query:'Out',Key:'Out',Value:'Out'},'mask.score':{Query:'In',Key:'In',Score:'Out'},'mask.hide':{Score:'In',All:'Out'},'mask.soft':{Score:'In',Share:'Out'},'mask.sum':{Share:'In',Value:'In',Result:'Out'},
 cross:{Words:'In',Encoder:'In',Result:'Out'},'cross.qkv':{Words:'In',Encoder:'In',Query:'Out',Key:'Out',Value:'Out'},'cross.q':{Words:'In',Query:'Out'},'cross.k':{Encoder:'In',Key:'Out'},'cross.v':{Encoder:'In',Value:'Out'},
 'cross.score':{Query:'In',Key:'In',Score:'Out'},'cross.soft':{Score:'In',Share:'Out'},'cross.sum':{Share:'In',Value:'In',Result:'Out'},
 dffn:{'#dn2':['In',X7],Back:'Out'},
 lin:{Last:'In',Shares:'Out','@d6':['In','x  1 × 512'],'@lin':['Out','37,000']},'lin.mul':{Last:'In',Scores:'Out'},'lin.soft':{Scores:'In',Shares:'Out'},
 pick:{'#lin':['In','37,000'],'@pick':['Out','1 token']},'pick.best':{'#lin':['In','37,000'],'#pick':['Out','1 token']},'pick.beam':{'So far':'In',Longer:'Out'},
 loop:{'@words':['In','8 tokens'],'#pick':['Out','1 token']}};
for(const[id,part]of[['an1','an1'],['dn1','dn1'],['dn2','dn2']])SIGNS[id]={Words:'In',Result:'In',['#'+part]:['Out',X7]};
for(const[id,old]of[['an2','an1'],['dn3','dn2']])SIGNS[id]={['#'+old]:['In',X7],Back:'In',['#'+id]:['Out',X7]};
for(const id of['an1','an2']){SIGNS[id+'.add']={...SIGNS[id],Sum:'Out'};delete SIGNS[id+'.add']['#'+id];SIGNS[id+'.norm']={Sum:'In',Normal:'Out'};SIGNS[id+'.mean']={Sum:'In',Numbers:'Out'};SIGNS[id+'.std']={Numbers:'Out'};SIGNS[id+'.gb']={Numbers:'In',Normal:'Out'}}

/* The signs outside the blocks. They stand above the line from the note, and a sign that leaves keeps its text until it is gone. */
const LAST_OUTSIDE={};
function outerTags(){const k=cam.k,s=signs(),far=isFar(),show=(key,f)=>{const v=ease(key+'Tag',+!!s[key]);if(s[key])LAST_OUTSIDE[key]=s[key];if(v>.02&&LAST_OUTSIDE[key])f(LAST_OUTSIDE[key],v)};
  show('@E',([kind,label],a)=>far&&inArea(ENC,()=>tag(kind,label,X(LEFT),Y(R.out.b+R.out.h+108)-17,a)));
  show('@roof',([kind,label],a)=>far&&inArea(DEC,()=>tag(kind,label,X(LEFT),Y(roof())-19,a)));
  show('@lines',([kind,label],a)=>inArea(DEC,()=>{if(k<.6*TS){const x=X(LEFT)-118*TS;if(x>box.left)tag(kind,label,x,Y(lane('d1',6))+20,a)}else tag(kind,label,columnStart(false),Y(R.d1.b)-16,a*(1-smooth(o('d1'))))}))}
