/* Where everything is. y goes up. A part is a slab that grows when it opens, and everything above it moves up.
   The two towers stand side by side, as in the paper. Each one uses its own coordinates, moved to the right by dx. */
const COL=i=>(i-3)*100, LEFT=-480, GAP=30, TEXT=-72;
const floorIds=k=>[1,2,3,4,5,6].map(n=>k+n);
const ENC={id:'enc',dx:0,wide:850,n:7,me:IT,words:EN,ids:IDS,hue:HUE,start:MEAN[0],mean:MEAN,pick:[4,17,57,27,33,63,49],
 emb:'emb',pos:'pos',floors:floorIds('f'),top:'out',slabs:['tok','emb','pos',...floorIds('f'),'out'],
 rooms:[['att','Attention'],['an1','add'],['ffn','ffn'],['an2','add']]};
const DEC={id:'dec',dx:1050,wide:950,n:7,me:BILA,words:SR,ids:SR_IDS,hue:SAME.map(colour),start:SAME,mean:DMEAN,pick:[1,21,36,52,11,36,44],
 emb:'demb',pos:'dpos',floors:floorIds('d'),top:'lin',slabs:['dtok','demb','dpos',...floorIds('d'),'lin','pick'],
 rooms:[['mask','Masked|attention'],['dn1','add'],['cross','Attention|to the|encoder'],['dn2','add'],['dffn','ffn'],['dn3','add']]};
/* The tower that is being drawn. */
let T=ENC;
const inside=(tower,f)=>{const old=T;T=tower;try{return f()}finally{T=old}};

let vw=1, vh=1, box={w:1,h:1,cx:0,cy:0,bottom:1}, cam={x:0,y:0,k:1};
const X=x=>(x+T.dx-cam.x)*cam.k+box.cx, Y=y=>box.cy-(y-cam.y)*cam.k;
/* O[id] is how open a part is, from 0 to 1. */
const O={};
const o=id=>O[id]||0;
const SHUT={tok:92,emb:92,pos:92,f1:92,f2:66,f3:66,f4:66,f5:66,f6:66,out:84,dtok:92,demb:92,dpos:92,d1:92,d2:72,d3:72,d4:72,d5:72,d6:72,lin:176,pick:92};
const WIDEOPEN={tok:400,emb:540,pos:480,demb:540,dpos:480,lin:660,pick:760};
const HATT=1530, HCROSS=300;
/* How high each part inside floor 1 is: closed and open. */
const ROOM_H={att:[230,HATT],an1:[130,170],ffn:[210,740],an2:[130,170],mask:[230,HATT],dn1:[130,170],cross:[HCROSS,HATT],dn2:[130,170],dffn:[210,740],dn3:[130,170]};
let R={};
function place(){R={};for(const W of[ENC,DEC]){let y=0;for(const id of W.slabs){let h=mix(SHUT[id],WIDEOPEN[id]||SHUT[id],smooth(o(id)));
   if(id===W.floors[0]){const rooms=W.rooms.map(([r])=>[r,mix(...ROOM_H[r],o(r))]),full=rooms.reduce((s,r)=>s+r[1]+24,28);h=mix(SHUT[id],full,o(id));const s=h/full;let b=y+26*s;for(const[r,rh]of rooms){R[r]={b,h:rh*s,s};b+=(rh+24)*s}}
   R[id]={b:y,h};y+=h+GAP}R[W.id]={b:0,h:y-GAP}}}
const part=(id,f)=>R[id].b+R[id].h*f, mid=id=>part(id,.5), roof=()=>R[T.id].h;
/* The resting place of the tiles below a part. */
const rest=id=>id==='tok'||id==='dtok'?TEXT:R[id].b-GAP/2;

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
 near:(x,y,w,h)=>shot([x-w/2,x+w/2,y-h/2,y+h/2])};
