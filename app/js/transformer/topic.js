/* Hands the Transformer over to the shared part. What each entry means is explained in shared/lesson.js. */

/* The closed block where the data of a step is. While the vectors climb through the floors, it is the floor they are in. */
function blockOf(n,st){if(n.depth===1)return null;if(st.climb)return area.floors[Math.min(5,Math.floor(mix(...st.climb)))];
  const F=area.floors[0],ids=chain(n).map(x=>x.id);if(ids.includes(F)||BY[ids[2]].flat)return F;return ids[2]==='loop'?'pick':ids[2]}

/* The step of the block at this place. Floors 2 to 6 share one step. */
function stepAt(x,y){for(const[i,W]of[ENC,DEC].entries()){const own=x-W.dx;if(!SIGHT[i]||own<LEFT||own>LEFT+W.wide)continue;const F=W.floors[0],isIn=id=>y>=R[id].b&&y<=R[id].b+R[id].h,
  id=o(F)>.9&&W.rooms.map(([r])=>r).find(isIn)||W.slabs.find(isIn);if(id)return BY[id]||BY[W===ENC?'more':'dmore']}}

startLesson({
 about:ABOUT,letters:LETTERS,signs:SIGNS,questions:QUESTIONS,answers:ASK,drawings:DRAWINGS,
 place,draw:drawTransformer,drawOver:()=>{if(away<.3)outerTags()},leave,
 areaOf:towerOf,overviewDepth:2,showsWhole:bothTowers,whole:VIEW.both,
 camera:(n,t,isOverview)=>isOverview&&!bothTowers(n)&&n.id!=='loop'?VIEW.tower():n.cam(t),
 blockOf,stepAt});
