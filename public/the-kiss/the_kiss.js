/* ASCII "The Kiss": a character-grid canvas painted in 7 steps, then looped. */
const W=720,H=750,COLS=96,ROWS=75,CW=W/COLS,CH=H/ROWS,LOOP=25;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x*x*(3-2*x),sq=x=>x*x;
const hash=(a,b=0,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};
const X=u=>u/CW|0,Y=v=>v/CH|0,U=x=>(x+.5)*CW,V=y=>(y+.5)*CH;

let T=0,cells=[],blocks=0,rings=0;
const tint=(x,y,ch,c,k=1,g=0)=>{x|=0;y|=0;if(x<0||y<0||x>=COLS||y>=ROWS)return;cells[y*COLS+x]=[ch,c,k,g]};
const each=f=>{for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)f(x,y,U(x),V(y))};
const around=(u,v,r,f)=>{for(let y=Y(v-r);y<=Y(v+r);y++)for(let x=X(u-r);x<=X(u+r);x++){const d=Math.hypot(U(x)-u,V(y)-v);if(d<=r)f(x,y,d)}};

/* palette */
const LEAF=[215,165,45],SPARK=[255,240,190],GILT=[255,210,90],RIM=[255,235,160];
const GRASS=[[40,110,45],[55,135,55],[30,90,40],[70,150,60]];
const BLOOM=[[220,50,40],[70,110,230],[255,215,60],[190,90,220],[240,240,240]];
const CLOAK=[[255,200,70],[235,170,40],[210,140,30],[250,190,60]];
const BLOCK=[[6,5,3],[235,230,220],[150,150,160]];
const RING=[[90,55,25],[150,100,45],[210,160,60],[250,210,100]];
const RED=[[120,25,20],[200,50,40],[240,90,60],[255,200,150]];
const BLUE=[[30,50,130],[60,90,210],[120,150,240],[220,230,255]];
const PURPLE=[[90,40,120],[150,70,190],[200,120,230],[240,210,255]];
const SKIN=[[235,190,170],[220,165,145],[250,215,195]];

/* shapes */
const bell=(u,v)=>Math.min(u-200,460+v/6-u,v-15,600-v);
const ground=u=>520+14*Math.sin(u/45),cliff=v=>600-(v-520)*.05;
const dressAt=(u,v)=>u>370&&v>240&&bell(u,v)>=12;
const oval=(u,v,o)=>Math.hypot((u-o[0])/o[2],(v-o[1])/o[3]);

/* data */
const RECTS=Array.from({length:31},(_,n)=>{const r=hash(n,3);return{x:29+hash(n,4)*20|0,y:18+hash(n,5)*42|0,w:1+hash(n,1)*3|0,h:2+hash(n,2)*10|0,c:r<.45?0:r<.75?1:2}});
const DOTS=Array.from({length:51},(_,i)=>{const r=hash(i,9);return[380+hash(i,1)*160,250+hash(i,2)*340,8+hash(i,3)*16,r<.7?RING:r<.8?RED:r<.9?BLUE:PURPLE]});
const PARTS=[
  [[400,45,75,50],[[20,50,25],[30,90,40],[15,35,20]],'@o%'],
  [[470,85,35,55],[[200,90,40],[230,120,60],[70,100,200],[240,240,240]],'%*#&'],
  [[385,140,48,60],SKIN,'%&#='],
  [[395,195,26,40],SKIN,'%&#=']];
const FACE=[[365,150,')',[200,140,120]],[365,164,')',[200,140,120]],[395,128,'=',[160,110,90]],[360,205,')',[200,140,120]]];

/* the seven steps */
function gold(t){
  // gold leaf goes on flake by flake, in square patches
  each((x,y)=>{
    if(hash(x,y)>t/2.2)return;
    const p=hash(x/7|0,y/4|0),h=hash(y,x);
    const k=.75+.3*p+.12*Math.sin(T*1.6+h*40);
    tint(x,y,'.,:;\''[h*4|0],LEAF,k*.7);
  });
  for(let i=0;i<110&&t>1;i++){         // dust drifts and glints
    const x=(hash(i,3)*COLS+T*(.5+hash(i,5)))%COLS;
    const y=(hash(i,4)*ROWS-T*.6*hash(i,6)+ROWS*9)%ROWS;
    const s=Math.sin(T*2+i*1.9);
    if(s>.5)tint(x,y,s>.9?'*':'+',SPARK,1,1);
  }
}
function meadow(t){
  // a cliff of flowers grows up, and the grass sways in the wind
  each((x,y,u,v)=>{
    const top=1000-ease(clamp(t/2))*(1000-ground(u));
    if(v<top||u>cliff(v))return;
    const h=hash(x,y),w=Math.sin(T*1.8+u/60+v/90);
    if(h<.24)return tint(x,y,h<.06?'@':'*',
      BLOOM[(h*99|0)%5],.9+.2*w,h<.04);
    tint(x,y,w>.3?'/':w<-.3?'\\':'|',GRASS[h*4|0]);
  });
}
function aura(t){
  // a golden bell pours down around them; light runs across it
  const fill=ease(clamp(t/2.2))*900,run=(T*300)%2400-200;
  each((x,y,u,v)=>{
    const e=bell(u,v);
    if(e<0||v>fill+hash(x,y)*60)return;
    const s=Math.sin(u/17+2*Math.sin(v/41)+T*.8)
      *Math.sin(v/21+2*Math.sin(u/33)-T*.6);
    const shine=Math.exp(-sq((u+v-run)/110));
    const c=e<12?RIM:CLOAK[(s*2+2)&3];
    const ch=e<12?'|':s>.35?'@':s>-.2?'o':'~';
    tint(x,y,ch,c,1+.4*shine,shine>.85);
  });
}
function robe(t){
  // his robe: black, white and silver blocks, laid like tiles
  RECTS.forEach((o,n)=>{
    if(t<n*.03)return;
    blocks++;
    const k=o.c?.9+.18*Math.sin(T*2.4+n):1;  // pale ones shimmer
    for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++){
      const x=o.x+i,y=o.y+j;
      tint(x,y,'#=:'[o.c],BLOCK[o.c],k);
    }
  });
}
function dress(t){
  // her dress blooms: rings that keep flowing outward
  DOTS.forEach(([u,v,size,pal],n)=>{
    const r=size*ease(clamp((t-n*.035)/.7));
    if(r>0)rings++;
    around(u,v,r,(x,y,d)=>{
      if(!dressAt(U(x),V(y)))return;
      const ring=Math.floor(d/size*3-T*1.4)&3;
      if(d<size*.25)return tint(x,y,'@',pal[3],1.1,1);
      tint(x,y,ring&1?'o':'0',pal[ring],1,pal!==RING&&!ring);
    });
  });
}
function lovers(t){
  // then the two of them: her face, his curls, her copper hair
  PARTS.forEach(([o,pal,chs],n)=>{
    const p=ease(clamp((t-n*.18)/.9));
    each((x,y,u,v)=>{
      if(oval(u,v,o)>p)return;
      const h=hash(x,y),i=h*chs.length|0;
      tint(x,y,chs[i%chs.length],pal[i%pal.length],.92+.1*Math.sin(T*2+h*9));
    });
  });
  if(t>2)FACE.forEach(([u,v,ch,c])=>tint(X(u),Y(v),ch,c));
}
function vines(t){
  // golden strands slip from her feet down the cliff of flowers
  for(let i=0;i<7;i++){
    const u0=495+i*9,len=ease(clamp(t/1.8-i*.07))*(200-i*10);
    for(let v=540;v<540+len;v+=6){
      const f=(v-540)/200,u=u0-20*f+10*f*Math.sin(v/38+i+T*1.3);
      tint(X(u),Y(v),i%2?'(':')',GILT,1.1,v+12>540+len);
    }
  }
}

const STEPS=[[gold,0,112],[meadow,3.5,127],[aura,7,138],[robe,10,152],[dress,12.5,163],[lovers,15,175],[vines,18,187]];

/* ui */
const $=id=>document.getElementById(id);
const cv=$('stage'),ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
cv.width=W*dpr;cv.height=H*dpr;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const hl=s=>esc(s).replace(/(\/\/.*)|\b(function|const|let|for|if|return)\b|\b(\d*\.?\d+)\b/g,
  (m,c,k,n)=>c?`<i class=c>${c}</i>`:k?`<i class=k>${k}</i>`:`<i class=n>${n}</i>`);
const dotsEl=$('dots');dotsEl.innerHTML=STEPS.map(()=>'<i></i>').join('');
let shown=-1;
function showCode(s){
  shown=s;
  const [fn,,line]=STEPS[s];
  $('step').textContent=`${s+1}/7`;$('fn').textContent=fn.name+'()';
  [...dotsEl.children].forEach((d,i)=>d.className=i<s?'on':i===s?'cur':'');
  $('code').innerHTML=fn.toString().split('\n')
    .map((l,i)=>`<span class=ln>${line+i}</span>${hl(l)}`).join('\n');
}

function frame(ms){
  T=(ms/1000)%LOOP;
  cells=new Array(COLS*ROWS);blocks=rings=0;
  let s=0;
  STEPS.forEach(([fn,start],i)=>{if(T>=start){fn(T-start);s=i}});
  if(s!==shown)showCode(s);
  $('clock').textContent='t '+T.toFixed(2).padStart(5,'0')+'s';
  $('stats').textContent=`blocks ${String(blocks).padStart(2,'0')}/31  rings ${String(rings).padStart(2,'0')}/51  strokes 7560`;

  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#0b0907';ctx.fillRect(0,0,W,H);
  ctx.font=`${(CW*1.6).toFixed(1)}px "JetBrains Mono",monospace`;
  ctx.textAlign='center';ctx.textBaseline='middle';
  let glow=false;
  for(let i=0;i<cells.length;i++){
    const c=cells[i];if(!c)continue;
    const [ch,col,k,g]=c;
    if(g!==glow){ctx.shadowBlur=g?9:0;glow=!!g}
    const r=Math.min(255,col[0]*k)|0,gr=Math.min(255,col[1]*k)|0,b=Math.min(255,col[2]*k)|0;
    ctx.fillStyle=`rgb(${r},${gr},${b})`;
    if(g)ctx.shadowColor=ctx.fillStyle;
    ctx.fillText(ch,((i%COLS)+.5)*CW,((i/COLS|0)+.5)*CH);
  }
  requestAnimationFrame(frame);
}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(frame));
