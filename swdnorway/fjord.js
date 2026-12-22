/* Fjorden i toppen: krom-svane på vann. Bølgene regnes ut på CPU, resten tegnes i én shader. */
(function(){
"use strict";
var hero=document.getElementById("top"), cv=document.getElementById("fjord"), img=document.getElementById("svane");
if(!cv) return;
var gl=cv.getContext("webgl2",{alpha:false,antialias:false,powerPreference:"low-power"});
if(!gl) return;
var still=matchMedia("(prefers-reduced-motion:reduce)").matches;

var VS="#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
var FS=`#version 300 es
precision highp float;
uniform vec2 R;uniform float D,T,N,PX;uniform vec4 S;uniform float HY,WY;uniform vec3 PAPER;
uniform sampler2D SW,WV;out vec4 o;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float ridge(float x,float s){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*(1.-abs(n1(x+s)*2.-1.));x*=2.03;a*=.47;}return v;}
vec3 aurora(vec2 p){
  float w=n1(p.x*1.6+T*.05)*.35+n1(p.x*4.+T*.09)*.12;
  float b=smoothstep(.10+w*.4,.24+w*.5,p.y)*exp(-max(0.,p.y-.2-w*.5)*4.2);
  float r=.5+.5*n1(p.x*26.+n1(p.x*5.+T*.12)*7.+T*.12);
  r*=.55+.45*n1(p.x*2.6-T*.07);
  return mix(vec3(.12,.85,.55),vec3(.30,.35,.80),clamp((p.y-.25)*1.8,0.,1.))*b*r;
}
/* p: x i skjermhøyder, y = høyde over horisonten */
vec3 sky(vec2 p){
  float y=max(p.y,0.);
  vec3 d=mix(vec3(.985,.975,.955),vec3(.80,.865,.90),pow(clamp(y/.72,0.,1.),.75));
  vec3 n=mix(vec3(.10,.20,.25),vec3(.020,.055,.080),pow(clamp(y/.6,0.,1.),.6));
  if(N>.01){
    n+=aurora(p)*.62;
    vec2 g=p*70.;vec2 c=floor(g);float s=h2(c);
    n+=step(.985,s)*smoothstep(.12,.0,length(fract(g)-.5))*(.4+.6*sin(T*1.3+s*900.)*.5+.3)*smoothstep(.1,.4,y);
  }
  vec3 c=mix(d,n,N);
  float q=p.x+PX*.012;
  float m;
  m=ridge(q*1.15,3.7)*.27-.055; c=mix(c,mix(vec3(.80,.855,.885),vec3(.055,.125,.16),N),smoothstep(-.0015,.0015,m-y)*.8);
  q=p.x+PX*.022;
  m=ridge(q*1.7,17.3)*.20-.062; c=mix(c,mix(vec3(.665,.75,.79),vec3(.036,.092,.12),N),smoothstep(-.0015,.0015,m-y)*.85);
  q=p.x+PX*.04;
  m=ridge(q*2.3,41.9)*.115-.055; c=mix(c,mix(vec3(.47,.585,.635),vec3(.018,.056,.075),N),smoothstep(-.0015,.0015,m-y)*.9);
  float haze=exp(-y*26.);
  c=mix(c,mix(vec3(.95,.96,.955),vec3(.09,.18,.21),N),haze*.72);
  return c;
}
vec4 swan(vec2 p){
  vec2 u=(p-S.xy)/S.zw;
  if(u.x<0.||u.x>1.||u.y<0.||u.y>1.) return vec4(0.);
  vec4 t=texture(SW,u);
  vec3 c=t.rgb/max(t.a,.001);
  float l=dot(c,vec3(.333)),sat=c.r-c.b;
  float beak=smoothstep(.12,.3,sat);
  float band=exp(-pow((fract(u.x*.55-u.y*.35-T*.055)-.5)*9.,2.));
  vec3 day=c*vec3(.965,.995,1.02)+band*l*l*.30;
  vec3 ng=c*c*vec3(.42,.60,.66)+l*l*(vec3(.10,.62,.44)*(.35+.65*n1(u.x*3.+T*.2))*(1.-u.y)+vec3(.10,.12,.30)*u.y)+band*l*.22;
  vec3 k=mix(day,ng,N);
  k=mix(k,c*mix(1.,.86,N),beak);
  return vec4(k,1.)*t.a;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;
  float H=R.y;vec3 c;
  if(p.y<HY){ c=sky(vec2(p.x/H,(HY-p.y)/H)); }
  else{
    float v=(p.y-HY)/(H-HY);
    float s=pow(v,.6);
    float w=mix(1.7,1.,s);
    vec2 uv=vec2(.5+(p.x/R.x-.5)*w/1.7,s);
    vec2 g=texture(WV,uv).rg;
    float z=1./(v+.07);
    vec2 q=vec2((p.x-R.x*.5)/H*z,z*2.2);
    vec2 a=vec2(sin(q.x*9.+q.y*5.+T*.9)+sin(q.x*17.-q.y*11.-T*1.2)*.6, sin(q.y*13.+q.x*3.-T*1.1)+sin(q.y*23.-q.x*8.+T*1.5)*.5);
    vec2 n=g*17.+a*.05*smoothstep(0.,.25,v);
    vec2 e=vec2(n.x*16.,n.y*30.)*(.25+v);
    vec2 r=vec2(p.x+e.x,2.*HY-p.y+e.y);
    c=sky(vec2(r.x/H,max(0.,(HY-r.y)/H)));
    vec3 deep=mix(vec3(.36,.52,.58),vec3(.008,.040,.055),N);
    c=mix(c,deep,.10+.34*v+clamp(n.y*.5,-.12,.3));
    float sp=max(0.,-n.y*.9+n.x*.35);
    c+=mix(vec3(.55),vec3(.15,.42,.36),N)*smoothstep(.12,1.3,sp)*.42;
    if(p.y>WY-2.){
      vec4 k=swan(vec2(p.x+e.x*.9,2.*WY-p.y+e.y*.55));
      float f=clamp(1.-(p.y-WY)/(S.w*.62),0.,1.);
      c=mix(c,k.rgb/max(k.a,.001)*mix(.93,.85,N),k.a*f*.66);
    }
    float cs=smoothstep(S.z*.40,0.,abs(p.x-S.x-S.z*.40))*exp(-abs(p.y-WY)/7.);
    c=mix(c,deep*.45,cs*.55);
  }
  float edge=WY+sin(p.x*.06+T*1.4)*1.1;
  if(p.y<edge){vec4 k=swan(p);c=k.rgb+c*(1.-k.a);}
  c=mix(c,PAPER,smoothstep(H*.90,H,p.y));
  c+=(h2(p+fract(T))-.5)/255.*1.5;
  o=vec4(c,1.);
}`;
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));return x;}
var P;
try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)) throw new Error("link");}
catch(e){console.warn("fjord",e.message);return;}
gl.useProgram(P);
var U={};["R","D","T","N","PX","S","HY","WY","PAPER","SW","WV"].forEach(function(k){U[k]=gl.getUniformLocation(P,k);});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
var al=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);

/* bølger */
var GW=340,GH=112,cur=new Float32Array(GW*GH),old=new Float32Array(GW*GH),grad=new Float32Array(GW*GH*2);
function step(){
  for(var y=1;y<GH-1;y++) for(var x=1,i=y*GW+1;x<GW-1;x++,i++)
    old[i]=((cur[i-1]+cur[i+1]+cur[i-GW]+cur[i+GW])*.5-old[i])*.982;
  var t=cur;cur=old;old=t;
}
function drop(gx,gy,r,p){
  for(var y=Math.max(1,gy-r|0);y<Math.min(GH-1,gy+r+1);y++) for(var x=Math.max(1,gx-r|0);x<Math.min(GW-1,gx+r+1);x++){
    var d=Math.hypot(x-gx,y-gy)/r;if(d<1) cur[y*GW+x]-=(Math.cos(d*Math.PI)+1)*.5*p;}
}
function upload(){
  for(var y=1;y<GH-1;y++) for(var x=1,i=y*GW+1;x<GW-1;x++,i++){grad[i*2]=cur[i+1]-cur[i-1];grad[i*2+1]=cur[i+GW]-cur[i-GW];}
  gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,GW,GH,0,gl.RG,gl.FLOAT,grad);
}
function tex(unit){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);}

var W,H,dpr,hy,wy,sw={x:0,y:0,w:0,h:0},A=1100/831,px=0,pxT=0,night=natt()?1:0,paper=[1,1,1],t0=performance.now(),last=0,acc=0,vis=true,run=false,clock=12;
function natt(){return document.documentElement.dataset.tema==="natt";}
function size(){
  W=hero.clientWidth;H=hero.clientHeight;
  dpr=Math.min(devicePixelRatio||1,2);var m=Math.sqrt(2300000/(W*H));if(dpr>m) dpr=Math.max(.75,m);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);gl.viewport(0,0,cv.width,cv.height);
  var wide=W>900;
  if(wide){hy=H*.665;wy=H*.80;sw.w=Math.min(W*.50,H*.66*A,820);sw.x=W-sw.w-Math.max(24,(W-1320)/2);}
  else{
    var top=document.querySelector(".hero-in").getBoundingClientRect().bottom-hero.getBoundingClientRect().top;
    wy=H*.865;sw.w=Math.min(W*.82,(wy-top-14)*A,480);hy=wy-Math.max(26,H*.055);sw.x=(W-sw.w)/2+W*.02;}
  sw.h=sw.w/A;sw.y=wy-sw.h;
}
function gridAt(x,y){var v=(y-hy)/(H-hy);if(v<=.01||v>1) return null;var s=Math.pow(v,.6),w=1.7+(1-1.7)*s;return [(.5+(x/W-.5)*w/1.7)*GW,s*GH,s];}
function touch(x,y,p){var g=gridAt(x,y);if(g) drop(g[0],g[1],2.2+g[2]*1.6,p);}
function draw(now){
  var T=clock;
  gl.uniform2f(U.R,W,H);gl.uniform1f(U.D,dpr);gl.uniform1f(U.T,T);gl.uniform1f(U.N,night*night*(3-2*night));gl.uniform1f(U.PX,px);
  var bob=still?0:Math.sin(T*.8)*2.2;
  gl.uniform4f(U.S,sw.x,sw.y+bob+2,sw.w,sw.h);gl.uniform1f(U.HY,hy);gl.uniform1f(U.WY,wy);
  gl.uniform3f(U.PAPER,paper[0],paper[1],paper[2]);
  gl.drawArrays(gl.TRIANGLES,0,3);
}
var P0=[.957,.969,.973],P1=[.027,.078,.106],nextDrop=2;
function frame(now){
  if(!run) return;
  var dt=Math.min(.05,(now-last)/1000||0);last=now;clock+=dt;acc+=dt;
  var goal=natt()?1:0;night+=Math.sign(goal-night)*Math.min(Math.abs(goal-night),dt/1.4);
  px+=(pxT-px)*Math.min(1,dt*3);
  for(var i=0;i<3;i++) paper[i]=P0[i]+(P1[i]-P0[i])*night*night*(3-2*night);
  if(clock>nextDrop){nextDrop=clock+1.6+Math.random()*2.2;touch(sw.x+sw.w*(.08+Math.random()*.62),wy+3,.35);}
  while(acc>1/60){step();acc-=1/60;}
  upload();draw(now);requestAnimationFrame(frame);
}
function one(){night=natt()?1:0;paper=night?P1:P0;upload();draw(0);}
function wake(){var w=vis&&!document.hidden&&!still;if(w&&!run){run=true;last=performance.now();requestAnimationFrame(frame);}else if(!w) run=false;}

function start(){
  tex(0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  tex(1);gl.uniform1i(U.SW,0);gl.uniform1i(U.WV,1);
  size();one();hero.classList.add("live");
  new ResizeObserver(function(){size();one();}).observe(hero);
  if(document.fonts) document.fonts.ready.then(function(){size();one();});
  if(still){new MutationObserver(one).observe(document.documentElement,{attributes:true,attributeFilter:["data-tema"]});return;}
  var lx,ly;
  hero.addEventListener("pointermove",function(e){var b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;pxT=(x/W-.5)*2;
    if(lx!==undefined){var d=Math.hypot(x-lx,y-ly);if(d>5){touch(x,y,Math.min(.55,d*.018));lx=x;ly=y;}}else{lx=x;ly=y;}},{passive:true});
  hero.addEventListener("pointerdown",function(e){var b=cv.getBoundingClientRect();touch(e.clientX-b.left,e.clientY-b.top,1.5);},{passive:true});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;wake();}).observe(hero);
  document.addEventListener("visibilitychange",wake);
  cv.addEventListener("webglcontextlost",function(e){e.preventDefault();run=false;vis=false;hero.classList.remove("live");});
  wake();
}
if(img.complete&&img.naturalWidth) start(); else img.addEventListener("load",start,{once:true});
})();
