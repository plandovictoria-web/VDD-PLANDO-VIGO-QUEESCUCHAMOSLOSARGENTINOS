
var FOTOS = { emilia:"img/img01.jpg", luckra:"img/img02.jpg", luis:"img/img03.jpg", sombrero:"img/img04.jpg", shakira:"img/img44.png", olivia:"img/img45.png" };
var $ = function(id){ return document.getElementById(id); };
var clamp = function(x,a,b){ return Math.min(b||1, Math.max(a||0, x)); };
var lerp = function(a,b,t){ return a + (b-a)*t; };
var suave = function(t){ return t*t*(3-2*t); };
var salida = function(t){ var c=1.70158; t=t-1; return 1+t*t*((c+1)*t+c); };

/* rayos del sol */
(function(){
  var g=$("rayos"), NS="http://www.w3.org/2000/svg", N=32;
  for (var i=0;i<N;i++){
    var a=i*2*Math.PI/N-Math.PI/2, od=i%2===1, r0=188, r1=od?330:420;
    var c=Math.cos(a), s=Math.sin(a), d="";
    for (var k=0;k<=24;k++){
      var t=k/24, r=r0+(r1-r0)*t, o=od?Math.sin(t*Math.PI*3)*9:Math.sin(t*Math.PI*2)*4;
      d+=(k?"L":"M")+(c*r-s*o).toFixed(1)+" "+(s*r+c*o).toFixed(1)+" ";
    }
    var p=document.createElementNS(NS,"path"); p.setAttribute("d",d);
    p.setAttribute("stroke-width",od?20:26); g.appendChild(p);
  }
})();

/* puntos amarillos: [x0,y0,tam0, x1,y1,tam1, desaparece] */
var PUNTOS=[[128,171,54,368,221,54],[1555,114,54,1361,250,54],[1297,285,54,974,859,54],
  [1324,639,54,1641,926,54],[1479,792,28,1544,772,28],[1653,1057,54,1700,1100,54,1],[256,931,124,228,921,64]];
PUNTOS.forEach(function(p){ var d=document.createElement("div"); d.className="punto"; $("puntos").appendChild(d); p.el=d; });

/* ARGENTINOS */
var LET=[]; "ARGENTINOS".split("").forEach(function(ch){ var s=document.createElement("span"); s.textContent=ch; $("argentinos").appendChild(s); LET.push(s); });

/* ventanitas: [clase, nombre, foto, año, cx, cy, escala, aparece] */
var WINS=[
 ["azul","LUIS MIGUEL . JPG","luis","1982",1471.5,764,.975,.38],
 ["","EMILIA","emilia","2018",363,298.5,1,.50],
 ["azul","SHAKIRA . JPG","shakira","1991",1598,520.5,.525,.62],
 ["","LUCK RA","luckra","2020",610,761.5,1,.74],
 ["","OLIVIA RODRIGO","olivia","2021",1248.5,320.5,.5,.86]
];
WINS.forEach(function(w){
  var d=document.createElement("div"); d.className="win "+w[0];
  var bar = w[0]==="azul" ? '<div class="bar"><span class="nom">'+w[1]+'</span><span class="ast">*</span></div>'
                          : '<div class="bar"><span>'+w[1]+'</span><span class="ico"><i></i><i></i></span></div>';
  d.innerHTML=bar+'<div class="raya"></div><div class="foto"><img alt="" src="'+FOTOS[w[2]]+'"></div><div class="cap">En el top desde : <u>'+w[3]+'</u></div>';
  $("ventanas").appendChild(d); w.el=d;
});

/* medidas */
var W=[$("w0"),$("w1"),$("w2")], M={};
function medir(){
  var A=$("argentinos"); A.style.fontSize="200px";
  var ancho=A.getBoundingClientRect().width / escala();
  A.style.fontSize=(200*1534/ancho)+"px";
  var h=A.offsetHeight; A.style.top=(545-h/2)+"px";
  M.w=W.map(function(e){ return e.offsetWidth; }); M.h=W[0].offsetHeight;
}
function escala(){ return Math.min(document.documentElement.clientWidth/1728, innerHeight/1117); }
function ajustar(){
  var k=escala(), t="translate(-50%,-50%) scale("+k+")";
  $("pantalla").style.transform=t; $("st2").style.transform=t;
  var ex=Math.max(0,(document.documentElement.clientWidth/k-1728)/2);
  $("st2").style.setProperty("--ex",ex+"px");
  Array.prototype.forEach.call(document.querySelectorAll(".stg"),function(e){ e.style.transform=t; e.style.setProperty("--ex",ex+"px"); });
}

/* grupo que se desvanece cuando el sol hace zoom */
(function(){
  var F=document.createElement("div"); F.id="fade"; F.style.cssText="position:absolute;inset:0";
  ["puntos","w0","w1","w2","argentinos","sub","ventanas"].forEach(function(id){ F.appendChild($(id)); });
  $("pantalla").appendChild(F);
})();

/* ===== portada armada con las piezas del diseño (img/portada) ===== */
var PD={"sol1": [425.0, 134.0, 878.0, 880.0], "sol2": [646.0, 325.0, 427.5, 427.0], "creditos": [324.0, 89.0, 1077.5, 35.5], "que1": [68.0, 474.0, 314.0, 144.5], "esc1": [473.5, 519.0, 791.0, 92.0], "los1": [1422.5, 511.0, 221.0, 91.0], "que2": [85.5, 71.5, 107.5, 52.5], "esc2": [740.0, 90.0, 265.5, 35.0], "los2": [1559.0, 81.0, 76.0, 34.5], "sub": [108.0, 999.0, 1497.0, 36.5], "letras": [[86.5, 457.5, 144.5, 171.0], [241.0, 457.5, 144.0, 171.0], [394.0, 457.5, 145.0, 171.0], [548.5, 457.5, 144.0, 171.0], [702.5, 457.5, 144.0, 171.0], [856.5, 457.5, 144.5, 171.0], [1036.5, 457.5, 92.5, 171.0], [1163.5, 457.5, 144.5, 171.0], [1318.0, 457.5, 144.0, 171.0], [1472.0, 457.5, 143.5, 171.0]], "puntos1": [["punto1_0", 1596.5, 118.5, 63.0, 63.0], ["punto1_1", 131.5, 177.5, 63.0, 63.0], ["punto1_2", 1331.5, 296.5, 63.0, 63.0], ["punto1_3", 1360.5, 658.5, 63.0, 63.0], ["punto1_4", 1518.0, 814.5, 34.0, 33.0], ["punto1_5", 261.0, 957.0, 130.0, 130.0], ["punto1_6", 1697.5, 1086.5, 61.0, 61.0]], "puntos2": [["punto2_0", 369.5, 224.5, 63.0, 63.0], ["punto2_1", 1361.5, 253.5, 63.0, 63.0], ["punto2_2", 1538.0, 772.5, 34.0, 33.0], ["punto2_3", 973.5, 859.5, 63.0, 63.0], ["punto2_4", 229.0, 921.0, 70.0, 70.0], ["punto2_5", 1640.5, 924.5, 63.0, 63.0]]};
var PR="img/portada/";
function capa(src,b,cls){
  var im=document.createElement("img"); im.src=PR+src+".webp"; im.alt=""; im.className="cp"+(cls?" "+cls:"");
  im.style.left=b[0]+"px"; im.style.top=b[1]+"px"; im.style.width=b[2]+"px"; im.style.height=b[3]+"px"; return im;
}
function centro(b){ return [b[0]+b[2]/2, b[1]+b[3]/2]; }
var PORT={};
(function(){
  var pan=$("pantalla"), F=$("fade");
  /* fondo con la textura, repetida en espejo hacia los costados para que no se corte */
  var fo=document.createElement("div"); fo.id="fondo";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var t=capa("fondo",[i*1728,j*1117,1728,1117]);
    if (i||j) t.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")";
    fo.appendChild(t);
  }
  pan.insertBefore(fo,pan.firstChild);
  /* créditos */
  PORT.cred=capa("creditos",PD.creditos); pan.insertBefore(PORT.cred,$("sol"));
  /* sol: el grande (pantalla 1) y el chico (pantalla 2), dentro del mismo contenedor */
  var c1=centro(PD.sol1), c2=centro(PD.sol2), K=PD.sol2[2]/PD.sol1[2];
  var so=document.createElement("div"); so.id="solimg"; so.style.transformOrigin=c1[0]+"px "+c1[1]+"px";
  so.appendChild(capa("sol1",PD.sol1));
  var b2=PD.sol2, l2=[c1[0]+(b2[0]-c2[0])/K, c1[1]+(b2[1]-c2[1])/K, b2[2]/K, b2[3]/K];
  PORT.sol2=capa("sol2",l2); PORT.sol2.style.opacity=0; so.appendChild(PORT.sol2);
  PORT.sol1=so.firstChild;
  pan.insertBefore(so,$("sol").nextSibling);
  PORT.so=so; PORT.c1=c1; PORT.c2=c2; PORT.K=K;
  /* capas dentro del grupo que se desvanece con el zoom */
  var ven=$("ventanas");
  /* puntos: [punto en pantalla 1, punto en pantalla 2 (null = desaparece)] */
  PORT.pts=[[1,0],[0,1],[2,3],[3,5],[4,2],[6,null],[5,4]].map(function(p){
    var a=PD.puntos1[p[0]], b=p[1]===null?null:PD.puntos2[p[1]];
    var d=document.createElement("div"); d.className="cpt";
    var ia=document.createElement("img"); ia.src=PR+a[0]+".webp"; ia.alt=""; d.appendChild(ia);
    var ib=null; if (b){ ib=document.createElement("img"); ib.src=PR+b[0]+".webp"; ib.alt=""; ib.style.opacity=0; d.appendChild(ib); }
    F.insertBefore(d,ven); return {el:d,a:a,b:b,ia:ia,ib:ib};
  });
  /* títulos: versión grande y versión chica de cada palabra */
  PORT.pal=["que","esc","los"].map(function(n){
    var g=capa(n+"1",PD[n+"1"],"mul tr"), c=capa(n+"2",PD[n+"2"],"mul tr"); c.style.opacity=0;
    F.insertBefore(g,ven); F.insertBefore(c,ven);
    return {g:g,c:c,c1:centro(PD[n+"1"]),c2:centro(PD[n+"2"]),k:PD[n+"2"][2]/PD[n+"1"][2]};
  });
  /* ARGENTINOS letra por letra */
  PORT.let=PD.letras.map(function(b,i){ var im=capa("letra"+i,b,"mul tr"); im.style.opacity=0; F.insertBefore(im,ven); return im; });
  PORT.sub=capa("sub",PD.sub); PORT.sub.style.opacity=0; F.insertBefore(PORT.sub,ven);
})();
function dibujarPortada(t1,tf,pp){
  var f=1-clamp(tf/.25); PORT.cred.style.opacity=f;
  /* sol */
  var s=lerp(1,PORT.K,t1), dx=lerp(0,PORT.c2[0]-PORT.c1[0],t1), dy=lerp(0,PORT.c2[1]-PORT.c1[1],t1);
  PORT.so.style.transform="translate("+dx+"px,"+dy+"px) scale("+s+")";
  var x2=clamp((t1-.6)/.4); PORT.sol2.style.opacity=x2; PORT.sol1.style.opacity=x2>=1?0:1;
  /* puntos: se van cuando aparece la primera ventana (pantalla 3 de Figma) */
  var sinPuntos=suave(clamp((pp-.355)/.03));
  PORT.pts.forEach(function(p){
    var b=p.b||p.a, x=lerp(p.a[1],b[1],t1), y=lerp(p.a[2],b[2],t1), w=lerp(p.a[3],b[3],t1), h=lerp(p.a[4],b[4],t1);
    p.el.style.width=w+"px"; p.el.style.height=h+"px"; p.el.style.transform="translate("+(x-w/2)+"px,"+(y-h/2)+"px)";
    if (p.ib){ p.ib.style.opacity=clamp(t1/.5); p.ia.style.opacity=1-clamp((t1-.5)/.5); }
    else p.el.style.opacity=1-t1;
    p.el.style.visibility=sinPuntos>=1?"hidden":"";
    if (p.ib) p.el.style.opacity=1-sinPuntos;
  });
  /* títulos */
  var x=clamp((t1-.6)/.4);
  PORT.pal.forEach(function(w){
    var cx=lerp(w.c1[0],w.c2[0],t1), cy=lerp(w.c1[1],w.c2[1],t1);
    w.g.style.transform="translate("+(cx-w.c1[0])+"px,"+(cy-w.c1[1])+"px) scale("+lerp(1,w.k,t1)+")";
    w.c.style.transform="translate("+(cx-w.c2[0])+"px,"+(cy-w.c2[1])+"px) scale("+lerp(1/w.k,1,t1)+")";
    w.g.style.opacity=1-x; w.c.style.opacity=x;
  });
  /* ARGENTINOS */
  var u=clamp((t1-.3)/.7);
  PORT.let.forEach(function(im,i){
    var a=clamp((u*13-i)/3), e=suave(a);
    im.style.opacity=e; im.style.transform="translateY("+((1-e)*90)+"px) scale("+lerp(.7,1,e)+")";
  });
  PORT.sub.style.opacity=clamp((t1-.75)/.25);
}

function dibujarB(q){
  $("fade").style.opacity=1-clamp(q/.3);
  if (q>0){
    var e=Math.pow(clamp(q/.65),2.2), sc=lerp(.455,14,e);
    $("sol").style.transform="translate(366px,45px) scale("+sc+")";
    PORT.so.style.transform="translate("+(PORT.c2[0]-PORT.c1[0])+"px,"+(PORT.c2[1]-PORT.c1[1])+"px) scale("+(PORT.K*sc/.455)+")";
  }
  PORT.so.classList.toggle("zoom",q>0);
  /* cuando el sol ya llenó la pantalla, la cámara se aleja desde el escritorio y aparece la computadora */
  dibujarPC(clamp((q-.5)/.35));
}

/* página de Mari (2001): mensajes que suben al scrollear */
var AV="img/img05.png";
var MSG=[
 ["???","Hola! Soy <b>Mari</b> ₍₍≽(-˘ ˘-)≼₎₎",330,.22],
 ["Mari","Me encanta escuchar música desde que soy chica!!! Mi artista favorita es <b>Shakira</b>.",580,.45],
 ["Mari","Desde que mis papás me regalaron el <b>MP3</b> escucho música en todos lados",830,.68]
];
MSG.forEach(function(m){
  var d=document.createElement("div"); d.className="bub"; d.style.top=m[2]+"px";
  d.innerHTML='<div class="cuerpo"><div class="cab"><b>'+m[0]+'</b><span>*</span></div><p>'+m[1]+'</p></div><div class="av"><img alt="" src="'+AV+'"></div>';
  $("sc3").appendChild(d); m.el=d;
});
function dibujarC(c){
  $("p2").style.opacity=suave(clamp((c-.02)/.06));
  $("cap1").style.opacity=0; $("tit2").style.opacity=0; $("ilus").style.opacity=0;
  $("sc3").style.opacity=clamp((c-.04)/.08);
  var a=suave(clamp((c-.08)/.14)), im=$("mimg");
  im.style.opacity=a; im.style.transform="scale("+lerp(.94,1,a)+")";
  var an=clamp((c-.12)/.1);
  $("anio").style.opacity=an;
  $("t3").style.opacity=an*(1-clamp((c-.45)/.08));
  for (var i=0;i<5;i++){
    var g=$("g"+i); g.style.opacity=.65*clamp((c-.1)/.15);
    g.style.transform="translateY("+(-c*(180+i*90))+"px) rotate("+(c*90*(i%2?1:-1))+"deg)";
  }
  MSG.forEach(function(m){
    var t=clamp((c-m[3])/.12), e=1-Math.pow(1-t,3);
    m.el.style.opacity=clamp(t*3); m.el.style.transform="translateY("+((1-e)*170)+"px)";
  });
}

var S=.28, ini=[68,461,1384], objetivo=null;
function dibujar(p){
  var t1=suave(clamp(p/.3)), tf=clamp(p/.3);
  dibujarPortada(t1,tf,p);
  // créditos y recuadro
  var f=1-clamp(tf/.25); $("ph").style.opacity=f; $("cr").style.opacity=f;
  // sol
  var sc=lerp(1,.455,t1), cx=lerp(836,866,t1), cy=lerp(564,545,t1);
  $("sol").style.transform="translate("+(cx-500)+"px,"+(cy-500)+"px) scale("+sc+")";
  // puntos
  PUNTOS.forEach(function(q){
    var x=lerp(q[0],q[3],t1), y=lerp(q[1],q[4],t1), z=lerp(q[2],q[5],t1);
    q.el.style.width=z+"px"; q.el.style.height=z+"px";
    q.el.style.transform="translate("+(x-z/2)+"px,"+(y-z/2)+"px)";
    q.el.style.opacity=q[6]?1-t1:1;
  });
  // palabras del título
  var fin=[function(w){return 85+w*S/2;}, function(){return 873;}, function(w){return 1636-w*S/2;}];
  W.forEach(function(e,i){
    var w=M.w[i], x0=ini[i]+w/2, x1=fin[i](w), s=lerp(1,S,t1);
    var x=lerp(x0,x1,t1), y=lerp(548,99,t1);
    e.style.transform="translate("+(x-w/2)+"px,"+(y-M.h/2)+"px) scale("+s+")";
  });
  // ARGENTINOS letra por letra
  var u=clamp((t1-.3)/.7);
  LET.forEach(function(s,i){
    var a=clamp((u*13-i)/3), e=suave(a);
    s.style.opacity=e; s.style.transform="translateY("+((1-e)*90)+"px) scale("+lerp(.7,1,e)+")";
  });
  $("sub").style.opacity=clamp((t1-.75)/.25);
  // ventanitas
  WINS.forEach(function(w){
    var a=clamp((p-w[7])/.08), k=lerp(.75,1,salida(a));
    w.el.style.opacity=clamp(a*2.5);
    w.el.style.transform="translate("+(w[4]-166)+"px,"+(w[5]-200.5)+"px) scale("+(w[6]*k)+")";
  });
}

/* ===== página de Meli (2026) + transición en mosaico ===== */
var MELI_IMG="img/img06.png";
var FIL=[["????","HOLIIIII!!! ❤️❤️❤️ soy Meli",354,.22],["MELI","A mi también me encanta escuchar música",491,.38],
  ["MELI","Yo amo escuchar a Emilia y a Taylor Swift",639,.54],["MELI","Una pregunta...",776,.70],["MELI","¿Qué es un MP3?",923,.84]];
var COLS=30, ROWS=18, CEL=[], COLORES=["#FF2B7B","#FF4B72","#FF8FB0","#FF7BFF"];
(function(){
  var filas="";
  FIL.forEach(function(f,i){
    filas+='<div class="fila" style="top:'+f[2]+'px"><div class="av3"></div><div class="vent"><div class="tb"><b class="nm">'+f[0]+'</b><span><i></i><i></i></span></div><p>'+f[1]+'</p></div></div>';
  });
  var P=document.createElement("div"); P.id="p3";
  P.innerHTML='<div id="meli"><div class="stg" id="st3a">'+
    '<div id="grid3"></div><div class="sq3" style="left:10px;top:649px"></div><div class="sq3" style="left:295px;top:934px"></div>'+
    '<div class="trama" style="left:100px;top:0;width:300px;height:520px"></div><div class="trama" style="left:300px;top:660px;width:150px;height:440px"></div>'+
    '<div class="trama" style="left:560px;top:20px;width:320px;height:60px"></div>'+
    '<p class="t3m" id="anio3">2001</p><p class="t3m" id="tc3">Titulo corto</p>'+
    '<img id="mimg3" alt="" src="'+MELI_IMG+'">'+filas+'</div></div>'+
    '<div class="stg" id="stm"></div>';
  $("visor").appendChild(P);
  var M=$("stm");
  for (var i=0;i<COLS;i++) for (var j=0;j<ROWS;j++){
    var h=((i*73+j*151)%97)/97, c=document.createElement("div");
    c.style.cssText="position:absolute;width:97px;height:97px;left:"+(-576+i*96)+"px;top:"+(-340+j*96)+"px;transform:scale(0);background:"+COLORES[(i*7+j*3)%4];
    M.appendChild(c); CEL.push({el:c,d:(i/(COLS-1))*.55+h*.2});
  }
})();
var ultT=-1;
function dibujarT(t){
  $("meli").style.opacity=t>=.5?1:0;
  if (t===ultT) return; ultT=t;
  CEL.forEach(function(c){
    var u=t<=.5 ? clamp((t/.5-c.d)/.25) : 1-clamp(((t-.5)/.5-c.d)/.25);
    c.el.style.transform="scale("+u+")";
  });
}
var FILAS=null;
function dibujarD(d){
  if(!FILAS) FILAS=document.querySelectorAll("#p3 .fila");
  var yr=suave(clamp(d/.12)); $("anio3").textContent=Math.round(lerp(2001,2026,yr));
  var a=suave(clamp((d-.03)/.14)), im=$("mimg3"); im.style.opacity=a; im.style.transform="scale("+lerp(.94,1,a)+")";
  $("tc3").style.opacity=clamp((d-.1)/.1);
  FIL.forEach(function(f,i){
    var t=clamp((d-f[3])/.1), e=1-Math.pow(1-t,3);
    FILAS[i].style.opacity=clamp(t*3); FILAS[i].style.transform="translateY("+((1-e)*140)+"px)";
  });
  FILAS[0].querySelector(".nm").textContent = d>=.38 ? "MELI" : "????";
}

/* ===== capítulo 2: ¿Cambió la forma de escuchar música? (mosaico + página rosa) ===== */
var EXTRA4=103.8; /* pantallas (vh) de scroll agregadas al final para este capítulo */
var TRAMA4="img/img07.png";
var CEL4=[];
(function(){
  var P=document.createElement("div"); P.id="p4";
  P.innerHTML='<div class="stg" id="st4">'+
    '<div id="bg4"></div><div class="grid4" id="grid4a"></div><div class="grid4" id="grid4b"></div>'+
    '<svg id="sol4" viewBox="-500 -500 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
      '<defs><pattern id="pt4" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#F6FF2B"/><circle cx="3.5" cy="3.5" r="1.7" fill="#D7E400"/></pattern></defs>'+
      '<g id="rayos4" fill="none" stroke="url(#pt4)" stroke-linecap="round"></g><g id="cdg4"></g></svg>'+
    '<img id="trama4" alt="" src="'+TRAMA4+'">'+
    '<p id="cap4"><span>CAP 2.</span></p>'+
    '<h2 id="tit4"><span>¿CAMBIÓ LA FORMA DE</span><span>ESCUCHAR MÚSICA?</span></h2>'+
    '<p id="sub4">Working title</p></div>';
  $("visor").appendChild(P);
  /* rayos del sol (mismo trazado que el de la portada) */
  var g=$("rayos4"), NS="http://www.w3.org/2000/svg", N=32;
  for (var i=0;i<N;i++){
    var a=i*2*Math.PI/N-Math.PI/2, od=i%2===1, r0=188, r1=od?330:420;
    var c=Math.cos(a), s=Math.sin(a), d="";
    for (var k=0;k<=24;k++){
      var t=k/24, r=r0+(r1-r0)*t, o=od?Math.sin(t*Math.PI*3)*9:Math.sin(t*Math.PI*2)*4;
      d+=(k?"L":"M")+(c*r-s*o).toFixed(1)+" "+(s*r+c*o).toFixed(1)+" ";
    }
    var p=document.createElementNS(NS,"path"); p.setAttribute("d",d);
    p.setAttribute("stroke-width",od?20:26); g.appendChild(p);
  }
  /* mosaico de transición */
  var M4=document.createElement("div"); M4.id="stm4"; M4.className="stg"; $("visor").appendChild(M4);
  for (var i2=0;i2<COLS;i2++) for (var j2=0;j2<ROWS;j2++){
    var h=((i2*73+j2*151)%97)/97, cel=document.createElement("div");
    cel.style.cssText="position:absolute;width:97px;height:97px;left:"+(-576+i2*96)+"px;top:"+(-340+j2*96)+"px;transform:scale(0);background:"+COLORES[(i2*7+j2*3)%4];
    M4.appendChild(cel); CEL4.push({el:cel,d:(i2/(COLS-1))*.55+h*.2});
  }
})();
/* el título se apoya en la línea de base medida en la fuente real */
function calibrar4(){
  try{
    var c=document.createElement("canvas").getContext("2d");
    c.font='600 116px "Bitcount Single"';
    var m=c.measureText("E"), fa=m.fontBoundingBoxAscent, fd=m.fontBoundingBoxDescent;
    if(!(fa>0)) return;
    $("tit4").style.top=(565-((114-(fa+fd))/2+fa))+"px";
  }catch(e){}
}
document.fonts.load('600 116px "Bitcount Single"').catch(function(){}).then(calibrar4);
var ultT4=-1;
function dibujarT4(t){
  $("p4").style.opacity=t>=.5?1:0;
  if (t===ultT4) return; ultT4=t;
  CEL4.forEach(function(c){
    var u=t<=.5 ? clamp((t/.5-c.d)/.25) : 1-clamp(((t-.5)/.5-c.d)/.25);
    c.el.style.transform="scale("+u+")";
  });
}
/* ===== CAP 2 (continuación): sol -> CD -> lluvia de CDs + gráfico -> ventanas ===== */
function pol(r,deg){ var a=deg*Math.PI/180; return (r*Math.cos(a)).toFixed(1)+" "+(r*Math.sin(a)).toFixed(1); }
function ring(R,r){ return "M"+(-R)+" 0A"+R+" "+R+" 0 1 0 "+R+" 0A"+R+" "+R+" 0 1 0 "+(-R)+" 0Z M"+(-r)+" 0A"+r+" "+r+" 0 1 1 "+r+" 0A"+r+" "+r+" 0 1 1 "+(-r)+" 0Z"; }
function sector(r0,r1,a0,a1){ return "M"+pol(r1,a0)+"A"+r1+" "+r1+" 0 0 1 "+pol(r1,a1)+"L"+pol(r0,a1)+"A"+r0+" "+r0+" 0 0 0 "+pol(r0,a0)+"Z"; }
/* dibujo del CD: m=0 es el disco liso del sol, m=1 es el CD completo (agujero, aro, surcos y brillo) */
function cdInner(R,r,m,fill){
  var o='<path fill-rule="evenodd" d="'+ring(R,r)+'" fill="'+fill+'" stroke="#14140a" stroke-width="3.4" stroke-opacity="'+m+'"/>';
  if (m>0.01){
    o+='<path fill-rule="evenodd" d="'+ring(66*m,r)+'" fill="#fff" fill-opacity="'+(.4*m)+'" stroke="#14140a" stroke-width="2.4" stroke-opacity="'+m+'"/>';
    [.5,.66,.82,.94].forEach(function(f){ o+='<circle r="'+(R*f).toFixed(1)+'" fill="none" stroke="#14140a" stroke-width="1.6" stroke-dasharray="1.5 7" stroke-opacity="'+(.6*m)+'"/>'; });
    o+='<path d="'+sector(R*.34,R*.95,-72,-38)+'" fill="#fff" fill-opacity="'+(.5*m)+'"/><path d="'+sector(R*.34,R*.95,108,142)+'" fill="#fff" fill-opacity="'+(.5*m)+'"/>';
  }
  return o;
}
/* CD en bitmap: pixeles duros con el mismo punteado amarillo del sol */
function makeSprite(n,fine){
  var c=document.createElement("canvas"); c.width=c.height=n; var g=c.getContext("2d"), u=430/n, id=g.createImageData(n,n), P=id.data;
  for (var y=0;y<n;y++) for (var x=0;x<n;x++){
    var dx=(x+.5-n/2)*u, dy=(y+.5-n/2)*u, r=Math.sqrt(dx*dx+dy*dy), ang=Math.atan2(dy,dx)*180/Math.PI, dk=((x+y)%2===0), col;
    if (r>215 || r<36) continue;
    if (r>215-u || r<36+u) col="#14140a";
    else if (fine && Math.abs(r-66)<u/2) col="#14140a";
    else if (r<66) col=dk?"#FFFFFF":"#F4F4C8";
    else if (r>73 && r<204 && ((ang>-72&&ang<-38)||(ang>108&&ang<142))) col=dk?"#FDFFA6":"#F6FF2B";
    else if (fine && dk && [.5,.66,.82,.94].some(function(f){ return Math.abs(r-215*f)<u/2; })) col="#14140a";
    else col=(x%2===1&&y%2===1)?"#D7E400":"#F6FF2B";
    var i=(y*n+x)*4; P[i]=parseInt(col.substr(1,2),16); P[i+1]=parseInt(col.substr(3,2),16); P[i+2]=parseInt(col.substr(5,2),16); P[i+3]=255;
  }
  g.putImageData(id,0,0); return c.toDataURL();
}
/* ilustración vectorial -> bitmap de baja resolución (sin suavizado) */
function bitmapize(svg,w,h,el){
  var im=new Image();
  im.onload=function(){ var c=document.createElement("canvas"); c.width=w; c.height=h; var g=c.getContext("2d"); g.drawImage(im,0,0,w,h);
    var d=g.getImageData(0,0,w,h), p=d.data; for (var i=3;i<p.length;i+=4) p[i]=p[i]>110?255:0; g.putImageData(d,0,0);
    el.style.backgroundImage="url("+c.toDataURL()+")"; };
  im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
var SVG_TT='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><g stroke="#14140a" stroke-width="4" stroke-linejoin="round"><polygon points="8,40 56,52 56,68 8,56" fill="#D7E400"/><polygon points="56,52 114,34 114,50 56,68" fill="#BFC800"/><polygon points="8,40 66,22 114,34 56,52" fill="#F6FF2B"/></g><ellipse cx="62" cy="38" rx="24" ry="8" fill="#14140a"/><ellipse cx="62" cy="38" rx="6" ry="2" fill="#F6FF2B"/><path d="M104 28L84 38" stroke="#14140a" stroke-width="4" stroke-linecap="round"/></svg>';
var SVG_MP='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 80"><rect x="6" y="6" width="38" height="68" rx="6" fill="#F6FF2B" stroke="#14140a" stroke-width="4"/><rect x="12" y="12" width="26" height="22" fill="#14140a"/><circle cx="25" cy="54" r="10" fill="#F6FF2B" stroke="#14140a" stroke-width="4"/><circle cx="25" cy="54" r="2.5" fill="#14140a"/><path d="M44 62C60 72 72 52 62 44C54 38 60 24 76 28" fill="none" stroke="#14140a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="82" cy="26" rx="6" ry="8" fill="#fff" stroke="#14140a" stroke-width="3.5"/><ellipse cx="98" cy="42" rx="6" ry="8" fill="#fff" stroke="#14140a" stroke-width="3.5"/></svg>';
var SVG_AR='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 50"><path d="M12 0V38" stroke="#FF3B66" stroke-width="5"/><path d="M3 30L12 44L21 30" fill="none" stroke="#FF3B66" stroke-width="5" stroke-linejoin="miter"/></svg>';
var CDIMG="img/img08.png", IMG_TT="img/img09.png", IMG_MP="img/img10.png", IMG_AR="img/img11.png";
var T_CAP="img/img12.png", T_TIT="img/img13.png", T_Y13="img/img14.png", T_Y22="img/img15.png", T_P75="img/img16.png", T_P33="img/img17.png";
var CEL5=[], RAIN=[], ultK5=-1, ultM4=-1;
(function(){
  var NS="http://www.w3.org/2000/svg";
  /* textura de píxeles crema (la de las pantallas claras) */
  var cv=document.createElement("canvas"); cv.width=73; cv.height=47; var cx=cv.getContext("2d"), sd=7;
  var PAL=["#FDFCF8","#FBFAF6","#F8F6F0","#F4F2EB"];
  for (var x=0;x<73;x++) for (var y=0;y<47;y++){ sd=(sd*16807)%2147483647; var v=sd/2147483647; cx.fillStyle=v<.55?PAL[0]:v<.8?PAL[1]:v<.93?PAL[2]:PAL[3]; cx.fillRect(x,y,1,1); }
  var TEX5=cv.toDataURL();
  var P5=document.createElement("div"); P5.id="p5";
  P5.innerHTML='<div class="stg" id="st5"><div id="cel5"></div>'+
    '<div id="cap5"><img alt="CAP 2." width="96" height="28.5" src="'+T_CAP+'"></div>'+
    '<div id="hl5"></div><div id="tit5"><img alt="¿Quién todavía usa reproductor de música?" width="1466" height="65.5" src="'+T_TIT+'"></div>'+
    '<div id="ey5"></div><div id="ex5"></div>'+
    '<div class="yr5" id="yr13"><img alt="2013" width="88" height="27" src="'+T_Y13+'"></div><div class="yr5" id="yr22"><img alt="2022" width="88" height="27" src="'+T_Y22+'"></div>'+
    '<div class="gr5" id="gr75" style="top:441px;left:205px;width:1445px"></div><div class="gr5" id="gr33" style="top:716px;left:205px;width:1419px"></div>'+
    '<svg id="ln5" viewBox="0 0 1728 1117" aria-hidden="true"><defs><clipPath id="clp5"><rect id="clr5" x="0" y="0" width="0" height="1117"/></clipPath></defs>'+
      '<path d="M190 446L1560 713" fill="none" stroke="#FF3B66" stroke-width="4.5" stroke-dasharray="24 5 5 5" clip-path="url(#clp5)"/>'+
      '<circle id="dot5" cx="1560" cy="713" r="8" fill="#FF3B66" opacity="0"/></svg>'+
    '<div class="pill5" id="pl75" style="left:86px;top:432px"><img alt="75%" width="79.5" height="27" src="'+T_P75+'"></div><div class="pill5" id="pl33" style="left:1531px;top:692px"><img alt="33%" width="79.5" height="27" src="'+T_P33+'"></div>'+
    '<div id="cdb5"></div>'+
    '<div id="rain5" style="position:absolute;left:0;top:0;width:1728px;height:1117px"></div>'+
    '<div id="ev5"><div class="evh"><b>Evolución</b><span>✳</span></div><div class="evb"></div>'+
      '<div class="bm" id="evtt" style="left:30px;top:70px;width:119px;height:94px"></div>'+
      '<svg class="ar" id="evar1" style="left:190px;top:100px" width="440" height="32" aria-hidden="true"><path d="M0 16H426" stroke="#FF3B66" stroke-width="3"/><path d="M414 6L430 16L414 26Z" fill="#FF3B66"/></svg>'+
      '<div class="bm" id="evcd" style="left:666px;top:41px;width:150px;height:150px"></div>'+
      '<svg class="ar" id="evar2" style="left:852px;top:100px" width="440" height="32" aria-hidden="true"><path d="M0 16H426" stroke="#FF3B66" stroke-width="3"/><path d="M414 6L430 16L414 26Z" fill="#FF3B66"/></svg>'+
      '<div class="bm" id="evmp" style="left:1335px;top:62px;width:132px;height:105px"></div></div>'+
    '<div class="fila" id="fm5" style="left:123px;top:870px"><div class="av3"></div><div class="vent"><div class="tb"><b class="nm">MELI</b><span><i></i><i></i></span></div><p>En mi casa le regalamos el reproductor a mi abuelo.</p></div></div>'+
    '<div class="bub" id="bm5" style="right:40px;top:850px;transform-origin:right top"><div class="cuerpo"><div class="cab"><b>Mari</b><span>*</span></div><p>Y, ¿Cómo escuchás tus álbums favoritos?</p></div><div class="av"><img alt="" src="'+AV+'"></div></div>'+
  '</div>';
  $("visor").appendChild(P5);
  var SPR_BIG=CDIMG, SPR_SM=CDIMG;
  $("cdb5").style.backgroundImage="url("+CDIMG+")";
  $("evcd").style.backgroundImage="url("+CDIMG+")";
  $("evtt").style.backgroundImage="url("+IMG_TT+")"; $("evmp").style.backgroundImage="url("+IMG_MP+")";
  /* el disco del sol: círculo punteado que se transforma en el CD del frame */
  $("cdg4").innerHTML='<circle id="cdc4" r="155" fill="url(#pt4)"/><image id="cdi4" x="-155" y="-155" width="310" height="310" opacity="0"/>';
  $("cdi4").setAttribute("href",CDIMG);
  /* mosaico crema (disuelve la página rosa) */
  var cel=$("cel5");
  for (var i=0;i<COLS;i++) for (var j=0;j<ROWS;j++){
    var h=((i*73+j*151)%97)/97, L=-576+i*96, T=-340+j*96, d=document.createElement("div");
    d.style.cssText="position:absolute;width:97px;height:97px;left:"+L+"px;top:"+T+"px;transform:scale(0);background:url("+TEX5+") "+(-L)+"px "+(-T)+"px/1752px 1128px;image-rendering:pixelated";
    cel.appendChild(d); CEL5.push({el:d,d:(i/(COLS-1))*.55+h*.2});
  }
  /* lluvia de CDs */
  var N=28, rs=11, rn=function(){ rs=(rs*16807)%2147483647; return rs/2147483647; };
  for (var n=0;n<N;n++){
    var slot=(n*11)%N, du=.4+.15*rn(), dm=44+30*rn();
    var u=document.createElement("div"); u.className="rcd"; u.style.backgroundImage="url("+SPR_SM+")"; $("rain5").appendChild(u);
    RAIN.push({el:u, x:Math.round((slot+.5)/N*1728+(rn()-.5)*50), k:(dm*2)/430, du:du, dl:rn()*(1-du), r0:rn()*360, rv:(rn()<.5?-1:1)*(90+rn()*150)});
  }
})();
var TILES6=["img/cap2/strip_0.png","img/cap2/strip_1.png","img/cap2/strip_2.png","img/cap2/strip_3.png"];
var CEL6=[], ultK6=-1;
(function(){
  var P6=document.createElement("div"); P6.id="p6";
  P6.innerHTML='<div class="stg" id="st6"><div id="cel6"></div>'+
    '<div id="strip6">'+TILES6.map(function(u){ return '<img alt="" src="'+u+'">'; }).join("")+'</div>'+
    '<div class="fila" id="fm6" style="left:70px;top:130px"><div class="av3"></div><div class="vent"><div class="tb"><b class="nm">MELI</b><span><i></i><i></i></span></div><p>Nunca escuché ninguno de estos álbums...</p></div></div>'+
    '<div class="bub" id="bm6" style="right:50px;top:56px"><div class="cuerpo"><div class="cab"><b>Mari</b><span>*</span></div><p>Mi mamá es fan de Luis Miguel..</p></div><div class="av"><img alt="" src="'+AV+'"></div></div>'+
  '</div>';
  $("visor").appendChild(P6);
  var cel=$("cel6");
  for (var i=0;i<COLS;i++) for (var j=0;j<ROWS;j++){
    var h=((i*53+j*131)%89)/89, d=document.createElement("div");
    d.style.cssText="position:absolute;width:97px;height:97px;left:"+(-576+i*96)+"px;top:"+(-340+j*96)+"px;transform:scale(0);background:#FFFF24";
    cel.appendChild(d); CEL6.push({el:d,d:(i/(COLS-1))*.55+h*.2});
  }
})();
var IMG_CAP3="img/img22.png";
var IMG_PODIO="img/img23.png";
var IMG_TOTAL="img/img24.png";
var IMG_LABL="img/img25.png";
var IMG_LABC="img/img26.png";
var IMG_LABR="img/img27.png";
var IMG_PLAYL="img/img28.png";
var IMG_PLAYC="img/img29.png";
var IMG_PLAYR="img/img30.png";
var IMG_CARDL="img/img31.webp";
var IMG_CARDC="img/img32.webp";
var IMG_CARDR="img/img33.webp";

var IMG_Y2025="img/img34.png";
var IMG_VS="img/img35.png";
var IMG_NLABL="img/img36.png";
var IMG_NCARDL="img/img37.webp";
var IMG_NLABC="img/img38.png";
var IMG_NCARDC="img/img39.webp";
var IMG_NLABR="img/img40.png";
var IMG_NCARDR="img/img41.webp";
/* ===== CAP 3: el podio ===== */
/* Audios del podio: poné acá la URL (mp3/ogg) de cada tema. El botón de play de cada puesto la reproduce; si queda vacía solo cambia el ícono. */
var PODIO_AUDIO={ fito:"audio/Fito Paez.mp3",
                  luis:"audio/Luis Miguel.mp3",
                  calamaro:"audio/Andres Calamaro.mp3",
                  taylor:"audio/Taylor Swift.mp3",
                  lali:"audio/Lali.mp3", 
                  pescado:"audio/Pescado Rabioso.mp3",
                  d80:"audio/Soda Stereo.mp3",
                  d90:"audio/Enanitos Verdes.mp3",
                  d00:"audio/Miranda.mp3",
                  d10:"audio/Paulo Londra.mp3",
                  d20:"audio/Bizarrap Quevedo.mp3" };
var podioAudio={}, podioActual=null;
function podioParar(){ if(podioActual){ if(podioActual.audio.pause) podioActual.audio.pause(); podioActual.btn.classList.remove("on"); podioActual.btn.setAttribute("aria-pressed","false"); podioActual=null; } }
function podioToggle(btn){
  var id=btn.getAttribute("data-id"), src=PODIO_AUDIO[id], mismo=podioActual&&podioActual.btn===btn;
  podioParar(); if(mismo) return;
  btn.classList.add("on"); btn.setAttribute("aria-pressed","true");
  if(!src&&btn.getAttribute("data-q")){ var au0=new Audio(); podioActual={btn:btn,audio:au0}; deezerPreview(btn.getAttribute("data-q"),function(u){ if(!u||!podioActual||podioActual.audio!==au0){ if(podioActual&&podioActual.audio===au0) podioParar(); return; } au0.src=u; au0.onended=podioParar; var p2=au0.play(); if(p2&&p2.catch) p2.catch(function(){ podioParar(); }); }); return; }
  if(!src){ podioActual={btn:btn,audio:{}}; return; }
  var au=podioAudio[id]||(podioAudio[id]=new Audio(src)); au.currentTime=0; au.onended=podioParar;
  var pr=au.play(); if(pr&&pr.catch) pr.catch(function(){ podioParar(); });
  podioActual={btn:btn,audio:au};
}
var CEL7=[], ultT7=-1;
var TEX7=(function(){ var cv=document.createElement("canvas"); cv.width=73; cv.height=47; var cx=cv.getContext("2d"), sd=7, PAL=["#FDFCF8","#FBFAF6","#F8F6F0","#F4F2EB"];
  for (var x=0;x<73;x++) for (var y=0;y<47;y++){ sd=(sd*16807)%2147483647; var v=sd/2147483647; cx.fillStyle=v<.55?PAL[0]:v<.8?PAL[1]:v<.93?PAL[2]:PAL[3]; cx.fillRect(x,y,1,1); }
  return cv.toDataURL(); })();
(function(){
  var P7=document.createElement("div"); P7.id="p7";
  P7.innerHTML='<div class="stg" id="st7"><div style="position:absolute;left:-576px;top:-340px;width:2880px;height:1728px;background:url('+TEX7+') 0 0/1752px 1128px;image-rendering:pixelated"></div><img class="pi" alt="" style="left:69.0px;top:88.5px;width:98.75px;height:29.0px" src="'+IMG_CAP3+'"><img class="pi" alt="" style="left:69.0px;top:135.0px;width:238.0px;height:70.0px" src="'+IMG_PODIO+'"><img class="pi" id="htotal" alt="" style="left:1426.5px;top:120.25px;width:187.5px;height:46.5px" src="'+IMG_TOTAL+'"><img class="pi" id="h2025" alt="" style="left:1477.75px;top:121.25px;width:151.25px;height:46.75px;opacity:0" src="'+IMG_Y2025+'"><div id="pold" style="position:absolute;left:0;top:0;width:1728px;height:1117px;transform-origin:0 0"><div class="pu" id="pl0" style="left:78.0px;top:917.0px;width:424.0px;height:111.0px"><img alt="" src="'+IMG_LABL+'"></div><div class="pu" id="pl1" style="left:559.0px;top:917.0px;width:621.0px;height:111.0px"><img alt="" src="'+IMG_LABC+'"></div><div class="pu" id="pl2" style="left:1232.0px;top:917.0px;width:415.0px;height:111.0px"><img alt="" src="'+IMG_LABR+'"></div><div class="pblk" id="pb0" style="left:85px;top:650px;width:415px;height:233px"><button type="button" class="play" id="pp0" data-id="fito" aria-label="Escuchar Fito Páez – El amor después del amor" aria-pressed="false" style="left:165.0px;top:129.0px;width:81.25px;height:77.75px;background-image:url('+IMG_PLAYL+')"></button></div><div class="pblk" id="pb1" style="left:561px;top:484px;width:615px;height:399px"><button type="button" class="play" id="pp1" data-id="luis" aria-label="Escuchar Luis Miguel – Romance" aria-pressed="false" style="left:238.0px;top:239.0px;width:142.0px;height:142.0px;background-image:url('+IMG_PLAYC+')"></button></div><div class="pblk" id="pb2" style="left:1236px;top:759px;width:407px;height:124px"><button type="button" class="play" id="pp2" data-id="calamaro" aria-label="Escuchar Andrés Calamaro – Alta suciedad" aria-pressed="false" style="left:162.0px;top:20.0px;width:81.25px;height:77.75px;background-image:url('+IMG_PLAYR+')"></button></div><div class="pu" id="pc0" style="left:109.0px;top:327.0px;width:367.0px;height:437.75px"><img alt="Fito Páez – El amor después del amor" src="'+IMG_CARDL+'"></div><div class="pu" id="pc1" style="left:637.0px;top:156.25px;width:464.75px;height:551.0px"><img alt="Luis Miguel – Romance" src="'+IMG_CARDC+'"></div><div class="pu" id="pc2" style="left:1256.0px;top:327.0px;width:367.0px;height:437.75px"><img alt="Andrés Calamaro – Alta suciedad" src="'+IMG_CARDR+'"></div></div>'+'<div id="pnew" style="position:absolute;left:0;top:0;width:1728px;height:1117px;transform-origin:0 0;visibility:hidden">'+'<div style="position:absolute;left:78.0px;top:917.0px;width:424.0px;height:111.0px"><img alt="" style="display:block;width:100%;height:100%" src="'+IMG_NLABL+'"></div>'+'<div style="position:absolute;left:559.0px;top:917.0px;width:621.0px;height:111.0px"><img alt="" style="display:block;width:100%;height:100%" src="'+IMG_NLABC+'"></div>'+'<div style="position:absolute;left:1232.0px;top:917.0px;width:415.0px;height:111.0px"><img alt="" style="display:block;width:100%;height:100%" src="'+IMG_NLABR+'"></div>'+'<div class="pblk" style="opacity:1;left:85px;top:650px;width:415px;height:233px"><button type="button" class="play" id="np0" data-id="taylor" aria-label="Escuchar Taylor Swift – The life of a showgirl" aria-pressed="false" style="left:165.0px;top:129.0px;width:81.25px;height:77.75px;background-image:url('+IMG_PLAYL+')"></button></div>'+'<div class="pblk" style="opacity:1;left:561px;top:484px;width:615px;height:399px"><button type="button" class="play" id="np1" data-id="lali" aria-label="Escuchar Lali – No vayas a atender cuando el demonio te llama" aria-pressed="false" style="left:238.0px;top:239.0px;width:142.0px;height:142.0px;background-image:url('+IMG_PLAYC+')"></button></div>'+'<div class="pblk" style="opacity:1;left:1236px;top:759px;width:407px;height:124px"><button type="button" class="play" id="np2" data-id="pescado" aria-label="Escuchar Pescado Rabioso – Artaud" aria-pressed="false" style="left:162.0px;top:20.0px;width:81.25px;height:77.75px;background-image:url('+IMG_PLAYR+')"></button></div>'+'<div class="ncd" style="position:absolute;left:98.0px;top:327.0px;width:388.0px;height:431.25px"><img alt="Taylor Swift – The life of a showgirl" src="'+IMG_NCARDL+'"></div>'+'<div class="ncd" style="position:absolute;left:629.0px;top:171.0px;width:478.0px;height:531.25px"><img alt="Lali – No vayas a atender cuando el demonio te llama" src="'+IMG_NCARDC+'"></div>'+'<div class="ncd" style="position:absolute;left:1251.0px;top:325.0px;width:391.25px;height:435.25px"><img alt="Pescado Rabioso – Artaud" src="'+IMG_NCARDR+'"></div>'+'</div><img id="vs7" alt="VS" style="position:absolute;left:764.75px;top:490.5px;width:189px;height:189px;opacity:0" src="'+IMG_VS+'">'+'</div>';
  $("visor").appendChild(P7);
  var M7=document.createElement("div"); M7.id="m7"; M7.innerHTML='<div class="stg" id="stm7"></div>'; $("visor").appendChild(M7);
  var YEL=["#FFFF24","#E4FF1B","#F2FF45","#D2F716"], host=$("stm7");
  for (var i=0;i<COLS;i++) for (var j=0;j<ROWS;j++){
    var h=((i*37+j*91)%83)/83, c=document.createElement("div");
    c.style.cssText="position:absolute;width:97px;height:97px;left:"+(-576+i*96)+"px;top:"+(-340+j*96)+"px;transform:scale(0);background:"+YEL[(i*5+j*3)%4];
    host.appendChild(c); CEL7.push({el:c,d:(i/(COLS-1))*.55+h*.2});
  }
  /* bloques del podio con el efecto bitmap del diseño */
  Array.prototype.forEach.call(document.querySelectorAll("#st7 .pblk"),function(b){ b.style.backgroundImage="url(img/podio_b"+parseInt(b.style.width)+".png)"; });
  [0,1,2].forEach(function(j){ $("pp"+j).addEventListener("click",function(){ podioToggle(this); }); $("np"+j).addEventListener("click",function(){ podioToggle(this); }); });
})();
function dibujarE(e){
  var s=e*EXTRA4;
  /* sin la portada del CAP 2: después de la transición rosa se pasa directo al gráfico */
  if (s>2) s+=3.2;
  /* pantalla del código de color, después del gráfico del reproductor */
  dibujarCod((s-11.9)/COD_D);
  if (s>11.9) s=11.9+Math.max(0,s-11.9-COD_D);
  dibujar15((s-P15A)/P15D);
  if (s>P15A) s=P15A+Math.max(0,s-P15A-P15D);
  /* pausa en el podio 2025 para leer el comentario de Meli */
  var ucP=(s-30.95)/2; if (s>30.95) s=30.95+Math.max(0,s-30.95-2);
  /* pausa en el gráfico de puntos: más scroll para recorrerlo antes de que entre la charla */
  if (s>45.3) s=45.3+Math.max(0,s-45.3-4);
  var ucA=(s-PCA)/PCD; dibujarComp(ucA,s);
  if (s>PCA) s=PCA+Math.max(0,s-PCA-PCD);
  var ucB=(s-PCA)/CMP2.PCD; dibujarComp2(ucB,s);
  if (s>PCA) s=PCA+Math.max(0,s-PCA-CMP2.PCD);
  var ph=function(a,b){ return clamp((s-a)/(b-a)); };
  window.__s=s; dibujarCharlas(s,ucA>0&&ucA<1?ucA:-1,ucB>0&&ucB<1?ucB:-1,ucP>0&&ucP<1?ucP:-1);
  dibujar8(s,ph); dibujar9(s,ph); dibujarCap4(s,ph); dibujarSc(s,ph); dibujarTop(s,ph); dibujarTop2(s,ph); dibujarCap4b(s,ph); dibujarDona(s,ph); dibujarFin(s,ph);
  var t4=clamp(s/2), a=suave(ph(2,3));
  dibujarT4(t4);
  var m=suave(ph(3.8,4.8)), fo=1-suave(ph(4.6,5.2)), k5=ph(5.2,6.4), on5=s>=5.2, tx=a*fo, k6=ph(12.3,13.1), t7=ph(21,22.4);
  $("p4").style.opacity=(t4>=.5&&k5<1)?1:0;
  dibujar26(s,t4,k5,ph);
  $("cap4").style.opacity=0;
  $("tit4").style.opacity=0; $("tit4").style.transform="scale("+lerp(1.25,1,a)+")";
  $("sub4").style.opacity=0;
  /* el sol se vuelve CD: los rayos se recogen y el disco crece, se agujerea y se pone amarillo */
  var so=$("sol4");
  so.style.opacity=0;
  so.style.transform="translate(366px,43px) scale("+lerp(lerp(.455,.52,a),.9,m)+")";
  if (m!==ultM4){
    ultM4=m;
    var Rm=lerp(155,215,m), ci=$("cdi4"), cc=$("cdc4");
    cc.setAttribute("r",Rm); cc.setAttribute("opacity",1-m);
    ci.setAttribute("x",-Rm); ci.setAttribute("y",-Rm); ci.setAttribute("width",2*Rm); ci.setAttribute("height",2*Rm); ci.setAttribute("opacity",m);
    var rg=$("rayos4"); rg.setAttribute("transform","scale("+Math.max(.001,1-m)+") rotate("+(m*50)+")"); rg.style.opacity=1-m;
  }
  $("p5").style.opacity=(on5&&k6<1)?1:0;
  $("p5").style.visibility=(on5&&k6<1)?"visible":"hidden";
  $("p6").style.opacity=(s>=12.3&&t7<.5)?1:0;
  $("p6").style.visibility=(s>=12.3&&t7<.5)?"visible":"hidden";
  $("p6").classList.toggle("listo",k6>=1&&t7<.5);
  $("p7").style.visibility=t7>=.5?"visible":"hidden";
  if (t7<.5) podioParar();
  if (!on5) return;
  /* página crema que disuelve a la rosa */
  if (k5!==ultK5){ ultK5=k5; CEL5.forEach(function(c){ c.el.style.transform="scale("+clamp((k5-c.d)/.25)+")"; }); }
  /* el CD se achica y cae junto con la lluvia */
  var fy=Math.pow(ph(5.4,7.4),1.7);
  $("cdb5").style.transform="translate(366px,"+(lerp(543,1290,fy)-500)+"px) scale("+lerp(.9,.2,suave(ph(5.2,6.2)))+") rotate("+(fy*260)+"deg)";
  var R5=ph(5.4,7.8);
  RAIN.forEach(function(c){
    var p=clamp((R5-c.dl)/c.du), y=lerp(-120,1257,p);
    c.el.style.transform="translate("+c.x+"px,"+y.toFixed(1)+"px) rotate("+(c.r0+p*c.rv).toFixed(1)+"deg) scale("+c.k.toFixed(4)+")";
  });
  /* gráfico */
  var at=suave(ph(5.9,6.5));
  ["cap5","hl5","tit5"].forEach(function(id){ $(id).style.opacity=at; $(id).style.transform="translateY("+((1-at)*24)+"px)"; });
  $("ey5").style.clipPath="inset("+((1-ph(6.0,6.6))*100)+"% 0 0 0)";
  $("ex5").style.clipPath="inset(0 "+((1-ph(6.1,6.8))*100)+"% 0 0)";
  var yo=ph(6.3,6.8); $("yr13").style.opacity=yo; $("yr22").style.opacity=yo;
  var go=ph(6.5,7.1);
  ["gr75","gr33"].forEach(function(id){ $(id).style.clipPath="inset(0 "+((1-go)*100)+"% 0 0)"; });
  var p1=ph(6.6,6.9); $("pl75").style.opacity=clamp(p1*3); $("pl75").style.transform="scale("+lerp(.6,1,salida(p1))+")";
  var L=suave(ph(6.9,7.9)); $("clr5").setAttribute("width",lerp(150,1580,L)); $("dot5").setAttribute("opacity",clamp((L-.96)/.04));
  var p2=ph(7.6,7.9); $("pl33").style.opacity=clamp(p2*3); $("pl33").style.transform="scale("+lerp(.6,1,salida(p2))+")";
  /* línea de tiempo "Evolución": entra como las ventanas, sus ilustraciones aparecen una a una y sale antes de los mensajes */
  var pe=ph(7.9,8.4), pe1=1-Math.pow(1-pe,3), px=1-suave(ph(9.9,10.3)), ev=$("ev5");
  /* el gráfico se achica hacia arriba (el piso sube) para dejar lugar a "Evolución" abajo */
  var sh5=suave(ph(7.9,8.4)), piso=lerp(921,754,sh5);
  $("ey5").style.height=(piso-359)+"px"; $("ex5").style.top=piso+"px";
  $("yr13").style.top=$("yr22").style.top=(piso+17)+"px";
  ev.style.opacity=clamp(pe*3); ev.style.transform="translateY("+((1-pe1)*140)+"px)"; /* Evolución queda: ya no la tapa nada */
  [["evtt",8.4,8.7],["evcd",8.85,9.15],["evmp",9.3,9.6]].forEach(function(q){ var t=ph(q[1],q[2]), e=1-Math.pow(1-t,3), el=$(q[0]); el.style.opacity=clamp(t*3); el.style.transform="translateY("+((1-e)*30)+"px)"; });
  $("evar1").style.clipPath="inset(0 "+((1-ph(8.7,8.85))*100)+"% 0 0)"; $("evar2").style.clipPath="inset(0 "+((1-ph(9.15,9.3))*100)+"% 0 0)";
  /* ventanas: misma entrada que el resto (suben con ease-out y aparecen) */
  var w1=ph(10.3,10.9), e1=1-Math.pow(1-w1,3);
  subir($("fm5"),ph(9.9,11.9));
  var w2=ph(11.1,11.7), e2=1-Math.pow(1-w2,3);
  subir($("bm5"),ph(10.3,12.1));
  /* álbumes: el scroll vertical mueve la tira en horizontal; frena con los de Luis Miguel (Mari) y al final (MELI) */
  if (k6!==ultK6){ ultK6=k6; CEL6.forEach(function(c){ c.el.style.transform="scale("+clamp((k6-c.d)/.25)+")"; }); }
  var r6=s-13.1, KF=[[0,1728],[2.4,-953],[3.5,-1100],[5.8,-3600],[7,-3938]], x0=1728;
  for (var q=0;q<KF.length-1;q++){ if (r6>=KF[q][0]) x0=lerp(KF[q][1],KF[q+1][1],clamp((r6-KF[q][0])/(KF[q+1][0]-KF[q][0]))); }
  $("strip6").style.transform="translateX("+x0.toFixed(1)+"px)";
  /* la tira no se ve hasta que los cuadrados amarillos terminan de cubrir la pantalla anterior */
  $("strip6").style.visibility=k6>=1?"visible":"hidden";
  var v1=ph(15.7,16.3), f1=1-Math.pow(1-v1,3);
  subir($("bm6"),ph(15.2,18.6));
  /* fondito de pinchos detrás del disco de Luis Miguel cuando Mari lo nombra */
  var pk=ph(15.8,16.3), pke=salida(pk); $("pinchos6").style.opacity=clamp(pk*3); $("pinchos6").style.transform="scale("+lerp(.3,1,pke).toFixed(3)+") rotate("+((1-pke)*-20).toFixed(1)+"deg)";
  var v2=ph(19.7,20.3), f2=1-Math.pow(1-v2,3);
  subir($("fm6"),ph(17.6,21.0));
  /* transición amarilla (los mismos cuadrados que la rosa) y podio: todo baja a medida que se scrollea */
  if (t7!==ultT7){ ultT7=t7; CEL7.forEach(function(c){ var u=t7<=.5?clamp((t7/.5-c.d)/.25):1-clamp(((t7-.5)/.5-c.d)/.25); c.el.style.transform="scale("+u+")"; }); }
  var bajar=function(el,t,dy){ var q=1-Math.pow(1-t,3); el.style.opacity=clamp(t*3); el.style.transform="translateY("+(-(1-q)*dy)+"px)"; };
  for (var j7=0;j7<3;j7++){
    bajar($("pl"+j7),ph(22.6+.1*j7,23.2+.1*j7),280);
    var tb=ph(23.4+.1*j7,24.0+.1*j7); bajar($("pb"+j7),tb,380); $("pp"+j7).style.pointerEvents=tb>.95?"auto":"none";
    bajar($("pc"+j7),ph(24.3+.12*j7,24.95+.12*j7),420);
  }
  /* VS: el podio de siempre se achica hacia arriba, el de 2025 entra por la derecha y después aparece el VS */
  var sh=suave(ph(26.0,27.2)), up=suave(ph(29.4,30.4)), po=$("pold"); po.style.transform="translate("+(sh*424)+"px,"+(sh*79.4-up*650)+"px) scale("+lerp(1,.488,sh)+")";
  po.style.opacity=1-clamp((up-.55)/.45); po.style.visibility=up>=1?"hidden":"visible";
  var th=clamp(ph(26.0,26.7)), ht=$("htotal"); ht.style.opacity=1-th; ht.style.transform="translateY("+(-th*30)+"px)";
  var tn=ph(26.8,28.0), qn=1-Math.pow(1-tn,3), pn=$("pnew");
  pn.style.visibility=tn>0?"visible":"hidden";
  var gr=suave(ph(29.6,30.9)); pn.style.transform="translate("+(420.5*(1-gr)+(1-qn)*1500)+"px,"+(495.7*(1-gr))+"px) scale("+lerp(.503,1,gr)+")";
  var h25=$("h2025"); h25.style.opacity=clamp(tn*3); h25.style.transform="translateX("+((1-qn)*500)+"px)";
  for (var j8=0;j8<3;j8++) $("np"+j8).style.pointerEvents=tn>.95?"auto":"none";
  var tv=ph(28.2,28.8), vs=$("vs7"); var vo=clamp(ph(29.4,29.9)); vs.style.opacity=clamp(tv*3)*(1-vo); vs.style.transform="scale("+lerp(.3,1,salida(tv))*lerp(1,.4,vo)+")";
}

/* ===== CAP 3: ¿Qué cambió? (gráfico de barras, sale del diseño de Figma) ===== */
var P8={"header": [69, 88, 429, 116], "total": [581, 989, 128, 29], "actual": [1305, 989, 164, 29], "n6": [299, 262, 20, 28], "n2": [501, 698, 20, 27], "n1a": [705, 813, 18, 27], "n1b": [912, 813, 18, 27], "n5a": [1273, 378, 18, 28], "n5b": [1475, 378, 18, 28], "barras": [["arg_t", 221, 317, 176, 643], ["mex", 423, 748, 176, 213], ["esp", 625, 854, 176, 108], ["eeuu_t", 839, 854, 176, 108], ["arg_a", 1193, 425, 176, 536], ["eeuu_a", 1395, 425, 176, 539]], "lab": {"arg_t": ["lab_arg", 355, 857], "mex": ["lab_mex", 545, 854], "esp": ["lab_esp", 759, 865], "eeuu_t": ["lab_eeuu", 974, 838], "arg_a": ["lab_arg", 1334, 857], "eeuu_a": ["lab_eeuu", 1535, 838]}, "num": {"arg_t": "n6", "mex": "n2", "esp": "n1a", "eeuu_t": "n1b", "arg_a": "n5a", "eeuu_a": "n5b"}, "axis": [123, 322, 1445, 640], "con1": [397, 316, 797, 110], "con2": [1014, 431, 382, 426], "dots": [[390, 312], [1186, 418], [1388, 424], [1008, 849], [117, 312]]};
/* tooltips de barras (álbumes de a uno, con flechita para pasar al siguiente) — se usa en los dos gráficos de "¿Qué cambió?" */
function tipsBarras(st,ALB){
  /* tooltips de cada barra: los álbumes de ese país, de a uno; la flechita pasa al siguiente */
  var tip=document.createElement("div"); tip.className="tipx8"; tip.setAttribute("role","tooltip");
  tip.innerHTML='<div class="h"><b></b><button type="button" class="sig" aria-label="Siguiente álbum"><svg viewBox="0 0 14 24" width="14" height="24"><path d="M2 2l10 10L2 22" fill="none" stroke="#FDFCF7" stroke-width="3.2"/></svg></button></div><div class="c"></div><i class="pu"></i>';
  st.appendChild(tip);
  var actual8=null, idx8=0, cierre8=null;
  function pintar8(){
    var lista=ALB[actual8.id.slice(3)], a=lista[idx8], varios=lista.length>1;
    tip.querySelector("b").textContent=(varios?(idx8+1)+". ":"")+a[0];
    tip.querySelector(".c").textContent=a[1];
    tip.classList.toggle("varios",varios);
    var fg=st.querySelector("#fg9_"+actual8.id.slice(3)); if(fg&&a[2]){ var gi=fg.querySelector("img"), nom={arg:"Argentina",mex:"México",esp:"España",eeuu:"Estados Unidos",pr:"Puerto Rico",col:"Colombia",cor:"Corea del Sur",uru:"Uruguay"}; gi.src="img/cambio/flag_"+a[2]+".png"; gi.alt="Bandera de "+nom[a[2]]; }
    var w=actual8, cx=parseFloat(w.style.left)+parseFloat(w.style.width)/2, top=parseFloat(w.style.top)-parseFloat(w.style.height)*.05; /* la barra crece 5% al pasar el mouse */
    /* si arriba de la barra no entra (se pisaría con el título), el tooltip va al costado derecho con el piquito a la izquierda */
    var arriba=top-80-41-tip.offsetHeight, lado=arriba<235&&cx-207<560;
    tip.classList.toggle("lado",lado);
    if (lado){ tip.style.left=(cx+parseFloat(w.style.width)*1.05/2+46)+"px"; tip.style.top=(top+30)+"px"; }
    else { tip.style.left=(cx-207)+"px"; tip.style.top=arriba+"px"; }
  }
  function marcar8(w,on){ var n=w.id.slice(3), f=st.querySelector("#fl8_"+n)||st.querySelector("#fg9_"+n); if(f) f.classList.toggle("act",on); st.classList.toggle(/_a$/.test(n)?"cod-a":"cod-t",on); }
  function abrir8(w){ clearTimeout(cierre8); if(actual8&&actual8!==w){ actual8.classList.remove("act"); marcar8(actual8,false); } marcar8(w,true); if(actual8!==w){ actual8=w; idx8=0; var c=tip.querySelector(".c"), mx=0; c.style.minHeight="0"; ALB[w.id.slice(3)].forEach(function(a){ c.textContent=a[1]; mx=Math.max(mx,c.offsetHeight); }); c.style.minHeight=mx+"px"; } w.classList.add("act"); pintar8(); tip.classList.add("on"); }
  function cerrar8(){ cierre8=setTimeout(function(){ tip.classList.remove("on"); if(actual8){ actual8.classList.remove("act"); marcar8(actual8,false); } actual8=null; },180); }
  st.querySelectorAll(".bar8").forEach(function(w){ w.addEventListener("mouseenter",function(){ abrir8(w); }); w.addEventListener("mouseleave",cerrar8); w.addEventListener("click",function(){ abrir8(w); }); });
  st.querySelectorAll(".fl8").forEach(function(f){ var w=st.querySelector("#b8_"+f.getAttribute("data-bar")); if(!w) return; f.addEventListener("mouseenter",function(){ abrir8(w); }); f.addEventListener("mouseleave",cerrar8); f.addEventListener("click",function(){ abrir8(w); }); });
  tip.addEventListener("mouseenter",function(){ clearTimeout(cierre8); });
  tip.addEventListener("mouseleave",cerrar8);
  tip.querySelector(".sig").addEventListener("click",function(ev){ ev.stopPropagation(); if(!actual8) return; idx8=(idx8+1)%ALB[actual8.id.slice(3)].length; pintar8(); });
}
P8.flag={arg:[95,59],mex:[95,60],esp:[94,61],eeuu:[98,57]};
P8.cod={arg:[53,18],mex:[53,21],esp:[47,18],eeuu:[50,18]};
P8.nom={arg:"Argentina",mex:"México",esp:"España",eeuu:"Estados Unidos",pr:"Puerto Rico",col:"Colombia",cor:"Corea del Sur",uru:"Uruguay"};
P8.total[1]=1046; P8.actual[1]=1046; /* sin hover, "TOTAL" y "ACTUAL" quedan pegados a las banderas */
/* todo el gráfico (no el título) sube un poco para que respire abajo */
var P8DY=-44;
(function(){ ["total","actual","n6","n2","n1a","n1b","n5a","n5b","axis","con1","con2"].forEach(function(k){ P8[k][1]+=P8DY; }); P8.barras.forEach(function(b){ b[2]+=P8DY; }); P8.dots.forEach(function(d){ d[1]+=P8DY; }); })();
var C8="img/cambio/";
/* álbumes de cada barra: total = los 10 más vendidos de la historia; actual = ranking de ventas 2025 (semana del 27/1 al 3/2) */
var ALB8={
  arg_t:[["Fito Páez","El amor después del amor"],["Andrés Calamaro","Alta suciedad"],["Miguel Mateos / ZAS","Rockas vivas"],["Chiquititas","Chiquititas vol. 2 y 3"],["Soledad Pastorutti","Poncho al viento"],["Soda Stereo","Canción animal"]],
  mex:[["Luis Miguel","Romance"],["Luis Miguel","Aries"]],
  esp:[["Julio Iglesias","De niña a mujer"]],
  eeuu_t:[["Michael Jackson","Thriller"]],
  arg_a:[["Pescado Rabioso","Artaud"],["Emilia",".mp3"],["Soda Stereo","Canción animal"],["Gustavo Cerati","Bocanada"],["Gustavo Cerati","Amor amarillo"]],
  eeuu_a:[["Taylor Swift","The Tortured Poets Department: The Anthology"],["Twenty One Pilots","Clancy"],["Twenty One Pilots","Blurryface"],["Olivia Rodrigo","Sour (deluxe)"],["Ariana Grande","Eternal Sunshine"]]
};
(function(){
  function im(src,x,y,cls){ var i=document.createElement("img"); i.src=C8+src+".png"; i.alt=""; i.className="i8"+(cls?" "+cls:""); i.style.left=x+"px"; i.style.top=y+"px"; return i; }
  var P=document.createElement("div"); P.id="p8";
  var st=document.createElement("div"); st.className="stg"; st.id="st8"; P.appendChild(st);
  /* fondo de píxeles, repetido en espejo a los costados */
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=im("fondo",i*1728,j*1117,"fondo8"); if (i||j) f.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")"; st.appendChild(f);
  }
  st.appendChild(im("header",P8.header[0],P8.header[1],"head8"));
  /* barras: cada una con su versión con borde, su etiqueta y su número (hover) */
  P8.barras.forEach(function(b){
    var n=b[0], w=document.createElement("div"); w.className="bar8"; w.id="b8_"+n;
    w.style.left=b[1]+"px"; w.style.top=b[2]+"px"; w.style.width=b[3]+"px"; w.style.height=b[4]+"px";
    var inn=document.createElement("div"); inn.className="in8";
    inn.appendChild(im("b_"+n,0,0)); inn.appendChild(im("b_"+n+"_borde",0,0,"borde"));
    w.appendChild(inn);
    var nb=P8[P8.num[n]]; w.appendChild(im(P8.num[n],nb[0]-b[1],nb[1]-b[2],"num8"));
    st.appendChild(w);
  });
  /* banderas debajo de cada barra; la sigla aparece con el hover (en la bandera o en la barra) */
  P8.barras.forEach(function(b){
    var n=b[0], pais=n.replace(/_[ta]$/,""), f=P8.flag[pais], cx=b[1]+b[3]/2;
    var d=document.createElement("div"); d.className="fl8"; d.id="fl8_"+n; d.setAttribute("data-bar",n);
    d.style.left=(cx-f[0]/2)+"px"; d.style.top=(976+P8DY)+"px"; d.style.width=f[0]+"px";
    var fi=im("flag_"+pais,0,0); fi.alt=P8.nom[pais]; d.appendChild(fi);
    var c=P8.cod[pais], ci=im("cod_"+pais,(f[0]-c[0])/2,66,"cod8"); ci.alt=""; d.appendChild(ci);
    st.appendChild(d);
  });
  /* líneas de la grilla (por encima de las barras, en multiplicar, como en Figma) */
  [316,424,747,854].forEach(function(y){ var g=document.createElement("div"); g.className="grid8"; g.style.top=(y+P8DY)+"px"; st.appendChild(g); });
  st.appendChild(im("axis",P8.axis[0],P8.axis[1],"axis8"));
  var c1=im("con1",P8.con1[0],P8.con1[1],"con8"); c1.id="con8a"; st.appendChild(c1);
  var c2=im("con2",P8.con2[0],P8.con2[1],"con8"); c2.id="con8b"; st.appendChild(c2);
  tipsBarras(st,ALB8);
  P8.dots.forEach(function(d,k){ var e=im("dot",d[0],d[1],"dot8"); e.id="dot8_"+k; st.appendChild(e); });
  var t=im("total",P8.total[0],P8.total[1],"eje8"); t.id="tot8"; st.appendChild(t);
  var a=im("actual",P8.actual[0],P8.actual[1],"eje8"); a.id="act8"; st.appendChild(a);
  $("visor").appendChild(P);
})();
function dibujar8(s,ph){
  var p=$("p8"), o=suave(ph(31.0,31.8));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var g=suave(ph(31.6,32.2));
  Array.prototype.forEach.call(document.querySelectorAll(".grid8,.axis8"),function(e){ e.style.opacity=g; });
  P8.barras.forEach(function(b,i){
    var t=ph(32.0+.15*i,32.7+.15*i), e=1-Math.pow(1-t,3), w=$("b8_"+b[0]);
    w.firstChild.style.clipPath="inset("+((1-e)*100).toFixed(2)+"% 0 0 0)";
    var fl=$("fl8_"+b[0]); if(fl) fl.style.opacity=clamp((t-.6)/.4); else { var lb=w.querySelector(".lab8"); if(lb) lb.style.opacity=clamp((t-.6)/.4); }
  });
  var te=suave(ph(32.4,32.9));
  ["tot8","act8"].forEach(function(id){ var e=$(id); e.style.opacity=te; e.style.transform="translateY("+((1-te)*16)+"px)"; });
  var ca=ph(33.0,33.6), cb=ph(33.3,33.9);
  $("con8a").style.clipPath="inset(0 "+((1-ca)*100).toFixed(2)+"% 0 0)";
  $("con8b").style.clipPath="inset(0 "+((1-cb)*100).toFixed(2)+"% 0 0)";
  var pop=function(id,t){ var d=$(id), q=salida(clamp(t)); d.style.opacity=clamp(t*4); d.style.transform="scale("+q+")"; };
  pop("dot8_0",ph(32.95,33.15)); pop("dot8_1",ph(33.5,33.7)); pop("dot8_3",ph(33.25,33.45)); pop("dot8_2",ph(33.8,34.0)); pop("dot8_4",ph(31.9,32.1));
  p.classList.toggle("listo",s>=33.2);
}


/* ===== CAP 3: ¿Qué cambió? por géneros (segundo gráfico, misma animación que el primero) ===== */
/* geometría del gráfico de géneros: unidad = 96 px por álbum, barras de 211 px de ancho; base de las barras en y=925 */
var P9={"total":[456,1022,128,29],"actual":[1110,1022,164,29],
  "barras":[["rock",187,4],["pop",414,5],["folk",640,1],["rock_a",973,4],["pop_a",1202,6]],
  "lab":{rock:["l_rock2",96],pop:["l_pop2",70],folk:["l_folk",172],rock_a:["l_rock2",96],pop_a:["l_pop2",70]},
  "num":{rock:["n_rock",20,27,"cambio2/"],pop:["n_popint_a",18,28,"cambio2/"],folk:["n_folk",18,27,"cambio2/"],rock_a:["n_rock",20,27,"cambio2/"],pop_a:["n6",20,28,"cambio/"]}};
(function(){ P9.barras.forEach(function(b){ b[4]=96*b[2]; b[2]=925-b[4]; b[3]=211; }); })(); /* -> [nombre, x, y, ancho, alto] */
var C9="img/cambio2/";
/* álbumes por género (mismo código de color que el resto: rock lila, folklore verde, pop azul): total = los 10 más vendidos de la historia; actual = ranking de ventas 2025 (semana del 27/1 al 3/2). El tercer dato es el país del artista: muestra su bandera debajo de la barra */
var ALB9={
  rock:[["Fito Páez","El amor después del amor","arg"],["Andrés Calamaro","Alta suciedad","arg"],["Miguel Mateos / ZAS","Rockas vivas","arg"],["Soda Stereo","Canción animal","arg"]],
  pop:[["Luis Miguel","Romance","mex"],["Luis Miguel","Aries","mex"],["Michael Jackson","Thriller","eeuu"],["Julio Iglesias","De niña a mujer","esp"],["Chiquititas","Chiquititas vol. 2 y 3","arg"]],
  folk:[["Soledad Pastorutti","Poncho al viento","arg"]],
  rock_a:[["Pescado Rabioso","Artaud","arg"],["Soda Stereo","Canción animal","arg"],["Gustavo Cerati","Bocanada","arg"],["Gustavo Cerati","Amor amarillo","arg"]],
  pop_a:[["Taylor Swift","The Tortured Poets Department: The Anthology","eeuu"],["Twenty One Pilots","Clancy","eeuu"],["Twenty One Pilots","Blurryface","eeuu"],["Olivia Rodrigo","Sour (deluxe)","eeuu"],["Ariana Grande","Eternal Sunshine","eeuu"],["Emilia",".mp3","arg"]]
};
(function(){
  function im(src,x,y,cls,dir){ var i=document.createElement("img"); i.src=(dir||C9)+src+".png"; i.alt=""; i.className="i8"+(cls?" "+cls:""); i.style.left=x+"px"; i.style.top=y+"px"; return i; }
  var P=document.createElement("div"); P.id="p9";
  var st=document.createElement("div"); st.className="stg"; st.id="st9"; P.appendChild(st);
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=im("fondo",i*1728,j*1117,"fondo8","img/cambio/");
    if (i||j) f.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")"; st.appendChild(f);
  }
  st.appendChild(im("header",69,88,"head8","img/cambio/"));
  st.insertAdjacentHTML("beforeend",'<h2 class="sr">¿Qué cambió? Géneros de los álbumes más vendidos: rock, pop y folklore</h2>');
  [349,541,733].forEach(function(y){ var g=document.createElement("div"); g.className="grid8"; g.style.top=y+"px"; st.appendChild(g); });
  st.appendChild(im("axis",123,287,"axis8","img/cambio/"));
  P9.barras.forEach(function(b){
    var n=b[0], w=document.createElement("div"); w.className="bar8 bar9"; w.id="b9_"+n;
    w.style.left=b[1]+"px"; w.style.top=b[2]+"px"; w.style.width=b[3]+"px"; w.style.height=b[4]+"px";
    var inn=document.createElement("div"); inn.className="in8";

    inn.appendChild(im("b2_"+n,0,0)); inn.appendChild(im("b2_"+n+"_borde",0,0,"borde"));
    w.appendChild(inn);
    var l=P9.lab[n]; w.appendChild(im(l[0],b[3]-36,b[4]-21-l[1],"lab8 lab9"+(/^pop/.test(n)?" lab9b":"")));
    var nb=P9.num[n]; w.appendChild(im(nb[0],(b[3]-nb[1])/2,-56,"num8","img/"+nb[3]));
    st.appendChild(w);
  });
  /* nombre del género debajo de cada barra (siempre visible) */
  var GN={rock:"ROCK",pop:"POP",folk:"FOLKLORE"};
  P9.barras.forEach(function(b){ var t=document.createElement("div"); t.className="genc9"; t.textContent=GN[b[0].replace(/_a$/,"")]; t.style.left=(b[1]+b[3]/2)+"px"; t.style.top=(b[2]+b[4]+12)+"px"; st.appendChild(t); });
  /* bandera del álbum que muestra el tooltip, debajo de su barra */
  P9.barras.forEach(function(b){
    var g=document.createElement("div"); g.className="fg9"; g.id="fg9_"+b[0];
    g.style.left=(b[1]+b[3]/2-36)+"px"; g.style.top=(b[2]+b[4]+52)+"px";
    var gi=document.createElement("img"); gi.alt=""; g.appendChild(gi); st.appendChild(g);
  });
  /* conectores punteados: rock con rock y pop con pop */
  function con(id,x1,y1,x2,y2){
    var minx=Math.min(x1,x2)-4, miny=Math.min(y1,y2)-4, w=Math.abs(x2-x1)+8, h=Math.abs(y2-y1)+8;
    st.insertAdjacentHTML("beforeend",'<svg class="con8" id="'+id+'" style="position:absolute;left:'+minx+'px;top:'+miny+'px;overflow:visible" width="'+w+'" height="'+h+'" aria-hidden="true"><line x1="'+(x1-minx)+'" y1="'+(y1-miny)+'" x2="'+(x2-minx)+'" y2="'+(y2-miny)+'" stroke="#333" stroke-width="2" stroke-dasharray="6 6"/></svg>');
    [[x1,y1],[x2,y2]].forEach(function(p){ st.appendChild(im("dot",p[0]-7,p[1]-6,"dot8 dot9","img/cambio/")); });
  }
  var B={}; P9.barras.forEach(function(b){ B[b[0]]=b; });
  con("con9a",B.rock[1]+B.rock[3],B.rock[2],B.rock_a[1],B.rock_a[2]);
  con("con9b",B.pop[1]+B.pop[3],B.pop[2],B.pop_a[1],B.pop_a[2]);
  tipsBarras(st,ALB9);
  var t=im("total",P9.total[0],P9.total[1],"eje8"); t.id="tot9"; st.appendChild(t);
  var a=im("actual",P9.actual[0],P9.actual[1],"eje8"); a.id="act9"; st.appendChild(a);
  $("visor").appendChild(P);
})();
function dibujar9(s,ph){
  var p=$("p9"), o=suave(ph(34.4,35.0));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0){ $("p8").style.pointerEvents=""; return; }
  P9.barras.forEach(function(b,i){
    var t=ph(35.0+.15*i,35.7+.15*i), e=1-Math.pow(1-t,3), w=$("b9_"+b[0]);
    w.firstChild.style.clipPath="inset("+((1-e)*100).toFixed(2)+"% 0 0 0)";
    var fl=$("fl8_"+b[0]); if(fl) fl.style.opacity=clamp((t-.6)/.4); else { var lb=w.querySelector(".lab8"); if(lb) lb.style.opacity=clamp((t-.6)/.4); }
  });
  var te=suave(ph(35.6,36.1));
  ["tot9","act9"].forEach(function(id){ var e=$(id); e.style.opacity=te; e.style.transform="translateY("+((1-te)*16)+"px)"; });
  var ca=ph(36.4,37.0), cb=ph(36.7,37.3);
  $("con9a").style.clipPath="inset(0 "+((1-ca)*100).toFixed(2)+"% 0 0)";
  $("con9b").style.clipPath="inset(0 "+((1-cb)*100).toFixed(2)+"% 0 0)";
  p.classList.toggle("listo",s>=36.6);
}

/* ===== Transición al CAP 4: el mp3 se convierte en celular, caen los auriculares, el celular se achica, pierde el color y aparece el título ===== */
var C4={mp3:[421,133,832,878],phone:[556,237,556,741],logo:[722,470,248,247],hp1:[988,180,325,272],hp2:[329,642,242,375],cap3:[813,135,102,33],cap4:[813,135,102,33],title:[369,481,911,201],ghost:[672,286,387,559]};
(function(){
  var D="img/cap4/";
  var P=document.createElement("div"); P.id="pc4";
  var st=document.createElement("div"); st.className="stg"; P.appendChild(st);
  ["bgA","bgB"].forEach(function(b){
    var g=document.createElement("div"); g.id="c4"+b; g.className="c4bg";
    for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
      var f=document.createElement("img"); f.alt=""; f.src=D+b+".webp";
      f.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
      g.appendChild(f);
    }
    st.appendChild(g);
  });
  ["ghost","mp3","hp1","hp2","phone","logo","cap3","cap4","title"].forEach(function(n){
    var q=C4[n], e=document.createElement("img"); e.src=D+n+".png"; e.id="c4"+n; e.className="c4i";
    e.alt=n==="title"?"Cap. 4 — El presente: el streaming":"";
    e.style.cssText="left:"+q[0]+"px;top:"+q[1]+"px;width:"+q[2]+"px;height:"+q[3]+"px";
    st.appendChild(e);
  });
  $("visor").appendChild(P);
})();
function dibujarCap4(s,ph){
  var p=$("pc4"), o=suave(ph(37.8,38.4));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var T=function(id,v){ $(id).style.transform=v; }, O=function(id,v){ $(id).style.opacity=v; };
  /* 1. el mp3 gira y se transforma en el celular */
  var m=suave(ph(38.6,39.5)), mp=lerp(lerp(1,1.08,ph(38.4,38.6)),.82,m);
  O("c4bgB",m);
  O("c4mp3",1-suave(ph(38.75,39.25)));
  T("c4mp3","translate("+(-3*m)+"px,"+(35*m)+"px) rotate("+(31*m)+"deg) scale("+mp+")");
  /* 3. después el celular se achica, pierde el color y queda como dibujo de fondo */
  var k=suave(ph(40.8,41.8)), gk=suave(ph(40.8,41.3));
  var ph1=lerp(-31,0,m), sc=lerp(.7,1,m), pv=salida(clamp((m-.35)/.65));
  var tf="translate("+lerp(0,31,k)+"px,"+lerp(0,-42,k)+"px) rotate("+(ph1-24*k)+"deg) scale("+(lerp(sc,.74,k)*lerp(.85,1,pv))+")";
  ["c4phone","c4logo"].forEach(function(id){ T(id,tf); O(id,m>0?clamp((m-.3)/.4)*(1-suave(ph(41.55,41.95))):0); $(id).style.filter="grayscale("+gk+")"; });
  $("c4logo").style.transformOrigin=(834-722)+"px "+(607-470)+"px";
  O("c4ghost",suave(ph(41.6,42.0)));
  /* 2. los auriculares caen desde arriba a los costados del celular */
  [["c4hp1",39.3,1,-650,40],["c4hp2",39.55,-1,-1150,-35]].forEach(function(h){
    var t=ph(h[1],h[1]+.9), e=rebote(t), sal=suave(ph(40.8,41.5));
    T(h[0],"translate("+(h[2]*60*sal)+"px,"+(lerp(h[3],0,e)+sal*260)+"px) rotate("+(lerp(h[4],0,e)+h[2]*40*sal)+"deg)");
    O(h[0],(t>0?1:0)*(1-sal));
  });
  O("c4cap3",clamp((m-.5)/.5)*(1-suave(ph(41.2,41.6))));
  O("c4cap4",suave(ph(41.6,42.0)));
  /* 4. aparece el título del capítulo */
  var a=suave(ph(41.7,42.4));
  O("c4title",a); T("c4title","scale("+lerp(1.25,1,a)+")");
}
function rebote(t){ t=clamp(t); var n=7.5625,d=2.75; if(t<1/d) return n*t*t; if(t<2/d) return n*(t-=1.5/d)*t+.75; if(t<2.5/d) return n*(t-=2.25/d)*t+.9375; return n*(t-=2.625/d)*t+.984375; }

/* ===== CAP 3: Top canciones argentinas en streaming (puntos con hover; tooltip sólo en Airbag) ===== */
var PS_NOMBRES=[["Pasos Al Costado", "Turf"], ["Flaca", "Andrés Calamaro"], ["Seguir Viviendo Sin Tu Amor", "Luis Alberto Spinetta"], ["Creo", "Callejeros"], ["Trátame Suavemente", "Soda Stereo"], ["Me Gusta", "Ciro y los Persas"], ["Nunca quise", "Intoxicados"], ["A las Nueve", "No Te Va Gustar"], ["Por mil noches", "Airbag"], ["Ese Maldito Momento", "No Te Va Gustar"], ["Me Rehúso", "Danny Ocean"], ["Miénteme", "TINI"], ["Como Si No Importara", "Emilia"], ["La_Original.mp3", "Emilia"], ["La Morocha", "Luck Ra"], ["Ya No Vuelvas (Versión Cuarteto)", "Luck Ra"], ["QUE ME FALTE TODO", "Luck Ra"], ["Amor de Vago", "La T y La M"], ["HOLA PERDIDA", "Luck Ra"], ["Perdonarte ¿Para Qué?", "Los Ángeles Azules"], ["Pobre Corazón (En Vivo)", "Ke Personajes"], ["Universo Paralelo", "La K'onga"], ["Quiero Creer", "Luck Ra"], ["Otra Noche", "Los Ángeles Azules"], ["El Mismo Aire", "La K'onga"], ["La Bachata", "Manuel Turizo"], ["Un Finde | CROSSOVER #2", "Big One"], ["Piel", "Tiago PZK"], ["Rara Vez", "Taiu"], ["Quevedo: Bzrp Music Sessions Vol. 52", "Bizarrap"], ["En la Intimidad", "Big One"], ["LUNA", "Feid"], ["CORAZÓN VACÍO", "Maria Becerra"], ["Tu Turrito", "Rei"], ["Los del Espacio", "LIT killah"], ["Si Antes Te Hubiera Conocido", "KAROL G"], ["ADIÓS", "Maria Becerra"], ["FLECHAZO EN EL CENTRO", "YSY A"], ["BAILE INoLVIDABLE", "Bad Bunny"], ["La Plena", "W Sound"], ["Ni Una Ni Dos", "BM"], ["Columbia", "Quevedo"], ["SINVERGÜENZA", "Emanero"], ["M.A (Mejores Amigos)", "BM"], ["Es un Secreto", "Plan B"], ["Amanece", "Anuel AA"], ["Tan Lejos", "No Te Va Gustar"], ["Como Eran Las Cosas", "Babasonicos"], ["Crimen", "Gustavo Cerati"]];
/* código de color por género (igual que el resto): rock lila (cel), pop azul (azu), cumbia rojo (ros), urbano rosa (rosa), folklore verde (ver) */
var PS=[[1225, 797, "cel"], [1266, 758, "cel"], [1284, 738, "cel"], [1361, 919, "cel"], [1484, 776, "cel"], [1437, 684, "cel"], [1473, 563, "cel"], [1491, 412, "cel"], [1066, 448, "cel"], [753, 822, "cel"], [735, 840, "rosa"], [605, 563, "azu"], [547, 876, "azu"], [305, 901, "azu"], [482, 448, "ros"], [563, 277, "ros"], [428, 644, "ros"], [395, 726, "ros"], [413, 744, "ros"], [349, 883, "ros"], [477, 877, "ros"], [446, 909, "ros"], [413, 955, "ros"], [457, 963, "ros"], [547, 955, "ros"], [565, 295, "rosa"], [446, 359, "rosa"], [464, 588, "rosa"], [583, 608, "rosa"], [341, 590, "rosa"], [377, 690, "rosa"], [500, 702, "rosa"], [377, 779, "rosa"], [341, 815, "rosa"], [323, 804, "rosa"], [428, 840, "rosa"], [392, 883, "rosa"], [374, 912, "rosa"], [349, 901, "rosa"], [304, 927, "rosa"], [312, 883, "rosa"], [348, 955, "rosa"], [392, 955, "rosa"], [276, 963, "rosa"], [641, 927, "rosa"], [699, 948, "rosa"], [717, 919, "cel"], [605, 858, "cel"], [1631, 774, "cel"]];
(function(){
  var D="img/streaming/";
  var P=document.createElement("div"); P.id="psc";
  var st=document.createElement("div"); st.className="stg"; st.id="stsc"; P.appendChild(st);
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=document.createElement("img"); f.alt=""; f.className="i8 fondo8"; f.src=(i||j)?"img/cambio/fondo.png":D+"fondo2.webp";
    f.style.left=(i*1728)+"px"; f.style.top=(j*1117)+"px"; if(i||j) f.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")"; st.appendChild(f);
  }
  st.insertAdjacentHTML("beforeend",'<h2 class="sr">Top canciones argentinas en streaming</h2>'+
    '<div id="scchart"><img class="i8" alt="Eje y: streams en Spotify (de 100 a 220 millones). Eje x: días en el top (de 500 a 4000)." src="'+D+'chart.png" style="left:0;top:0;width:2009px;height:1279px"></div>');
  var CH=st.querySelector("#scchart");
  PS.forEach(function(p,k){
    var d=document.createElement("div"); d.className="pt"; d.id="pt"+k;
    d.style.left=(p[0]+151)+"px"; d.style.top=p[1]+"px";
    d.innerHTML='<img alt="" src="'+D+'p_'+p[2]+'.png"><img class="borde" alt="" src="'+D+'p_'+p[2]+'_b.png">';
    CH.appendChild(d); p.el=d;
  });
  /* tooltips de todos los puntos (mismo estilo que el de Airbag): artista arriba, canción abajo */
  /* contexto de los ejes */
  var tip=document.createElement("div"); tip.className="tipsc"; tip.setAttribute("role","tooltip");
  tip.innerHTML='<i class="tl"></i><i class="tm"></i><i class="tr"></i><i class="tp"></i><b></b><span></span>';
  CH.appendChild(tip);
  PS.forEach(function(q,k){
    var n=PS_NOMBRES[k]; q.el.setAttribute("aria-label",n[1]+" – "+n[0]); q.el.tabIndex=-1;
    function ver(){
      tip.querySelector("b").textContent=n[1]; tip.querySelector("span").textContent=n[0];
      tip.style.width="auto"; var w=Math.max(150,Math.ceil(tip.scrollWidth));
      var cx=q[0]+151+18, l=Math.min(Math.max(cx-w/2,120),1830-w);
      tip.style.width=w+"px"; tip.style.left=l+"px"; tip.style.top=(q[1]+8-135)+"px";
      tip.querySelector(".tp").style.left=(cx-l-23.5)+"px";
      tip.classList.add("on"); CH.style.zIndex=6;
    }
    q.el.addEventListener("mouseenter",ver); q.el.addEventListener("focus",ver);
    q.el.addEventListener("mouseleave",function(){ tip.classList.remove("on"); CH.style.zIndex=""; });
    q.el.addEventListener("blur",function(){ tip.classList.remove("on"); });
  });
  /* conversación sobre el gráfico: Meli – Mari – Meli */
  /* la charla va en una columna a la derecha (el gráfico se achica para dejarle lugar) */
  [["chat1","calc(31px - var(--ex,0px))",862,789,253,"Meli: Ahí se ve cómo hay temas que llevan años sumando y no se bajan nunca.","0 0"],
   ["chat2","calc(951px + var(--ex,0px))",852,746,263,"Mari: Sí, pero ¿qué pasa cuando mirás el día a día? ¿Qué es lo que está pegando ahora?","0 0"],
   ["chat3","calc(31px - var(--ex,0px))",862,789,253,"Meli: Eso cambia semana a semana. Mirá lo que suena en el top actual.","0 0"]].forEach(function(m){
    var t=m[5].split(": "), w=document.createElement("div"); w.innerHTML=chatHTML(t[0]==="Meli"?"meli":"mari",t.slice(1).join(": "));
    var e=w.firstChild; e.id="sc"+m[0]; st.appendChild(e); aLado(e,t[0]==="Meli"?"izq":"der",0);
  });

  $("visor").appendChild(P);
})();
function dibujarSc(s,ph){
  var p=$("psc"), o=suave(ph(43.2,43.8));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  PS.forEach(function(q,k){
    var t=ph(43.8+(q[0]-270)/1400*1.0+(k%5)*.04,44.15+(q[0]-270)/1400*1.0+(k%5)*.04), e=salida(clamp(t));
    q.el.style.opacity=clamp(t*4); q.el.style.transform="scale("+e+")";
  });
  p.classList.toggle("listo",s>=45.2);
  /* cuando el gráfico ya se puede recorrer, entra la charla */
  var S=.972;
  $("scchart").style.transform="translate("+(180-263.4*S).toFixed(1)+"px,"+(250-237.7*S).toFixed(1)+"px) scale("+S.toFixed(4)+")";
  /* la charla entra abajo, debajo del gráfico (que se achica): el tercer mensaje reemplaza al primero */
  [45.2,45.7,46.5].forEach(function(q,i){ subir($("scchat"+(i+1)),ph(q,q+2.2)); });
}

/* ===== CAP 3: Top 10 canciones de la semana en streaming =====
   Cada puesto es una columna (tarjeta + nombre + play) que se achica según el ranking:
   el n.º 1 ocupa casi toda la altura de la pantalla y la cámara recorre de izquierda a derecha. */
var TOP10=[
  /* [ancho, alto, y del rótulo, abajo del contenido] en unidades de Figma (los png están al doble) */
  [351,591,395,565],[350,579,376,552],[350,582,382,554],[350,474,279,448],[350,469,278,443],
  [350,488,296,462],[350,469,275,443],[350,467,278,441],[350,462,278,436],[350,466,295,440]];
var TOP10_ALT=["1. El Bogueto, Anuel AA, Fuerza Regida y Yung Beef – Cuando No Era Cantante RMX (2025)","2. Lauta, Amigo de Artistas y Tote – Puñaladas (2025)","3. Ryan Castro, Kapo y Gangsta – LA VILLA (2025)","4. Max Carra – UWAIE, versión cumbia (2024)","5. La T y La M – Soy Favela (2025)","6. Roze Oficial, Max Carra, Valen y RAMKY EN LOS CONTROLES – Tu jardín con enanitos (2025)","7. El Bogueto y Yung Beef – Cuando No Era Cantante (2024)","8. Bad Bunny – BAILE INoLVIDABLE (2025)","9. Omar Courtz – POR SI MAÑANA NO ESTOY (2026)","10. Airbag – Pensamientos (2021)"];
(function(){
  var P=document.createElement("div"); P.id="ptop";
  var h='<div class="stg" id="sttop"><div id="camtop" style="position:absolute;left:0;top:0;width:1px;height:1px;will-change:transform"><img id="bgtop" alt="" src="img/top10/t10bg.webp" style="position:absolute;left:0;top:0;width:4006px;height:1683px;max-width:none;image-rendering:pixelated">'+
    '<h2 class="sr">Top 10 canciones más escuchadas este 2026 en streaming (Spotify Wrapped Argentina)</h2><ol class="sr">';
  TOP10_ALT.forEach(function(t){ h+='<li>'+t+'</li>'; });
  h+='</ol>';
  TOP10.forEach(function(c,i){
    h+='<div class="pil10" id="pa'+i+'"></div><div class="pil10" id="pb'+i+'"></div>'+
       '<img class="col10" id="c10_'+i+'" alt="" src="img/top10/col'+i+'_sc.webp">';
  });
  /* el título queda fijo (fuera de la cámara) mientras se recorre la escalera */
  h+='</div><img class="tit10" id="tit10" alt="" src="img/top10/t10tit.png" style="left:calc(44px - var(--ex,0px));top:14px;width:1170px;height:234px"></div>';
  P.innerHTML=h;
  $("visor").appendChild(P);
})();
/* como en Figma (MacBook Pro 16" - 62): columnas del mismo tamaño que bajan en escalera; coordenadas del frame de Figma.
   T10_L = x del rótulo de cada puesto, T10_Y = y del rótulo */
var T10_L=[82,467,850,1236,1619,2002,2384,2770,3152,3538], T10_Y=[736,824,892,957,1039,1111,1185,1261,1335,1410], T10_PISO=1554;
function top10Layout(ex){
  TOP10.forEach(function(c,i){
    var L=T10_L[i], x=L-24, y=T10_Y[i]-c[2], img=$("c10_"+i), a=$("pa"+i), b=$("pb"+i), W=302;
    img.style.cssText="left:"+x+"px;top:"+y+"px;width:"+c[0]+"px;height:"+c[1]+"px";
    var bs="background-size:40px;left:"+L+"px;width:"+W+"px;";
    var ta=y+c[2]; a.style.cssText=bs+"top:"+ta+"px;height:"+(T10_PISO-ta)+"px";
    var tb=y+c[2]+73; b.style.cssText=bs+"top:"+tb+"px;height:"+(T10_PISO-tb)+"px";
  });
  return 4006;
}
var T10_EX=-1, T10_R_END=0;
function dibujarTop(s,ph){
  var p=$("ptop"), o=suave(ph(49.0,49.6));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var st=$("sttop"), ex=parseFloat(st.style.getPropertyValue("--ex"))||0;
  if (ex!==T10_EX){ T10_EX=ex; T10_R_END=top10Layout(ex); }
  /* la cámara recorre la escalera en diagonal: hacia la derecha y hacia abajo */
  var t=ph(49.8,53.8), e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  var pan=Math.max(0,T10_R_END-(1728+2*ex)), dy=470;
  $("camtop").style.transform="translate("+(-ex-pan*e).toFixed(1)+"px,"+(-dy*e).toFixed(1)+"px)";
}

/* ===== CAP 3: Top 10 álbumes de la semana (misma animación, al revés: de arriba a la derecha hacia abajo a la izquierda) ===== */
(function(){
  var P=document.createElement("div"); P.id="ptop2"; P.className="ptopx";
  P.innerHTML='<div class="stg"><div id="camtop2" style="position:absolute;left:0;top:0;width:4006px;height:1683px;will-change:transform">'+
    '<img alt="Top 10 álbumes más escuchados este 2026 en streaming: 1. DeBÍ TiRAR MáS FOToS (Bad Bunny), 2. POR SI MAÑANA NO ESTOY (Omar Courtz), 3. Un verano sin ti (Bad Bunny), 4. ARIRANG (BTS), 5. La vida era más corta (Milo J), 6. Señales (Callejeros), 7. QUIMERA (María Becerra), 8. BORONDO (Beéle), 9. PRIMERA MUSA (Omar Courtz), 10. Lobo suelto (Patricio Rey y sus Redonditos de Ricota)" src="img/top10/top10alb_sc.webp" style="position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated">'+
    '<img id="txtalb" alt="Una cosa es acumular reproducciones durante miles de días y sostenerse en el tiempo, y otra muy distinta es liderar el pulso inmediato. Al pasar del recorrido histórico al ranking semanal, aparece lo que está marcando el momento." src="img/top10/textoalb.png" style="position:absolute;left:1972px;top:560px;width:742px;height:312px;opacity:0;will-change:transform,opacity"></div>'+
    '<img class="tit10" alt="" src="img/top10/top10alb_tit.png" style="left:655px;top:69px;width:978px;height:167px"></div>';
  $("visor").appendChild(P);
})();
function dibujarTop2(s,ph){
  var p=$("ptop2"), o=suave(ph(54.0,54.6));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var t=ph(54.8,58.8), e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  $("camtop2").style.transform="translate("+(-2278*(1-e)).toFixed(1)+"px,"+(-440*e).toFixed(1)+"px)";
  /* a mitad del recorrido sube el texto */
  /* el texto entra por abajo de la pantalla y sigue subiendo hasta salir por arriba de todo */
  var k=ph(55.3,57.7), tx=$("txtalb"), cy=440*e;
  tx.style.opacity=0; tx.style.display="none"; /* el cuadro azul de texto ya no va */ tx.style.transform="translateY("+lerp(cy+1157-560,cy-560-352,k).toFixed(1)+"px)";
}


/* ===== CAP 3: tarjetas que se dan vuelta (hover) y muestran las reproducciones totales =====
   Las tarjetas ya no están "pegadas" en las imágenes (col*_sc.webp / top10alb_sc.webp): se dibujan acá encima,
   recortadas de las imágenes originales (frente) con la cara de atrás en HTML.
   >>> Para cambiar un número, editá REPRO_CANC / REPRO_ALB (valor en reproducciones, sin puntos ni comas). <<< */
var REPRO_CANC=[ /* puesto 1..10 */
  {art:"EL BOGUETO",n:649237598},{art:"LAUTA",n:114105614},{art:"RYAN CASTRO",n:391196627},{art:"MAX CARRA",n:758880450},{art:"LA T Y LA M",n:72110324},
  {art:"ROZE OFICIAL",n:188652943},{art:"EL BOGUETO",n:649237598},{art:"BAD BUNNY",n:1891011667},{art:"OMAR COURTZ",n:265104454},{art:"AIRBAG",n:112903732}];
/* tarjeta de cada canción dentro de col{i}.webp (en px del png, al doble): [x,y,ancho,alto] */
var CARD_CANC=[[48,48,592,684],[50,48,590,668],[48,48,596,672],[142,48,414,466],[146,48,414,466],[142,48,414,474],[142,48,414,462],[142,48,414,458],[150,48,414,460],[140,48,414,472]];
/* álbumes de izquierda a derecha en la imagen: [artista, reproducciones, x, y, ancho, alto] (px de top10alb.webp) */
var REPRO_ALB=[
  ["LOS REDONDITOS DE RICOTA",301379718,217,1125,202,226],["OMAR COURTZ",2544161352,601,1068,206,231],["BEÉLE",4467696408,993,1013,188,209],
  ["MARÍA BECERRA",816672348,1376,944,192,214],["CALLEJEROS",430486322,1756,868,192,215],["MILO J",1256058182,2134,785,202,225],
  ["BTS",5753633518,2524,686,199,222],["BAD BUNNY",24956655413,2847,474,322,359],["OMAR COURTZ",2350576930,3227,395,322,359],["BAD BUNNY",14314655026,3618,345,322,360]];
var NOMBRE_ALB=["Lobo suelto","Primera musa","Borondo","Quimera","Señales","La vida era más corta","ARIRANG","Un verano sin ti","Por si mañana no estoy","DeBÍ TiRAR MáS FOToS"];
function fmtRepro(n){
  if (n==null) return ["–",""];
  if (n<1e6) return [Math.round(n/1e3).toLocaleString("es-AR"),"MIL"];
  var mil=n>=1e9, v=(mil?n/1e9:n/1e6).toFixed(1).replace(".",",");
  return [v, mil?"MIL MILLONES":"MILLONES"];
}
function tarjetaGiro(par,x,y,w,h,frente,art,n,etq,radio,sub){
  var f=fmtRepro(n), d=document.createElement("div"), titulo=sub||"REPRODUCCIONES TOTALES";
  d.className="flip10"; d.tabIndex=0; d.setAttribute("role","button");
  d.setAttribute("aria-label",etq+": "+(n==null?"dato no disponible":n.toLocaleString("es-AR")+" "+titulo.toLowerCase()));
  d.style.cssText="left:"+x+"px;top:"+y+"px;width:"+w+"px;height:"+h+"px;--r:"+radio+"";
  d.innerHTML='<div class="in10"><div class="fr10 cara10" style="'+frente+'"></div>'+
    '<div class="bk10 cara10"><div class="hd10"><b>'+art+'</b><span><i></i><i></i></span></div><div class="ln10"></div>'+
    '<div class="cu10"><div class="nu10">'+f[0]+'</div><div class="mi10">'+f[1]+'</div><div class="da10"></div><div class="su10">'+titulo+'</div></div></div></div>';
  d.addEventListener("click",function(){ var on=d.classList.contains("on"); par.querySelectorAll(".flip10.on").forEach(function(o){o.classList.remove("on");}); if(!on) d.classList.add("on"); });
  par.appendChild(d);
}
/* ===== CAP 2: tarjetas que se dan vuelta en "Los álbumes más vendidos por año" (hover: muestran oyentes mensuales en Spotify) =====
   >>> Para cambiar un número, editá OYENTES_ANIO (valor en oyentes mensuales, sin puntos ni comas). <<< */
var OYENTES_ANIO=[
  ["XUXA",1700000,"Xuxa 2 (1991)",70,313.33,408,502.67],
  ["LUIS MIGUEL",24900000,"Romance (1992)",580.67,313.33,424,504],
  ["LUIS MIGUEL",24900000,"Segundo Romance (1993)",1107.33,313.33,423.33,504],
  ["LUIS MIGUEL",24900000,"Nada es igual (1994)",1656,313.33,424,504],
  ["LUIS MIGUEL",24900000,"Romances (1995)",2205.33,313.33,424,504],
  ["JULIO IGLESIAS",6100000,"El amor / Rosas del amor (1996)",2772.67,313.33,424,504],
  ["LOS NOCHEROS",1300000,"Señal de amor (1997)",3340,313.33,423.33,504],
  ["BANDANA",320000,"Noche (1998)",3907.33,313.33,423.33,504],
  ["ALEJANDRO SANZ",19400000,"No es lo mismo (1999)",4474,313.33,424,504],
  ["BERSUIT VERGARABAT",3300000,"La argentinidad al palo (2000)",5041.33,313.33,424,504]
];
(function(){
  /* álbumes por año (CAP 2) */
  var st6=$("strip6");
  OYENTES_ANIO.forEach(function(a,i){
    var fr="background-image:url(img/cap2/card_"+i+".png);background-size:100% 100%";
    tarjetaGiro(st6,a[3],a[4],a[5],a[6],fr,a[0],a[1],a[2]+" ("+a[0]+")","0px","OYENTES MENSUALES");
  });
  /* canciones: dentro de la cámara de la escalera */
  var cam=$("camtop");
  TOP10.forEach(function(c,i){
    var k=CARD_CANC[i], ix=T10_L[i]-24, iy=T10_Y[i]-c[2];
    var fr="background-image:url(img/top10/col"+i+".webp);background-size:"+c[0]+"px "+c[1]+"px;background-position:-"+(k[0]/2)+"px -"+(k[1]/2)+"px;border-radius:var(--r)";
    tarjetaGiro(cam,ix+k[0]/2,iy+k[1]/2,k[2]/2,k[3]/2,fr,REPRO_CANC[i].art,REPRO_CANC[i].n,TOP10_ALT[i],"16px");
  });
  /* álbumes */
  var cam2=$("camtop2");
  REPRO_ALB.forEach(function(a,i){
    var fr="background-image:url(img/top10/top10alb.webp);background-size:4006px 1683px;background-position:-"+a[2]+"px -"+a[3]+"px";
    tarjetaGiro(cam2,a[2],a[3],a[4],a[5],fr,a[0],a[1],NOMBRE_ALB[i]+" ("+a[0]+")","3px");
  });
})();

/* ===== CAP 4: 2001-2026 ¿cómo cambió? (título con zoom y el texto sube con el scroll) ===== */
(function(){
  var D="img/cap4b/";
  var P=document.createElement("div"); P.id="pc4b";
  var st=document.createElement("div"); st.className="stg"; P.appendChild(st);
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=document.createElement("img"); f.alt=""; f.src=D+"fondo.webp";
    f.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    st.appendChild(f);
  }
  st.insertAdjacentHTML("beforeend",'<h2 class="sr">Capítulo 4 — 2001-2026: ¿cómo cambió?</h2>'+
    '<img id="tit4b" alt="" src="'+D+'titulo.png" style="position:absolute;left:333px;top:392px;width:983px;height:343px;mix-blend-mode:multiply;transform-origin:531px 188px;opacity:0">'+
    '<img id="txt4b" alt="Qué género llevó la delantera en cada década entre las canciones más escuchadas hoy en Spotify, y cómo se va transformando el mapa musical con el tiempo." src="'+D+'texto.png" style="position:absolute;left:488px;top:715px;width:742px;height:312px;opacity:0;will-change:transform">');
  $("visor").appendChild(P);
})();
function dibujarCap4b(s,ph){
  var p=$("pc4b"), o=suave(ph(59.2,59.8));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var a=suave(ph(59.5,60.3)), t=$("tit4b");
  t.style.opacity=a; t.style.transform="scale("+lerp(1.25,1,a)+")";
  /* el texto entra por abajo y sigue subiendo hasta salir por arriba de todo */
  var k=ph(60.4,63.2), x=$("txt4b");
  x.style.opacity=k>0&&k<1?1:0; x.style.transform="translateY("+lerp(1157-715,-715-360,k).toFixed(1)+"px)";
}

/* ===== CAP 3: ¿Qué cambió? — países del top 10 de álbumes en streaming 2026, comparados con los físicos y con el total de ventas =====
   1 álbum = 107,17 px de alto (como en Figma: 6 álbumes = 643 px); base de las barras en y=961.
   cada barra: [id, color, cantidad, [x,ancho] en la etapa 1 (solo streaming), etapa 2 (+ físicos), etapa 3 (+ total ventas)] */
var CMP={U:643/6, BASE:961,
  barras:[
    ["s_arg","lila",4,[221,283],[221,140],[221,87]],
    ["s_pr","verde",4,[536,283],[377,145],[318,91]],
    ["s_col","rojo",1,[871,284],[543,141],[422,88]],
    ["s_cor","azul",1,[1216,283],[714,140],[529,87]],
    ["f_arg","lila",5,[1113,140],[1113,140],[737,87]],
    ["f_usa","azul",5,[1269,145],[1269,145],[834,90]],
    ["t_arg","lila",6,[1138,88],[1138,88],[1138,88]],
    ["t_mex","verde",2,[1238,88],[1238,88],[1238,88]],
    ["t_esp","rojo",1,[1339,88],[1339,88],[1339,88]],
    ["t_usa","azul",1,[1445,88],[1445,88],[1445,88]]],
  pais:{arg:["ARG","Argentina"],pr:["PR","Puerto Rico"],col:["COL","Colombia"],cor:["COR","Corea del Sur"],usa:["USA","Estados Unidos"],mex:["MÉX","México"],esp:["ESP","España"]},
  flag:{arg:"flag_arg",pr:"flag_pr",col:"flag_col",cor:"flag_cor",usa:"flag_eeuu",mex:"flag_mex",esp:"flag_esp"},
  grupos:[["g_s","ÁLBUMS SPOTIFY","s_"],["g_f","ÁLBUMS FÍSICOS","f_"],["g_t","TOTAL VENTAS","t_"]]
};
/* álbumes de cada barra: streaming = top 10 de álbumes más escuchados en Spotify Argentina 2026 (Wrapped);
   físicos = ranking de ventas 2025; total = los 10 más vendidos de la historia */
var ALBC={
  s_arg:[["Milo J","La vida era más corta"],["Callejeros","Señales"],["María Becerra","QUIMERA"],["Patricio Rey y sus Redonditos de Ricota","Lobo suelto"]],
  s_pr:[["Bad Bunny","DeBÍ TiRAR MáS FOToS"],["Omar Courtz","POR SI MAÑANA NO ESTOY"],["Bad Bunny","Un verano sin ti"],["Omar Courtz","PRIMERA MUSA"]],
  s_col:[["Beéle","BORONDO"]],
  s_cor:[["BTS","ARIRANG"]],
  f_arg:ALB8.arg_a, f_usa:ALB8.eeuu_a,
  t_arg:ALB8.arg_t, t_mex:ALB8.mex, t_esp:ALB8.esp, t_usa:ALB8.eeuu_t
};
var PCA=58.9, PCD=8; /* tramo de scroll agregado después del ranking de álbumes */
(function(){
  var P=document.createElement("div"); P.id="pcmp";
  var st=document.createElement("div"); st.className="stg"; st.id="stcmp"; P.appendChild(st);
  function im(src,x,y,cls){ var i=document.createElement("img"); i.src="img/cambio/"+src+".png"; i.alt=""; i.className="i8"+(cls?" "+cls:""); i.style.left=x+"px"; i.style.top=y+"px"; return i; }
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=im("fondo",i*1728,j*1117,"fondo8"); if (i||j) f.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")"; st.appendChild(f);
  }
  st.appendChild(im("header",69,88));
  st.insertAdjacentHTML("beforeend",'<h2 class="sr">¿Qué cambió? Países de los 10 álbumes más escuchados en streaming en 2026 (Argentina 4, Puerto Rico 4, Colombia 1, Corea del Sur 1), comparados con los álbumes físicos más vendidos en 2025 (Argentina 5, Estados Unidos 5) y con los 10 más vendidos de la historia (Argentina 6, México 2, España 1, Estados Unidos 1)</h2>');
  CMP.barras.forEach(function(b){
    var w=document.createElement("div"); w.className="bar8 barc"; w.id="bc_"+b[0];
    w.style.backgroundImage="url(img/comp/tex_"+b[1]+".png)";
    w.style.height=(b[2]*CMP.U)+"px"; w.style.top=(CMP.BASE-b[2]*CMP.U)+"px";
    w.innerHTML='<span class="numc">'+b[2]+'</span>';
    st.appendChild(w);
    var pa=b[0].slice(2), d=document.createElement("div"); d.className="fl8 flc"; d.id="fl8_"+b[0]; d.setAttribute("data-bar",b[0]);
    d.innerHTML='<img alt="Bandera de '+CMP.pais[pa][1]+'" src="img/cambio/'+CMP.flag[pa]+'.png"><span>'+CMP.pais[pa][0]+'</span>';
    st.appendChild(d); b.el=w; b.fl=d;
  });
  [318,747,854].forEach(function(y){ var g=document.createElement("div"); g.className="grid8 gridc"; g.style.top=y+"px"; st.appendChild(g); });
  st.appendChild(im("axis",123,322,"axisc"));
  st.appendChild(im("dot",117,312,"dotc"));
  st.insertAdjacentHTML("beforeend",'<svg id="concmp" width="1728" height="1117" aria-hidden="true" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none"><line id="lc1" stroke="#333" stroke-width="2" stroke-dasharray="6 6"/><line id="lc2" stroke="#333" stroke-width="2" stroke-dasharray="6 6"/></svg>');
  ["dc1a","dc1b","dc2a","dc2b"].forEach(function(id){ var d=im("dot",0,0,"dotc"); d.id=id; st.appendChild(d); });
  CMP.grupos.forEach(function(g){ st.insertAdjacentHTML("beforeend",'<div class="grpc" id="'+g[0]+'">'+g[1]+'</div>'); });
  st.querySelectorAll(".bar8").forEach(function(w){ w.id="b8_"+w.id.slice(3); });
  tipsBarras(st,ALBC);
  $("visor").insertBefore(P,$("pc4b"));
})();
function dibujarComp(u,s){
  var p=$("pcmp"), on=u>0&&s<59.9+PCD;
  var o=on?suave(clamp(u/.05)):0;
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var ph=function(a,b){ return clamp((u-a)/(b-a)); };
  /* etapas: 1 solo streaming, 2 se suman los físicos, 3 se suma el total de ventas */
  var k2=suave(ph(.36,.48)), k3=suave(ph(.66,.78));
  var g=suave(ph(.04,.1));
  Array.prototype.forEach.call(document.querySelectorAll(".gridc,.axisc,#pcmp .i8.dotc:not([id])"),function(e){ e.style.opacity=g; });
  var cre={s_:[.08,.03],f_:[.46,.04],t_:[.76,.04]}, pos={};
  CMP.barras.forEach(function(b,i){
    var x=lerp(lerp(b[3][0],b[4][0],k2),b[5][0],k3), w=lerp(lerp(b[3][1],b[4][1],k2),b[5][1],k3);
    var c=cre[b[0].slice(0,2)], idx=["s_","f_","t_"].indexOf(b[0].slice(0,2)), j=CMP.barras.filter(function(q){ return q[0].slice(0,2)===b[0].slice(0,2); }).indexOf(b);
    var t=ph(c[0]+j*c[1],c[0]+j*c[1]+.08), e=1-Math.pow(1-t,3);
    b.el.style.left=x+"px"; b.el.style.width=w+"px";
    b.el.style.clipPath="inset("+((1-e)*100).toFixed(2)+"% 0 0 0)"; b.el.style.visibility=t>0?"visible":"hidden";
    var fw=lerp(87,55,k3), fo=clamp((t-.5)/.5);
    b.fl.style.left=(x+w/2-60)+"px"; b.fl.style.top=lerp(972,984,k3)+"px"; b.fl.style.opacity=fo;
    b.fl.firstChild.style.width=fw+"px"; b.fl.firstChild.style.height=(fw*2/3)+"px";
    b.fl.lastChild.style.top=(fw*2/3+lerp(6,4,k3))+"px";
    b.fl.style.visibility=fo>0?"visible":"hidden";
    pos[b[0]]={x:x,w:w,top:CMP.BASE-b[2]*CMP.U,t:t};
  });
  /* títulos de cada grupo, centrados debajo de sus barras */
  CMP.grupos.forEach(function(gr){
    var bs=CMP.barras.filter(function(b){ return b[0].indexOf(gr[2])===0; }), x0=1e9, x1=-1e9, tt=0;
    bs.forEach(function(b){ var q=pos[b[0]]; x0=Math.min(x0,q.x); x1=Math.max(x1,q.x+q.w); tt=Math.max(tt,q.t); });
    var el=$(gr[0]); el.style.left=((x0+x1)/2)+"px"; el.style.opacity=clamp((tt-.3)/.7);
  });
  /* conectores punteados: Argentina 4 → 5 → 6 (de la punta del grupo anterior a la barra argentina del siguiente) */
  function con(n,a,b,t){
    var x1=a.x+a.w, y1=a.top, x2=b.x, y2=b.top, l=$("lc"+n);
    l.setAttribute("x1",x1); l.setAttribute("y1",y1); l.setAttribute("x2",lerp(x1,x2,t)); l.setAttribute("y2",lerp(y1,y2,t)); l.style.opacity=t>0?1:0;
    var da=$("dc"+n+"a"), db=$("dc"+n+"b");
    da.style.left=(x1-7)+"px"; da.style.top=(y1-6)+"px"; da.style.opacity=t>0?1:0;
    db.style.left=(x2-7)+"px"; db.style.top=(y2-6)+"px"; db.style.opacity=t>=1?1:0;
  }
  con(1,pos.s_pr,pos.f_arg,ph(.56,.62));
  con(2,pos.f_usa,pos.t_arg,ph(.88,.94));
  /* tooltips activos cuando las barras están quietas */
  var quieto=(u>.2&&u<.36)||(u>.6&&u<.66)||u>.92;
  p.classList.toggle("listo",quieto);
  if (!quieto){ var tp=p.querySelector(".tipx8"); if(tp) tp.classList.remove("on"); }
}

/* ===== CAP 3: géneros de las canciones — top 10 de 2026 vs. las canciones argentinas más escuchadas en streaming (las del gráfico de puntos).
   Como los grupos tienen distinta cantidad (10 y 49), la altura es el % de cada género: 50% = 643 px. ===== */
var CMP2={K:643/50, BASE:961, PCD:6,
  gen:{rock:["ROCK","lila"],pop:["POP","azul"],cumbia:["CUMBIA","rojo"],urbano:["URBANO","rosa"]},
  orden:["rock","pop","cumbia","urbano"]};
(function(){
  var gT=["urbano","cumbia","urbano","cumbia","cumbia","cumbia","urbano","urbano","urbano","rock"];
  var gP={cel:"rock",azu:"pop",ros:"cumbia",rosa:"urbano"}, A={}, B={};
  var cT=["mex","arg","col","arg","arg","arg","mex","pr","pr","arg"], cP={"Manuel Turizo":"col","No Te Va Gustar":"uru"};
  TOP10_ALT.forEach(function(t,i){ var m=t.replace(/^\d+\.\s*/,"").split(" – "); (A[gT[i]]=A[gT[i]]||[]).push([m[0],m[1],cT[i]]); });
  /* las 10 más escuchadas del gráfico de puntos (menor y = más streams) */
  PS.map(function(q,k){ return k; }).sort(function(a,b){ return PS[a][1]-PS[b][1]; }).slice(0,10).forEach(function(k){ var g=gP[PS[k][2]], n=PS_NOMBRES[k]; (B[g]=B[g]||[]).push([n[1],n[0],cP[n[1]]||"arg"]); });
  CMP2.alb={}; CMP2.barras=[];
  [["t_",A,10],["h_",B,10]].forEach(function(grp,gi){
    var lista=CMP2.orden.filter(function(g){ return grp[1][g]; });
    lista.forEach(function(g,j){
      var n=grp[1][g].length, pct=Math.round(n/grp[2]*100), id=grp[0]+g;
      CMP2.alb[id]=grp[1][g];
      /* [id, género, %, cantidad, [x,ancho] etapa 1, etapa 2] */
      var e1=gi?[1040+j*136,120]:[221+j*315,283], e2=gi?[1000+j*136,120]:[221+j*136,120];
      CMP2.barras.push([id,g,pct,n,e1,e2]);
    });
  });
  var P=document.createElement("div"); P.id="pcmp2";
  var st=document.createElement("div"); st.className="stg"; P.appendChild(st);
  function im(src,x,y,cls){ var i=document.createElement("img"); i.src="img/cambio/"+src+".png"; i.alt=""; i.className="i8"+(cls?" "+cls:""); i.style.left=x+"px"; i.style.top=y+"px"; return i; }
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){ var f=im("fondo",i*1728,j*1117,"fondo8"); if (i||j) f.style.transform="scale("+(i?-1:1)+","+(j?-1:1)+")"; st.appendChild(f); }
  st.appendChild(im("header",69,88));
  st.insertAdjacentHTML("beforeend",'<h2 class="sr">¿Qué cambió? Géneros del top 10 de canciones de 2026 comparados con las 10 canciones argentinas más escuchadas en streaming</h2>');
  CMP2.barras.forEach(function(b){
    var w=document.createElement("div"); w.className="bar8 barc"; w.id="b8_"+b[0];
    w.style.backgroundImage="url(img/comp/tex_"+CMP2.gen[b[1]][1]+".png)";
    var h=b[2]*CMP2.K; w.style.height=h+"px"; w.style.top=(CMP2.BASE-h)+"px";
    w.innerHTML='<span class="numc">'+b[3]+'</span>';
    st.appendChild(w);
    var d=document.createElement("div"); d.className="genc"; d.textContent=CMP2.gen[b[1]][0]; st.appendChild(d);
    /* bandera del país de la canción que muestra el tooltip */
    var fg=document.createElement("div"); fg.className="fg9"; fg.id="fg9_"+b[0]; fg.innerHTML='<img alt="">'; st.appendChild(fg);
    b.el=w; b.lb=d; b.fg=fg;
  });
  [318,640].forEach(function(y){ var g=document.createElement("div"); g.className="grid8 gridc"; g.style.top=y+"px"; st.appendChild(g); });
  st.appendChild(im("axis",123,322,"axisc")); st.appendChild(im("dot",117,312,"dotc"));
  st.insertAdjacentHTML("beforeend",'<div class="grpc" id="g2_t">TOP 10 CANCIONES 2026</div><div class="grpc" id="g2_h">TOP 10 ARGENTINAS MÁS ESCUCHADAS</div>');
  tipsBarras(st,CMP2.alb);
  $("visor").insertBefore(P,$("pc4b"));
})();
function dibujarComp2(u,s){
  var p=$("pcmp2"), o=(u>0&&s<59.9+CMP2.PCD)?suave(clamp(u/.06)):0;
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0) return;
  var ph=function(a,b){ return clamp((u-a)/(b-a)); }, k2=suave(ph(.42,.56)), g=suave(ph(.05,.12));
  Array.prototype.forEach.call(p.querySelectorAll(".gridc,.axisc,.dotc"),function(e){ e.style.opacity=g; });
  var ext={t_:[1e9,-1e9,0],h_:[1e9,-1e9,0]}, cnt={t_:0,h_:0};
  CMP2.barras.forEach(function(b){
    var pre=b[0].slice(0,2), j=cnt[pre]++, x=lerp(b[4][0],b[5][0],k2), w=lerp(b[4][1],b[5][1],k2);
    var t0=pre==="t_"?.1+j*.04:.56+j*.04, t=ph(t0,t0+.1), e=1-Math.pow(1-t,3);
    b.el.style.left=x+"px"; b.el.style.width=w+"px"; b.el.style.visibility=t>0?"visible":"hidden";
    b.el.style.clipPath="inset("+((1-e)*100).toFixed(2)+"% 0 0 0)";
    b.lb.style.left=(x+w/2)+"px"; b.lb.style.opacity=clamp((t-.5)/.5); b.fg.style.left=(x+w/2-36)+"px";
    var q=ext[pre]; q[0]=Math.min(q[0],x); q[1]=Math.max(q[1],x+w); q[2]=Math.max(q[2],t);
  });
  [["g2_t","t_"],["g2_h","h_"]].forEach(function(z){ var q=ext[z[1]], el=$(z[0]); el.style.left=((q[0]+q[1])/2)+"px"; el.style.opacity=clamp((q[2]-.3)/.7); });
  var quieto=(u>.25&&u<.42)||u>.8;
  p.classList.toggle("listo",quieto);
  if (!quieto){ var tp=p.querySelector(".tipx8"); if(tp) tp.classList.remove("on"); }
}

/* ===== CAP 4: ¿Qué suena de cada década en Spotify? (dona: al tocar una porción aparece el tooltip y el play en el medio) ===== */
var DONA=[ /* década, ángulo final (grados, desde arriba en sentido horario), canción */
  ["80",47,"Soda Stereo – De música ligera"],["90",79,"Los Enanitos Verdes – Lamento boliviano"],["00",118,"Miranda! – Perfecta"],
  ["10",215,"Paulo Londra – Adán y Eva"],["20",360,"Bizarrap y Quevedo – BZRP Music Sessions #52"]];
var DONA_POS={sl80:[855,275,264,288],hi80:[855,275,263,287],sl90:[934,391,275,224],hi90:[933,391,275,225],sl00:[949,567,267,238],hi00:[949,567,267,239],sl10:[648,685,525,311],hi10:[648,685,525,311],sl20:[496,275,362,654],hi20:[496,275,362,647]};
var donaSel=null, donaFija=null;
(function(){
  var D="img/cap4c/";
  /* composición de Figma (pantalla 75): la dona a la izquierda y el tooltip grande a la derecha */
  var DDX=-407, DDY=-5;
  var P=document.createElement("div"); P.id="pdona";
  var st=document.createElement("div"); st.className="stg"; P.appendChild(st);
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var f=document.createElement("img"); f.alt=""; f.src=(i||j)?"img/cambio/fondo.png":D+"fondo.webp"; /* a los costados solo la textura, sin el título ni el CD espejados */
    f.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    st.appendChild(f);
  }
  var h='<h2 class="sr">¿Qué suena de cada década en Spotify?</h2>';
  DONA.forEach(function(d){
    ["sl","hi"].forEach(function(p){ var q=DONA_POS[p+d[0]];
      h+='<img class="dz '+p+'" id="d'+p+d[0]+'" alt="" src="'+D+p+d[0]+'.png" style="left:'+(q[0]+DDX)+'px;top:'+(q[1]+DDY)+'px;width:'+q[2]+'px;height:'+q[3]+'px;transform-origin:'+(855.5-q[0])+'px '+(635-q[1])+'px">'; });
  });
  h+='<img id="detq" alt="" src="'+D+'etiquetas.png" style="left:'+(580+DDX)+'px;top:'+(401+DDY)+'px;width:574px;height:474px">';
  DONA.forEach(function(d){ h+='<img class="dtt" id="dtt'+d[0]+'" alt="'+d[2]+'" src="'+D+'tt'+d[0]+'.png" style="left:812px;top:249px;width:789px;height:773px">'; });
  h+='<div id="dhit" role="group" aria-label="Gráfico de dona: canciones más escuchadas por década"></div>';
  h+='<button type="button" class="play" id="dplay" data-id="d80" aria-pressed="false" aria-label="Escuchar" style="left:'+(796+DDX)+'px;top:'+(559+DDY)+'px;width:135px;height:135px;background-image:url('+D+'play.png)"></button>';
  st.insertAdjacentHTML("beforeend",h);
  $("visor").appendChild(P);
  var hit=$("dhit");
  function cual(ev){
    var r=hit.getBoundingClientRect(), k=r.width/720, x=(ev.clientX-r.left)/k-359.5, y=(ev.clientY-r.top)/k-360, rr=Math.hypot(x,y);
    if (rr<106) return "hueco";
    if (rr>360) return null;
    var a=(Math.atan2(x,-y)*180/Math.PI+360)%360;
    for (var i=0;i<DONA.length;i++) if (a<DONA[i][1]) return DONA[i][0];
    return null;
  }
  /* la década elegida queda marcada hasta que se pasa por otra */
  hit.addEventListener("mousemove",function(ev){ var c=cual(ev); if(c==="hueco") return; if(c) donaMarcar(c); hit.style.cursor=c?"pointer":"default"; });
  hit.addEventListener("click",function(ev){ var c=cual(ev); if(c==="hueco") return; donaFija=c&&c!==donaFija?c:null; donaMarcar(c); });
  $("dplay").addEventListener("click",function(){ donaFija=donaSel; podioToggle(this); });
})();
function donaMarcar(d){
  if (d===donaSel) return;
  if (donaSel&&podioActual&&podioActual.btn===$("dplay")) podioParar();
  donaSel=d; $("pdona").classList.toggle("sel",!!d);
  DONA.forEach(function(q){ var on=q[0]===d;
    $("dsl"+q[0]).style.opacity=on?0:1; $("dhi"+q[0]).style.opacity=on?.9:0; $("dtt"+q[0]).classList.toggle("on",on); });
  if (d){ var b=$("dplay"); b.setAttribute("data-id","dz"+d); b.setAttribute("data-q",{"80":"Soda Stereo De Musica Ligera","90":"Enanitos Verdes Lamento Boliviano","00":"Miranda! Perfecta","10":"Paulo Londra Adan y Eva","20":"Bizarrap Quevedo Music Sessions 52"}[d]); b.setAttribute("aria-label","Escuchar "+DONA.filter(function(q){return q[0]===d;})[0][2]); }
}
function dibujarDona(s,ph){
  var p=$("pdona"), o=suave(ph(63.4,64.0));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o<=0){ if(podioActual&&podioActual.btn===$("dplay")) podioParar(); return; }
  /* las porciones aparecen de a una, girando desde el centro */
  if (!donaSel) DONA.forEach(function(q,i){
    var t=ph(64.0+i*.18,64.5+i*.18), e=salida(t), el=$("dsl"+q[0]);
    el.style.opacity=t>0?1:0; el.style.transform="scale("+lerp(.6,1,e).toFixed(3)+") rotate("+((1-e)*-25).toFixed(1)+"deg)";
  });
  $("detq").style.opacity=suave(ph(64.9,65.3));
  var listo=s>=65.2; p.classList.toggle("listo",listo);
  if (!listo&&donaSel){ donaFija=null; donaMarcar(null); }
}

/* ===== Cierre: la compu otra vez (pantallas 41 -> 39 -> 40), video de la despedida y fuentes (43) =====
   Mismas animaciones que al principio: la cámara se aleja desde el escritorio amarillo hasta ver la computadora,
   y los cambios de pantalla entran con el glitch bitmap. */
var FIN2={ D:"img/fin2/", VIDEO:"video/despedida.mp4", visto:false };
(function(){
  var D=FIN2.D;
  var P=document.createElement("div"); P.id="pfin";
  var st=document.createElement("div"); st.className="stg"; P.appendChild(st);
  var zm=document.createElement("div"); zm.id="fzoom"; st.appendChild(zm);
  var cam=document.createElement("div"); cam.id="fcam"; zm.appendChild(cam);
  /* cada pantalla con copias espejadas a los costados, para que el glitch y las pantallas anchas no muestren bordes blancos */
  function pan(id,src,alt){ var h='<div id="'+id+'" class="fpan">'; [-1,0,1].forEach(function(i){ [0].forEach(function(j){ h+='<img alt="'+((i||j)?'':alt)+'" src="'+D+src+'" style="position:absolute;left:'+(i*1728)+'px;top:'+(j*1117)+'px;width:1728px;height:1117px;transform:scale('+(i?-1:1)+','+(j?-1:1)+')">'; }); }); return h+'</div>'; }
  cam.innerHTML=
    pan("f41","41.png","El tiempo se está acabando")+pan("f39","39.png","Mari y Meli tienen que despedirse")+pan("f40","40.png","")+
    '<button type="button" id="fplay" aria-label="¡Mirá la despedida de las chicas! Reproducir video"></button>';
  st.insertAdjacentHTML("beforeend",'<div id="f43" class="fpan"><img alt="" src="'+D+'lado43.png" style="position:absolute;left:-1728px;top:0;width:1728px;height:1117px;transform:scaleX(-1)"><img alt="" src="'+D+'lado43.png" style="position:absolute;left:1728px;top:0;width:1728px;height:1117px"><img alt="" src="'+D+'43.png" style="position:absolute;inset:0;width:100%;height:100%"><p id="f43txt">FUENTES: SPOTIFY. CAPIF.SOUNDCHARTS.</p>'+
    '<a class="plbtn mari" href="https://open.spotify.com/playlist/34iKiSFKxwvFpFaxsrPQLN?si=dcbebd0bf9c8492c" target="_blank" rel="noopener" style="left:175px"><img alt="" src="'+AV+'" class="plav mari"><span style="background:#FF3B62">PLAYLIST DE MARI</span></a>'+
    '<a class="plbtn" href="https://open.spotify.com/playlist/1eBA2Uj9GhLWrj47wtjlev?si=6a0be7eb67c14f92" target="_blank" rel="noopener" style="left:977px"><img alt="" src="img/meli_av.png" class="plav meli"><span style="background:#F0FF21">PLAYLIST DE MELI</span></a></div>');
  $("visor").appendChild(P);

  /* video: al tocar el play se pone en pantalla completa; cuando termina aparece la pantalla 43 */
  var V=document.createElement("div"); V.id="fvid";
  V.innerHTML='<video id="fvideo" playsinline preload="none"></video><p id="fvph">Acá va el video de la despedida de Mari y Meli</p>'+
    '<button type="button" id="fcerrar" aria-label="Cerrar video">✕</button>';
  document.body.appendChild(V);
  var vid=$("fvideo"), timer=null;
  function terminar(){
    clearTimeout(timer);
    clearTimeout(tZoom); if (document.fullscreenElement) document.exitFullscreen().catch(function(){});
    vid.pause(); V.classList.remove("on","ph"); $("pfin").classList.remove("zoom");
    FIN2.visto=true; FIN2.t=Date.now(); $("pfin").classList.add("visto");
  }
  FIN2.terminar=terminar;
  /* al tocar el play: la compu se agranda hasta que la pantalla ocupa todo y aparece el video solo */
  var tZoom=null;
  FIN2.vid=vid;
  $("fplay").addEventListener("click",function(){
    if (!vid.getAttribute("src")) vid.src=FIN2.VIDEO;
    vid.currentTime=0;
    $("pfin").classList.add("zoom");
    clearTimeout(tZoom);
    tZoom=setTimeout(function(){
      V.classList.add("on");
      vid.play().catch(function(){ sinVideo(); });
    },matchMedia("(prefers-reduced-motion:reduce)").matches?0:900);
  });
  /* mientras el video está abierto, no se mueve el scroll de atrás; con Esc también se cierra */
  ["wheel","touchmove"].forEach(function(ev){ V.addEventListener(ev,function(e){ e.preventDefault(); },{passive:false}); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape" && V.classList.contains("on")) terminar(); });
  /* mientras el video no existe: un cartel de prueba de unos segundos */
  function sinVideo(){ V.classList.add("ph"); clearTimeout(timer); timer=setTimeout(terminar,4000); }
  vid.addEventListener("error",sinVideo);
  vid.addEventListener("ended",terminar);
  $("fcerrar").addEventListener("click",terminar);
  document.addEventListener("fullscreenchange",function(){ if(!document.fullscreenElement && V.classList.contains("on")) terminar(); });
})();
function dibujarFin(s,ph){
  var p=$("pfin"), o=suave(ph(66.6,67.2));
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  if (o>0 && FIN2.vid && !FIN2.vid.getAttribute("src")){ FIN2.vid.preload="auto"; FIN2.vid.src=FIN2.VIDEO; }
  if (o<=0){ if(FIN2.visto && !document.fullscreenElement && Date.now()-(FIN2.t||0)>1500){ FIN2.visto=false; p.classList.remove("visto"); } return; }
  /* 1. como al principio: la cámara arranca pegada al escritorio amarillo y se aleja hasta ver la compu entera */
  var z=suave(ph(66.8,68.6)), sc=Math.pow(5,1-z), Fx=864, Fy=1030;
  $("fcam").style.transform="translate("+(Fx*(1-sc)).toFixed(1)+"px,"+(Fy*(1-sc)).toFixed(1)+"px) scale("+sc.toFixed(4)+")";
  /* 2. cambios de pantalla con glitch: 41 -> 39 -> 40 */
  var c1=69.6, c2=71.0;
  $("f39").style.opacity=s>=c1?1:0;
  $("f40").style.opacity=s>=c2?1:0;
  var g=0, seed=1;
  [[c1,3],[c2,7]].forEach(function(q){ var d=Math.abs(s-q[0]); if(d<.35){ g=Math.max(g,1-d/.35); seed=q[1]+Math.floor(s*40)%5; } });
  glitch(g,seed,$("fcam"));
  /* 3. el play solo se puede tocar con la pantalla 40 a la vista */
  p.classList.toggle("listo",s>=c2+.3);
  /* la pantalla de fuentes solo se va si se vuelve bastante para atrás (no por el cambio de tamaño al salir de pantalla completa) */
  if (s<c1-.8 && FIN2.visto && !document.fullscreenElement && Date.now()-(FIN2.t||0)>1500){ FIN2.visto=false; p.classList.remove("visto"); }
}

/* ===== transición a la pantalla 8: glitch bitmap + la página se va hacia atrás y aparece la computadora ===== */
var PCX=614, PCY=205.9, PCB=449/1728; /* dónde queda la página dentro del monitor (Figma, pantalla 8) */
(function(){
  /* escena de la computadora detrás de la página; el fondo se repite en espejo hacia los costados */
  var P=document.createElement("div"); P.id="pc"; P.className="stg";
  var cam=document.createElement("div"); cam.id="pccam";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var im=document.createElement("img"); im.alt=""; im.src=(i||j)?"img/compu/fondo.png":"img/compu/escena.png";
    im.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    cam.appendChild(im);
  }
  var mon=document.createElement("img"); mon.alt=""; mon.src="img/compu/monitor.webp"; mon.id="pcmon";
  mon.style.cssText="position:absolute;left:"+PCX+"px;top:"+PCY+"px;width:449px;height:290.2px";
  cam.appendChild(mon);
  /* pantalla 9: menú con los capítulos (botones todavía sin destino) */
  var men=document.createElement("div"); men.id="pcmenu";
  men.style.cssText="position:absolute;left:"+PCX+"px;top:"+PCY+"px;width:449px;height:290.2px;opacity:0";
  men.innerHTML='<img alt="" src="img/compu/menu.png" style="position:absolute;inset:0;width:100%;height:100%">'+
    [9.1,106.1,203.1].map(function(y,i){ return '<button type="button" class="capbtn" data-cap="'+(i+1)+'" aria-label="Capítulo '+(i+1)+'" style="top:'+y+'px"><img alt="" src="img/compu/cap'+(i+1)+'.png"></button>'; }).join("");
  cam.appendChild(men);
  /* pantalla 10: en el monitor se ve la pantalla 11 */
  /* toda la pantalla del monitor en azul, con la pantalla 11 encima */
  var m11=document.createElement("div"); m11.id="pc11";
  m11.style.cssText="position:absolute;left:613px;top:185px;width:451px;height:332px;opacity:0;background:url(img/compu/p11fondo.webp) center/cover #1B2BA9";
  m11.innerHTML='<img alt="" src="img/compu/p11.webp" style="position:absolute;left:'+(PCX-613)+'px;top:'+(PCY-185)+'px;width:449px;height:290.2px">';
  cam.appendChild(m11);
  P.appendChild(cam);
  /* pantalla 11 a pantalla completa (nítida), con el fondo extendido a los costados */
  var Q=document.createElement("div"); Q.id="p11"; Q.className="stg";
  for (var i2=-1;i2<=1;i2++) for (var j2=-1;j2<=1;j2++){
    var q=document.createElement("img"); q.alt=""; q.src=(i2||j2)?"img/compu/p11fondo.webp":"img/compu/p11.webp";
    q.style.cssText="position:absolute;left:"+(i2*1728)+"px;top:"+(j2*1117)+"px;width:1728px;height:1117px;transform:scale("+(i2?-1:1)+","+(j2?-1:1)+")";
    Q.appendChild(q);
  }

  $("visor").insertBefore(P,$("p2"));
  /* pantallas 12 y 13: cuadros de texto que suben */
  Q.insertAdjacentHTML("beforeend",'<img class="caja" id="caja1" alt="Dos chicas que nunca se cruzaron en persona, pero comparten la misma necesidad de tener una canción sonando para entender su propio tiempo." src="img/compu/caja1.png" style="left:493px;width:742px;height:287px">'+
    '<img class="caja" id="caja2" alt="Entre un MP3 en 2001 y un celular en 2026, sus voces se encuentran en esta charla para recorrer cómo cambió lo que escuchamos en Argentina." src="img/compu/caja2.png" style="left:488px;width:742px;height:267px">');
  $("visor").insertBefore(Q,$("p2"));
  /* filtro SVG del glitch: pixelado + franjas desplazadas + separación RGB */
  var s='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="glitch" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">'+
   '<feFlood id="gfl" x="0" y="0" width="1" height="1" flood-color="#000"/><feComposite id="gcp" width="2" height="2"/><feTile result="gt"/>'+
   '<feComposite in="SourceGraphic" in2="gt" operator="in"/><feMorphology id="gmo" operator="dilate" radius="0" result="px"/>'+
   '<feTurbulence id="gtu" type="fractalNoise" baseFrequency="0 0.03" numOctaves="1" seed="1" result="ns"/>'+
   '<feComponentTransfer in="ns" result="nb"><feFuncR type="discrete" tableValues="0.5 0.5 0.1 0.5 0.9 0.5 0.5 0.2 0.5"/><feFuncG type="discrete" tableValues="0.5"/></feComponentTransfer>'+
   '<feDisplacementMap id="gdm" in="px" in2="nb" scale="0" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
   '<feColorMatrix in="d" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/><feOffset id="gor" in="r" dx="0" result="r2"/>'+
   '<feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>'+
   '<feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/><feOffset id="gob" in="b" dx="0" result="b2"/>'+
   '<feBlend in="r2" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b2" mode="screen"/></filter></svg>';
  document.body.insertAdjacentHTML("beforeend",s);
})();
var GL={};
function glitch(g,seed,pa){
  if(!GL.fl){ ["fl","cp","mo","tu","dm","or","ob"].forEach(function(k){ GL[k]=document.getElementById("g"+k); }); }
  pa=pa||$("pantalla");
  if (g<=.01){ if(pa.style.filter) pa.style.filter=""; return; }
  var px=Math.max(2,Math.round(2+g*16));                 /* tamaño del "píxel" */
  GL.fl.setAttribute("x",Math.floor(px/2)); GL.fl.setAttribute("y",Math.floor(px/2));
  GL.cp.setAttribute("width",px); GL.cp.setAttribute("height",px); GL.mo.setAttribute("radius",Math.floor(px/2));
  GL.tu.setAttribute("seed",seed); GL.tu.setAttribute("baseFrequency","0 "+(.004+(seed%5)*.006));
  GL.dm.setAttribute("scale",Math.round(g*140*((seed%3)?1:-1)));
  GL.or.setAttribute("dx",Math.round(g*22)); GL.ob.setAttribute("dx",-Math.round(g*22));
  pa.style.filter="url(#glitch)";
}
function dibujarPC(r){
  /* r: 0 -> la cámara está pegada al escritorio amarillo; 1 -> se ve la computadora entera (pantalla 8) */
  var pc=$("pc");
  pc.style.visibility=r>0?"visible":"hidden";
  if (r<=0) return;
  pc.style.opacity=clamp(r/.12);
  var z=suave(clamp(r/.85)), s0=5, s=Math.pow(s0,1-z), Fx=864, Fy=1030;
  $("pccam").style.transform="translate("+(Fx*(1-s))+"px,"+(Fy*(1-s))+"px) scale("+s+")";
}

var INS=5; /* pantallas de scroll para 10 -> zoom -> 11 (la pantalla 9, el menú, ya no va) */
var INS2=5; /* pantallas de scroll para los cuadros de texto (12 y 13) */
function dibujarCajas(b){
  var sube=function(t){ return 1-Math.pow(1-clamp(t),3); };
  var juntas=suave(clamp((b-.78)/.22))*-1400;
  /* 12: el primer cuadro entra desde abajo */
  var y1=lerp(1180,764,sube(b/.28));
  /* 13: el primero sigue subiendo y entra el segundo */
  y1=lerp(y1,253,suave(clamp((b-.38)/.3)));
  var y2=lerp(1180,647,sube((b-.42)/.3));
  $("caja1").style.transform="translateY("+(y1+juntas)+"px)";
  $("caja2").style.transform="translateY("+(y2+juntas)+"px)";
}
function dibujarM(u){
  var men=$("pcmenu"), m11=$("pc11"), q=$("p11");
  /* sin el menú de capítulos: se arranca directo en la pantalla 10 */
  men.style.opacity=0; men.style.pointerEvents="none";
  if (u>0) u=.38+u*.62;
  /* 10: corte (aparece de golpe la pantalla 11 dentro del monitor) */
  m11.style.opacity=u>=.38?1:0;
  /* zoom hacia la pantalla del monitor hasta que la 11 ocupa todo */
  var z=suave(clamp((u-.5)/.4)), s0=1728/449, s=Math.pow(s0,z), Fx=PCX*s0/(s0-1), Fy=PCY*s0/(s0-1);
  if (u>0) $("pccam").style.transform="translate("+(Fx*(1-s))+"px,"+(Fy*(1-s))+"px) scale("+s+")";
  var e=clamp((u-.88)/.04); q.style.visibility=e>0?"visible":"hidden"; q.style.opacity=e;
}
/* ===== CAP 1: pantallas 14 a 18 (la compu de Mari, 2001) ===== */
var HP14=[[1570, 57, 92.1, 119.7, -10.99, 73, 108], [89, 0, 201.7, 228.4, 14.31, 151, 224], [368.7, 196.4, 212.4, 259.5, -17.84, 151, 224], [1139.7, 95.4, 161, 230.6, -2.61, 151, 224], [1423, 482, 243, 269.5, 30.11, 151, 224], [1319.2, 824.8, 182.5, 243.9, -8.53, 151, 224], [23, 847, 182.5, 243.9, -8.53, 151, 224], [206.3, 695, 92.1, 119.7, -10.99, 73, 108], [27.1, 433.8, 121.9, 130.1, 35.5, 73, 108]];
var C14={};
(function(){
  var cam=$("pccam"), S=function(html){ cam.insertAdjacentHTML("beforeend",html); };
  S('<img id="s14" alt="" src="img/cap1/s14.png" style="position:absolute;left:613px;top:185px;width:451px;height:332px;opacity:0">');
  /* cartel del año: arranca en 2026 y va hacia atrás hasta 2001 */
  S('<div id="card15" role="img" aria-label="2026 a 2001" style="position:absolute;left:652px;top:274px;width:391px;height:154px;opacity:0;transform-origin:center;background:url(img/cap1/s15blank.png) 0 0/100% 100%"><span id="anio15" style="position:absolute;left:0;right:0;top:22px;text-align:center;font:400 86px/1 \'Space Mono\',monospace;color:#3a3d12;letter-spacing:2px">2026</span></div>');
  S('<div id="chicaw" style="position:absolute;left:602px;top:186px;width:492px;height:341px;opacity:0"><img id="chica" alt="Ilustración de Mari escuchando música" src="img/cap1/chica.png" style="position:absolute;inset:0;width:100%;height:100%"></div>');
  /* auriculares: [x,y,w,h de Figma (con rotación), rotación, tamaño] */
  C14.hp=HP14.map(function(h,i){
    var d=document.createElement("img"); d.alt=""; d.src="img/cap1/auri.png"; d.className="auri";
    d.style.cssText="position:absolute;left:0;top:0;width:"+h[5]+"px;height:"+h[6]+"px;opacity:0";
    cam.appendChild(d);
    return {el:d, cx:h[0]+h[2]/2, cy:h[1]+h[3]/2, w:h[5], h:h[6], r:-h[4], d0:((i*37)%9)/9*.06, sp:(i%2?1:-1)*(160+(i*53)%120)};
  });
  C14.msg=[1,2,3].map(function(i){
    var m=document.createElement("img"); m.alt=["Hola! Soy Mari","Me encanta escuchar música desde que soy chica!!! Mi artista favorita es Shakira.","Desde que mis papás me regalaron el MP3 escucho música en todos lados"][i-1];
    m.src="img/cap1/msg"+i+".png"; m.className="msg14"; m.style.cssText="position:absolute;left:calc(924px + var(--ex,0px));top:0;width:745px;height:262px;opacity:0";
    cam.appendChild(m); return m;
  });
})();
/* ===== Mari se presenta (pantallas 16-18): caja de diálogo abajo con texto que se tipea al scrollear;
   la compu se corre al costado, aparece el póster de Shakira cuando la nombra y la cámara baja al escritorio con el MP3 ===== */
var MARI={dlg:[
  ["???",'Hola! Soy <b>Mari</b> ₍₍⚞(˶ˆᗜˆ˵)⚟⁾⁾',.46,.54],
  ["Mari",'Me encanta escuchar música desde que soy chica!!! Mi artista favorita es <b>Shakira</b>.',.58,.71],
  ["Mari",'Desde que mis papás me regalaron el <b>MP3</b> escucho música en todos lados',.76,.92]
]};
(function(){
  var cam=$("pccam");
  var L=document.createElement("div"); L.id="mari"; L.style.cssText="position:absolute;left:0;top:0;width:1728px;height:1117px;opacity:0";
  L.innerHTML=[-1,0,1].map(function(i){ return '<img alt="" src="img/compu/fondo.png" style="position:absolute;left:'+(i*1728)+'px;top:0;width:1728px;height:1117px;transform:scaleX('+(i?-1:1)+')">'; }).join("")+
    '<div id="mpiso" style="position:absolute;left:-1728px;top:727px;width:5184px;height:800px;background:url(img/mari/piso.png) 0 0/1728px 800px"></div>'+
    '<img id="mposter" alt="Póster de Shakira" src="img/mari/poster.png" style="position:absolute;left:1102px;top:0;width:626px;height:602px;opacity:0;transform-origin:50% 30%">'+
    '<img id="mcompu" alt="" src="img/mari/compu.png" style="position:absolute;left:366px;top:103px;width:963px;height:924px">'+
    '<img id="mmp3" alt="MP3 con auriculares" src="img/mari/mp3.png" style="position:absolute;left:1183px;top:512px;width:406px;height:319px;opacity:0;mix-blend-mode:multiply">';
  cam.insertBefore(L,$("chicaw"));
  var B=document.createElement("div"); B.id="mbox";
  B.style.cssText="position:absolute;left:78px;top:833px;width:1587px;height:246px;opacity:0";
  B.innerHTML='<img alt="" src="img/mari/caja.png" style="position:absolute;inset:0;width:100%;height:100%">'+
    '<div id="mnom" style="position:absolute;left:273px;top:29px;font:700 30px/1 \'Space Mono\',monospace;color:#000"></div>'+
    '<p id="mtxt" aria-live="polite" style="position:absolute;left:273px;top:100px;width:1230px;margin:0;font:400 40px/48px \'Space Mono\',monospace;color:#000"></p>';
  cam.appendChild(B);
  /* cada diálogo se arma letra por letra (spans) para poder mostrarlas de a una sin que el texto salte */
  MARI.dlg.forEach(function(d){
    var tmp=document.createElement("div"); tmp.innerHTML=d[1]; var out="", n=0;
    (function rec(node,bold){
      Array.prototype.forEach.call(node.childNodes,function(c){
        if (c.nodeType===3) Array.from(c.textContent).forEach(function(ch){ out+='<span class="tw'+(bold?" twb":"")+'">'+(ch===" "?" ":ch.replace(/&/g,"&amp;").replace(/</g,"&lt;"))+'</span>'; n++; });
        else rec(c,bold||c.tagName==="B");
      });
    })(tmp,false);
    d.html=out; d.n=n; d.plain=tmp.textContent;
  });
  MARI.pos=MARI.dlg[1].plain.indexOf("Shakira")/MARI.dlg[1].n;
  MARI.pmp=MARI.dlg[2].plain.indexOf("MP3")/MARI.dlg[2].n;
  MARI.cur=-1;
})();
function dibujarMari(n){
  var on=n>=.40;
  $("mari").style.opacity=on?1:0; $("mbox").style.visibility=on?"visible":"hidden";
  if (!on){ $("mbox").style.opacity=0; return; }
  /* caja: sube desde abajo */
  var bi=clamp((n-.41)/.05), be=1-Math.pow(1-bi,3);
  $("mbox").style.opacity=clamp(bi*3); $("mbox").style.transform="translateY("+((1-be)*260)+"px)";
  /* qué diálogo toca y cuántas letras se ven */
  var k=n<.56?0:(n<.74?1:2), d=MARI.dlg[k];
  if (k!==MARI.cur){ MARI.cur=k; $("mnom").textContent=d[0]; $("mtxt").innerHTML=d.html; MARI.sp=$("mtxt").querySelectorAll(".tw"); MARI.vis=-1; $("mtxt").setAttribute("aria-label",d.plain); }
  var f=clamp((n-d[2])/(d[3]-d[2])), v=Math.round(f*d.n);
  if (v!==MARI.vis){ MARI.vis=v; for (var i=0;i<MARI.sp.length;i++){ MARI.sp[i].style.opacity=i<v?1:0; MARI.sp[i].classList.toggle("twc",i===v-1&&v<d.n); } }
  /* cuándo nombra a Shakira y al MP3 (en momentos del scroll) */
  var tSh=MARI.dlg[1][2]+MARI.pos*(MARI.dlg[1][3]-MARI.dlg[1][2]);
  var tMp=MARI.dlg[2][2]+MARI.pmp*(MARI.dlg[2][3]-MARI.dlg[2][2]);
  /* 17: la compu se corre a la izquierda cuando empieza a hablar de la música */
  var cx=suave(clamp((n-.56)/.06));
  /* 18: la cámara baja hacia el escritorio cuando nombra el MP3 */
  var pan=suave(clamp((n-(tMp-.025))/.05));
  var dx=-288*cx-7*pan, dy=-200*pan;
  $("mcompu").style.transform="translate("+dx+"px,"+dy+"px)";
  $("chicaw").style.transform="translate("+dx+"px,"+dy+"px)";
  $("mpiso").style.transform="translateY("+(-235*pan)+"px)";
  /* póster: entra girando cuando aparece "Shakira" */
  var ps=clamp((n-tSh)/.035), pe=1-Math.pow(1-ps,3);
  $("mposter").style.opacity=clamp(ps*3);
  $("mposter").style.transform="translate("+((1-pe)*160)+"px,"+(-294*pan+(1-pe)*-60)+"px) rotate("+((1-pe)*14)+"deg) scale("+lerp(.7,1,salida(ps))+")";
  /* MP3: aparece sobre el escritorio al terminar de bajar la cámara */
  var ms=clamp((n-(tMp+.02))/.035);
  $("mmp3").style.opacity=clamp(ms*3); $("mmp3").style.transform="translateY("+((1-(1-Math.pow(1-ms,3)))*60)+"px) scale("+lerp(.6,1,salida(ms))+")";
}
function dibujarN(n){
  var on=n>0, cam=$("pccam");
  ["s14","card15","chicaw"].forEach(function(id){ if(!on) $(id).style.opacity=0; });
  C14.hp.forEach(function(h){ if(!on) h.el.style.opacity=0; });
  C14.msg.forEach(function(m){ if(!on) m.style.opacity=0; });
  if (!on){ $("mari").style.opacity=0; $("mbox").style.visibility="hidden"; $("chicaw").style.transform=""; return; }
  /* corte a la compu: se va la pantalla 13 y la cámara vuelve a ver todo */
  $("p11").style.visibility="hidden"; cam.style.transform="none";
  $("pc").style.visibility="visible"; $("pc").style.opacity=1;
  $("pcmenu").style.opacity=0; $("pcmenu").style.pointerEvents="none"; $("pc11").style.opacity=0; $("pcmon").style.opacity=0;
  var chica=n>=.40;
  $("s14").style.opacity=chica?0:1;
  /* 14: lluvia de auriculares que caen girando hasta su lugar y después siguen cayendo */
  C14.hp.forEach(function(h){
    var t=clamp((n-.01-h.d0)/.14), e=1-Math.pow(1-t,3), o=clamp((n-.24-h.d0)/.14), oo=o*o;
    var y=lerp(-260,h.cy,e)+oo*1500, r=h.r+(1-e)*h.sp+oo*h.sp*1.5;
    h.el.style.opacity=t>0&&o<1?1:0;
    h.el.style.transform="translate("+(h.cx-h.w/2)+"px,"+(y-h.h/2)+"px) rotate("+r.toFixed(1)+"deg)";
  });
  /* 15: aparece el cartel 2001 en la pantalla */
  var c=clamp((n-.26)/.05), cs=salida(c);
  var yr=Math.round(lerp(2026,2001,suave(clamp((n-.30)/.08)))); if ($("anio15").textContent!=yr) $("anio15").textContent=yr;
  $("card15").style.opacity=chica?0:clamp(c*3); $("card15").style.transform="scale("+lerp(.4,1,cs)+")";
  /* 16: aparece Mari en la pantalla (bailando) */
  $("chicaw").style.opacity=chica?1:0;
  /* mensajes que suben como en una charla: 16 (1), 17 (2), 18 (3) */
  var sube=function(t){ return 1-Math.pow(1-clamp(t),3); };
  var a1=sube((n-.43)/.08), a2=suave(clamp((n-.58)/.08)), a3=suave(clamp((n-.72)/.08));
  var y1=lerp(lerp(lerp(1180,791,a1),414,a2),103,a3);
  var y2=lerp(lerp(1180,738,sube((n-.58)/.08)),427,a3);
  var y3=lerp(1180,766,sube((n-.72)/.08));
  C14.msg.forEach(function(m){ m.style.opacity=0; });
  dibujarMari(n);
}

/* ===== pantallas 19 a 24 (Meli, 2026): se llega con el mosaico ===== */
var INS3=12;
/* Meli se presenta (pantallas 19-24): igual que Mari, caja de diálogo con texto tipo máquina de escribir;
   la notebook se corre y aparecen el MP3 y los pósters de Emilia y Taylor cuando los nombra */
var MELI={dlg:[
  ["????","HOLIIII!!! ❤️❤️❤️ soy <b>Meli</b>",.18,.30],
  ["????","A mi también me encanta escuchar <b>música</b>",.34,.47],
  ["Meli","Yo amo escuchar a <b>Emilia</b> y a <b>Taylor Swift</b>",.51,.65],
  ["Meli","Una pregunta...",.69,.76],
  ["Meli","¿Qué es un <b>MP3</b>?",.80,.90]
], cur:-1};
function twBuild(html){
  var tmp=document.createElement("div"); tmp.innerHTML=html; var out="", n=0;
  (function rec(node,bold){
    Array.prototype.forEach.call(node.childNodes,function(c){
      if (c.nodeType===3) Array.from(c.textContent).forEach(function(ch){ out+='<span class="tw'+(bold?" twb":"")+'">'+(ch==="<"?"&lt;":ch==="&"?"&amp;":ch)+'</span>'; n++; });
      else rec(c,bold||c.tagName==="B");
    });
  })(tmp,false);
  return {html:out,n:n,plain:tmp.textContent};
}
(function(){
  var D="img/meli2/";
  var P=document.createElement("div"); P.id="p19"; P.className="stg";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var q=document.createElement("img"); q.alt=""; q.src=D+"fondo.webp";
    q.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    P.appendChild(q);
  }
  P.insertAdjacentHTML("beforeend",
    '<img id="mposA" alt="Póster de Emilia, .mp3" src="'+D+'posA.png" style="position:absolute;left:70px;top:-79px;width:460px;height:601px;opacity:0;transform-origin:50% 0">'+
    '<img id="mposB" alt="Póster de Taylor Swift" src="'+D+'posB.png" style="position:absolute;left:563px;top:-124px;width:458px;height:521px;opacity:0;transform-origin:50% 0">'+
    '<img id="mitem" alt="MP3" src="'+D+'item.png" style="position:absolute;left:255px;top:522px;width:550px;height:550px;opacity:0">'+
    '<div id="mlap" style="position:absolute;left:440px;top:129px;width:831px;height:831px"><img id="mlap26" alt="Notebook: 2026" src="'+D+'lap26.png" style="position:absolute;inset:0;width:100%;height:100%"><img id="mlapm" alt="Meli en la pantalla de la notebook" src="'+D+'lapmeli.png" style="position:absolute;inset:0;width:100%;height:100%;opacity:0"></div>'+
    '<div id="mlbox" style="position:absolute;left:-5px;top:830px;width:1662px;height:338px;opacity:0"><img alt="" src="'+D+'caja.png" style="position:absolute;inset:0;width:100%;height:100%">'+
      '<div id="mlnom" style="position:absolute;left:118px;top:62px;font:600 18px/1 Archivo,sans-serif;color:#111"></div>'+
      '<p id="mltxt" aria-live="polite" style="position:absolute;left:121px;top:128px;width:1280px;margin:0;font:400 38px/44px Archivo,sans-serif;color:#111"></p></div>');
  MELI.dlg.forEach(function(d){ var r=twBuild(d[1]); d.html=r.html; d.n=r.n; d.plain=r.plain; });
  function cuando(k,palabra){ var d=MELI.dlg[k]; return d[2]+d.plain.indexOf(palabra)/d.n*(d[3]-d[2]); }
  MELI.tMus=cuando(1,"música"); MELI.tEmi=cuando(2,"Emilia"); MELI.tTay=cuando(2,"Taylor");
  $("visor").insertBefore(P,$("p3"));
})();
function dibujar19(w){
  var P=$("p19");
  dibujarT(clamp(w/.12));                        /* el mismo mosaico de antes, ahora lleva a la pantalla 19 */
  var on=w>=.06; P.style.visibility=on?"visible":"hidden";
  if (!on) return;
  /* caja de diálogo */
  var bi=clamp((w-.14)/.04), be=1-Math.pow(1-bi,3);
  $("mlbox").style.opacity=clamp(bi*3); $("mlbox").style.transform="translateY("+((1-be)*260)+"px)";
  var k=-1; MELI.dlg.forEach(function(d,i){ if (w>=d[2]-.03) k=i; });
  if (k!==MELI.cur){ MELI.cur=k; var d0=MELI.dlg[k]; $("mlnom").textContent=d0?d0[0]:""; $("mltxt").innerHTML=d0?d0.html:""; MELI.sp=$("mltxt").querySelectorAll(".tw"); MELI.vis=-1; if(d0) $("mltxt").setAttribute("aria-label",d0.plain); }
  if (k>=0){ var d=MELI.dlg[k], v=Math.round(clamp((w-d[2])/(d[3]-d[2]))*d.n);
    if (v!==MELI.vis){ MELI.vis=v; for (var i=0;i<MELI.sp.length;i++){ MELI.sp[i].style.opacity=i<v?1:0; MELI.sp[i].classList.toggle("twc",i===v-1&&v<d.n); } } }
  /* en la notebook aparece Meli cuando empieza a hablar; después se corre a la derecha */
  $("mlapm").style.opacity=w>=.18?1:0;
  var mv=suave(clamp((w-.32)/.05));
  $("mlap").style.transform="translate("+(353*mv).toFixed(1)+"px,"+(-110*mv).toFixed(1)+"px)";
  /* lo que nombra, aparece */
  function pop(id,t0,dy){ var t=clamp((w-t0)/.035), e=salida(t); $(id).style.opacity=clamp(t*3); $(id).style.transform="translateY("+((1-e)*dy)+"px) scale("+lerp(.7,1,e).toFixed(3)+")"; }
  pop("mitem",MELI.tMus,80); pop("mposA",MELI.tEmi,-120); pop("mposB",MELI.tTay,-120);
}

/* ===== pantallas 26 y 27 (CAP 2): portada del capítulo con el cuadro de texto que sube ===== */
(function(){
  var P=document.createElement("div"); P.id="p26"; P.className="stg";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var q=document.createElement("img"); q.alt=""; q.src=(i||j)?"img/cap2/fondo26.webp":"img/cap2/p26.webp";
    q.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    P.appendChild(q);
  }
  P.insertAdjacentHTML("beforeend",'<h2 class="sr">¿Cambió la forma de escuchar música?</h2><img id="caja27" alt="Con el correr de los años, la costumbre de depender de un dispositivo propio para escuchar música empezó a cambiar y a perder terreno, como muestran los datos." src="img/cap2/caja27.png" style="position:absolute;left:479px;top:0;width:742px;height:311.3px">');
  $("p4").parentNode.insertBefore(P,$("p4").nextSibling);
})();
function dibujar26(s,t4,k5,ph){
  var P=$("p26"), on=false; /* portada del CAP 2 sacada */
  P.style.visibility=on?"visible":"hidden";
  if (!on) return;
  var sube=function(t){ return 1-Math.pow(1-clamp(t),3); };
  var y=lerp(1180,726,sube(ph(2.6,3.5)))-suave(ph(4.4,5.2))*1300;
  $("caja27").style.transform="translateY("+y.toFixed(1)+"px)";
}

/* ===== pantalla 15 (CAP 3: EL PASADO: LOS ÁLBUMS), entre el gráfico y la línea de álbumes ===== */
var P15A=13.1, P15D=5.5;
(function(){
  var P=document.createElement("div"); P.id="p15"; P.className="stg";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var q=document.createElement("img"); q.alt=""; q.src="img/cap3/fondo15.webp";
    q.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?-1:1)+")";
    P.appendChild(q);
  }
  P.insertAdjacentHTML("beforeend",'<h2 class="sr">El pasado: los álbumes</h2><div id="t15" style="position:absolute;left:0;top:0;width:1728px;height:1117px;transform-origin:864px 580px"><img alt="" src="img/cap3/p15.webp" style="position:absolute;inset:0;width:100%;height:100%"></div>');
  /* conversación: Mari (derecha) – Meli (izquierda) – Mari (derecha) */
  [["chat1","calc(921px + var(--ex,0px))",99,746,263,"Mari: ¡Si un disco te gustaba, te sabías hasta el orden de las canciones!","100% 100%"],
   ["chat2","calc(96px - var(--ex,0px))",820,789,252,"Meli: Yo a veces ni sé de qué álbum salió la canción que estoy escuchando.","0% 50%"],
   ["chat3","calc(921px + var(--ex,0px))",791,746,263,"Mari: ¡Un crimen! Mirá lo que eran los álbumes que dominaban antes.","100% 100%"]].forEach(function(m){
    var e=document.createElement("img"); e.id=m[0]; e.src="img/cap3/"+m[0]+".png"; e.alt=m[5]; e.className="chat15";
    e.style.cssText="position:absolute;left:"+m[1]+";top:"+m[2]+"px;width:"+m[3]+"px;height:"+m[4]+"px;opacity:0;transform-origin:"+m[6];
    P.appendChild(e);
  });
  $("p6").parentNode.insertBefore(P,$("p6").nextSibling);
})();
function dibujar15(u){
  var P=$("p15"), on=u>0&&u<1;
  P.style.visibility=on?"visible":"hidden"; if(!on) return;
  var a=suave(clamp(u/.1)), b=1-suave(clamp((u-.9)/.1));
  P.style.opacity=b;
  var t=$("t15"); t.style.opacity=a; t.style.transform="scale("+lerp(1.25,1,a)+")";
  dlgDibujar(DLG15,u);
}

var actual=0, actualE=0;
function progreso(){ var m=$("recorrido").offsetHeight-innerHeight-EXTRA4*innerHeight; return m>0?clamp(scrollY/m):0; }
function progresoE(){ var x=EXTRA4*innerHeight, m=$("recorrido").offsetHeight-innerHeight-x; return x>0?clamp((scrollY-m)/x):0; }
var LBASE=null;
/* ===== bucle de dibujo: suavizado según el tiempo real (no se acelera si un cuadro tarda) y sin redibujar si no cambió nada ===== */
var ultT=0, prevA=-1, prevE=-1, forzar=true, CAPAS=null, OPACAS={pc:1,p11:1,p19:1,p15:1,pcod:1,p7:1,p8:1,p9:1,pc4:1,psc:1,ptop:1,ptop2:1,pcmp:1,pcmp2:1,pc4b:1,pdona:1,pfin:1};
function bucle(t){
  t=t||performance.now(); var dt=Math.min(50,Math.max(1,t-(ultT||t-16))); ultT=t;
  var k=1-Math.pow(.86,dt/16.7);
  var o=progreso(); actual+=(o-actual)*k; if(Math.abs(o-actual)<.0002) actual=o;
  var oe=progresoE(); actualE+=(oe-actualE)*k; if(Math.abs(oe-actualE)<.0002) actualE=oe;
  if (!forzar && actual===prevA && actualE===prevE){ requestAnimationFrame(bucle); return; }
  forzar=false; prevA=actual; prevE=actualE;
  var L=$("recorrido").offsetHeight/innerHeight-1-EXTRA4, L0=L-INS-INS2-INS3, v=actual*L, corte=.42*L0, mu=0, bx=0, w=0, a;
  if (v<corte) a=v/L0;
  else if (v<corte+INS){ a=.42; mu=(v-corte)/INS; }
  else if (v<corte+INS+INS2){ a=.42; mu=1; bx=(v-corte-INS)/INS2; }
  else if (v<L0+INS+INS2){ a=(v-INS-INS2)/L0; mu=1; bx=1; }
  else { a=1; mu=1; bx=1; w=(v-L0-INS-INS2)/INS3; }
  var actual0=actual; actual=a;
  dibujar(clamp(actual/.3)); dibujarB(clamp((actual-.3)/.12));
  dibujarM(mu); dibujarCajas(bx); dibujarN(clamp((actual-.42)/.58)); dibujar19(clamp(w)); dibujarE(actualE); actual=actual0;
  /* las pantallas que no se ven se sacan del render (así el navegador no las pinta mientras se scrollea) */
  if (!CAPAS) CAPAS=Array.prototype.slice.call($("visor").children);
  /* además, todo lo que queda debajo de una pantalla opaca visible tampoco se pinta */
  var tapa=-1;
  for (var i=CAPAS.length-1;i>=0;i--){ var c=CAPAS[i]; if (!OPACAS[c.id]) continue; var cs=getComputedStyle(c); if (cs.visibility!=="hidden"&&parseFloat(cs.opacity)>=.999){ tapa=i; break; } }
  CAPAS.forEach(function(c,i){ var off=i<tapa||c.style.opacity==="0"||c.style.visibility==="hidden"; if (c.classList.contains("apagada")!==off) c.classList.toggle("apagada",off); });
  requestAnimationFrame(bucle);
}
addEventListener("resize",function(){ ajustar(); forzar=true; });
ajustar();
/* carga: se espera a que estén todas las imágenes decodificadas antes de dejar scrollear */
(function(){
  var cap=document.createElement("div"); cap.id="cargando"; cap.innerHTML='<p>Cargando… <span>0%</span></p>'; document.body.appendChild(cap);
  document.documentElement.classList.add("bloq"); scrollTo(0,0);
  var urls={};
  function junta(txt){ (txt||"").replace(/url\((['"]?)([^'")]+)\1\)/g,function(m,q,u){ if(!/^data:|^#/.test(u)) urls[u.replace(/^\.\.\//,"")]=1; }); }
  Array.prototype.forEach.call(document.images,function(i){ if(i.getAttribute("src")) urls[i.getAttribute("src")]=1; });
  Array.prototype.forEach.call(document.querySelectorAll("[style]"),function(e){ junta(e.getAttribute("style")); });
  Array.prototype.forEach.call(document.styleSheets,function(sh){ try{ Array.prototype.forEach.call(sh.cssRules,function(r){ junta(r.cssText); }); }catch(e){} });
  var lista=Object.keys(urls), hechos=0, sp=cap.querySelector("span");
  function uno(){ hechos++; sp.textContent=Math.round(hechos/lista.length*100)+"%"; }
  var imgs=lista.map(function(u){ var im=new Image(); im.src=u; var pr=im.decode?im.decode():new Promise(function(r){ im.onload=im.onerror=r; }); return pr.catch(function(){}).then(uno); });
  window.__precarga=imgs; /* guardo las referencias para que no se descarten */
  var fuentes=Promise.all([document.fonts.load('600 136px "Bitcount Single"'),document.fonts.load('400 34px "Space Mono"'),document.fonts.load('700 34px "Space Mono"')]).catch(function(){}).then(function(){ return document.fonts.ready; });
  var tope=new Promise(function(r){ setTimeout(r,25000); });
  Promise.race([Promise.all(imgs.concat([fuentes])),tope]).then(function(){
    medir(); forzar=true; requestAnimationFrame(bucle);
    document.documentElement.classList.remove("bloq"); cap.classList.add("fuera"); setTimeout(function(){ cap.remove(); },700);
  });
})();

/* efecto pixelado (como el shader de Figma) para los textos HTML de los gráficos: se dibujan chicos en un canvas y se agrandan sin suavizar */
function pixelarTexto(el,f){
  var cs=getComputedStyle(el), w=el.offsetWidth, h=el.offsetHeight, txt=el.textContent;
  if (!w||!h||!txt) return;
  var c=document.createElement("canvas"); c.width=Math.ceil(w/f); c.height=Math.ceil(h/f);
  var x=c.getContext("2d"); x.font=cs.fontWeight+" "+(parseFloat(cs.fontSize)/f)+"px "+cs.fontFamily; x.fillStyle=cs.color; x.textBaseline="middle";
  var al=cs.textAlign, tx=al==="center"?c.width/2:(al==="right"?c.width:0); x.textAlign=al==="center"?"center":(al==="right"?"right":"left");
  x.fillText(txt,tx,c.height/2+.5);
  c.style.cssText="display:block;width:"+w+"px;height:"+h+"px;image-rendering:pixelated";
  c.setAttribute("aria-hidden","true"); el.setAttribute("aria-label",txt);
  el.textContent=""; el.appendChild(c);
}
(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
  Array.prototype.forEach.call(document.querySelectorAll("#pcmp .grpc, #pcmp .flc span, #pcmp2 .grpc, #pcmp2 .genc, #p9 .genc9"),function(e){ pixelarTexto(e,2.4); });
});


/* corazones: al pasar el mouse muestran a quién de las chicas le gusta ese disco */
function meGusta(parent,hx,hy,color,bx,by,bw,bh,quien,txt){
  var d=document.createElement("div"); d.className="like"; d.tabIndex=0; d.setAttribute("role","button"); d.setAttribute("aria-label","¡A "+quien+" le gusta! "+txt);
  d.style.left=hx+"px"; d.style.top=hy+"px";
  d.innerHTML='<img class="lhe" alt="" src="img/likes/heart_'+color+'.png" style="width:85px;height:89px"><img class="lbub" alt="" src="img/likes/bub_'+quien.toLowerCase()+'.png" style="left:'+(bx-hx)+'px;top:'+(by-hy)+'px;width:'+bw+'px;height:'+bh+'px">';
  parent.appendChild(d); return d;
}
(function(){
  meGusta($("pnew"),254,333,"lila",132,229,328,110,"Meli","Taylor Swift – The life of a showgirl");
  meGusta($("camtop2"),1337,1278,"rojo",1236,786,447,150,"Meli","María Becerra – QUIMERA");
  var st=$("strip6");
  st.insertAdjacentHTML("beforeend",'<img id="pinchos6" alt="" src="img/likes/pinchos.png" style="left:1985px;top:189px;width:763px;height:689px">');
  meGusta(st,4066,823,"rojo",3886,162,446,149,"Mari","Bandana – Noche");
})();


/* ===== Código de color (Figma 19/42): hover en los CD de la biblioteca y el género aparece en la pantalla de la compu ===== */
var COD_D=5;
var COD=[["urbano","URBANO",81,103,41,563],["pop","POP",119,103,41,563],["cumbia","CUMBIA",157,103,41,563],["folklore","FOLKLORE",195,103,41,563],["rock","ROCK",232,103,72,564]];
(function(){
  var D="img/codigo/";
  var P=document.createElement("div"); P.id="pcod"; P.className="stg";
  for (var i=-1;i<=1;i++) for (var j=-1;j<=1;j++){
    var q=document.createElement("img"); q.alt=""; q.src=D+((i||j)?"lado.webp":"fondo.webp"); /* a los costados: pared celeste y el escritorio amarillo que sigue */
    q.style.cssText="position:absolute;left:"+(i*1728)+"px;top:"+(j*1117)+"px;width:1728px;height:1117px;transform:scale("+(i?-1:1)+","+(j?1:1)+")";
    P.appendChild(q);
  }
  var h='<h2 class="sr">Código de color: rock lila, folklore verde, pop azul, cumbia rojo, urbano rosa</h2>'+
    '<div id="codtxt" aria-live="polite">CÓDIGO<br>DE COLOR</div>';
  COD.forEach(function(c){ h+='<button type="button" class="codcd" data-c="'+c[0]+'" data-g="'+c[1]+'" aria-label="'+c[1]+'" style="left:'+c[2]+'px;top:'+c[3]+'px;width:'+c[4]+'px;height:'+c[5]+'px"><img alt="" src="'+D+'cd_'+c[0]+'.png"></button>'; });
  P.insertAdjacentHTML("beforeend",h);
  $("visor").appendChild(P);
  /* lo que opina cada una de cada género (aparece con el hover) */
  var OP={URBANO:["¡Me encanta! María Becerra y Bizarrap en loop.","Mmm, no sé... en mi época eso no existía."],
    POP:["¡Taylor Swift forever!","¡Luis Miguel también es pop! Me lo sé de memoria."],
    CUMBIA:["Solo en las previas, jaja.","¡Los Ángeles Azules en todos los cumpleaños!"],
    FOLKLORE:["Puaj, no, no escucho eso.","¡La Sole! Mi abuela la amaba."],
    ROCK:["Algo de Soda Stereo, por mi viejo.","¡Lo más! Fito y Calamaro todo el día."]};
  Object.keys(OP).forEach(function(g){
    ["meli","mari"].forEach(function(q,i){
      var w=document.createElement("div"); w.innerHTML=chatHTML(q,OP[g][i]); var e=w.firstChild;
      e.classList.add("lado","codch"); e.setAttribute("data-g",g); e.style.right="auto";
      e.style.left=i?"440px":"30px"; e.style.top=i?"90px":"700px";
      P.appendChild(e);
    });
  });
  var t=$("codtxt");
  P.querySelectorAll(".codcd").forEach(function(b){
    function on(){
      t.textContent=b.getAttribute("data-g");
      t.className="c-"+b.getAttribute("data-c");
      P.querySelectorAll(".codch").forEach(function(c){ c.classList.toggle("on",c.getAttribute("data-g")===b.getAttribute("data-g")); });
    }
    function off(){
      t.innerHTML="CÓDIGO<br>DE COLOR";
      t.className="";
      P.querySelectorAll(".codch").forEach(function(c){ c.classList.remove("on"); });
    }
    b.addEventListener("mouseenter",on); b.addEventListener("focus",on);
    b.addEventListener("mouseleave",off); b.addEventListener("blur",off);
  });
  if (typeof ajustar==="function") ajustar();
})();

/* ===== botoncito amarillo de código de color en todos los gráficos con fondo blanco ===== */
(function(){
  var ITEMS=[["ROCK","lila"],["POP","azul"],["CUMBIA","rojo"],["URBANO","rosa"],["FOLKLORE","verde"]];
  function cerrarTodos(){
    document.querySelectorAll(".codwrap.open").forEach(function(w){
      w.classList.remove("open");
      var b=w.querySelector(".codbtn"); if(b) b.setAttribute("aria-expanded","false");
    });
  }
  function botonCodigo(host){
    if (!host) return;
    var w=document.createElement("div"); w.className="codwrap";
    w.innerHTML='<button type="button" class="codbtn" aria-expanded="false" aria-label="Ver código de color">'+
      '<img alt="" src="img/img08.png"><span>código</span></button>'+
      '<div class="codpop" role="region" aria-label="Código de color"><div class="ch"><b>CÓDIGO DE COLOR</b><span>*</span></div><div class="cb">'+
      ITEMS.map(function(it){ return '<div class="crow"><i class="csw" style="background-image:url(img/comp/tex_'+it[1]+'.png)"></i><span>'+it[0]+'</span></div>'; }).join("")+
      '</div></div>';
    var btn=w.querySelector(".codbtn");
    btn.addEventListener("click",function(ev){
      ev.stopPropagation();
      var on=w.classList.contains("open");
      cerrarTodos();
      if (!on){ w.classList.add("open"); btn.setAttribute("aria-expanded","true"); }
    });
    w.querySelector(".codpop").addEventListener("click",function(ev){ ev.stopPropagation(); });
    host.appendChild(w);
  }
  ["st5","st7","st8","st9","stsc","sttop","stcmp"].forEach(function(id){ botonCodigo($(id)); });
  ["ptop2","pcmp2","pdona"].forEach(function(id){ var p=$(id); if(p) botonCodigo(p.querySelector(".stg")); });
  document.addEventListener("click",cerrarTodos);
  document.addEventListener("keydown",function(ev){ if(ev.key==="Escape") cerrarTodos(); });
})();
function dibujarCod(u){
  var p=$("pcod"), o=u>0?suave(clamp(u/.08))*(1-suave(clamp((u-.92)/.08))):0;
  p.style.opacity=o; p.style.visibility=o>0?"visible":"hidden";
  p.classList.toggle("listo",u>.1&&u<.9);
}


/* ===== diálogo al arrancar "El presente: el streaming" (Figma 37 y 38) ===== */
var DLG4=[["meli","Meli","Yo a veces ni sé de qué álbum es la canción que estoy escuchando...",.06,.42],["mari","Mari","¿¿¿QUÉÉÉÉ???? Mirá lo que eran los álbumes antes",.52,.86]];
(function(){
  var st=$("pc4").querySelector(".stg")||$("pc4");
  st.insertAdjacentHTML("beforeend",
    '<div id="d4meli" class="d4box" style="left:-5px;top:830px;width:1662px;height:338px"><img alt="" src="img/meli2/caja.png" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:118px;top:62px;font:600 18px/1 Archivo,sans-serif;color:#111">Meli</div><p class="d4t" style="position:absolute;left:121px;top:128px;width:1280px;margin:0;font:400 38px/44px Archivo,sans-serif;color:#111"></p></div>'+
    '<div id="d4mari" class="d4box" style="left:78px;top:833px;width:1587px;height:246px"><img alt="" src="img/mari/caja.png" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:273px;top:29px;font:700 30px/1 \'Space Mono\',monospace;color:#000">Mari</div><p class="d4t" style="position:absolute;left:273px;top:100px;width:1230px;margin:0;font:400 40px/48px \'Space Mono\',monospace;color:#000"></p></div>');
  DLG4.forEach(function(d){ var r=twBuild(d[2]), el=$("d4"+d[0]), p=el.querySelector(".d4t"); p.innerHTML=r.html; p.setAttribute("aria-label",r.plain); d.sp=p.querySelectorAll(".tw"); d.n=r.n; d.el=el; d.vis=-1; });
})();
function dibujarDlg4(u){
  DLG4.forEach(function(d,i){
    var fin=i===0?DLG4[1][3]-.03:1, ent=clamp((u-(d[3]-.05))/.05), sal=clamp((u-fin)/.04), e=1-Math.pow(1-ent,3);
    d.el.style.opacity=u>0?clamp(ent*3)*(1-sal):0; d.el.style.transform="translateY("+((1-e)*260+sal*40)+"px)";
    var v=Math.round(clamp((u-d[3])/(d[4]-d[3]))*d.n);
    if (v!==d.vis){ d.vis=v; for (var k=0;k<d.sp.length;k++){ d.sp[k].style.opacity=k<v?1:0; d.sp[k].classList.toggle("twc",k===v-1&&v<d.n); } }
  });
}


/* ===== comentarios de las chicas en los gráficos (mismo tamaño en todo el sitio) =====
   [contenedor, quién, texto, lado ("tl","tr","bl","br" = esquina), aparece, se va] en el tiempo de scroll del capítulo */
var CHARLAS=[
  ["st7","meli","A Taylor y a Lali las conozco. Del podio viejo solo me suena Fito.","t",-1,-1,"pod",.05,1.01],
  ["st8","meli","Yo escucho un montón de música de afuera sin darme cuenta.","tr",32.6,34.3],
  ["st9","mari","Yo crecí con rock nacional, ¡era lo que sonaba en todos lados!","tr",35.9,37.7],
  ["st9","meli","Ahora el pop manda, y mucho es en inglés.","tr",36.9,37.7],
  ["sttop","meli","No me gusta mucho el reggaetón. Varias de estas ni las escuché.","tr",50.0,53.9],
  ["sttop","mari","¿Cumbia en el top? ¡En mi época sonaba solo en los bailes!","tr",51.9,53.9],
  ["pt2","meli","QUIMERA lo escuché entero. Igual casi nunca escucho discos completos.","tl",54.6,58.9],
  ["pt2","mari","¡Callejeros! Ese disco sí lo conozco.","tl",57.7,58.9],
  ["stcmp","meli","Mirá cuánto Puerto Rico hay ahora.","tr",-1,-1,"cmp",.12,1.01],
  ["stcmp","mari","Antes el ranking era casi todo nuestro.","tr",-1,-1,"cmp",.82,1.01],
  ["pcmp2","mari","Al menos el rock sigue estando, eso me alegra.","tr",-1,-1,"cmp2",.8,1.01],
  ["pdona","mari","¡Soda Stereo sigue sonando! Hay cosas que no cambian.","br",65.3,66.7]
];
(function(){
  var POS={t:"left:560px;top:-10px",tr:"left:calc(940px + var(--ex,0px));top:30px",br:"left:calc(940px + var(--ex,0px));top:836px",bl:"left:calc(30px - var(--ex,0px));top:836px",tl:"left:calc(30px - var(--ex,0px));top:30px"};
  CHARLAS.forEach(function(c,i){
    var host=c[0]==="pt2"?$("camtop2").parentNode:$(c[0]); if(!host) return;
    if (c[0]==="pdona"||c[0]==="pcmp2"){ host=$(c[0]).querySelector(".stg")||$(c[0]); }
    var d=document.createElement("div"); d.innerHTML=chatHTML(c[1],c[2]);
    c.el=d.firstChild; host.appendChild(c.el); aLado(c.el,c[1]=="meli"?"izq":"der",0);
  });
})();
function charlaPos(c,t){ subir(c.el,t); }
function dibujarCharlas(s,uc,uc2,up){
  CHARLAS.forEach(function(c){ if(!c.el) return;
    if (c[6]==="cmp") charlaPos(c,uc>0?(uc-c[7])/(c[8]-c[7]):-1);
    else if (c[6]==="cmp2") charlaPos(c,uc2>0?(uc2-c[7])/(c[8]-c[7]):-1);
    else if (c[6]==="pod") charlaPos(c,up>0?(up-c[7])/(c[8]-c[7]):-1);
    else charlaPos(c,(s-c[4])/(c[5]-c[4]));
    if (c[0]==="pdona"&&$("pdona").classList.contains("sel")) c.el.style.opacity=0;
  });
}


/* ===== comentarios angostos a los costados (mismo tamaño en todo el sitio) ===== */

function chatHTML(quien,txt){
  if (quien==="meli") return '<div class="fila lado"><div class="av3"></div><div class="vent"><div class="tb"><b class="nm">MELI</b><span><i></i><i></i></span></div><p>'+txt+'</p></div></div>';
  return '<div class="bub lado"><div class="cuerpo"><div class="cab"><b>Mari</b><span>*</span></div><p>'+txt+'</p></div><div class="av"><img alt="" src="'+AV+'"></div></div>';
}
function aLado(el,lado,slot){
  el.classList.add("lado"); el.style.right="auto"; el.style.top="0px";
  el.style.left=lado==="izq"?"calc(16px - var(--ex,0px))":"calc(1332px + var(--ex,0px))";
}
/* diálogo de abajo con texto que se tipea (como en las intros) */
function dlgCrear(host,lista){
  lista.forEach(function(d){
    var meli=d[0]==="meli", el=document.createElement("div"); el.className="d4box";
    el.style.cssText=meli?"left:-5px;top:830px;width:1662px;height:338px":"left:78px;top:833px;width:1587px;height:246px";
    el.innerHTML=meli?'<img alt="" src="img/meli2/caja.png" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:118px;top:62px;font:600 18px/1 Archivo,sans-serif;color:#111">Meli</div><p class="d4t" style="position:absolute;left:121px;top:128px;width:1280px;margin:0;font:400 38px/44px Archivo,sans-serif;color:#111"></p>'
      :'<img alt="" src="img/mari/caja.png" style="position:absolute;inset:0;width:100%;height:100%"><div style="position:absolute;left:273px;top:29px;font:700 30px/1 \'Space Mono\',monospace;color:#000">Mari</div><p class="d4t" style="position:absolute;left:273px;top:100px;width:1230px;margin:0;font:400 40px/48px \'Space Mono\',monospace;color:#000"></p>';
    host.appendChild(el);
    var r=twBuild(d[1]), pp=el.querySelector(".d4t"); pp.innerHTML=r.html; pp.setAttribute("aria-label",r.plain);
    d.sp=pp.querySelectorAll(".tw"); d.n=r.n; d.el=el; d.vis=-1;
  });
}
function dlgDibujar(lista,u){
  lista.forEach(function(d,i){
    var fin=i<lista.length-1?lista[i+1][2]-.03:1, ent=clamp((u-(d[2]-.05))/.05), sal=clamp((u-fin)/.04), e=1-Math.pow(1-ent,3);
    d.el.style.opacity=u>0&&u<1?clamp(ent*3)*(1-sal):0; d.el.style.transform="translateY("+((1-e)*260+sal*40)+"px)";
    var v=Math.round(clamp((u-d[2])/(d[3]-d[2]))*d.n);
    if (v!==d.vis){ d.vis=v; for (var k=0;k<d.sp.length;k++){ d.sp[k].style.opacity=k<v?1:0; d.sp[k].classList.toggle("twc",k===v-1&&v<d.n); } }
  });
}
/* "El pasado: los álbumes": la charla aparece abajo, de a una, con el scroll */
var DLG15=[["meli","Yo a veces ni sé de qué álbum es la canción que estoy escuchando...",.14,.48],["mari","¿¿¿QUÉEEE???? Mirá lo que eran los álbumes antes",.56,.88]];
(function(){
  ["chat1","chat2","chat3"].forEach(function(id){ var e=$(id); if(e) e.style.display="none"; });
  dlgCrear($("p15"),DLG15);
  /* reproductor y álbumes: ventanas a los costados */
  aLado($("fm5"),"izq",1); aLado($("bm5"),"der",1);
  aLado($("fm6"),"izq",0); aLado($("bm6"),"der",0);
})();

/* los comentarios entran por abajo y suben hasta salir por arriba a medida que se scrollea */
function subir(el,t){ if(!el) return; var on=t>0&&t<1; el.style.opacity=on?1:0; if(!on) return; el.style.transform="translateY("+lerp(1150,-(el.offsetHeight+60),t).toFixed(1)+"px)"; }


/* ===== play de los Top 10: fragmento de 30 s de cada canción (vista previa de Deezer, se pide al momento de tocar play) ===== */
function deezerPreview(q,cb){
  var name="dz"+Math.random().toString(36).slice(2), sc=document.createElement("script"), listo=false;
  window[name]=function(d){ listo=true; delete window[name]; sc.remove(); var t=(d&&d.data||[]).filter(function(x){ return x.preview; })[0]; cb(t?t.preview:null); };
  sc.src="https://api.deezer.com/search?q="+encodeURIComponent(q)+"&output=jsonp&callback="+name;
  sc.onerror=function(){ if(!listo) cb(null); }; document.body.appendChild(sc);
  setTimeout(function(){ if(!listo) cb(null); },8000);
}
function botonPlay(parent,x,y,d,q,label){
  var b=document.createElement("button"); b.type="button"; b.className="tplay"; b.setAttribute("data-q",q); b.setAttribute("aria-label","Escuchar "+label); b.setAttribute("aria-pressed","false");
  b.style.cssText="left:"+(x-d/2)+"px;top:"+(y-d/2)+"px;width:"+d+"px;height:"+d+"px";
  b.addEventListener("click",function(ev){ ev.stopPropagation(); podioToggle(b); });
  parent.appendChild(b); return b;
}
(function(){
  /* álbumes (de izquierda a derecha: puesto 10 al 1) */
  var AP=[[316,1521],[698,1469],[1086,1396],[1470,1320],[1852,1246],[2234,1162],[2624,1091],[3006,1024],[3386,962],[3770,872]];
  var AQ=["Patricio Rey y sus Redonditos de Ricota Lobo suelto","Omar Courtz Primera Musa","Beéle Borondo","María Becerra Quimera","Callejeros Señales","Milo J La vida era más corta","BTS Arirang","Bad Bunny Un verano sin ti","Omar Courtz Por si mañana no estoy","Bad Bunny DeBÍ TiRAR MáS FOToS"];
  AP.forEach(function(p,i){ botonPlay($("camtop2"),p[0],p[1],78,AQ[i],AQ[i]); });
  /* canciones: el botón va sobre el play de cada columna */
  var PY=[1057,1031,1030,823,813,851,813,809,799,810], PX=[342,342,348,349,357,353,349,349,349,349];
  TOP10.forEach(function(c,i){
    var q=TOP10_ALT[i].replace(/^\d+\.\s*/,"").replace(/\s*\(\d{4}\)\s*$/,"").replace(" – "," ").replace(/,.*?(?= [A-ZÁÉÍÓÚ¿])/,"");
    var x=T10_L[i]-24+PX[i]/2, y=T10_Y[i]-c[2]+PY[i]/2;
    botonPlay($("camtop"),x,y,80,q,TOP10_ALT[i]);
  });
})();
