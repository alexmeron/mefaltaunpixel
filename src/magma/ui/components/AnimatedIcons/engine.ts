/**
 * Animated Icons: geometry, springs and timings, ported as-is from animated-icons-v2-reference.html.
 * Framework-free: it draws into an <svg> and the caller drives it with update() once per frame.
 */
export type IconId =
  | 'heart' | 'bookmark' | 'calendar' | 'bell' | 'download' | 'trash' | 'lock' | 'eye' | 'send'
  | 'copy' | 'refresh' | 'theme' | 'search' | 'sound' | 'star' | 'wifi' | 'menu' | 'link'
/** [id, toggles, initial state] */
type IconConfig = readonly [IconId, boolean, (0 | 1)?]
export const ICONS: readonly IconConfig[] = [
  ['heart', true], ['bookmark', true], ['calendar', true], ['bell', true], ['download', true], ['trash', false],
  ['lock', true], ['eye', true], ['send', false], ['copy', false], ['refresh', false], ['theme', true],
  ['search', false], ['sound', true, 1], ['star', true], ['wifi', true, 1], ['menu', true], ['link', true],
]
export interface Physics { elasticity: number; viscosity: number; amplitude: number }
interface Spring { p: number; v: number }
export interface Drop { x: number; y: number; angle: number; size: number; distance: number; delay: number; duration: number; rotation: number; spin: number; kind: number }
export interface IconState extends Spring {
  id: IconId; toggle: boolean; initial: number; target: number; t: number; hit: boolean; running: boolean
  svg: SVGSVGElement; drops: Drop[]; physics: Physics; uid: number
  cells?: Spring[]; waves?: Spring[]; level?: Spring; slush?: Spring
}
export const defaults: Physics = {elasticity:60,viscosity:45,amplitude:65};
/** Standard motion: springs at or past critical damping and no particles, so nothing overshoots. */
export const standardPhysics: Physics = {elasticity:0,viscosity:100,amplitude:0};
export const clamp=(v: number,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a: number,b: number,p: number)=>a+(b-a)*p;
export const ease=(p: number)=>{p=clamp(p);return p*p*(3-2*p)};
export const f=(n: number)=>Number(n.toFixed(3));
const path=(d: string,e='')=>`<path d="${d}" ${e}/>`;
const line=(x: N,y: N,x2: N,y2: N,e='')=>path(`M${x} ${y}L${x2} ${y2}`,e);
const circle=(x: N,y: N,r: number,e='')=>`<circle cx="${x}" cy="${y}" r="${Math.max(0,r)}" ${e}/>`;
const rect=(x: N,y: N,w: number,h: number,r: N,e='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" ${e}/>`;
const group=(c: string,e='')=>`<g ${e}>${c}</g>`;
const fill=(p: number)=>`fill="currentColor" fill-opacity="${f(clamp(p))}"`;
type N = number | string
let uid=0;
function spring(s: Spring,target: number,dt: number,k: number,d: number){
 while(dt>0){const h=Math.min(.004,dt);s.v+=(k*(target-s.p)-d*s.v)*h;s.p+=s.v*h;dt-=h;}
}
// Approved curved liquid fill sample: static outer path, asymmetric moving crest.
const bookmarkShape='M6 5Q6 3.5 7.5 3.5H16.5Q18 3.5 18 5V19Q18 21 16.4 19.9L12 16.7L7.6 19.9Q6 21 6 19Z';
const favoriteShape='M11.5 2.8Q12 1.9 12.5 2.8L15 8.1L20.9 8.9Q22 9.1 21.2 9.9L16.9 14L17.9 19.8Q18.1 21 17 20.4L12 17.7L7 20.4Q5.9 21 6.1 19.8L7.1 14L2.8 9.9Q2 9.1 3.1 8.9L9 8.1Z';
function liquid(s: IconState,d: string){
 const p=clamp(s.level!.p),env=Math.pow(Math.sin(Math.PI*p),.75),level=25-27*p;
 const direction=s.id==='star'?-1:1,travel=ease(p);
 const crest=12+direction*lerp(-8,8,travel)+s.slush!.p*1.6;
 const width=4.8+1.6*p,amplitude=5.1*env*s.physics.amplitude/65;
 const pts=Array.from({length:10},(_,i)=>{
 const x=-3+i*(30/9);
 const mound=Math.exp(-Math.pow((x-crest)/width,2));
 const depression=Math.exp(-Math.pow((x-(crest-direction*8))/7,2));
 return{x,y:level-amplitude*mound+amplitude*.37*depression+env*s.slush!.p*(x-12)*.12};});
 let wet=`M${f(pts[0].x)} ${f(pts[0].y)}`;
 for(let i=0;i<pts.length-1;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],e=pts[Math.min(pts.length-1,i+2)];
 wet+=`C${f(b.x+(c.x-a.x)/6)} ${f(b.y+(c.y-a.y)/6)} ${f(c.x-(e.x-b.x)/6)} ${f(c.y-(e.y-b.y)/6)} ${f(c.x)} ${f(c.y)}`;}
 wet+='V28H-3Z';const id='fill-'+s.uid;
 return `<defs><clipPath id="${id}">${path(d)}</clipPath></defs>`+path(wet,`fill="currentColor" stroke="none" clip-path="url(#${id})"`)+path(d);
}
function confetti(s: IconState){
 if(!s.target||!s.hit)return '';
 let h='';s.drops.forEach(g=>{
 const u=clamp((s.t-g.delay)/g.duration);if(u<=0||u>=1)return;
 const q=1-Math.pow(1-u,2.4),a=s.physics.amplitude/65;
 const x=g.x+Math.cos(g.angle)*g.distance*q*a,y=g.y+Math.sin(g.angle)*g.distance*q*a+4*u*u;
 const size=g.size*Math.min(1,u*10)*Math.pow(1-u,.45);
 const attr=`fill="currentColor" stroke="none" opacity="${f(clamp((1-u)*2.8))}" transform="translate(${f(x)} ${f(y)}) rotate(${f(g.rotation+g.spin*u)})"`;
 h+=g.kind===0?rect(-size*.35,-size,size*.7,size*1.7,.1,attr):g.kind===1?circle(0,0,size*.48,attr):path(`M0 ${f(-size)}L${f(size*.5)} 0L0 ${f(size)}L${f(-size*.5)} 0Z`,attr);
 });return h;
}
export function draw(s: IconState){
 const p=clamp(s.p),r=s.p-p,a=s.physics.amplitude/65,w=clamp(s.v*.026,-.32,.32)*a,t=s.t;
 let h='';
 switch(s.id){
 case 'heart':{
 const k=1+r*.16*a;
 const d=`M12 ${f(20+w*.45)}C10 18.5 3 14.3 3 ${f(8.7+w*.4)}C3 3.8 9.1 2.8 12 7.3C14.9 2.8 21 3.8 21 ${f(8.7+w*.4)}C21 14.3 14 18.5 12 ${f(20+w*.45)}Z`;
 h=group(path(d,fill(p)),`transform="translate(12 12) scale(${f(k+w*.1)} ${f(k-w*.14)}) translate(-12 -12)"`)+confetti(s);break;}
 case 'bookmark':h=liquid(s,bookmarkShape);break;
 case 'star':h=liquid(s,favoriteShape);break;
 case 'calendar':{
 h=rect(3,5,18,17,3)+path('M3 10H21M8 3V7M16 3V7');
 s.cells!.forEach((c,i)=>{
 const q=clamp(c.p,0,1.3),rebound=Math.max(0,q-1),squash=clamp(-c.v*.013,-.13,.14)*Math.sin(Math.PI*clamp(q));
 const sx=Math.max(.02,q+rebound*.3-squash),sy=Math.max(.02,q-rebound*.65+squash);
 const cx=8+(i%3)*4,cy=12.6+Math.floor(i/3)*2.7;
 h+=rect(-.95,-.95,1.9,1.9,.65,`fill="currentColor" stroke="none" opacity="${f(clamp(q*2.5))}" transform="translate(${cx} ${f(cy-(1-q)*1.5)}) scale(${f(sx)} ${f(sy)})"`);
 });break;}
 case 'bell':{
 const swing=s.hit?Math.sin(t*23)*Math.exp(-t*7)*15*a:0;
 const body=path(`M5 10C5 6 8 4 12 4S19 6 19 10C19 14 ${f(19.5+swing*.018)} 15 21 17H3C${f(4.5+swing*.018)} 15 5 14 5 10Z`)+path('M12 2.7V4');
 const lag=Math.max(0,t-.045),clapper=s.hit?Math.sin(lag*24)*Math.exp(-lag*7.5)*9*a:0;
 h=group(body+group(path('M10 20Q12 22 14 20'),`transform="rotate(${f(clapper)} 12 17)"`),`transform="rotate(${f(swing)} 12 4)"`);
 if(p>.01)h+=path('M3 5Q1.5 7 1.5 10M21 5Q22.5 7 22.5 10',`opacity="${f(p*.85)}"`);break;}
 case 'download':{
 // Approved two-stage motion: arrow descends into the tray, then morphs into the check.
 const descent=ease(p/.44),morph=ease((p-.50)/.50),depth=3.7*descent;
 const A=[lerp(7.5,7.2,morph),lerp(10+depth,11.3,morph)];
 const B=[lerp(12,10.6,morph),lerp(14.5+depth,14.7,morph)];
 const C=[lerp(16.5,17,morph),lerp(10+depth,8.2,morph)];
 const retract=ease((p-.44)/.40),topX=lerp(12,B[0],retract),topY=lerp(3+depth,B[1],retract);
 h=path('M4 15V18Q4 20 6 20H18Q20 20 20 18V15');
 if(retract<.999)h+=path(`M${f(topX)} ${f(topY)}L${f(B[0])} ${f(B[1])}`);
 h+=path(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}L${f(C[0])} ${f(C[1])}`);break;}
 case 'trash':{
 const u=clamp(t/.72),lift=s.hit?Math.sin(Math.PI*u)*-42*a:0;
 const lag=Math.max(0,t-.64),recoil=s.hit?Math.sin(lag*38)*Math.exp(-lag*17)*3.2*a:0;
 const body=s.hit?Math.sin(lag*30)*Math.exp(-lag*12)*.15*a:0;
 h=path(`M5.5 7L${f(6.5-body)} 19Q6.6 21 8.5 21H15.5Q17.4 21 ${f(17.5+body)} 19L18.5 7M10 10V17M14 10V17`);
 h+=group(path('M3.5 6.5H20.5M9 6.5V4.5Q9 3 10.5 3H13.5Q15 3 15 4.5V6.5'),`transform="rotate(${f(lift+recoil)} 5 6.5)"`);break;}
 case 'lock':{
 const lift=p*1.6+w*.7,tip=lerp(16,19.5,p)+w*.6;
 h=path(`M8 11V${f(7-lift)}C8 ${f(1.7-lift)} ${f(tip)} ${f(1.7-lift)} ${f(tip)} ${f(7-lift)}V${f(lerp(11,7,p)-lift)}`)+rect(5,11,14,10,2.5)+path('M12 15V17');break;}
 case 'eye':{
 const x=lerp(2,3,p),xr=24-x,y=lerp(12,10,p);
 const upper=lerp(-1.3,18.2,p)+w*.9,lower=lerp(25.3,18.2,p)+w*.9;
 h=path(`M${f(x)} ${f(y)}Q12 ${f(lower)} ${f(xr)} ${f(y)}`);
 if(p<.999)h+=path(`M${f(x)} ${f(y)}Q12 ${f(upper)} ${f(xr)} ${f(y)}`);
 h+=group(circle(12,12,3,'fill="none"'),`opacity="${f(1-ease(p))}" transform="translate(12 12) scale(1 ${f(Math.max(.02,1-p))}) translate(-12 -12)"`);
 const lashes=[[5.8,12.2,3.8,15],[9,13.7,8,17.1],[12,14.1,12,17.8],[15,13.7,16,17.1],[18.2,12.2,20.2,15]];
 lashes.forEach((l,i)=>{const q=ease((p-.54-Math.abs(2-i)*.055)/.32);if(q>0)h+=line(l[0],l[1],f(lerp(l[0],l[2],q)),f(lerp(l[1],l[3],q)),`opacity="${f(q)}"`)});break;}
 case 'send':{
 let x=0,y=0,sx=1,sy=1,opacity=1,trail=0;
 if(s.hit&&t<.35){
 const u=clamp(t/.35),q=Math.pow(u,1.8);
 x=34*q;y=-34*q;opacity=1-ease((u-.35)/.48);sx=1+q*.17*a;sy=1-q*.12*a;
 const z=Math.sin(Math.PI*u);trail=ease(u*5)*(1-ease((u-.55)/.45));
 h+=path(`M${f(7+x*.2)} ${f(17-x*.2)}q${f(-1.5-z)} ${f(1+z)} ${f(-3-z*2)} ${f(3+z*2)}M${f(4+x*.08)} ${f(16-x*.08)}l${f(-2-z)} ${f(2+z)}`,`opacity="${f(trail)}"`);
 }else if(s.hit&&t<.47)opacity=0;
 else if(s.hit&&t<1.02){
 const u=clamp((t-.47)/.55),q=Math.exp(-u*6.8)*Math.cos(u*8.6);
 x=-22*q;y=22*q;opacity=ease(u*4);sx=1+.22*Math.sin(u*11)*Math.exp(-u*5)*a;sy=1-.14*Math.sin(u*11)*Math.exp(-u*5)*a;
 if(u>.9){const tail=1-ease((u-.9)/.1);x*=tail;y*=tail;sx=lerp(1,sx,tail);sy=lerp(1,sy,tail)}
 }
 h+=group(path('M3 10L21 3L14 21L10 14L3 10ZM10 14L21 3'),`transform="translate(${f(x)} ${f(y)}) translate(12 12) scale(${f(sx)} ${f(sy)}) translate(-12 -12)" opacity="${f(opacity)}"`);break;}
 case 'copy':{
 const out=s.hit?ease(t/.18):0, back=s.hit?ease((t-.85)/.22):1;
 const squares=1-out+back*out, check=out*(1-back);
 const dx=s.hit?(-5*out*(1-back)+5*back*(1-back)):0;
 h=group(path('M8 8V5Q8 3 10 3H18Q20 3 20 5V14Q20 16 18 16H16')+rect(4,8,12,13,2),`opacity="${f(squares)}" transform="translate(${f(dx)} 0)"`);
 if(check>.001)h+=group(path('M5 12L10 17L19 7'),`opacity="${f(check)}" transform="translate(${f(5*(1-out)-5*back)} 0)"`);break;}
 case 'refresh':{const u=clamp(t/.78),turn=s.hit?360*(1-Math.pow(1-u,3))+Math.sin(u*Math.PI*3)*6*(1-u)*a:0;
 h=group(path('M20.5 10A8.5 8.5 0 0 0 5 6.5L3 10M3 5V10H8M3.5 14A8.5 8.5 0 0 0 19 17.5L21 14M21 19V14H16'),`transform="rotate(${f(turn)} 12 12)"`);break;}
 case 'theme':{
 const cx=lerp(27,15.6,p)+w*.4,cy=lerp(4,8.2,p),mid='moon-'+s.uid;
 h=`<defs><mask id="${mid}"><rect x="-3" y="-3" width="30" height="30" fill="white" stroke="none"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(lerp(6,7.3,p))}" fill="black" stroke="none"/></mask></defs>`;
 h+=group(circle(12,12,f(lerp(4.3,8.3,p)),fill(ease(p))),`mask="url(#${mid})"`);
 for(let i=0;i<8;i++){
 const angle=i*Math.PI/4+w*.16,delay=(i%3)*.035;
 const q=ease((p-delay)/(1-delay)),rr=lerp(7.7,5.6,q),rr2=rr+2.6*(1-q);
 if(q<.995)h+=line(f(12+Math.cos(angle)*rr),f(12+Math.sin(angle)*rr),f(12+Math.cos(angle)*rr2),f(12+Math.sin(angle)*rr2),`opacity="${f(1-q)}"`);
 }break;}
 case 'search':{
 const q=s.hit?Math.sin(t*18)*Math.exp(-t*7)*a:0;
 h=`<ellipse cx="10.5" cy="10.3" rx="${f(6.2+q*.45)}" ry="${f(6.2-q*.3)}" transform="rotate(${f(-q*4)} 10.5 10.3)"/>`;
 h+=path(`M${f(15+q*.27)} ${f(15-q*.15)}Q${f(17.6+q*.85)} ${f(17.6-q*.35)} ${f(21+q*.42)} ${f(21-q*.2)}`);break;}
 case 'sound':{
 h=path('M3 9H7L12 5V19L7 15H3Z');
 const inner=ease((p-.21)/.34),outer=ease((p-.59)/.41),cross=1-ease(p/.20);
 if(inner>0)h+=path(`M15 8Q${f(15+4.5*inner+w*.5)} 12 15 16`,`opacity="${f(inner)}" transform="translate(15 12) scale(${f(Math.max(.01,inner))} ${f(.6+.4*inner)}) translate(-15 -12)"`);
 if(outer>0)h+=path(`M18 5Q${f(18+8*outer+w*.5)} 12 18 19`,`opacity="${f(outer)}" transform="translate(15 12) scale(${f(.5+.5*outer)} ${f(Math.max(.01,outer))}) translate(-15 -12)"`);
 if(cross>0)h+=group(path('M16 9L21 15M21 9L16 15'),`opacity="${f(cross)}" transform="translate(18.5 12) scale(${f(Math.max(.001,cross))}) translate(-18.5 -12)"`);break;}
 case 'wifi':{
 const paths=['M9 15Q12 12 15 15','M6 12Q12 6 18 12','M3 8.7Q12 .2 21 8.7'];
 paths.forEach((d,i)=>{
 const wave=s.waves![i],q=clamp(wave.p),over=(wave.p-q)*a;
 if(q>.001)h+=group(path(d),`opacity="${f(ease(q))}" transform="translate(12 19) scale(${f(Math.max(.02,q+over*.25))} ${f(Math.max(.02,q-over*.22))}) translate(-12 -19)"`);
 });
 h+=circle(12,19,1.15,'fill="currentColor" stroke="none"');break;}
 case 'menu':{const b=w*2;
 h=path(`M${f(lerp(4,6,p))} 6Q12 ${f(lerp(6,12,p)+b)} ${f(lerp(20,18,p))} ${f(lerp(6,18,p))}`)+path(`M${f(lerp(4,12,p))} 12H${f(lerp(20,12,p))}`,`opacity="${f(1-p)}"`)+path(`M${f(lerp(4,6,p))} 18Q12 ${f(lerp(18,12,p)-b)} ${f(lerp(20,18,p))} ${f(lerp(18,6,p))}`);break;}
 case 'link':{
 const spread=1.6*p+Math.max(0,r)*1.6*a,turn=p*6;
 const left=path('M10.1 8H6.5A4 4 0 0 0 6.5 16H10.1'),right=path('M13.9 8H17.5A4 4 0 0 1 17.5 16H13.9');
 let c=group(left,`transform="translate(${f(-spread)} 0) rotate(${f(-turn)} 6.5 12)"`)+group(right,`transform="translate(${f(spread)} 0) rotate(${f(turn)} 17.5 12)"`);
 const q=clamp(p/.72);
 if(q<.999){
 const A=8-spread,B=16+spread,neck=.82*(1-q),bulge=.82*(1-q*q);
 c+=path(`M${f(A)} ${f(12-bulge)}C${f(A+2.8)} ${f(12-neck)} ${f(B-2.8)} ${f(12-neck)} ${f(B)} ${f(12-bulge)}Q${f(B+bulge)} 12 ${f(B)} ${f(12+bulge)}C${f(B-2.8)} ${f(12+neck)} ${f(A+2.8)} ${f(12+neck)} ${f(A)} ${f(12+bulge)}Q${f(A-bulge)} 12 ${f(A)} ${f(12-bulge)}Z`,'fill="currentColor" stroke="none"');
 }h=group(c,'transform="rotate(-42 12 12)"');break;}
 }
 s.svg.innerHTML=h;
}
export function makeState(config: IconConfig, svg: SVGSVGElement, params: Physics): IconState {
 const [id,toggle,initial=0]=config;
 const s: IconState={id,toggle,initial,p:initial,v:0,target:initial,t:10,hit:false,running:false,svg,drops:[],physics:params,uid:++uid};
 if(id==='wifi')s.waves=Array.from({length:3},()=>({p:initial,v:0}));
 if(id==='calendar')s.cells=Array.from({length:9},()=>({p:0,v:0}));
 if(id==='star'||id==='bookmark'){s.level={p:0,v:0};s.slush={p:0,v:0};}
 return s;
}
export function settle(s: IconState){
 s.p=s.target;s.v=0;s.hit=false;s.running=false;
 if(s.waves)s.waves.forEach(c=>{c.p=s.target;c.v=0});
 if(s.cells)s.cells.forEach(c=>{c.p=s.target;c.v=0});
 if(s.level){s.level!.p=s.target;s.level!.v=0;s.slush!.p=s.slush!.v=0;}
}
export function update(s: IconState,dt: number){
 if(!s.running)return false;
 s.t+=dt;
 const ph=s.physics;
 const refined=['heart','bell','send','download','theme','wifi','link','copy','trash','search'].includes(s.id);
 if(s.id==='download')spring(s,s.target,dt,112+(ph.elasticity-60)*.8,19+(ph.viscosity-45)*.13);
 else if(refined)spring(s,s.target,dt,310+(ph.elasticity-60)*1.45,23+(ph.viscosity-45)*.13-(ph.elasticity-60)*.11);
 else spring(s,s.target,dt,240+ph.elasticity*1.45,19+ph.viscosity*.13-ph.elasticity*.11);
 let secondary=false;
 if(s.waves)s.waves.forEach((wave,i)=>{
 const delay=s.target?i*.045:(2-i)*.045;
 if(s.t>=delay)spring(wave,s.target,dt,260+i*12+(ph.elasticity-60)*.8,19+i*2+(ph.viscosity-45)*.13);
 if(Math.abs(wave.p-s.target)>.001||Math.abs(wave.v)>.01)secondary=true;
 });
 if(s.cells)s.cells.forEach((c,i)=>{
 if(s.t>=(s.target?i*.043:(8-i)*.025))spring(c,s.target,dt,s.target?245:320,s.target?17:24);
 if(Math.abs(c.p-s.target)>.001||Math.abs(c.v)>.01)secondary=true;
 else{c.p=s.target;c.v=0}
 });
 if(s.level){
 // 61 / 15 and 82 / 10.5 are the exact approved defaults.
 spring(s.level!,s.target,dt,61+(ph.elasticity-60)*.35,15+(ph.viscosity-45)*.13);
 spring(s.slush!,clamp(s.level!.v*.26,-.95,.95),dt,82,10.5+(ph.viscosity-45)*.06);
 secondary=Math.abs(s.level!.p-s.target)>.001||Math.abs(s.level!.v)>.012||Math.abs(s.slush!.p)>.025||Math.abs(s.slush!.v)>.03;
 }
 if((s.t>1.1&&Math.abs(s.p-s.target)<.001&&Math.abs(s.v)<.01&&!secondary)||s.t>3)settle(s);
 draw(s);return s.running;
}
/** The 18 particles of the Heart burst, in the icon's 24-unit space. Shared with other components that confirm with the same effect. */
export function heartDrops(): Drop[]{
 const origins=[[4.6,7.5],[7.3,4.7],[10,5.5],[14,5.5],[17.3,4.7],[20,8],[20,12],[4,12]];
 return Array.from({length:18},(_,i)=>{const o=origins[i%origins.length],angle=Math.atan2(o[1]-12,o[0]-12)+(Math.random()-.5)*.8;
 return{x:o[0],y:o[1],angle,size:.35+Math.random()*.65,distance:4+Math.random()*6,delay:.025+Math.random()*.08,duration:.38+Math.random()*.23,rotation:Math.random()*360,spin:(Math.random()-.5)*300,kind:i%3};});
}
export function activate(s: IconState, reduced: boolean){
 if(s.toggle){s.target=s.target===1?0:1;if((s.target-s.p)*s.v<0)s.v=0;}
 s.t=0;s.hit=true;
 if(s.id==='heart'&&s.target&&s.physics.amplitude>0){
 s.drops=heartDrops();
 }else if(s.id==='heart')s.drops=[];
 if(s.level&&(s.target-s.level!.p)*s.level!.v<0)s.level!.v*=.2;
 if(reduced){settle(s);draw(s);return;}
 s.running=true;draw(s);
}
