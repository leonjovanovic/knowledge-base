/* Names, sizes, and In and Out. They stand in one column at the left of a block, and no data is drawn there. */
/* Which rows of a step carry the signs. The note uses the same two.
   @name is a closed block that shows its sign under its name, but only while the part of the step is closed. #name always shows it.
   @words = the sentence at the foot, @E = the lines that leave the encoder, @lines = where they enter a floor, @roof = above the tower. */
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
const signs=()=>SIGNS[now().id]||{}, signOf=row=>{const v=signs()[row];return Array.isArray(v)?v[0]:v};
/* The sign of a closed block or a place outside the blocks: its kind and its text. */
const placeSign=id=>signs()['#'+id]||(o(now().id)<.5?signs()['@'+id]:null);
/* A sign that changes fades softly, also between two steps. */
const EASE=new Map();
function ease(key,to){let v=EASE.get(key)??to;if(v!==to){v=still||Math.abs(v-to)<.02?to:mix(v,to,.16);if(v!==to)paint()}EASE.set(key,v);return v}

const inRooms=()=>o(T.floors[0])>.5;
const columnWide=()=>(COL(0)-22-LEFT)*cam.k, columnStart=(room=inRooms())=>X(LEFT)+clamp(20*cam.k,5,16)+(room?14*cam.k:0);
const measure=(s,f,w=S.w)=>{c.font=`${w} ${f}px "${S.font}"`;return c.measureText(s).width};
function pill(kind,x,y,a=1,h=20){h*=TS;withA(a,()=>{rect(x,y-h/2,36*TS,h,{f:kind==='In'?P.plate:P.go,s:P.go,lw:1.8,r:h/2});text(kind,x+18*TS,y,SMALL,{col:kind==='In'?P.go:P.plate})})}
/* A sign with its text in one line, for everything that has no row of its own. */
function tag(kind,label,x,y,a=1,back,h=20){withA(a,()=>{if(back)rect(x-3,y-h*TS/2-1,50*TS+measure(label,SMALL,S.soft),h*TS+2,{f:back,r:h/2+1});pill(kind,x,y,1,h);text(label,x+43*TS,y,SMALL,{al:'left',w:S.soft,col:P.ink})})}
/* One row: its sign, its name, and below it the letter of the formula with its size. dy moves it on the screen, and until is where the drawing starts.
   A text never runs into the drawing: when there is not enough room, it gets a bit smaller.
   In a small window there is no place for a sign and a name side by side. Then the sign takes the place of the name. */
const fitted=(s,f,w,room)=>f*clamp(room/measure(s,f,w),.72,1);
function rowLabel(name,size,y,a=1,{key=name,dy=0,until=X(COL(0)-27),grid}={}){if(a<=.02)return;const x=columnStart(),py=Y(y)+dy,both=columnWide()>=132*TS,at=both?x+45*TS:x,room=until-at-3,shown={In:0,Out:0};if(py<-30||py>vh+30)return;
  withA(a,()=>{for(const kind in shown){shown[kind]=ease(key+kind,+(signOf(key)===kind));/* In the middle of the row, like its things. */pill(kind,x,both?py:py-9*TS,shown[kind])}
   const sign1=grid?0:Math.max(shown.In,shown.Out),plainName=name.replace('^',''),below=both||sign1<.5||/^\w  /.test(size)?size:`${name} ${size}`;
   if(grid&&both)miniGrid(x,py,grid);
   withA(both?1:1-sign1,()=>raised(name,at,py-9*TS,fitted(plainName,MID,S.w,room),{al:'left'}));if(both||measure(below,SMALL,S.soft)*.72<=room)text(below,at,py+(both||sign1<.5?9:11)*TS,fitted(below,SMALL,S.soft,room),{al:'left',col:P.mute,w:S.soft})})}
/* Weights that every word meets: a small grey grid instead of the sign, as in the note. */
function miniGrid(x,y,{rows=5,cols=6,seed=1,h=26}){const W=36*TS,r=rng(seed);h*=TS;rect(x-1.5,y-h/2-1.5,W+3,h+3,{f:P.plate,s:P.mute,lw:1.5,r:3});for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){c.fillStyle=css(toward(rgb(P.plate),rgb(P.ink),.06+.42*r()));c.fillRect(x+j*W/cols+.4,y-h/2+i*h/rows+.4,W/cols-.8,h/rows-.8)}}
/* Words side by side. They only get smaller when the places are too narrow. */
const wordSize=place=>clamp(place*cam.k/4.1,7,SMALL);
/* A soft band connects the label with its things. Only the rows that go in and out have one.
   It goes from y0 to y1, and up and down are the room for texts above and below, on the screen. So everything of the row lies inside. */
function band(key,y0,y1,a=1,{up=0,down=0}={}){const k=cam.k,pad=8+(inRooms()?16*k:0),top=Y(y1)-up*TS;withA(a*ease(key+'Band',+!!signOf(key)),()=>rect(X(LEFT)+pad,top,T.wide*k-2*pad,Y(y0)+down*TS-top,{f:P.tint,r:10}))}
const rowBand=(key,y,h,a,o)=>band(key,y-h/2,y+h/2,a,o);

/* The name of a block. It takes two lines only when one doesn't fit. top = it hangs below y and doesn't stand around it, end = where the drawing starts. */
const nameSize=k0=>{const k=k0/TS;return k<.36?SMALL:k<.42?mix(SMALL,MID,(k-.36)/.06):k<.5?MID:k<.6?mix(MID,BIG,(k-.5)/.1):BIG};
function gutter(name,y,a=1,{top=false,dy=0,end=COL(top?6:0)-(cam.k<.36*TS?44:26)}={}){const f=nameSize(cam.k),x=columnStart(),one=name.replace('-|','-').replaceAll('|',' ');
  const lines=measure(one,f)<=X(end)-x?[one]:name.split('|');/* The lines from the encoder pass under the name of a floor. */if(T===DEC&&name.startsWith('Floor'))rect(x-4,Y(y)+dy-f*.62,measure(one,f)+9,f*1.24,{f:P.plate,r:4});lines.forEach((l,n)=>text(l,x,Y(y)+dy+(top?f*1.4+n*f*1.16:(n-(lines.length-1)/2)*f*1.16),f,{al:'left',a,halo:cam.k<.42*TS?P.plate:null}))}
/* A closed block: its name, and below it what goes in or comes out. */
function blockLabel(id,name,y,a=1){const d=clamp(R[id].h*cam.k*.24,8*TS,11*TS),s=isFar()?null:placeSign(id),v=ease(id+'Place',+!!s),last=s||blockLabel[id];if(s)blockLabel[id]=s;gutter(name,y,a,{dy:-d*v});if(v>.02&&last)tag(last[0],/* Next to the first vector there is sometimes no room for the letter. */measure(last[1],SMALL,S.soft)>X(COL(0)-24)-columnStart()-41*TS?last[1].replace(/^\w  ?/,''):last[1],columnStart(),Y(y)+d,a*v,T===DEC&&T.floors.includes(id)?P.plate:null,R[id].h*cam.k<42*TS?16:20)}
/* Signs outside the blocks. */
function outerTags(){const k=cam.k,s=signs(),far=isFar(),show=(key,f)=>{const v=ease(key+'Tag',+!!s[key]),last=s[key]||outerTags[key];if(s[key])outerTags[key]=s[key];if(v>.02&&last)f(last,v)};
  show('@E',([kind,label],a)=>far&&inside(ENC,()=>tag(kind,label,X(LEFT),Y(R.out.b+R.out.h+108)-17,a)));
  show('@roof',([kind,label],a)=>far&&inside(DEC,()=>tag(kind,label,X(LEFT),Y(roof())-19,a)));
  show('@lines',([kind,label],a)=>inside(DEC,()=>{if(k<.6*TS){const x=X(LEFT)-118*TS;if(x>box.left)tag(kind,label,x,Y(lane('d1',6))+20,a)}else tag(kind,label,columnStart(false),Y(R.d1.b)-16,a*(1-smooth(o('d1'))))}))}
