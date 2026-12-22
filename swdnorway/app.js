"use strict";
/* ===== INNSTILLINGER ===== */
var EMAIL="seanmattehjelpern@gmail.com";
var WEB3FORMS_KEY="f108686b-cf83-47e0-badf-d4864bfc7b95";

/* Norsk ligger i index.html. Engelsk ligger her. */
var EN={
skip:"Skip to content",n1:"Our story",n2:"What we build",np:"Projects",n3:"How we work",n4:"Questions",nc:"Contact us",
h1:"We build the tool you’re missing.",lead:"Websites, apps and automations for individuals, small businesses and organisations. Tell us what takes too much time, and we’ll find a simple solution.",c1:"Send a request",c2:"Try what we build",
s1:"It started with helping my little brother.",s2:"He understood maths just fine, but getting the answer down on paper was what held him back. So I built a small tool: a grid, big buttons and ready-made symbols, so he could focus on thinking.",s3:"It worked better than I had dared hope. And it made me think about everyone else with a small, practical problem that a simple digital solution can remove.",s4:"Good tools don’t have to be big. They just have to fit the person using them.",
arkA:"Grid paper. Write with your keyboard or the buttons below.",
b1:"Try before you ask.",b2:"These are small samples of what we make. They work, so go ahead and press things.",
v1t:"Websites and apps",v1:"Websites, booking and small apps that run right in the browser, as good on a phone as on a PC.",v2t:"Internal tools",v2:"Gather numbers, lists and routines in one place, so your team can leave the spreadsheet nobody fully trusts.",v3t:"Automation",v3:"Stop copying, pasting and sending the same thing again and again. Let the machine handle the boring part.",v4t:"Integrations",v4:"Get the programs you already use to talk to each other, so data flows where it should.",
v5:"Got an idea but don’t know where to start? We can also help you work out what’s worth building.",v5l:"Ask for advice",
k0:"What does that boring task cost you?",ka:"Each time it takes",kb:"And you do it",kc:"hours a year",kd:"Add it to my request",ke:"Based on 46 working weeks and 7.5-hour days.",
p0:"Built and in use.",p1:"A maths tool for students who understand the subject but struggle to write and draw by hand. Big buttons, ready-made symbols, a grid and a handbook that reads aloud. Made for my little brother, now available to others.",p1m:"Windows app",pl1:"Visit MatteHjelpern",p1a:"MatteHjelpern: grid paper with numbers, shapes and an on-screen keyboard",
p2:"A performance app for Windows gamers. Tunes the system, tests the network and brings crosshair, aim trainer, game presets, volume mixer and clips together in one place. Every change can be undone in one click.",p2m:"Windows app, 3-day free trial",pl2:"Visit Define",p2a:"Define Optimization: dashboard with system status and quick actions",
p3:"An online design studio for posters, logos, banners and YouTube thumbnails. Animated front page, portfolio, fixed packages and an order form where you can attach your own images.",p3m:"Website in English. Designs are made with AI and refined by hand",pl3:"Visit EyeCatch",p3a:"EyeCatch Studios: front page with the text “Design that turns heads” and three posters",
r1:"From first message to finished tool.",r2t:"We understand the need",r2:"You tell us what’s difficult, in your own words. We ask questions until we see the whole picture.",r3t:"You get a proposal",r3:"Scope, timeline and price are settled before anything is built.",r4t:"We build, you try",r4:"We show progress along the way, so you can adjust while it’s still easy.",r5t:"We deliver and follow up",r5:"You get a short walkthrough and someone to ask when you wonder about something.",
q1:"What people ask.",q2t:"What does it cost?",q2:"It depends on what you need. Small tools and automations are often affordable, larger solutions cost more. After a short chat you get a concrete quote, so you know the price before we start.",q4t:"What about maintenance after delivery?",q4:"We can handle bug fixes and small adjustments after delivery. We agree on that together, so you know what you get.",q5t:"Do you take small projects?",q5:"Yes, gladly. Many of the best tools are small and do one thing well. You don’t need a big budget to get started.",q6t:"Do I need to know anything about technology?",q6:"No. Describe the problem in plain words and we’ll turn it into a solution. We explain everything without jargon.",q7t:"Who will I talk to?",q7:"The person who builds your solution, not a queue.",
c0:"Fill in the sentence, and we’ll take it from there.",l4:"Tell us a bit more",ph4:"What’s awkward today, and how do you wish it worked?",l2:"Your email",ph2:"you@email.com",send:"Send request",pv:"We usually reply within a day or two. Your details are only used to answer you, and reach us through the form service Web3Forms.",ok1:"Thanks, your message has been sent!",ok2:"We’ll reply as soon as we can, usually within a day or two.",dm:"Prefer to write directly?",or:"or",on:"on Instagram.",up:"Back to top",
title:"SWD Norway – we build the tool you’re missing",desc:"We build custom websites, apps and automations for individuals, small businesses and organisations. You know the price before we start."};

var lang="no",$=function(id){return document.getElementById(id);},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function L(no,en){return lang==="no"?no:en;}
function loc(){return lang==="no"?"nb-NO":"en-GB";}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function store(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var metaD=document.querySelector("meta[name=description]"),NOT=document.title,NOD=metaD.content;
var onLang=[];

function setLang(l){
  lang=l;document.documentElement.lang=l;
  [["data-i","textContent"],["data-ph","placeholder"],["data-a",null]].forEach(function(x){
    all("["+x[0]+"]").forEach(function(e){
      var attr=x[1]?null:(e.tagName==="IMG"?"alt":"aria-label"),get=function(){return attr?e.getAttribute(attr):e[x[1]];};
      if(e._no===undefined) e._no={};if(e._no[x[0]]===undefined) e._no[x[0]]=get();
      var v=l==="no"?e._no[x[0]]:(EN[e.getAttribute(x[0])]||e._no[x[0]]);
      if(attr) e.setAttribute(attr,v); else e[x[1]]=v;
    });
  });
  document.title=L(NOT,EN.title);metaD.content=L(NOD,EN.desc);
  var b=$("lang");b.textContent=L("EN","NO");b.lang=L("en","no");b.setAttribute("aria-label",L("Switch to English","Bytt til norsk"));
  $("tema").setAttribute("aria-label",L("Nattmodus","Night mode"));
  document.querySelector(".menu").setAttribute("aria-label",L("Meny","Menu"));
  onLang.forEach(function(f){f();});
}
$("lang").onclick=function(){setLang(lang==="no"?"en":"no");store("lang",lang);};

/* dag og natt */
var root=document.documentElement,themeC=document.querySelector("meta[name=theme-color]");
function tema(){var n=root.dataset.tema==="natt";$("tema").setAttribute("aria-pressed",n);themeC.content=n?"#07141b":"#d3e0e6";}
$("tema").onclick=function(){if(root.dataset.tema==="natt") delete root.dataset.tema; else root.dataset.tema="natt";store("tema",root.dataset.tema||"dag");tema();};
tema();

/* meny */
var nav=document.querySelector(".nav"),menu=document.querySelector(".menu");
function toggle(o){nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o);}
menu.onclick=function(){toggle(!nav.classList.contains("open"));};
$("links").onclick=function(e){if(e.target.closest("a")) toggle(false);};
addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){toggle(false);menu.focus();}});
function sc(){nav.classList.toggle("sc",scrollY>40);}addEventListener("scroll",sc,{passive:true});sc();

/* ===== rutepapiret ===== */
(function(){
  var C=11,R=5,given="3x+4=19",rows=["","","",""],r=0,won=false,paper=$("paper"),msg=$("arkmsg");
  var K=["7","8","9","+","x","(","4","5","6","−","=",")","1","2","3","·","0",","];
  function cell(ch,x,y,c){return '<i class="'+(c||"")+'" style="left:calc(var(--c)*'+x+');top:calc(var(--c)*'+y+')">'+esc(ch)+"</i>";}
  function draw(){
    var h="";given.split("").forEach(function(c,i){h+=cell(c,i+1,0,"given");});
    rows.forEach(function(s,y){var ok=s==="x=5"||s==="5=x";s.split("").forEach(function(c,i){h+=cell(c,i+1,y+1,ok?"win":"");});});
    if(!won) h+=cell("",Math.min(rows[r].length+1,C-1),r+1,"cur");
    paper.innerHTML=h;
    msg.textContent=won?L("Riktig, x er 5. Det var nettopp dette han trengte: å få svaret ned uten blyant.","Correct, x is 5. That was exactly what he needed: getting the answer down without a pencil.")
      :L("Prøv selv: finn x. Bruk knappene, eller tastaturet når arket er valgt.","Try it: find x. Use the buttons, or your keyboard when the paper is selected.");
    $("keys").innerHTML=K.map(function(k){return '<button type="button" data-k="'+k+'">'+k+"</button>";}).join("")+
      '<button type="button" class="wd" data-k="ny">'+(won?L("Start på nytt","Start over"):L("Ny linje","New line"))+'</button><button type="button" class="wd" data-k="bak">'+L("Slett","Delete")+"</button>";
  }
  function press(k){
    if(k==="ny"){if(won){rows=["","","",""];r=0;won=false;}else if(r<R-2&&rows[r]) r++;}
    else if(k==="bak"){if(rows[r]) rows[r]=rows[r].slice(0,-1);else if(r>0) r--;won=false;}
    else if(!won&&rows[r].length<C-1) rows[r]+=k;
    won=rows.some(function(s){return s==="x=5"||s==="5=x";});
    draw();
  }
  $("keys").onclick=function(e){var b=e.target.closest("button");if(!b) return;var k=b.dataset.k;press(k);var n=$("keys").querySelector('[data-k="'+k+'"]');if(n) n.focus({preventScroll:true});};
  paper.onkeydown=function(e){
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    var k={"-":"−","*":"·",".":",",X:"x",Enter:"ny",Backspace:"bak"}[e.key]||e.key;
    if(K.indexOf(k)>-1||k==="ny"||k==="bak"){e.preventDefault();press(k);}
  };
  onLang.push(draw);
})();

/* ===== arbeidsbenken ===== */
(function(){
  var tabs=all(".tab");
  tabs.forEach(function(t){t.onclick=function(){
    var was=t.getBoundingClientRect().top;
    tabs.forEach(function(o){var on=o===t;o.setAttribute("aria-expanded",on);$(o.getAttribute("aria-controls")).hidden=!on;});
    var d=t.getBoundingClientRect().top-was;if(Math.abs(d)>2&&innerWidth<=900) scrollBy({top:d,behavior:"instant"});
  };});

  /* 1: booking */
  var day=0,slot=null,booked=false,times=["09.00","10.30","12.00","13.30","15.00","16.30"],busy=[[1,3],[0,4],[2],[1,2,5],[0,3]];
  function days(){var a=[],d=new Date();while(a.length<5){d=new Date(d.getTime()+864e5);if(d.getDay()%6) a.push(d);}return a;}
  function when(){return days()[day].toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long"})+L(" kl. "," at ")+times[slot].replace(".",L(".",":"));}
  function d1(){
    var ds=days(),h;
    if(booked) h='<div class="done" tabindex="-1"><h3>'+L("Timen er din: ","It’s yours: ")+when()+'.</h3><p class="sub">'+L("I en ekte løsning får kunden en bekreftelse, og timen havner i kalenderen din.","In a real solution the customer gets a confirmation, and the slot lands in your calendar.")+'</p><button class="btn" type="button" data-x="ny">'+L("Bestill en til","Book another")+"</button></div>";
    else h="<h3>"+L("Bestill time","Book a slot")+'</h3><p class="sub">'+L("Slik kan bestilling se ut på nettsiden din. Velg dag og tid.","This is how booking could look on your website. Pick a day and time.")+'</p><div class="days">'+
      ds.map(function(d,i){return '<button type="button" data-d="'+i+'" aria-pressed="'+(i===day)+'">'+d.toLocaleDateString(loc(),{weekday:"short"}).replace(".","")+"<b>"+d.getDate()+"</b></button>";}).join("")+'</div><div class="slots">'+
      times.map(function(t,i){var b=busy[day].indexOf(i)>-1;return '<button type="button" data-s="'+i+'" aria-pressed="'+(i===slot)+'"'+(b?" disabled":"")+">"+t.replace(".",L(".",":"))+"</button>";}).join("")+
      '</div><div class="end"><button class="btn" type="button" data-x="ok"'+(slot===null?" disabled":"")+">"+L("Bestill timen","Book the slot")+"</button><p>"+(slot===null?L("Overstrøkne tider er opptatt.","Crossed-out times are taken."):cap(when()))+"</p></div>";
    $("d1").innerHTML=h;
  }
  function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
  $("d1").onclick=function(e){var b=e.target.closest("button");if(!b) return;var q=null;
    if(b.dataset.d){day=+b.dataset.d;slot=null;q='[data-d="'+day+'"]';}
    else if(b.dataset.s){slot=+b.dataset.s;q='[data-s="'+slot+'"]';}
    else if(b.dataset.x==="ok"){booked=true;q=".done";}
    else{booked=false;slot=null;q='[data-d="'+day+'"]';}
    d1();var n=$("d1").querySelector(q);if(n) n.focus({preventScroll:true});};

  /* 2: oversikt */
  var v=[42,38,55,61,94],MAX=120;
  function d2(){
    var n=L(["Mandag","Tirsdag","Onsdag","Torsdag","Fredag"],["Monday","Tuesday","Wednesday","Thursday","Friday"]);
    $("d2").innerHTML="<h3>"+L("Salg denne uka","Sales this week")+'</h3><p class="sub">'+L("Dra i stolpene. Tallene under følger med.","Drag the bars. The numbers below follow along.")+'</p><div class="bars">'+
      n.map(function(x,i){return "<label><span>"+(innerWidth<560?x.slice(0,3):x)+'</span><input type="range" aria-label="'+x+'" min="0" max="'+MAX+'" value="'+v[i]+'" data-n="'+i+'"><output></output></label>';}).join("")+
      '</div><div class="kpi"><div><span>'+L("Totalt","Total")+'</span><b id="k1"></b></div><div><span>'+L("Snitt per dag","Daily average")+'</span><b id="k2"></b></div><div><span>'+L("Beste dag","Best day")+'</span><b id="k3"></b></div></div>';
    sum(n);$("d2").oninput=function(e){v[+e.target.dataset.n]=+e.target.value;sum(n);};
  }
  function sum(n){
    all("input",$("d2")).forEach(function(i,k){i.style.setProperty("--p","calc("+v[k]/MAX*100+"% + "+(10-14*v[k]/MAX)+"px)");i.nextElementSibling.textContent=v[k];});
    var t=v.reduce(function(a,b){return a+b;},0),m=Math.max.apply(0,v);
    $("k1").textContent=t;$("k2").textContent=(t/5).toLocaleString(loc(),{maximumFractionDigits:1});$("k3").textContent=m?n[v.indexOf(m)]:"–";
  }

  /* 3: automatisering */
  var ex=function(){return L("Hei! Kan jeg bestille 12 kanelboller til fredag kl 10? Hilsen Kari\nTrenger 3 brød på lørdag. Mvh Ola\nHalla, 20 rundstykker til møtet kl 08.30 takk! Hilsen Amir","Hi! Can I order 12 cinnamon buns for Friday at 10? Regards, Kari\nI need 3 loaves on Saturday. Thanks, Ola\nHey, 20 rolls for the meeting at 08:30 please! Regards, Amir");};
  function parse(s){
    var q=s.match(/(?:^|[^\d.:])(\d+)\s*(?:stk\.?\s+|x\s+)?([a-zæøå-]+(?:\s+(?:buns|cakes|bread|coffees?)\b)?)/i);
    var t=s.match(/(?:kl\.?|at)\s*(\d{1,2})(?:[.:](\d{2}))?/i);
    var d=s.match(/\b(mandag|tirsdag|onsdag|torsdag|fredag|lørdag|søndag|monday|tuesday|wednesday|thursday|friday|saturday|sunday|i morgen|tomorrow|i dag|today)/i);
    var n=s.match(/(?:hilsen|mvh\.?|regards,?|thanks,?|from|fra)\s+([A-ZÆØÅ][\wæøåÆØÅ-]*)/i);
    return {n:n&&n[1],q:q&&q[1],w:q&&q[2],d:d&&d[1].toLowerCase(),t:t&&("0"+t[1]).slice(-2)+L(".",":")+(t[2]||"00")};
  }
  function d3(){
    $("d3").innerHTML="<h3>"+L("Fra rotete meldinger til ryddig liste","From messy messages to a tidy list")+'</h3><p class="sub">'+L("Endre meldingene hvis du vil. Én per linje.","Change the messages if you like. One per line.")+'</p><textarea id="inn" aria-label="'+L("Meldinger","Messages")+'" spellcheck="false"></textarea><div class="end" style="margin-top:0"><button class="btn" type="button" id="sort">'+L("Sorter meldingene","Sort the messages")+'</button></div><div class="tw" id="ut" aria-live="polite"></div>';
    $("inn").value=ex();
    $("sort").onclick=function(){
      var ls=$("inn").value.split("\n").filter(function(x){return x.trim();}),mi='<span class="miss">'+L("mangler","missing")+"</span>";
      $("ut").innerHTML=ls.length?"<table><thead><tr>"+L(["Navn","Antall","Vare","Dag","Tid"],["Name","Qty","Item","Day","Time"]).map(function(x){return "<th>"+x+"</th>";}).join("")+"</tr></thead><tbody>"+
        ls.map(function(l){var p=parse(l);return "<tr>"+[p.n,p.q,p.w,p.d,p.t].map(function(x){return "<td>"+(x?esc(x):mi)+"</td>";}).join("")+"</tr>";}).join("")+"</tbody></table>":"<p>"+L("Skriv minst én melding først.","Write at least one message first.")+"</p>";
    };
  }

  /* 4: integrasjoner */
  var stock=12,inv=1041,tm=[],state=0;
  function flowRows(){return [
    [L("Nettbutikken","Online shop"),L("Venter på en ordre","Waiting for an order"),L("Ordre mottatt: 1 ullgenser","Order received: 1 wool sweater")],
    [L("Regnskapet","Accounting"),L("Ingen nye bilag","No new entries"),L("Faktura "+inv+" er opprettet","Invoice "+inv+" created")],
    [L("Lageret","Stock"),L(stock+" gensere igjen",stock+" sweaters left"),L((stock-1)+" gensere igjen",(stock-1)+" sweaters left")],
    [L("Kunden","Customer"),L("Har ikke fått beskjed","Not notified yet"),L("SMS sendt: «Genseren er på vei!»","Text sent: “Your sweater is on its way!”")]];}
  function d4(){
    tm.forEach(clearTimeout);tm=[];state=0;
    $("d4").innerHTML="<h3>"+L("Én ordre, fire systemer","One order, four systems")+'</h3><p class="sub">'+L("Send en ordre og se hva som skjer uten at noen løfter en finger.","Send an order and see what happens without anyone lifting a finger.")+'</p><ol class="flow" aria-live="polite">'+flowRows().map(function(x){return "<li><b>"+x[0]+"</b><span>"+x[1]+"</span></li>";}).join("")+'</ol><div class="end"><button class="btn" type="button" id="ordre">'+L("Send en ordre","Send an order")+"</button></div>";
    $("ordre").onclick=function(){
      var b=this;if(state===2){stock=stock>2?stock-1:12;inv++;d4();$("ordre").focus({preventScroll:true});$("ordre").click();return;}
      state=1;b.disabled=true;var rs=flowRows();
      all(".flow li").forEach(function(li,i){tm.push(setTimeout(function(){li.className="on";li.lastChild.textContent=rs[i][2];if(i===3){state=2;b.disabled=false;b.textContent=L("Send en til","Send another");}},i*650));});
    };
  }
  onLang.push(d1,d2,d3,d4);
})();

/* ===== tidskalkulator ===== */
var hrs=0;
function calc(){
  var m=+$("rm").value,u=+$("ru").value;hrs=Math.round(m*u*46/60);
  [["rm",5,120],["ru",1,25]].forEach(function(x){$(x[0]).style.setProperty("--p",(+$(x[0]).value-x[1])/(x[2]-x[1])*100+"%");});
  $("om").textContent=m+L(" minutter"," minutes");
  $("ou").textContent=u===1?L("1 gang i uka","once a week"):u+L(" ganger i uka"," times a week");
  $("on").textContent=hrs.toLocaleString(loc());
  var d=Math.round(m*u*46/60/7.5);
  $("od").textContent=d<1?L("Det er under en arbeidsdag.","That’s less than one working day."):L("Det er omtrent "+d+(d===1?" hel arbeidsdag.":" hele arbeidsdager."),"That’s about "+d+(d===1?" full working day.":" full working days."));
}
$("rm").oninput=$("ru").oninput=calc;onLang.push(calc);
$("ob").onclick=function(){
  sel("need",2);
  var m=$("ms"),line=L("Vi har en oppgave som tar "+$("om").textContent+", "+$("ou").textContent+". Det blir rundt "+hrs+" timer i året. Oppgaven er: ","We have a task that takes "+$("om").textContent+", "+$("ou").textContent+". That’s around "+hrs+" hours a year. The task is: ");
  if(!m.value.trim()||m.dataset.auto) {m.value=line;m.dataset.auto=1;}
  $("kontakt").scrollIntoView();setTimeout(function(){m.focus({preventScroll:true});m.setSelectionRange(m.value.length,m.value.length);},600);
};
$("ms").addEventListener("input",function(){delete this.dataset.auto;});

/* ===== kontakt: setningen ===== */
var pick={who:0,need:0,time:0,bud:0},nm="",OPT={
who:[["en privatperson","an individual"],["en gründer","a founder"],["en liten bedrift","a small business"],["en organisasjon eller et team","an organisation or team"]],
need:[["en nettside eller app","a website or app"],["et internt verktøy","an internal tool"],["å automatisere noe","something automated"],["å koble sammen systemer","systems connected"],["råd om en idé","advice on an idea"]],
time:[["haster ikke","is no rush"],["bør være klart innen en måned","should be ready within a month"],["haster","is urgent"]],
bud:[["ikke bestemt","not decided"],["under 5 000 kr","under NOK 5,000"],["5 000–20 000 kr","NOK 5,000–20,000"],["over 20 000 kr","over NOK 20,000"]]};
function opt(k,i){return OPT[k][i][lang==="no"?0:1];}
function mad(){
  function s(k,l){return '<select data-k="'+k+'" aria-label="'+l+'">'+OPT[k].map(function(_,i){return "<option"+(i===pick[k]?" selected":"")+' value="'+i+'">'+opt(k,i)+"</option>";}).join("")+"</select>";}
  $("mad").innerHTML=L("Hei! Jeg heter ","Hi! My name is ")+'<input id="nm" autocomplete="name" aria-label="'+L("Navnet ditt","Your name")+'" placeholder="'+L("navnet ditt","your name")+'" aria-describedby="e-nm">'+
    L(" og er "," and I’m ")+s("who",L("Hvem du er","Who you are"))+L(". Jeg trenger ",". I need ")+s("need",L("Hva du trenger","What you need"))+L(". Det ",". It ")+s("time",L("Når","When"))+L(", og budsjettet er ",", and the budget is ")+s("bud",L("Budsjett","Budget"))+'.<span class="er" id="e-nm" aria-live="polite"></span>';
  $("nm").value=nm;fitAll();
}
/* gjør feltet like bredt som det valgte ordet */
var ruler=document.createElement("span");ruler.style.cssText="position:absolute;visibility:hidden;white-space:pre;left:0;top:0";document.body.appendChild(ruler);
function fitAll(){all("select",$("mad")).forEach(function(e){var c=getComputedStyle(e);ruler.style.font=c.font;ruler.style.letterSpacing=c.letterSpacing;ruler.textContent=e.options[e.selectedIndex].text;e.style.width=Math.ceil(ruler.offsetWidth+parseFloat(c.paddingRight)+8)+"px";});ruler.textContent="";}
$("mad").addEventListener("change",function(e){if(e.target.dataset.k){pick[e.target.dataset.k]=+e.target.value;fitAll();}});
$("mad").addEventListener("input",function(e){if(e.target.id==="nm") nm=e.target.value;});
addEventListener("resize",fitAll);if(document.fonts) document.fonts.ready.then(fitAll);
function sel(k,i){pick[k]=i;var e=$("mad").querySelector('[data-k="'+k+'"]');e.value=i;fitAll();}
all("[data-need]").forEach(function(a){a.addEventListener("click",function(){sel("need",+a.dataset.need);});});
onLang.push(mad);

all(".mail").forEach(function(a){a.textContent=EMAIL;a.href="mailto:"+EMAIL;});
function err(k){return {nm:L("Skriv inn navnet ditt i setningen.","Add your name to the sentence."),em:L("Skriv inn en gyldig e-postadresse, så vi kan svare.","Enter a valid email address so we can reply."),ms:L("Skriv noen ord om hva du trenger.","Write a few words about what you need."),send:L("Meldingen ble ikke sendt. Prøv igjen, eller skriv til "+EMAIL+".","The message wasn’t sent. Try again, or write to "+EMAIL+".")}[k];}
var f=$("f");
function bad(id,c){$("e-"+id).textContent=c?err(id):"";$(id).setAttribute("aria-invalid",c);return c;}
f.addEventListener("submit",function(ev){
  ev.preventDefault();
  var em=$("em").value.trim(),ms=$("ms").value.trim();nm=$("nm").value.trim();
  var e=[bad("nm",!nm),bad("ms",ms.length<5),bad("em",!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em))];
  if(e.indexOf(true)>-1){f.querySelector("[aria-invalid=true]").focus();return;}
  if(f.botcheck.checked) return;
  var b=$("go");$("e-send").textContent="";b.disabled=true;b.textContent=L("Sender …","Sending …");
  function no(k){return OPT[k][pick[k]][0];}
  fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({
    access_key:WEB3FORMS_KEY,from_name:"SWD Norway",subject:"Forespørsel fra "+nm+": "+no("need"),name:nm,email:em,message:ms,"hvem":no("who"),"trenger":no("need"),"tid":no("time"),"budsjett":no("bud"),"språk":lang})})
  .then(function(r){return r.json();}).then(function(j){if(!j.success) throw 0;f.hidden=true;$("ok").hidden=false;$("ok").focus();})
  .catch(function(){$("e-send").textContent=err("send");})
  .then(function(){b.disabled=false;b.textContent=L("Send forespørsel",EN.send);});
});
f.addEventListener("input",function(e){var t=e.target;if(t.getAttribute("aria-invalid")==="true"){t.setAttribute("aria-invalid","false");$("e-"+t.id).textContent="";}});

/* start */
var q=new URLSearchParams(location.search).get("lang"),sv=null;try{sv=localStorage.getItem("lang");}catch(e){}
setLang((q||sv)==="en"?"en":"no");
