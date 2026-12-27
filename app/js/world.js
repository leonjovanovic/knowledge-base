/* Where everything is. y goes up. From LEFT to the first word there is only the column with the names. A part is a slab that grows when it opens, and everything above it moves up.
   The two towers stand side by side, as in the paper. Each one uses its own coordinates, moved to the right by dx. */
const COL=i=>(i-3)*100, LEFT=-580, GAP=30, TEXT=-72;
const floorIds=k=>[1,2,3,4,5,6].map(n=>k+n);
const ENC={id:'enc',dx:0,wide:950,n:7,me:IT,words:EN,ids:IDS,hue:HUE,start:MEAN[0],mean:MEAN,pick:[4,17,57,27,33,63,49],
 emb:'emb',pos:'pos',floors:floorIds('f'),top:'out',slabs:['tok','emb','pos',...floorIds('f'),'out'],
 rooms:[['att','Attention'],['an1','add'],['ffn','ffn'],['an2','add']]};
const DEC={id:'dec',dx:1150,wide:1050,n:7,me:BILA,words:SR,ids:SR_IDS,hue:SAME.map(colour),start:SAME,mean:DMEAN,pick:[1,21,36,52,11,36,44],
 emb:'demb',pos:'dpos',floors:floorIds('d'),top:'lin',slabs:['dtok','demb','dpos',...floorIds('d'),'lin','pick'],
 rooms:[['mask','Masked|attention'],['dn1','add'],['cross','Attention to|the encoder'],['dn2','add'],['dffn','ffn'],['dn3','add']]};
/* The tower that is being drawn. */
let T=ENC;
const inside=(tower,f)=>{const old=T;T=tower;try{return f()}finally{T=old}};

let vw=1, vh=1, box={w:1,h:1,cx:0,cy:0,bottom:1}, cam={x:0,y:0,k:1};
const X=x=>(x+T.dx-cam.x)*cam.k+box.cx, Y=y=>box.cy-(y-cam.y)*cam.k;
/* The size of the texts follows the window, just like the picture does, so what fits in one window fits in all of them. It doesn't follow the zoom.
   There are only three sizes: a block, a row, and the size of a row. TS = how much bigger or smaller than normal. */
let TS=1, BIG=18, MID=14, SMALL=12;
function textSizes(){TS=clamp(Math.min(box.w/752,vh/644),.84,1.2);if(!box.wide)TS=1;BIG=18*TS;MID=14*TS;SMALL=12*TS}
/* Is the camera so far away that a whole tower or both are on the screen? Then there is no room for signs inside the blocks. */
const isFar=()=>cam.k<(box.wide?.372*TS:.4);
/* O[id] is how open a part is, from 0 to 1. */
const O={};
const o=id=>O[id]||0;
const SHUT={tok:92,emb:92,pos:92,f1:92,f2:66,f3:66,f4:66,f5:66,f6:66,out:84,dtok:92,demb:92,dpos:92,d1:132,d2:82,d3:82,d4:82,d5:82,d6:82,lin:176,pick:92};
const WIDEOPEN={tok:436,emb:614,pos:624,dtok:400,demb:614,dpos:624,lin:790,pick:760};
/* An open attention room. Every result has its own row, so nothing is ever replaced. The rows are in ROW. */
const HATT=2030, HCROSS=400;
/* The attention to the encoder has one row more than the others, the vectors of the encoder. So everything above moves up. */
const LIFT={att:0,mask:0,cross:130}, openHeight=id=>HATT+LIFT[id];
/* How high each part inside floor 1 is: closed and open. */
const NORM_H=[130,610], FFN_H=[230,810];
const ROOM_H={att:[310,HATT],an1:NORM_H,ffn:FFN_H,an2:NORM_H,mask:[310,HATT],dn1:NORM_H,cross:[HCROSS,HATT+130],dn2:NORM_H,dffn:FFN_H,dn3:NORM_H};
let R={};
function place(){R={};for(const W of[ENC,DEC]){let y=0;for(const id of W.slabs){let h=mix(SHUT[id],WIDEOPEN[id]||SHUT[id],smooth(o(id)));
   if(id===W.floors[0]){const rooms=W.rooms.map(([r])=>[r,mix(...ROOM_H[r],o(r))]),full=rooms.reduce((s,r)=>s+r[1]+24,28);h=mix(SHUT[id],full,o(id));const s=h/full;let b=y+26*s;for(const[r,rh]of rooms){R[r]={b,h:rh*s,s};b+=(rh+24)*s}}
   R[id]={b:y,h};y+=h+GAP}R[W.id]={b:0,h:y-GAP}}}
const part=(id,f)=>R[id].b+R[id].h*f, mid=id=>part(id,.5), roof=()=>R[T.id].h;
/* Where the result of a part waits until the next part takes it: always inside the part, never between two. */
const seat=id=>{const op=smooth(o(id)),F=T.floors[0];if(id==='tok')return tokRow('Ids');if(id==='dtok')return shiftRow('Ids');if(id===T.emb)return embRow('Vectors');if(id===T.pos)return posRow('X + P');if(id===F)return mix(mid(F),normOut(T.rooms.at(-1)[0]),smooth(o(F)));return mid(id)};
/* A closed part is not as high as a tile, so the tile gets smaller there. */
const seatSize=id=>mix(Math.min(1,(SHUT[id]-8)/84),1,smooth(o(id)));
const before=id=>T.slabs[T.slabs.indexOf(id)-1], enters=id=>seat(before(id));

const shot=([x0,x1,y0,y1])=>({x:(x0+x1)/2+T.dx,y:(y0+y1)/2,k:Math.min(box.w/(x1-x0),box.h/(y1-y0))});
const across=()=>[LEFT-14,LEFT+T.wide+26];
/* Zooms around one fixed point, so it reads as going straight into the picture. */
function between(a,b,t){const k=a.k*(b.k/a.k)**t,r=Math.abs(b.k/a.k-1)<.002?t:(1-a.k/k)/(1-a.k/b.k);return{x:mix(a.x,b.x,r),y:mix(a.y,b.y,r),k}}
const VIEW={
 both:()=>inside(ENC,()=>shot([LEFT-14,DEC.dx+LEFT+DEC.wide+26,-122,Math.max(R.enc.h,R.dec.h)+190])),
 tower:()=>shot([...across(),-112,roof()+50]),
 zone:id=>shot([...across(),R[id].b-58,R[id].b+R[id].h+44]),
 floors:()=>{const a=R[T.pos],b=R[T.floors[5]];return shot([...across(),a.b+a.h-20,b.b+b.h+40])},
 band:(y0,y1)=>shot([...across(),y0,y1]),
 /* Stands on the ground: y0 is at the bottom of the screen. */
 foot:(y0,y1)=>{const[a,b]=across(),k=Math.min(box.w/(b-a),(box.bottom-14)/(y1-y0));return{x:(a+b)/2+T.dx,y:y0+(box.bottom-4-box.cy)/k,k}},
 /* Uses the full height, for rooms that show their own words. */
 full:(y0,y1)=>{const[a,b]=across(),k=Math.min(box.w/(b-a),box.bottom/(y1-y0));return{x:(a+b)/2+T.dx,y:(y0+y1)/2+(box.bottom/2-box.cy)/k,k}},
 };
