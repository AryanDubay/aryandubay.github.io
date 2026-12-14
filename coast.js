const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
let w,h,s,seed,water,base,glints=[]
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
function gradient(y,end,colors){let g=c.createLinearGradient(0,y,0,end);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));box(0,y,w,end-y,g)}
function hill(points,color,trees=0,noise=1){
let jitter=0
for(let i=1;i<points.length;i++){
let [a,b]=points[i-1],[d,e]=points[i]
for(let x=a;x<d;x++){
jitter=.93*jitter+(rand()-.5)*noise
let y=b+(e-b)*(x-a)/(d-a)+jitter
box(x,y,1,water-y+1,color)
if(trees&&rand()<.42) pine(x,y,trees*(.15+rand()),color)
}}}
function pine(x,y,t,k){
box(x,y-t,Math.max(1,t/40),t+2,k)
for(let i=2;i<t;i++){
let b=i*(.07+rand()*.14)
box(x-b,y-t+i,b*2,1,k)
}}
function draw(){
seed=57;glints=[]
h=330;w=Math.round(h*canvas.clientWidth/canvas.clientHeight)
canvas.width=w;canvas.height=h;water=230;s=Math.round(w*(w<390?.68:.741))
gradient(0,water,['#10132e','#302b61','#80518a','#e87b87','#ffb16b'])
let glow=c.createRadialGradient(s,177,15,s,177,166)
glow.addColorStop(0,'#ffb467');glow.addColorStop(1,'#ff675500');box(0,0,w,water,glow)
for(let i=0;i<w*.35;i++){
let x=rand()*w,y=rand()*129
box(x,y,1,1,'#ffe9ccad')
if(i%21==0){box(x-1,y,3,1,'#ffe9cc');box(x,y-1,1,3,'#ffe9cc')}
}
for(let i=0;i<42;i++){
let x=rand()*w,y=55+rand()*131,a=12+rand()*80
if(Math.abs(x-s)<48)continue
for(let j=0;j<14;j++)box(x+rand()*a*.75,y-rand()*7,rand()*a*.65,1+rand()*3,y<109?'#73487d55':'#bc568055')
box(x+10,y+3,a*.59,1,'#ffad8a77')
}
for(let y=-32;y<=32;y++){
let a=Math.sqrt(32*32-y*y)
if(y!=13&&y!=20&&y!=21&&y!=27)box(s-a,164+y,2*a,1,y<6?'#fff4bc':'#ffdd94')
}
hill([[0,158],[s-136,146],[s-84,184],[s-69,172],[s-43,188],[s-22,199],[s+28,194],[s+99,155],[w,173]],'#955575',0,1.9)
hill([[0,150],[s-130,179],[s-104,170],[s-56,205],[s-11,215],[s+42,204],[w,159]],'#603f70',0,1.4)
hill([[0,140],[s-195,154],[s-110,205],[s-47,220],[s+14,230],[w,193]],'#34315b',5)
gradient(water,h,['#fd9a76','#945888','#463b76','#20274e','#11152c'])
for(let i=0;i<1800;i++){
let y=rand()*100,x=rand()*w
box(x,water+y,rand()*(8+y/6),1,rand()<.5?'#2a235944':'#ffb59933')
}
for(let i=0;i<260;i++){
let y=rand()**2*86,x=s+(rand()-.5)*(19+y*.9)
glints.push([x,water+y,1+rand()*12])
box(x,water+y,rand()*12,1,y<38?'#ffda8c':'#ff947e88')
}
water=242
let l=s+Math.round((w-s)*.49)
hill([[s+24,242],[l-20,220],[l+12,219],[w,192]],'#211e40',0)
for(let x=l+17;x<w;x+=2)pine(x,225-(x-l)*.23,6+rand()*(x-l)*.48,'#211e40')
for(let i=0;i<31;i++){box(l-4-i*.13,188+i,8+i*.26,1,'#ffe0b0');box(l+1,188+i,4+i*.13,1,'#a66069')}
box(l-7,187,15,2,'#271e40');box(l-5,180,11,7,'#341f3c');box(l-3,181,7,5,'#fff4b2')
for(let i=0;i<6;i++)box(l-i,175+i,i*2+1,1,'#352040')
box(l,171,1,6,'#352040');box(l-2,199,2,4,'#392440');box(l-2,213,4,6,'#392440')
for(let i=0;i<5;i++){let x=s-66+rand()*42,y=121+rand()*24;box(x,y,2,1,'#482947');box(x+2,y+1,2,1,'#482947');box(x+4,y,2,1,'#482947')}
water=h
hill([[0,230],[s-183,248],[s-144,286],[s-40,333],[s+40,333],[w,265]],'#0c1022',0,2)
for(let i=0;i<75;i++){let x=rand()*155;pine(s-89-x,323-x*.38,12+rand()*x*.65,'#0c1022')}
for(let i=0;i<30;i++){let x=rand()*65;pine(w-x,290+x*.61,18+rand()*(85-x),'#0c1022')}
base=c.getImageData(0,0,w,h)
}
new ResizeObserver(draw).observe(canvas)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
setInterval(()=>{if(!base||motion.matches||document.hidden||canvas.getBoundingClientRect().bottom<0)return
c.putImageData(base,0,0)
glints.forEach(([x,y,a],i)=>{if(Math.sin(Date.now()/720+i*9)>.83)box(x,y,a,1,'#fff7bcaa')})
},155)
