/* Where everything is. y goes up. From LEFT to the first word there is only the column with the names. A part is a slab that grows when it opens, and everything above it moves up.
   The two towers stand side by side, as in the paper. Each one is an area with its own coordinates (screen.js), moved to the right by dx. */
const COL=i=>(i-3)*100, LEFT=-580, GAP=30, TEXT=-72;
const floorIds=k=>[1,2,3,4,5,6].map(n=>k+n);
const ENC={id:'enc',dx:0,left:LEFT,wide:950,first:COL(0),last:COL(6),nest:'f1',n:7,me:IT,words:EN,ids:IDS,hue:HUE,start:MEAN[0],mean:MEAN,pick:[4,17,57,27,33,63,49],
 emb:'emb',pos:'pos',floors:floorIds('f'),top:'out',slabs:['tok','emb','pos',...floorIds('f'),'out'],
 rooms:[['att','Attention'],['an1','add'],['ffn','ffn'],['an2','add']]};
const DEC={id:'dec',dx:1150,left:LEFT,wide:1050,first:COL(0),last:COL(6),nest:'d1',free:true,n:7,me:BILA,words:SR,ids:SR_IDS,hue:SAME.map(colour),start:SAME,mean:DMEAN,pick:[1,21,36,52,11,36,44],
 emb:'demb',pos:'dpos',floors:floorIds('d'),top:'lin',slabs:['dtok','demb','dpos',...floorIds('d'),'lin','pick'],
 rooms:[['mask','Masked|attention'],['dn1','add'],['cross','Attention to|the encoder'],['dn2','add'],['dffn','ffn'],['dn3','add']]};
area=ENC;

/* How high each block is, closed and open. */
const SHUT={tok:92,emb:92,pos:92,f1:92,f2:66,f3:66,f4:66,f5:66,f6:66,out:84,dtok:92,demb:92,dpos:92,d1:132,d2:82,d3:82,d4:82,d5:82,d6:82,lin:176,pick:92};
const WIDEOPEN={tok:436,emb:614,pos:624,dtok:400,demb:614,dpos:624,lin:790,pick:760};
/* An open attention room. Every result has its own row, so nothing is ever replaced. The rows are in ROW. */
const HATT=2030, HCROSS=400;
/* The attention to the encoder has one row more than the others, the vectors of the encoder. So everything above moves up. */
const LIFT={att:0,mask:0,cross:130}, openHeight=id=>HATT+LIFT[id];
/* How high each part inside floor 1 is: closed and open. */
const NORM_H=[130,610], FFN_H=[230,810];
const ROOM_H={att:[310,HATT],an1:NORM_H,ffn:FFN_H,an2:NORM_H,mask:[310,HATT],dn1:NORM_H,cross:[HCROSS,HATT+130],dn2:NORM_H,dffn:FFN_H,dn3:NORM_H};
function place(){R={};for(const W of[ENC,DEC]){let y=0;for(const id of W.slabs){let h=mix(SHUT[id],WIDEOPEN[id]||SHUT[id],smooth(o(id)));
   if(id===W.floors[0]){const rooms=W.rooms.map(([r])=>[r,mix(...ROOM_H[r],o(r))]),full=rooms.reduce((s,r)=>s+r[1]+24,28);h=mix(SHUT[id],full,o(id));const s=h/full;let b=y+26*s;for(const[r,rh]of rooms){R[r]={b,h:rh*s,s};b+=(rh+24)*s}}
   R[id]={b:y,h};y+=h+GAP}R[W.id]={b:0,h:y-GAP}}}
const roof=()=>R[area.id].h;
/* Where the result of a part waits until the next part takes it: always inside the part, never between two. */
const seat=id=>{const op=smooth(o(id)),F=area.floors[0];if(id==='tok')return tokRow('Ids');if(id==='dtok')return shiftRow('Ids');if(id===area.emb)return embRow('Vectors');if(id===area.pos)return posRow('X + P');if(id===F)return mix(mid(F),normOut(area.rooms.at(-1)[0]),smooth(o(F)));return mid(id)};
/* A closed part is not as high as a tile, so the tile gets smaller there. */
const seatSize=id=>mix(Math.min(1,(SHUT[id]-8)/84),1,smooth(o(id)));
const before=id=>area.slabs[area.slabs.indexOf(id)-1], enters=id=>seat(before(id));

/* The cameras that only this topic needs. The others are in screen.js. */
Object.assign(VIEW,{
 both:()=>inArea(ENC,()=>shot([LEFT-14,DEC.dx+LEFT+DEC.wide+26,-122,Math.max(R.enc.h,R.dec.h)+190])),
 tower:()=>shot([...across(),-112,roof()+50]),
 floors:()=>{const a=R[area.pos],b=R[area.floors[5]];return shot([...across(),a.b+a.h-20,b.b+b.h+40])}});
