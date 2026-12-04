(function(){
  // sala em perspectiva
  var g=document.getElementById("roomG"),x0=95,x1=905,y0=85,y1=865,vx=500,vy=475,h="";
  function ray(x,y){var dx=x-vx,dy=y-vy,tx=dx>0?(1000-x)/dx:dx<0?-x/dx:1e9,ty=dy>0?(1000-y)/dy:dy<0?-y/dy:1e9,t=Math.min(tx,ty);return [x,y,x+dx*t,y+dy*t]}
  function ln(a){return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a[2]+'" y2="'+a[3]+'"/>'}
  for(var i=0;i<=14;i++){var x=x0+(x1-x0)*i/14;h+=ln([x,y0,x,y1])+ln(ray(x,y0))+ln(ray(x,y1))}
  for(var j=0;j<=11;j++){var y=y0+(y1-y0)*j/11;h+=ln([x0,y,x1,y])+ln(ray(x0,y))+ln(ray(x1,y))}
  [1.07,1.16,1.28,1.45,1.7].forEach(function(s){var l=vx+(x0-vx)*s,r=vx+(x1-vx)*s,t=vy+(y0-vy)*s,b=vy+(y1-vy)*s;h+='<path d="M'+l+' '+t+'H'+r+'V'+b+'H'+l+'Z"/>'});
  g.innerHTML=h;

  // letras individuais no título
  document.querySelectorAll("[data-t]").forEach(function(el){
    var f=document.createDocumentFragment();
    Array.from(el.dataset.t).forEach(function(c){var s=document.createElement("span");s.className="ch";s.textContent=c;f.appendChild(s)});
    if(el.classList.contains("x")){el.replaceWith(f)}else{el.insertBefore(f,el.firstChild)}
  });
  // a seta fica depois do ano
  var l1=document.querySelector(".ln"),arr=l1.querySelector(".arr");
  l1.insertBefore(arr,l1.children[4]||null);

  // personagem
  var $=function(i){return document.getElementById(i)};
  var L={body:$("body"),head:$("head"),earL:$("earL"),earR:$("earR"),beanie:$("beanie"),tag:$("tag"),blush:$("blush"),face:$("face"),nose:$("nose"),eyes:$("eyes"),brows:$("brows")};
  var char=$("char"),bub=$("bub"),greet=["Oi, eu sou o Caua! Tô começando agora.","Cheguei pra fazer o que sei.","Psst, estou aberto a estágio e projetos.","Pode parar de me cutucar :)"],n=-1,timer;
  char.addEventListener("click",function(){n=(n+1)%greet.length;bub.textContent=greet[n];bub.classList.add("on");clearTimeout(timer);timer=setTimeout(function(){bub.classList.remove("on")},2400)});
  var mq=matchMedia("(prefers-reduced-motion:reduce)"),px=0,py=0,last=-1e9,gx=0,gy=0,prev=performance.now(),nb=prev+1800,ba=-1e9,vis=true;
  addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY;last=performance.now()},{passive:true});
  addEventListener("blur",function(){last=-1e9});
  var sat=function(v){return v/Math.sqrt(1+v*v)},ap=function(c,t,d,r){return t+(c-t)*Math.exp(-r*d)};
  var tr=function(a,b){return "translate("+a.toFixed(2)+" "+b.toFixed(2)+")"};
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;prev=performance.now()}).observe(document.querySelector(".hero"));
  function frame(now){
    requestAnimationFrame(frame);if(!vis)return;
    var dt=Math.min(.05,(now-prev)/1e3);prev=now;
    var r=char.getBoundingClientRect(),cx=r.left+r.width*.5,cy=r.top+r.height*.48,tx=0,ty=0,still=mq.matches;
    if(now-last<3500){var reach=Math.max(innerWidth,innerHeight);tx=sat((px-cx)/(reach*.3));ty=sat((py-cy)/(reach*.26))}
    else if(!still){var t=now/1e3;tx=Math.sin(t*.45)*.55+Math.sin(t*1.1)*.1;ty=Math.sin(t*.31+1)*.25}
    var k=still?30:7;gx=ap(gx,tx,dt,k);gy=ap(gy,ty,dt,k);
    var br=still?0:Math.sin(now/620)*1.6;
    if(!still&&now>nb){ba=now;nb=now+(Math.random()<.2?260:2200+Math.random()*3200)}
    var s=(now-ba)/1e3,open=(s<0||s>.15)?1:1-Math.sin(Math.PI*s/.15)*.92;
    L.body.setAttribute("transform",tr(gx*4,br*.4));
    L.head.setAttribute("transform",tr(gx*10,gy*7+br)+" rotate("+(gx*4).toFixed(2)+" 300 560)");
    L.earL.setAttribute("transform","translate(138 380) scale("+(1+gx*.16).toFixed(3)+" 1) translate(-138 -380) "+tr(-gx*7,-gy*3));
    L.earR.setAttribute("transform","translate(462 380) scale("+(1-gx*.16).toFixed(3)+" 1) translate(-462 -380) "+tr(-gx*7,-gy*3));
    L.beanie.setAttribute("transform",tr(gx*13,gy*4));
    L.tag.setAttribute("transform",tr(gx*7,0));
    L.blush.setAttribute("transform",tr(gx*20,gy*14));
    L.face.setAttribute("transform",tr(gx*28,gy*(gy<0?11:20)));
    L.nose.setAttribute("transform",tr(gx*10,gy*7));
    L.brows.setAttribute("transform",tr(gx*3,gy*2+Math.min(0,gy)*3));
    L.eyes.setAttribute("transform",tr(gx*4,gy*4)+" translate(300 350) scale(1 "+open.toFixed(3)+") translate(-300 -350)");
  }
  requestAnimationFrame(frame);
  var pns=[].slice.call(document.querySelectorAll(".pn")),nav=document.querySelector(".nav"),fr=[].slice.call(document.querySelectorAll(".tunnel rect")),root=document.documentElement;
  addEventListener("pointermove",function(e){root.style.setProperty("--px",(e.clientX/innerWidth*2-1).toFixed(3));root.style.setProperty("--py",(e.clientY/innerHeight*2-1).toFixed(3))},{passive:true});
  function world(){
    var y=scrollY,H=innerHeight;nav.classList.toggle("on",y>H*.6);
    if(mq.matches)return;
    var p=y/H;
    fr.forEach(function(r,i){var k=(i+p*1.2)%8,w=50*Math.pow(1.6,k),h=w*.72;r.setAttribute("x",500-w/2);r.setAttribute("y",500-h/2);r.setAttribute("width",w);r.setAttribute("height",h);r.style.opacity=(Math.min(1,k/1.5)*Math.max(0,1-k/8)*.3).toFixed(3)});
    pns.forEach(function(el){var b=el.getBoundingClientRect(),d=(b.top+b.height/2-H/2)/H,a=Math.abs(d);
      el.style.transform="translate3d(0,0,"+(d>0?-d*700:-d*260).toFixed(0)+"px) rotateX("+(d*14).toFixed(2)+"deg)";
      el.style.opacity=Math.max(0,1-Math.max(0,a-.45)*1.4).toFixed(3)});
  }
  addEventListener("scroll",world,{passive:true});addEventListener("resize",world);world();
  document.getElementById("f").addEventListener("submit",function(e){e.preventDefault();location.href="mailto:seu@email.com?subject="+encodeURIComponent("Contato pelo portfólio: "+document.getElementById("fn").value)+"&body="+encodeURIComponent(document.getElementById("fm").value)});
})();
(function(){
var g=function(i){return document.getElementById(i)},gal=g("gal"),st=g("gst"),det=g("gdet"),pv=g("pv"),fr=[].slice.call(gal.querySelectorAll(".gt rect")),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* Para colocar foto ou vídeo: m:{k:"img" ou "video", s:"dados da mídia"} */
var P=[
{t:"Nome do projeto um",s:"Resumo de uma linha do que ele faz.",d:"Explique aqui o que o projeto faz, para quem ele serve e qual problema resolve. Conte também o que você aprendeu construindo.",l:["HTML","CSS","JavaScript"],u:"#",m:{k:"img",s:""}},
{t:"Nome do projeto dois",s:"Resumo de uma linha do que ele faz.",d:"Descreva as telas, as funções principais e como foi feito. Aqui entra o seu projeto com React.",l:["React","TypeScript","CSS"],u:"#",m:{k:"video",s:""}},
{t:"Nome do projeto três",s:"Resumo de uma linha do que ele faz.",d:"Conte o resultado final, os desafios que apareceram e como você resolveu. Coloque o link do site ou do repositório.",l:["JavaScript","Git","HTML"],u:"#",m:{k:"img",s:""}}],T=P.length;
var cards=[],offs=[],L={},cur=0,tgt=0,act=-1,run=false,prev=0,drag=false,pid=null,lx=0,mv=0,smp=[];
P.forEach(function(p,i){var c=document.createElement("div");c.className="gc";c._i=i;c.innerHTML='<div class="cv"></div><h4>'+p.t+'</h4><small>'+p.l.join(", ")+'</small>';st.appendChild(c);cards.push(c);offs.push(0)});
function clamp(v){return Math.max(0,Math.min((T-1)*L.step,v))}
function measure(){var w=st.clientWidth,h=st.clientHeight,cw=Math.max(130,Math.min(300,w*.3,h*.3)),R=Math.max(w*.85,cw*4.2);
 L={cw:cw,ch:cw/.62,R:R,step:cw*1.12/R,cx:w/2,cy:h*.4+R};cards.forEach(function(c){c.style.width=L.cw+"px";c.style.height=L.ch+"px"})}
function setAct(j){if(j===act)return;act=j;var p=P[j];det.innerHTML='<span class="tg"><b>0'+(j+1)+'/0'+T+'</b>Projeto</span><h3>'+p.t+'</h3><p>'+p.s+'</p><div class="tags">'+p.l.map(function(x){return"<span>"+x+"</span>"}).join("")+'</div><button class="cta" id="gview" type="button" style="cursor:pointer;font:900 16px var(--sans)">Ver projeto</button>'}
function media(m,t){return m&&m.s?(m.k==="video"?'<video src="'+m.s+'" controls playsinline loop muted autoplay></video>':'<img src="'+m.s+'" alt="Captura do projeto '+t+'">'):'<div class="ph"><i></i><i></i><i></i><b>Foto ou vídeo do projeto aqui</b></div>'}
function openP(j){var p=P[j];g("pvm").innerHTML=media(p.m,p.t);g("pvt").innerHTML='<span class="tg"><b>0'+(j+1)+'/0'+T+'</b>Projeto</span><h3>'+p.t+'</h3><p class="k">O que ele faz</p><p>'+p.d+'</p><p class="k">Linguagens usadas</p><div class="tags">'+p.l.map(function(x){return"<span>"+x+"</span>"}).join("")+'</div><a class="cta" href="'+p.u+'" target="_blank" rel="noopener">Abrir o projeto</a>';pv.classList.add("on");pv.scrollTop=0}
function closeP(){pv.classList.remove("on");g("pvm").innerHTML=""}
function tick(now){if(!run)return;requestAnimationFrame(tick);var dt=Math.min(.05,(now-prev)/1e3);prev=now;
 var rate=rm?30:drag?14:5.5;cur+=(tgt-cur)*(1-Math.exp(-rate*dt));
 for(var i=0;i<T;i++){var a=i*L.step-offs[i],f=Math.min(1,Math.abs(a)/(2*L.step)),r=rm?rate:Math.max(rate*(1-f*.85),rate*.6);
  offs[i]+=(cur-offs[i])*(1-Math.exp(-r*dt));a=i*L.step-offs[i];var c=cards[i];
  c.style.transform="translate3d("+(L.cx+L.R*Math.sin(a)-L.cw/2)+"px,"+(L.cy-L.R*Math.cos(a)-L.ch/2)+"px,0) rotate("+a+"rad)";c.style.zIndex=100+Math.round(a*1000)}
 setAct(Math.max(0,Math.min(T-1,Math.round(tgt/L.step))));
 if(!rm)fr.forEach(function(r,i){var k=(((i+cur*1.5)%8)+8)%8,w=50*Math.pow(1.6,k),h=w*.72;r.setAttribute("x",500-w/2);r.setAttribute("y",500-h/2);r.setAttribute("width",w);r.setAttribute("height",h);r.style.opacity=(Math.min(1,k/1.5)*Math.max(0,1-k/8)).toFixed(3)})}
function open(){if(gal.classList.contains("on"))return;gal.classList.add("on");document.body.style.overflow="hidden";measure();cur=tgt=L.step;offs=offs.map(function(){return cur});act=-1;run=true;prev=performance.now();requestAnimationFrame(tick);st.focus({preventScroll:true})}
function close(){if(!gal.classList.contains("on"))return;closeP();gal.classList.remove("on");document.body.style.overflow="";run=false}
function sync(){location.hash==="#galeria"?open():close()}
g("gopen").addEventListener("click",function(){location.hash="galeria"});
g("gback").addEventListener("click",function(){location.hash="projetos"});
g("pvx").addEventListener("click",closeP);
det.addEventListener("click",function(e){if(e.target.id==="gview")openP(act)});
g("gprev").addEventListener("click",function(){tgt=clamp(Math.round(tgt/L.step)*L.step-L.step)});g("gnext").addEventListener("click",function(){tgt=clamp(Math.round(tgt/L.step)*L.step+L.step)});
addEventListener("hashchange",sync);addEventListener("resize",function(){if(run)measure()});
document.addEventListener("keydown",function(e){if(!run)return;if(e.key==="Escape"){pv.classList.contains("on")?closeP():location.hash="projetos"}
 if(pv.classList.contains("on"))return;if(e.key==="ArrowRight"){e.preventDefault();tgt=clamp(Math.round(tgt/L.step)*L.step+L.step)}if(e.key==="ArrowLeft"){e.preventDefault();tgt=clamp(Math.round(tgt/L.step)*L.step-L.step)}if(e.key==="Enter")openP(act)});
function push(){var n=performance.now();smp.push({t:n,v:tgt});while(smp.length>2&&n-smp[0].t>90)smp.shift()}
st.addEventListener("pointerdown",function(e){drag=true;pid=e.pointerId;lx=e.clientX;mv=0;smp=[{t:performance.now(),v:tgt}];tgt=cur;st.setPointerCapture(pid);st.style.cursor="grabbing"});
st.addEventListener("pointermove",function(e){if(!drag||e.pointerId!==pid)return;var dx=e.clientX-lx;lx=e.clientX;mv+=Math.abs(dx);tgt=clamp(tgt-dx*1.2/L.R);push()});
function end(e){if(!drag||e.pointerId!==pid)return;drag=false;st.style.cursor="grab";push();
 if(mv<6){var el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest(".gc");if(c){if(c._i===act&&Math.abs(cur-c._i*L.step)<L.step*.3)openP(c._i);else tgt=clamp(c._i*L.step)}else tgt=clamp(Math.round(tgt/L.step)*L.step)}
 else{var a=smp[0],b=smp[smp.length-1],dt=(b.t-a.t)/1e3,th=0;if(dt>.008&&!rm)th=Math.max(-.6,Math.min(.6,(b.v-a.v)/dt/5.5));tgt=clamp(Math.round((tgt+th)/L.step)*L.step)}}
st.addEventListener("pointerup",end);st.addEventListener("pointercancel",end);
var wt;st.addEventListener("wheel",function(e){e.preventDefault();tgt=clamp(tgt+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*1.2/L.R);clearTimeout(wt);wt=setTimeout(function(){tgt=clamp(Math.round(tgt/L.step)*L.step)},140)},{passive:false});
sync();
})();
