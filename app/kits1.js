// ---------- TISSUE: a slice through the lining of the mouth ----------
KITS.tissue={init:{ker:.35,acan:0,atro:0,ero:0,fib:0,edema:0,split:0,sub:0,ves:0,burst:0,vd:.15,vn:.4,red:0,im:.12,band:0,itype:'lymph',liq:0,scar:0,cand:0,hyph:0,mem:0,wipe:0,fish:0,line:0,gran:0,dys:0,inv:0,vir:0,cream:0,needle:0,depo:0,probe:0,bump:0,bw:.5,pig:0,pus:0,purp:0,brush:0,cut:0,heat:0,light:0,tolu:0,bac:0,flake:0,ghost:0,ringk:0,dyskeratosis:0,normal:0,laser:0,necro:0,wart:0},
draw(g,t,s,A){
 const cx=600,sp=46,N=28;
 const thick=250*(1+.42*s.acan)*(1-.55*s.atro);
 const bmY=x=>505+26*Math.sin(x/64)*(1-.75*s.fib)*(1+.6*s.acan)*(1-.6*s.atro)+(s.wart?0:0);
 const prof=x=>gauss(x,cx,130);
 const bw=60+230*s.bw, bp=x=>Math.max(0,1-Math.pow(Math.abs(x-cx)/bw,4));
 const eroD=x=>clamp(s.ero*1.25*Math.min(1,Math.max(0,1.35-Math.pow(Math.abs(x-cx)/205,2.4))));
 const topY=x=>505-thick-s.bump*95*bp(x)-s.wart*48*Math.abs(Math.sin(x/38))*bp(x);
 const dome=Math.max(s.split,s.sub,s.ves), uS=s.sub>.01?-.02:s.split>.01?.17:.45, dw=s.ves>.01&&s.split<.01&&s.sub<.01?90:175;
 const lift=x=>dome*108*Math.max(0,1-Math.pow((x-cx)/dw,2));
 const Y=(x,u)=>{const e=1-eroD(x);return lerp(bmY(x),topY(x),u)-(u>uS?lift(x)*(1-s.burst*.9):0)};
 // lamina propria
 g.fillStyle=lg(g,0,430,0,H,mix(mix('#e58d8a','#ff4d4d',s.red*.6),'#efe3d6',s.fib*.75),mix(mix('#b95866','#a31d33',s.red*.5),'#d9c4b2',s.fib*.75));
 g.beginPath();g.moveTo(-20,H+20);for(let x=-20;x<=W+20;x+=12)g.lineTo(x,bmY(x)+10);g.lineTo(W+20,H+20);g.closePath();g.fill();g.save();g.clip();
 g.lineCap='round';for(let i=0;i<46;i++){const y=545+R(i)*210,x=R(i+60)*W,l=80+90*R(i+7);g.strokeStyle=alpha(s.fib>.3?'#fffaf0':'#ffd9d0',.16+.55*s.fib);g.lineWidth=2.5+7*s.fib;g.beginPath();g.moveTo(x-l,y+8*Math.sin(i));g.bezierCurveTo(x-l/3,y-14*(1-s.fib),x+l/3,y+14*(1-s.fib),x+l,y);g.stroke()}
 // vessels
 g.restore();const vN=3+Math.round(s.vn*4);for(let i=0;i<vN;i++){const x=110+i*(980/(vN-1)),r=(11+20*s.vd)*(1-.55*s.fib),y=648;if(s.red>.1||s.vd>.4)glow(g,x,y-20,80+40*s.vd,'#ff2030',.35*Math.max(s.red,s.vd));
  g.strokeStyle='#8f1424';g.lineWidth=r*2+6;g.beginPath();g.moveTo(x-34,H+20);g.bezierCurveTo(x-40,y-10,x-24,y-62,x,y-62);g.bezierCurveTo(x+24,y-62,x+40,y-10,x+34,H+20);g.stroke();g.strokeStyle='#e0434e';g.lineWidth=r*2;g.stroke();
  for(let k=0;k<5;k++){const p=((t*.12*(1+s.vd)+k/5+i*.13)%1),a=lerp(0,1,p),xx=a<.5?lerp(x-36,x,Math.sin(a*Math.PI)):lerp(x,x+36,1-Math.sin(a*Math.PI)),yy=a<.5?lerp(H+10,y-62,Math.sin(a*Math.PI)):lerp(y-62,H+10,1-Math.sin(a*Math.PI));rbc(g,xx,yy,r*.62,k)}}
 A('vessel',110+980/(vN-1),590);A('lamina',760,690);
 // purpura / scar deposit / submucosal nodule
 if(s.purp>0)for(let i=0;i<60;i++){const a=R(i*3)*TAU,d=Math.sqrt(R(i*5));A_(g,clamp(s.purp*60-i),()=>rbc(g,cx+Math.cos(a)*d*190,585+Math.sin(a)*d*52,9,i))}
 if(s.depo>0){for(let i=0;i<46;i++){const a=R(i*3)*TAU,d=Math.sqrt(R(i*5))*s.depo*(120+20*Math.sin(t*.5));drugDot(g,cx-10+Math.cos(a)*d*1.5,590+Math.sin(a)*d*.6,6)}}
 // epithelium body
 const Up=[];for(let x=-20;x<=W+20;x+=12)Up.push(x);
 const cellCol=mix(mix('#f6b9ae','#fbd9cf',s.edema*.7),'#ff9c90',s.red*.5);
 const drawSlab=(u0,u1,fill)=>{const p=[],eY=x=>{const e=eroD(x);return e>.02?lerp(topY(x),bmY(x)+14,e):-999};for(const x of Up)p.push([x,Math.max(Y(x,u1),eY(x))]);for(const x of Up.slice().reverse())p.push([x,Math.max(Y(x,u0),eY(x))+(u0==0?14:0)]);g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=fill;g.fill()};
 g.save();
 // clip out eroded area
 g.beginPath();g.moveTo(-20,-200);for(const x of Up){}g.lineTo(-20,H);for(const x of Up)g.lineTo(x,H);g.lineTo(W+20,-200);g.closePath();
 const erod=s.ero>.01||s.burst>.01;
 if(dome>.01){// blister fluid
  const p=[];for(const x of Up)if(Math.abs(x-cx)<dw)p.push([x,Y(x,uS+.001)]);for(const x of Up.slice().reverse())if(Math.abs(x-cx)<dw)p.push([x,Y(x,uS+.001)+lift(x)*(1-s.burst*.9)+3]);
  if(p.length>3){smooth(g,p,true);fs(g,lg(g,0,250,0,520,s.pus>.4?'#fff6b0':'#fffbe8',s.pus>.4?'#e7c84e':'#ffd9a8'))}}
 const rows=Math.max(4,Math.round(8*(1+.3*s.acan)*(1-.45*s.atro)));
 const slab=(a,b)=>{drawSlab(a,b,lg(g,0,505-thick,0,520,mix(cellCol,'#ffffff',.25),cellCol,mix(cellCol,'#d97b84',.5)))};
 if(dome>.01){slab(0,Math.max(uS,0));g.globalAlpha=1-s.burst*.0;}
 if(dome>.01&&s.burst>.01){// roof torn: only outer parts remain
  g.save();g.beginPath();g.rect(-20,-50,cx-dw*.75*s.burst+20,H);g.rect(cx+dw*.75*s.burst,-50,W,H);g.clip();slab(Math.max(uS,0)+.001,1);g.restore()}else slab(dome>.01?Math.max(uS,0)+.001:0,1);
 // cells
 for(let j=0;j<rows;j++)for(let i=0;i<N;i++){const u=(j+.5)/rows*.93,x=(i+(j%2?.5:0))*sp-20,e=eroD(x);if(u>1-e)continue;if(s.burst>.05&&u>uS&&Math.abs(x-cx)<dw*.78*s.burst)continue;
  const y=Y(x,u),n=Math.abs(x-cx)<250?1:0,flat=lerp(1.15,.36,Math.pow(u,1.5)),near=prof(x);let a=21*(1+.12*u),b=thick/rows*.52*(u<.12?1.25:1)*(.75+.3*flat);a=u<.12?17:a;
  const inSplit=(s.split>.2&&u>.05&&u<.42&&near>.25)?s.split:0;let dx=0,dy=0;if(inSplit){dx=(R(i*9+j)-.5)*26*inSplit+3*Math.sin(t+i);dy=(R(i*5+j)-.5)*20*inSplit}
  const infected=s.vir>0&&near>.35&&R(i*7+j*3)<s.vir;const basal=j==0,vac=basal&&s.liq>0&&R(i+4)<s.liq;const dys=s.dys>0&&near>.2&&u<s.dys*1.15?1:0;
  let fill=basal?'#f08f95':mix('#f9c4b8','#fde6dc',u);if(s.edema)fill=mix(fill,'#fff8f4',s.edema*.8);if(infected)fill=mix(fill,'#d98cff',.45);if(s.light>.2)fill=mix(fill,dys?'#0b2230':'#46e08a',s.light*.75);if(s.tolu>.1&&dys)fill=mix(fill,'#3b57d6',s.tolu*.7);
  const sw=1+s.edema*.12+(infected?.18:0);ell(g,x+dx,y+dy,inSplit?a*.8:a*sw,inSplit?a*.75:Math.max(b*sw,5),0,vac?'rgba(255,255,255,.75)':fill,s.edema>.4?'rgba(255,255,255,.9)':alpha('#c9656a',.55),1.6);
  if(vac){circ(g,x+4,y+3,6,'#8d3a55');continue}
  const nr=dys?9.5+5*R(i*3+j):basal?7:lerp(7,3.4,u);if(u<.86||s.dyskeratosis>0)blob(g,x+dx,y+dy,nr*(basal?.8:1),nr*lerp(1,.5,u)*(basal?1.25:1)*(dys?1.2:1),i*7+j,0,dys?.28:.05,dys?(s.tolu>.1?mix('#4a1440','#1b2fd0',s.tolu):'#4a1440'):infected?'#7a1fa8':'#8d3a55');
  if(s.dyskeratosis>0&&u>.2&&u<.8&&R(i*11+j*5)<s.dyskeratosis*.3)circ(g,x,y,13,'#ffb347','#fff3d6',2);
  if(s.fish>0&&!basal){g.strokeStyle=alpha('#5dffa0',s.fish);g.lineWidth=4;ell(g,x+dx,y+dy,a+2,b+3,0,null,alpha('#5dffa0',s.fish),4)}
 }
 // granular dots
 for(let i=0;i<70;i++){const x=R(i)*W,u=.84+.05*R(i+9);if(eroD(x)<.1&&!(s.burst>.05&&Math.abs(x-cx)<dw*.78*s.burst))circ(g,x,Y(x,u),2.2,'rgba(120,40,90,.55)')}
 // keratin
 const kh=(8+64*Math.max(0,s.ker));{const p=[],q=[];const seg_=[[]];for(const x of Up){const hid=eroD(x)>.06||(s.burst>.05&&Math.abs(x-cx)<dw*.78*s.burst);if(hid){if(seg_[seg_.length-1].length)seg_.push([]);continue}seg_[seg_.length-1].push(x)}
  for(const xs of seg_){if(xs.length<2)continue;const local=x=>kh*(s.ringk?lerp(1,1.9,bp(x)):1);g.beginPath();xs.forEach((x,i)=>i?g.lineTo(x,Y(x,1)-local(x)):g.moveTo(x,Y(x,1)-local(x)));xs.slice().reverse().forEach(x=>g.lineTo(x,Y(x,.97)));g.closePath();fs(g,lg(g,0,505-thick-kh-90,0,505-thick+10,'#ffffff',mix('#f3dfc9','#ffffff',clamp(s.ker*1.1-.4))),'rgba(190,150,120,.5)',1.5);
   g.strokeStyle='rgba(200,165,130,.45)';g.lineWidth=1.3;for(let l=1;l<1+kh/9;l++){g.beginPath();xs.forEach((x,i)=>{const y=Y(x,1)-l*9+3*Math.sin(x/30+l);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}}}
 if(s.flake>0)for(let i=0;i<16;i++){const p=(t*.09+R(i))%1,x=R(i+8)*W;A_(g,s.flake*(1-p),()=>ell(g,x+30*Math.sin(p*4+i),Y(x,1)-kh-p*130,16,4,p*3+i,'#fff2e2'))}
 g.restore();
 // erosion floor, fibrin
 if(s.ero>.02){const p=[];for(const x of Up)if(eroD(x)>.03)p.push(x);if(p.length>2){g.beginPath();p.forEach((x,i)=>{const y=lerp(topY(x)-kh,bmY(x)+12,eroD(x));i?g.lineTo(x,y):g.moveTo(x,y)});g.strokeStyle='#d8242f';g.lineWidth=7;g.stroke();if(s.scar>0){}const f=s.fibrin||0;}}
 if((s.fibrin||0)>0){g.beginPath();const xs=Up.filter(x=>eroD(x)>.75);if(xs.length>1){xs.forEach((x,i)=>{const y=lerp(topY(x)-kh,bmY(x)+12,eroD(x))-26*s.fibrin-5*Math.sin(x/17);i?g.lineTo(x,y):g.moveTo(x,y)});xs.slice().reverse().forEach(x=>g.lineTo(x,lerp(topY(x)-kh,bmY(x)+14,eroD(x))));g.closePath();fs(g,lg(g,0,420,0,520,'#fff0b3','#e3b94e'),'#b98a2a',2)}}
 // basement membrane
 g.beginPath();for(const x of Up)g.lineTo(x,bmY(x)+17);const brk=s.inv;g.setLineDash(brk>.15?[34-18*brk,26*brk]:[]);g.strokeStyle=s.line>0?mix('#8b3a6b','#5dffa0',s.line):'#8b3a6b';g.lineWidth=5+4*s.line;if(s.line>.3){g.save();g.shadowColor='#5dffa0';g.shadowBlur=18*s.line;g.stroke();g.restore()}else g.stroke();g.setLineDash([]);
 if(s.gran>0)for(let i=0;i<70;i++){const x=i*17.5;circ(g,x,bmY(x)+17+3*Math.sin(i*9),4.5+2*R(i),alpha('#5dffa0',s.gran))}
 A('bm',300,bmY(300)+17);A('basal',420,Y(420,.06));A('spinous',820,Y(820,.42));A('granular',900,Y(900,.85));A('keratin',760,Y(760,1)-kh*.5);A('surface',cx,Y(cx,1)-kh);A('gap',cx,Y(cx,Math.max(uS,0))-lift(cx)*.0-12);A('roof',cx-60,Y(cx-60,.9));A('lesion',cx,Math.min(500,lerp(topY(cx)-kh,bmY(cx),eroD(cx))));A('epi',200,Y(200,.55));A('edge',cx-190,Y(cx-190,.6));
 // invasion nests
 if(s.inv>0)for(let k=0;k<7;k++){const x=cx+(k-3)*62,y=540+s.inv*(60+90*R(k+2)),r=(24+16*R(k))*s.inv;for(let i=0;i<9;i++){const a=i/9*TAU,d=i?r*.7:0;ell(g,x+Math.cos(a)*d,y+Math.sin(a)*d,15,13,a,'#c96b86','#6d1c43',1.5);circ(g,x+Math.cos(a)*d,y+Math.sin(a)*d,7,'#4a1440')}}A('nest',cx+62,640);
 // immune cells
 const nI=Math.round(70*s.im);for(let i=0;i<nI;i++){const hx=R(i*3+1)*W,hy=575+R(i*7)*160,bx=(i+.5)/Math.max(nI,1)*W*.96+20,by=552+(i%3)*30;let x=lerp(hx,bx,s.band),y=lerp(hy,by,s.band);x+=7*Math.sin(t*.8+i);y+=5*Math.cos(t*.7+i*2);if(s.attack>0&&i%3==0)y=lerp(y,bmY(x)-6,s.attack);icell(g,x,y,14,s.itype=='mix'?['neutro','lymph','mono'][i%3]:s.itype,i,t)}A('cells',cx-120,570);A('band',cx+180,580);
 if(s.pig>0)blob(g,cx,Y(cx,.12),bw*.8,30,3,0,.1,alpha('#3d1f10',.75*s.pig));
 // candida
 if(s.cand>0){for(let i=0;i<34;i++){const x=cx+(R(i)-.5)*760;if(R(i+77)<s.cand)yeast(g,x,Y(x,1)-kh-10-26*R(i+5)*s.cand,9+4*R(i),i)}A('candida',cx+120,Y(cx+120,1)-kh-24)}
 if(s.hyph>0)for(let i=0;i<11;i++){const x=cx+(i-5)*52;hypha(g,x,Y(x,1)-kh-8,Math.PI/2+(R(i)-.5)*.5,(80+70*R(i+3))*1.1,i*13,clamp(s.hyph*1.3-i*.03))}A('hypha',cx+52,Y(cx+52,.72));
 if(s.mem>0){const w=360*s.mem,cut=lerp(cx-400,cx+400,s.wipe);for(let i=0;i<46;i++){const x=cx+(R(i)-.5)*2*w;if(x<cut&&s.wipe>0)continue;blob(g,x,Y(x,1)-kh-8-22*R(i+4),30,17,i,0,.28,i%2?'#ffffff':'#f4eeda','rgba(170,155,120,.4)',1.3)}A('mem',cx+140,Y(cx+140,1)-kh-22);if(s.wipe>0&&s.wipe<1){rr(g,cut-70,Y(cx,1)-kh-92,120,86,16,lg(g,0,150,0,260,'#fff','#dfe9ef'),'#b7c6d1',2);g.strokeStyle='rgba(160,180,195,.7)';g.lineWidth=1.5;for(let i=1;i<7;i++){g.beginPath();g.moveTo(cut-70+i*17,Y(cx,1)-kh-90);g.lineTo(cut-70+i*17,Y(cx,1)-kh-10);g.stroke()}}}
 if(s.bac>0)for(let i=0;i<40;i++)if(R(i+3)<s.bac){const x=(R(i)*W+t*8*(R(i+9)-.5));bact(g,x,Y(x,1-eroD(x))-kh-10-24*R(i+20),9,R(i)*3+Math.sin(t+i)*.2,['rod','coccus','spiral'][i%3])}
 if(s.vir>0)for(let i=0;i<26;i++){if(R(i+50)>s.vir*1.3)continue;const x=cx+(R(i)-.5)*340;virion(g,x+4*Math.sin(t+i),lerp(topY(x),bmY(x),.15+.6*R(i+4)),7,t+i,'#c04cff',8)}
 if(s.ab>0)for(let i=0;i<26;i++){const x=(i+.5)*46,p=clamp(s.ab*1.4-i*.01-R(i)*.3),ty=s.abt=='bm'?bmY(x)+17:Y(x,.12+.45*R(i*3));antibody(g,x+6*Math.sin(t+i),lerp(690,ty,ease(p)),13,Math.sin(t*.8+i)*.3)}A('ab',cx-140,s.abt=='bm'?bmY(cx-140)+17:Y(cx-140,.3));
 if(s.cream>0){g.beginPath();const p=[];for(const x of Up)if(Math.abs(x-cx)<330)p.push(x);p.forEach((x,i)=>{const y=Y(x,1-eroD(x))-kh-(34+7*Math.sin(x/28))*s.cream*Math.sqrt(1-Math.pow((x-cx)/335,2));i?g.lineTo(x,y):g.moveTo(x,y)});p.slice().reverse().forEach(x=>g.lineTo(x,Y(x,1-eroD(x))-kh));g.closePath();fs(g,'rgba(150,225,255,.75)','rgba(255,255,255,.8)',2);for(let i=0;i<34;i++){const q=(t*.1+R(i))%1,x=cx+(R(i+5)-.5)*560;A_(g,s.cream*Math.sin(q*Math.PI),()=>drugDot(g,x,lerp(Y(x,1)-kh-12,560,q),6))}}A('cream',cx-160,Y(cx-160,1)-kh-20);A('needle',lerp(980,cx,ease(s.needle))+90,Math.max(lerp(-60,585,ease(s.needle))-140,60));A('probe',cx-250+s.probe*120-110,130);A('brush',cx-190+190*s.brush,Y(cx,1)-kh-100);A('cut',cx+90,230);A('mem',cx+140,Y(cx+140,1)-kh-22);A('candida',cx+120,Y(cx+120,1)-kh-24);A('light',cx,120);A('heat',300,120);
 if(s.needle>0){const p=ease(s.needle);syringe(g,lerp(980,cx,p),lerp(-60,585,p),-.99,1.15,s.depo);A('needle',lerp(980,cx,p)+90,lerp(-60,585,p)-140)}
 if(s.probe>0){const x=cx-250+s.probe*120;g.strokeStyle='#d7e2ea';g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x-220,60);g.lineTo(x,Y(cx,1)-kh-8);g.stroke();circ(g,x,Y(cx,1)-kh-8,11,'#f4f9fc');A('probe',x-110,130)}
 if(s.brush>0){const x=cx-190+190*s.brush+20*Math.sin(t*3),y=Y(cx,1)-kh;g.strokeStyle='#c7d7e2';g.lineWidth=10;g.beginPath();g.moveTo(x+30,-20);g.lineTo(x,y-70);g.stroke();for(let i=0;i<17;i++){const a=i/16;g.strokeStyle=i%2?'#7fd1ff':'#e8f7ff';g.lineWidth=4;g.beginPath();g.moveTo(x-24+a*48,y-74);g.lineTo(x-52+a*104+7*Math.sin(t*14+i),y+(s.brushd||150)*(.55+.45*Math.sin(t*9+i)*.3));g.stroke()}A('brush',x,y-100)}
 if(s.cut>0){const d=250*s.cut;g.fillStyle=alpha('#0d1c2b',.9*s.cut);g.beginPath();g.moveTo(cx-10,Y(cx,1)-kh-14);g.lineTo(cx+90,560);g.lineTo(cx+190,Y(cx,1)-kh-14);g.fill();T_(g,0,-150*s.cut,0,1,()=>{g.save();g.beginPath();g.moveTo(cx-10,Y(cx,1)-kh-14);g.lineTo(cx+90,560);g.lineTo(cx+190,Y(cx,1)-kh-14);g.closePath();g.fillStyle=lg(g,0,240,0,560,'#fff2ea','#f3a9a0','#c95c68');g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();for(let i=0;i<14;i++)circ(g,cx+60+60*R(i),300+130*R(i+4),6,'#8d3a55');g.restore()});A('cut',cx+90,230)}
 if(s.heat>0)for(let i=0;i<13;i++){g.strokeStyle=alpha(i%2?'#ff8b3d':'#c9c9c9',s.heat*.7);g.lineWidth=7;g.lineCap='round';g.beginPath();const x=120+i*80;for(let k=0;k<=10;k++){const y=40+k*14;g.lineTo(x+12*Math.sin(k*.8+t*3+i),y)}g.stroke()}
 if(s.light>0){g.fillStyle=lg(g,0,0,0,460,`rgba(80,130,255,${.55*s.light})`,'rgba(80,130,255,0)');g.beginPath();g.moveTo(cx-60,0);g.lineTo(cx+60,0);g.lineTo(cx+420,520);g.lineTo(cx-420,520);g.fill()}
 if(s.tolu>.02&&s.dys<.05){g.fillStyle=alpha('#3450e0',.35*s.tolu);g.fillRect(0,Y(cx,1)-kh-20,W,24)}
}};
// ---------- MOUTH: looking into an open mouth ----------
const SITES={buccalR:[250,400],buccalL:[950,400],upperlip:[600,96],lowerlip:[600,668],gingU:[600,205],gingL:[600,560],gingUR:[415,250],gingUL:[785,250],palate:[600,268],palateR:[520,278],palateL:[680,278],soft:[600,335],uvula:[600,372],pillarR:[470,372],pillarL:[730,372],pharynx:[600,410],tongue:[600,470],tongueR:[455,480],tongueL:[745,480],tongueC:[600,430],floor:[600,538],commR:[172,380],commL:[1028,380],lip:[430,650],lipU:[720,100],papilla:[560,214]};
KITS.mouth={init:{fever:0,saliva:0,dry:0,denture:0,puff:0,gred:0,bleed:0,stretch:0,brush:0,probe:0,desq:0,crater:0,pale:0},sites:SITES,draw(g,t,s,A,items){
 g.fillStyle=lg(g,0,0,0,H,mix(mix('#e2a586','#f3dccb',s.pale),'#ef8d74',s.fever*.5),mix(mix('#c98468','#e6c8b6',s.pale),'#d96c58',s.fever*.5));g.fillRect(0,0,W,H);
 const lip=mix(mix('#d56a6c','#e9b3aa',s.pale),'#c4303b',s.gred*.3);
 const ring=(k,f)=>{smooth(g,[[600,380-330*k],[830,380-318*k],[600+470*k*1.0,380-130*k],[600+478*k,380+60*k],[880,380+270*k],[600,380+330*k],[320,380+270*k],[600-478*k,380+60*k],[600-470*k,380-130*k],[370,380-318*k]],true);if(f){g.fillStyle=f;g.fill()}};
 g.save();g.shadowColor='rgba(70,10,10,.5)';g.shadowBlur=30;ring(1.04,lg(g,0,30,0,740,mix(lip,'#ffffff',.18),lip,mix(lip,'#5a1015',.25)));g.restore();g.strokeStyle='rgba(120,30,30,.22)';g.lineWidth=2;for(let i=0;i<40;i++){const a=i/40*TAU;g.beginPath();g.moveTo(600+Math.cos(a)*440,380+Math.sin(a)*300);g.lineTo(600+Math.cos(a)*475,380+Math.sin(a)*326);g.stroke()}
 g.save();ring(.9);g.clip();const muc=mix(mix('#c4525b','#e2b4ac',s.pale),'#d81f33',s.gred*.4);
 g.fillStyle=lg(g,170,0,1030,0,mix(muc,'#ffffff',.12),mix(muc,'#4a0a18',.45),mix(muc,'#2a0510',.75),mix(muc,'#4a0a18',.45),mix(muc,'#ffffff',.12));g.fillRect(0,0,W,H);
 // palate
 g.fillStyle=lg(g,0,170,0,420,mix('#f0a79f','#ff6a60',s.gred*.4),mix('#d96f74','#c22a3a',s.gred*.5),'#8a2636');smooth(g,[[330,190],[600,160],[870,190],[850,320],[740,400],[600,350],[460,400],[350,320]],true);g.fill();
 g.strokeStyle='rgba(255,220,210,.35)';g.lineWidth=4;for(let i=0;i<4;i++){for(const k of[-1,1]){g.beginPath();g.moveTo(600+k*14,222+i*15);g.quadraticCurveTo(600+k*70,212+i*15,600+k*130,226+i*17);g.stroke()}}g.beginPath();g.moveTo(600,214);g.lineTo(600,310);g.stroke();
 // throat and uvula, tonsil pillars
 g.fillStyle='#3a0713';smooth(g,[[480,400],[520,345],[600,330],[680,345],[720,400],[700,470],[600,490],[500,470]],true);g.fill();g.strokeStyle=mix('#c4525b','#e02437',s.gred);g.lineWidth=20;g.lineCap='round';for(const k of[-1,1]){g.beginPath();g.moveTo(600+k*30,334);g.quadraticCurveTo(600+k*122,344,600+k*128,450);g.stroke()}ell(g,600,362,14,32,0,rg(g,600,362,30,'#f3a09b','#b5404b'));for(const k of[-1,1])ell(g,600+k*108,410,16,28,0,'#cf6a6c');
 // tongue
 smooth(g,[[600,408],[735,420],[800,490],[770,585],[600,625],[430,585],[400,490],[465,420]],true);fs(g,lg(g,0,400,0,620,mix('#e58a86','#efc4bb',s.pale),mix('#cf5a62','#d99a96',s.pale)),'rgba(110,20,30,.4)',3);g.strokeStyle='rgba(130,30,45,.4)';g.lineWidth=4;g.beginPath();g.moveTo(600,425);g.quadraticCurveTo(596,520,600,600);g.stroke();for(let i=0;i<150;i++){const a=R(i)*TAU,d=Math.sqrt(R(i+200));circ(g,600+Math.cos(a)*d*175,515+Math.sin(a)*d*88,2.2,'rgba(255,225,220,.5)')}
 // teeth + gums
 const arch=(up)=>{const gy=up?168:602,dir=up?1:-1;const gc=mix(mix('#ef9a94','#f1d0c8',s.pale),'#d4182c',Math.max(s.gred,s.desq*.8));g.strokeStyle=gc;g.lineWidth=74+30*s.puff;g.lineCap='round';g.beginPath();g.moveTo(290,gy+dir*70);g.quadraticCurveTo(600,gy-dir*72,910,gy+dir*70);g.stroke();
  for(let i=0;i<12;i++){const u=(i-5.5)/5.5,x=600+u*292,y=gy+dir*(26+58*u*u-16),w=50-Math.abs(u)*8,h=66-Math.abs(u)*14;g.save();g.translate(x,y+dir*26);g.rotate(dir*u*-.28*-1);rr(g,-w/2,-h/2,w,h,[up?10:18,up?10:18,up?18:10,up?18:10],lg(g,0,-h/2,0,h/2,up?'#efe3cc':'#fffdf6',up?'#fffdf6':'#efe3cc'),'rgba(120,90,70,.45)',1.6);g.restore();
   const gx=600+(u+.09)*292;if(i<11){g.fillStyle=gc;g.beginPath();g.moveTo(gx-13-9*s.puff,y-dir*6);g.quadraticCurveTo(gx,y+dir*(26+44*s.puff)*(1-1.2*s.crater),gx+13+9*s.puff,y-dir*6);g.fill();if(s.crater>.2){ell(g,gx,y-dir*3,9*s.crater,8*s.crater,0,'#e9d48a','#a81525',3)}if(s.bleed>.05&&i%2==0){const p=(t*.35+R(i))%1;circ(g,gx,y+dir*4+p*26,4.5*s.bleed*(1-p*.4),'#c1121f')}}}
  if(s.desq>0)for(let i=0;i<9;i++){const u=(i-4)/4.6,x=600+u*280,y=gy+dir*(58*u*u-22);blob(g,x,y,26*s.desq,13*s.desq,i,0,.3,'rgba(255,235,225,.55)')}};
 g.globalAlpha=1;arch(true);arch(false);
 if(s.saliva>0)for(let i=0;i<9;i++){const p=(t*.18+R(i))%1;A_(g,s.saliva*.8,()=>ell(g,430+R(i+3)*340,560+p*30,6,12,0,'rgba(210,240,255,.75)'))}
 if(s.dry>0){g.strokeStyle=alpha('#7a2a2a',s.dry*.6);g.lineWidth=2.5;for(let i=0;i<12;i++){g.beginPath();const x=450+R(i)*300,y=450+R(i+5)*130;g.moveTo(x,y);g.lineTo(x+26*R(i+2),y+16);g.lineTo(x+10,y+34);g.stroke()}}
 g.restore();
 for(const k in SITES)A(k,...SITES[k]);
 items.forEach((it,i)=>{const[ty,si]=it.k.split('@');if(!si)return;const[a,sz]=si.split('*');const p=SITES[a];if(p)A_(g,it.a,()=>lesion(g,ty,p[0],p[1],(a.startsWith('comm')?26:a.startsWith('ging')||a=='papilla'?30:a=='uvula'?16:/lip/i.test(a)?34:58)*(+sz||1),i*17+si.length,t,it.p))});
}};
// ---------- TONGUE ----------
const TS={center:[600,420],left:[790,430],right:[410,430],post:[600,250],tip:[600,650],latL:[868,420],latR:[332,420],mid:[600,265]};
KITS.tongue={init:{geo:0,mrg:0,hairy:0,hc:'#f3ead2',fiss:0,smooth:0,ohl:0,coat:0,scrape:0,pale:0,dent:0,zoom:0},sites:TS,draw(g,t,s,A,items){
 g.fillStyle=lg(g,0,0,0,H,'#3a0d18','#170409');g.fillRect(0,0,W,H);const pts=[[600,95],[790,105],[885,210],[902,400],[850,590],[730,700],[600,722],[470,700],[350,590],[298,400],[315,210],[410,105]].map((p,i)=>s.dent&&(i==3||i==4||i==8||i==9)?[p[0]+(p[0]<600?1:-1)*14*s.dent,p[1]]:p);
 const base=mix(mix('#e07f7e','#f0c9c0',s.pale),'#cc1f30',s.smooth*.85);smooth(g,pts,true);fs(g,rg(g,600,420,430,mix(base,'#ffffff',.22),mix(base,'#6a1020',.28)),'rgba(80,10,20,.6)',5);g.save();smooth(g,pts,true);g.clip();
 if(s.smooth>.4){g.fillStyle=alpha('#ffffff',.22*s.smooth);ell(g,500,300,60,150,.3,alpha('#ffffff',.18*s.smooth))}
 // geographic zones move with time
 const zones=[[470,470,120],[700,350,105],[690,570,95],[420,300,80]].map((z,i)=>[z[0]+26*Math.sin(t*.25+i*2),z[1]+20*Math.cos(t*.22+i),z[2]*s.geo*(1+.12*Math.sin(t*.4+i))]);
 const inZ=(x,y)=>zones.some(z=>Math.hypot(x-z[0],y-z[1])<z[2]*(1+.12*Math.sin(Math.atan2(y-z[1],x-z[0])*5)));
 if(s.geo>0)zones.forEach((z,i)=>{const p=[];for(let k=0;k<20;k++){const a=k/20*TAU,r=z[2]*(1+.12*Math.sin(a*5));p.push([z[0]+Math.cos(a)*r,z[1]+Math.sin(a)*r])}smooth(g,p,true);fs(g,'#d8323f','#fff6da',11)});
 if(s.mrg>0){smooth(g,[[600,195],[655,240],[600,330],[545,240]].map(([x,y])=>[lerp(600,x,s.mrg*1.25),lerp(262,y,s.mrg*1.25)]),true);fs(g,'#c81e30','#f29a96',3)}
 const inM=(x,y)=>s.mrg>.1&&Math.abs(x-600)/62+Math.abs(y-262)/78<s.mrg*1.05;
 for(let y=180;y<710;y+=15)for(let x=305;x<900;x+=15){const X=x+(Math.round(y/15)%2)*7+4*R(x+y),Y=y+4*R(x*3+y);if(inZ(X,Y)||inM(X,Y))continue;const back=clamp((560-Y)/330),h=(5+s.hairy*78*back*(.7+.6*R(x*7+y))*(1-s.scrape*clamp((Y<180+s.scrape*560)?1:0)*.85))*(1-s.smooth),c=mix('#f7c9c2',s.hc,Math.min(1,s.hairy*1.2)*back);if(h<1)continue;g.strokeStyle=c;g.lineWidth=s.hairy>.1?3.4:4.2;g.lineCap='round';g.beginPath();g.moveTo(X,Y);const sw=6*Math.sin(t*1.2+X*.02+Y*.03)*s.hairy;g.quadraticCurveTo(X+sw*.5,Y+h*.5,X+sw+(X-600)*.02*s.hairy,Y+h);g.stroke()}
 if(s.coat>0)for(let i=0;i<40;i++)A_(g,s.coat*.5,()=>blob(g,350+500*R(i),200+430*R(i+4),40,26,i,0,.3,'#fbf6e8'));
 for(let i=0;i<34;i++){const a=R(i)*TAU,d=Math.sqrt(R(i+8)),x=600+Math.cos(a)*d*250,y=470+Math.sin(a)*d*220;if(!inZ(x,y)||1)circ(g,x,y,5,mix('#e8434f','#ffb0a8',.2))}
 for(let i=0;i<9;i++){const u=(i-4)/4,x=600+u*215,y=196-46*Math.abs(u)+34;circ(g,x,y+ (4-Math.abs(i-4))*6-10,14,rg(g,x,y,14,'#ffb3aa','#b63a47'),'#7a1624',2)}
 g.strokeStyle='rgba(110,16,32,.55)';g.lineWidth=5;g.beginPath();g.moveTo(600,250);g.quadraticCurveTo(594,470,600,690);g.stroke();
 if(s.fiss>0){g.strokeStyle='#6d0f20';g.lineCap='round';g.lineWidth=9*s.fiss;g.beginPath();g.moveTo(600,240);g.lineTo(600,240+440*s.fiss);g.stroke();for(let i=0;i<8;i++)for(const k of[-1,1]){const y=270+i*50,p=clamp(s.fiss*1.6-i*.08);g.lineWidth=6*s.fiss;g.beginPath();g.moveTo(600,y);g.quadraticCurveTo(600+k*70*p,y+4,600+k*(130+40*R(i))*p,y+34*p+10*Math.sin(i));g.stroke()}}
 if(s.ohl>0)for(const k of[-1,1])for(let i=0;i<17;i++){const y=250+i*21,p=clamp(s.ohl*1.8-i*.05);g.strokeStyle='#fff';g.lineWidth=11;g.lineCap='round';const x0=600+k*(288-Math.pow((i-7)/9,2)*46);g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo(x0-k*32*p,y+7,x0-k*(48+20*R(i))*p,y);g.stroke();g.strokeStyle='rgba(180,170,160,.6)';g.lineWidth=2;g.stroke()}
 g.restore();
 if(s.scrape>0&&s.scrape<1){const y=190+s.scrape*480;g.strokeStyle='#cfe6f5';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(400,y);g.quadraticCurveTo(600,y+34,800,y);g.stroke();g.lineWidth=16;g.beginPath();g.moveTo(600,y+20);g.lineTo(610,H);g.stroke()}
 A('filiform',470,560);A('fungiform',700,520);A('vallate',690,215);A('dorsum',540,400);A('midline',600,265);A('latL',872,420);A('latR',328,420);A('zone',zones[1][0],zones[1][1]);A('zoneEdge',zones[0][0]-zones[0][2],zones[0][1]);A('border',575,430);A('fissure',670,440);A('tip',600,690);for(const k in TS)A(k,...TS[k]);
 items.forEach((it,i)=>{const[ty,si]=it.k.split('@');if(!si)return;const[a,sz]=si.split('*');const p=TS[a];if(p)A_(g,it.a,()=>lesion(g,ty,p[0],p[1],58*(+sz||1),i*17+3,t,it.p))})
}};
// ---------- PALATE: looking up at the roof of the mouth ----------
const PS={mid:[600,400],left:[740,390],right:[460,390],soft:[600,610],ridge:[330,360],ridgeF:[600,165],uni:[470,430],uni2:[420,330]};
KITS.palate={init:{teeth:1,denture:0,dred:0,dtype:1,nico:0,bact:0,gland:0},sites:PS,draw(g,t,s,A,items){
 g.fillStyle='#2a0a12';g.fillRect(0,0,W,H);const o=[[600,70],[830,110],[945,280],[960,480],[910,650],[600,740],[290,650],[240,480],[255,280],[370,110]];smooth(g,o,true);fs(g,rg(g,600,380,460,'#f2a8a0','#b8505c'),'#7c2633',4);
 smooth(g,[[600,170],[760,200],[825,330],[830,510],[740,560],[600,545],[460,560],[370,510],[375,330],[440,200]],true);fs(g,rg(g,600,370,300,'#f8bdb2','#dc7f80'));
 g.strokeStyle='rgba(190,80,90,.45)';g.lineWidth=7;g.lineCap='round';for(let i=0;i<5;i++)for(const k of[-1,1]){g.beginPath();g.moveTo(600+k*16,225+i*24);g.quadraticCurveTo(600+k*70,208+i*24,600+k*(120+i*8),236+i*27);g.stroke()}g.lineWidth=5;g.beginPath();g.moveTo(600,205);g.lineTo(600,530);g.stroke();
 smooth(g,[[430,570],[600,556],[770,570],[830,640],[600,725],[370,640]],true);fs(g,'#d9696e');ell(g,600,712,20,34,0,rg(g,600,712,34,'#f6a49e','#b5404b'));
 for(let i=0;i<14;i++){const u=(i-6.5)/6.5,a=-Math.PI/2+u*1.75,x=600+Math.cos(a)*300,y=395+Math.sin(a)*270;T_(g,x,y,a+Math.PI/2,1,()=>{if(s.teeth>.5){const w=Math.abs(u)>.45?58:42,h=Math.abs(u)>.45?62:38;rr(g,-w/2,-h/2,w,h,14,rg(g,0,0,h,'#fffef8','#e6d8bd'),'rgba(110,80,60,.5)',2);if(Math.abs(u)>.45){g.strokeStyle='rgba(150,120,90,.5)';g.lineWidth=2.5;g.beginPath();g.moveTo(-14,0);g.lineTo(14,0);g.moveTo(0,-15);g.lineTo(0,15);g.stroke()}}else rr(g,-32,-24,64,48,22,'#ee9c96')})}
 if(s.dred>0){if(s.dtype==1)for(const[x,y]of[[470,330],[720,420],[560,470],[660,290]])A_(g,s.dred,()=>lesion(g,'red',x,y,26,x,t,s.dred));else{A_(g,s.dred*.85,()=>{smooth(g,[[600,180],[755,210],[815,330],[820,500],[740,548],[600,535],[460,548],[380,500],[385,330],[445,210]],true);fs(g,rg(g,600,370,290,'#e5303c','#c22a38'))});if(s.dtype==3)for(let i=0;i<90;i++){const a=R(i)*TAU,d=Math.sqrt(R(i+90));circ(g,600+Math.cos(a)*d*135,395+Math.sin(a)*d*125,(8+6*R(i+3))*s.dred,rg(g,600+Math.cos(a)*d*135,395+Math.sin(a)*d*125,14,'#ff8b86','#a90f22'))}}}
 if(s.nico>0){A_(g,s.nico*.92,()=>{smooth(g,[[600,180],[755,210],[815,330],[820,500],[740,548],[600,535],[460,548],[380,500],[385,330],[445,210]],true);fs(g,rg(g,600,370,290,'#ffffff','#d9d2ca'))});g.strokeStyle=`rgba(150,140,130,${.5*s.nico})`;g.lineWidth=2;for(let i=0;i<16;i++){g.beginPath();const x=430+R(i)*340,y=250+R(i+6)*260;g.moveTo(x,y);g.lineTo(x+50*R(i+2),y+30*(R(i+3)-.5));g.lineTo(x+70*R(i+2),y+46*(R(i+5)-.2));g.stroke()}for(let i=0;i<38;i++){const x=430+R(i*3)*340,y=300+R(i*5)*220;circ(g,x,y,8*s.nico,'#fff');circ(g,x,y,4.6*s.nico,'#d81a28')}}
 A('dot',430+R(9)*340,300+R(15)*220);
 if(s.denture>0){T_(g,0,(1-ease(s.denture))*-600,0,1,()=>A_(g,.93,()=>{smooth(g,[[600,95],[815,130],[905,290],[900,540],[760,560],[600,540],[440,560],[300,540],[295,290],[385,130]],true);fs(g,rg(g,560,300,430,'#ffb9bd','#d9646f'),'#a83a48',4);for(let i=0;i<14;i++){const u=(i-6.5)/6.5,a=-Math.PI/2+u*1.7,x=600+Math.cos(a)*300,y=395+Math.sin(a)*270;T_(g,x,y,a+Math.PI/2,1,()=>rr(g,-26,-26,52,52,12,'#fffdf5','rgba(120,100,80,.6)',2))}}))}
 if(s.bact>0)for(let i=0;i<40;i++)if(R(i+5)<s.bact){const x=400+R(i)*400,y=230+R(i+7)*300;i%3?yeast(g,x,y+3*Math.sin(t+i),9,i):bact(g,x,y,8,i,'rod')}
 for(const k in PS)A(k,...PS[k]);A('denture',760,300);
 items.forEach((it,i)=>{const[ty,si]=it.k.split('@');if(!si)return;const[a,sz]=si.split('*');const p=PS[a];if(p)A_(g,it.a,()=>lesion(g,ty,p[0],p[1],58*(+sz||1),i*17+3,t,it.p))})
}};
