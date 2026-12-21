(()=>{
 const hero=$('.hero'),scene=$('.scene'),seq=$('.sequence'),copy=$('.copy'),stage=$('.stage'),hint=$('.hint'),result=$('.result')
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),range=(x,a,b)=>ease((x-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t
 let pieces=[],mobile,enabled,travel,offset,frame,chain,finish,cols,rows,shown=-1,stageNow=-1
 // ENDRE: bildene animasjonen warper gjennom (desktop: bannere, mobil: postere)
 const targets=['Kivra','Elvra','Soniq','Orvene'],posters=['Pomodoro','Phase','Moru','Nattkino','Mile']
 // ENDRE: hvor mye scrolling hver overgang tar (første overgang, og hver av de neste)
 const FIRST=1,NEXT=.85
 function art(n,a,b,c,r){return 'url('+n+'.webp) '+(a/Math.max(1,c-1)*100)+'% '+(b/Math.max(1,r-1)*100)+'% / '+c*100+'% '+r*100+'% no-repeat'}
 function build(){
   enabled=getComputedStyle(scene).display!=='none'
   scene.replaceChildren()
   pieces=[];shown=-1;stageNow=-1
   for(const item of [copy,stage,hint,result]){item.style.opacity='';item.style.visibility='';item.inert=false}
   copy.style.transform=''
   seq.style.removeProperty('--travel')
   if(!enabled)return
   mobile=innerWidth<=800
   const first=mobile?(sets[current][2]==='Pomodoro'?'Phase':'Pomodoro'):targets[current]
   chain=mobile?[first,...posters.filter(n=>n!==first&&n!==sets[current][2])].slice(0,3):[...targets.slice(current),...targets.slice(0,current)]
   seq.style.setProperty('--travel',(mobile?115+100*(chain.length-1):145+120*(chain.length-1))+'svh')
   const h=hero.clientHeight,w=hero.clientWidth
   hero.style.setProperty('--height',h+'px')
   hero.style.setProperty('--intro', document.querySelector('.intro').offsetHeight+'px')
   offset=seq.getBoundingClientRect().top+scrollY-Math.min(0,parseFloat(getComputedStyle(hero).top))
   travel=seq.offsetHeight-h
   const bounds=hero.getBoundingClientRect(),rect=stage.getBoundingClientRect()
   cols=mobile?3:9;rows=mobile?4:3
   const aspect=mobile?.8:2.5
   const width=Math.min(w*.88,(Math.min(h,innerHeight)-118)*aspect,1450),height=width/aspect
   const cy=h-Math.min(h,innerHeight)/2-8,thick=mobile?6:10
   finish={width,height,x:(w-width)/2,y:cy-height/2}
   hero.style.setProperty('--label', (cy+height/2+24)+'px')
   const cards=[...document.querySelectorAll('.poster')]
   for(let i=0;i<3;i++){
     const card=cards[i],angle=[-14,15,5][i],rad=angle*Math.PI/180
     const cw=card.offsetWidth,ch=cw*1.25,cx=rect.left-bounds.left+card.offsetLeft+cw/2,py=rect.top-bounds.top+card.offsetTop+ch/2
     const side=mobile&&i!==2,nx=side?1:3,ny=side?1:rows
     for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
       const col=mobile?x:x+[0,6,3][i],dx=cw*((x+.5)/nx-.5),dy=ch*((y+.5)/ny-.5)
       const tile=document.createElement('div')
       tile.className='block'
       const tw=side?cw:width/cols,th=side?ch:height/rows
       tile.style.cssText='width:'+tw+'px;height:'+th+'px;left:'+(-tw/2)+'px;top:'+(-th/2)+'px'
       function face(transform,background,extra=''){
         const el=document.createElement('div');el.className='face'
         el.style.cssText='transform:'+transform+';background:'+background+';'+extra
         tile.append(el);return el
       }
       const poster=art(sets[current][i],x,y,nx,ny)
       const A=face('translateZ('+thick/2+'px)',poster)
       const B=side?null:face('rotateY(180deg) translateZ('+thick/2+'px)',art(chain[0],col,y,cols,rows))
       for(const dir of [-1,1]){
         face('rotateY('+dir*90+'deg) translateZ('+tw/2+'px)',dir>0?'#756f93':'#b8b3cf','width:'+thick+'px;left:'+(tw-thick)/2+'px')
         face('rotateX('+dir*90+'deg) translateZ('+th/2+'px)',dir>0?'#fff':'#574f71','height:'+thick+'px;top:'+(th-thick)/2+'px')
       }
       scene.append(tile)
       const u=(col+.5)/cols-.5,v=(y+.5)/rows-.5,seed=col*23+y*19
       pieces.push({tile,A,B,poster,col,y,i,side,angle,sx:cx+dx*Math.cos(rad)-dy*Math.sin(rad),sy:py+dx*Math.sin(rad)+dy*Math.cos(rad),scaleX:cw/nx/tw,scaleY:ch/ny/th,ex:w/2+u*width,ey:cy+v*height,u,v,seed})
     }
   }
   const end=document.createElement('img')
   end.alt='';end.style.cssText='position:absolute;left:'+finish.x+'px;top:'+finish.y+'px;width:'+width+'px;height:'+height+'px;object-fit:cover'
   scene.append(end);draw()
 }
 // Hvilket bilde som står ferdig (stort bilde + "View project"-lenken)
 function setShown(k){
   if(k===shown)return;shown=k
   result.textContent=title(chain[k])+' · View project'
   result.onclick=()=>show(chain[k],list)
   scene.lastChild.src=chain[k]+'.webp'
 }
 // Overgang k: bitene går fra chain[k-1] til chain[k]. Overgang 0 går fra posterne til chain[0].
 function setStage(k){
   if(k===stageNow)return;stageNow=k
   for(const t of pieces){
     if(t.side)continue
     if(k===0){t.A.style.background=t.poster;t.B.style.background=art(chain[0],t.col,t.y,cols,rows);continue}
     const from=k%2?t.B:t.A,to=k%2?t.A:t.B
     from.style.background=art(chain[k-1],t.col,t.y,cols,rows)
     to.style.background=art(chain[k],t.col,t.y,cols,rows)
   }
 }
 function fade(el,a){el.style.opacity=a;el.style.visibility=a<.002?'hidden':'visible';el.inert=a<.65}
 function draw(){
   frame=0;if(!enabled)return
   const total=FIRST+NEXT*(chain.length-1),s=clamp((scrollY-offset)/travel)*total,p=clamp(s/FIRST)
   fade(copy,1-range(p,0,.21));copy.style.transform='translateY('+(-range(p,0,.22)*55)+'px)'
   fade(hint,1-range(p,0,.08));fade(stage,1-range(p,.025,.12))
   scene.style.visibility=p<.025?'hidden':'visible'
   if(p<.025){fade(result,0);return}
   const end=scene.lastChild
   if(s<=FIRST){
     // Første overgang: posterne faller i biter og blir til første bilde
     setStage(0);setShown(0)
     fade(result,range(p,.88,.96))
     end.style.opacity=range(p,.87,.915)
     const alpha=range(p,.025,.1)*(1-range(p,.913,.935));scene.style.opacity=range(p,.025,.1)
     for(const t of pieces){
       const {tile,i,side,angle,sx,sy,scaleX,scaleY,ex,ey,u,v,seed}=t
       tile.style.visibility=alpha<=0?"hidden":"visible";tile.style.opacity=side?1-range(p,.11,.34):1
       if(alpha<=0)continue
       const spread=range(p,.085,.46),flip=range(p,.365+.105*(u+.5)+.05*(v+.5),.755+.105*(u+.5)+.05*(v+.5))
       const flight=Math.sin(Math.PI*range(p,.215,.88)),wave=Math.sin(seed+1),dir=i?1:-1
       const X=side?sx+dir*innerWidth*spread:mix(sx,ex,spread)+flight*(u*finish.width*.26+wave*finish.width*.042)
       const Y=mix(sy,ey,spread)+flight*(v*finish.height*.54+Math.cos(seed)*finish.height*.12)
       const Z=- (mobile?3:5)+(i-2)*12*(1-spread)+flight*(mobile?100:215)*Math.sin(seed*.61)
       tile.style.transform='translate3d('+X+'px,'+Y+'px,'+Z+'px) rotateZ('+(angle*(1-spread)+flight*wave*18)+'deg) rotateX('+(flight*Math.cos(seed)*36)+'deg) rotateY('+(180*flip)+'deg) scale3d('+mix(scaleX,1,spread)+','+mix(scaleY,1,spread)+',1)'
     }
     return
   }
   // Neste overganger: bildet faller i biter igjen og warper inn i det neste
   scene.style.opacity=1
   const k=Math.min(chain.length-1,Math.floor((s-FIRST)/NEXT)+1),q=clamp((s-FIRST-(k-1)*NEXT)/NEXT),arrived=q>.5
   setStage(k);setShown(arrived?k:k-1)
   fade(result,arrived?range(q,.88,.95):1-range(q,.04,.1))
   end.style.opacity=arrived?range(q,.86,.9):1-range(q,.08,.12)
   const vis=range(q,.06,.1)*(1-range(q,.9,.93))
   for(const t of pieces){
     const {tile,side,ex,ey,u,v,seed}=t
     if(side){tile.style.visibility='hidden';continue}
     tile.style.visibility=vis<=0?'hidden':'visible';tile.style.opacity=1
     if(vis<=0)continue
     const flip=range(q,.22+.1*(u+.5)+.05*(v+.5),.6+.1*(u+.5)+.05*(v+.5))
     const flight=Math.sin(Math.PI*range(q,.1,.86)),wave=Math.sin(seed+1+k*1.7)
     const X=ex+flight*(u*finish.width*.26+wave*finish.width*.042)
     const Y=ey+flight*(v*finish.height*.54+Math.cos(seed+k)*finish.height*.12)
     const Z=-(mobile?3:5)+flight*(mobile?100:215)*Math.sin(seed*.61+k)
     tile.style.transform='translate3d('+X+'px,'+Y+'px,'+Z+'px) rotateZ('+(flight*wave*18)+'deg) rotateX('+(flight*Math.cos(seed+k)*36)+'deg) rotateY('+(180*(k+flip))+'deg)'
   }
 }
 new MutationObserver(build).observe($('#stack'),{childList:true})
 new ResizeObserver(build).observe(hero)
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',build)
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(draw)},{passive:true})
 addEventListener('resize',build);document.fonts.ready.then(build);build()
})()
