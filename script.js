/* Lógica: cuenta regresiva, música, torta y vales */
// ====== PERSONALIZA AQUÍ ======
var NOMBRE="Alejandra";
var MENSAJE="Primeramente quiero desearte un muy feliz cumpleaños 🎂🥳 No queria dejar pasar este dia sin dedicarte una palabras. Aveces la vida nos presenta personas que de una u otra manera, dejan una huella especial en nuestra historia Y tu eres una de esas personas. Hoy simplemente quiero desearte mucha felicidad, tranquilidad y motivos para sonreir. Que Dios cuide siempre de ti, ilumine tus pasos, te de fortaleza en los momentos dificiles y te permita cumplir cada uno de esos sueños que llevas en el corazon ☺️ No se que caminos nos tenga preparado la vida, pero sinceramente espero que te vaya bonito, que nunca pierdas esa luz que te caracteriza y que siempre eneuntres razones para seguir adelante. Feliz cumpleaños Ales 🫂 Que tengas un dia muy especial y una vida llena de bendiciones 🤍";
var FECHA=new Date(2026,11,10,0,0,0); // 10 diciembre 2026
var FIN_VALES="31 de diciembre";
// Imagen de fondo de la torta (pega aquí tu imagen como data:image/jpeg;base64,...) y música cristiana (data:audio/mpeg;base64,...)
var FONDO_TORTA="logo.jpg";
var MUSICA_CRISTIANA="sunamita.mpeg";
var MUSICA_CUMPLE="mañanitas.mpeg"; // tu canción de cumpleaños (si queda vacío suena la melodía básica)
var cumple=null;
var cristiana=null;
var CAPAS=[
 {g:"Siempre",c:"#4caf50",w:300,m:"Que la vida siempre te regale motivos para sonreír 🍏",v:"🎬 Vale por una pelicula 🍿"},
 {g:"Seras",c:"#ffd93b",w:270,m:"Que Dios ilumine cada paso de tu camino ✨",v:"🐥 Vale por una cena sabes que es pero que sea sorpresa 😋"},
 {g:"Alguien",c:"#f48fb1",w:240,m:"Siempre desearé que te vaya bonito 🌷",v:"🌹 Vale por un detalle sorpresa Nota: Te alistas para caminar un poco 🤭"},
 {g:"Muy",c:"#64c8f0",w:210,m:"Nunca dejes de soñar, porque mereces cosas maravillosas 🌨️",v:"🍨 Vale por unos Helados"},
 {g:"Especial",c:"#ff9a2e",w:180,m:"Que cada nuevo año nunca pierdas esa esencia que tienes para con los demás 🌞",v:"🍫 Vale por una sorpresa que ya sabes que es pero sorpresa te sacas tiempo 😎"},
 {g:"Para mi 😇",c:"#3d6fe0",w:150,m:"Que tu corazon siempre encuentre paz, amor y felicidad 🫂",v:"🫂 Vale primeramente por un abrazo de esos fuertes y por lo que tu quieras y lo hacemos ☺️"}
];
// ==============================
var $=function(i){return document.getElementById(i)};
var prueba=false;
document.querySelector(".nm").textContent=NOMBRE;$("msg").textContent=MENSAJE;
var sn=$("snow");for(var i=0;i<30;i++){var f=document.createElement("i");f.textContent="❄";f.style.left=Math.random()*100+"%";f.style.fontSize=(8+Math.random()*14)+"px";f.style.animationDuration=(6+Math.random()*8)+"s";f.style.animationDelay=(-Math.random()*10)+"s";sn.appendChild(f)}
function show(id){["s1","s2","s3"].forEach(function(x){$(x).classList.toggle("hide",x!==id)})}
function tick(){
 var diff=FECHA-new Date();
 if(diff<=0||prueba){show($("s3").classList.contains("hide")&&$("s2").classList.contains("hide")?"s2":($("s3").classList.contains("hide")?"s2":"s3"));clearInterval(timer);return}
 $("d").textContent=Math.floor(diff/864e5);$("h").textContent=Math.floor(diff%864e5/36e5);
 $("m").textContent=Math.floor(diff%36e5/6e4);$("s").textContent=Math.floor(diff%6e4/1e3)}
var timer=setInterval(tick,1000);tick();
// Música (Cumpleaños feliz) con WebAudio
var ac,playing=false,stopFlag=false;
var N=[[392,.4],[392,.2],[440,.6],[392,.6],[523,.6],[494,1.1],[392,.4],[392,.2],[440,.6],[392,.6],[587,.6],[523,1.1],[392,.4],[392,.2],[784,.6],[659,.6],[523,.6],[494,.6],[440,.9],[698,.4],[698,.2],[659,.6],[523,.6],[587,.6],[523,1.2]];
function melody(){
 if(MUSICA_CUMPLE){cumple=cumple||new Audio(MUSICA_CUMPLE);if(cumple.paused)cumple.play().catch(function(){});else cumple.pause();return}
 if(playing){stopFlag=true;return}
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 playing=true;stopFlag=false;var t=ac.currentTime+.1;
 N.forEach(function(n){var o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=n[0];
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+n[1]*.95);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+n[1]);t+=n[1]});
 setTimeout(function(){playing=false},(t-ac.currentTime)*1000);
}
$("play").onclick=melody;
$("gift").onclick=function(){
 if(cumple)cumple.pause();
 if(ac){try{ac.close()}catch(e){}ac=null;playing=false}
 show("s3");draw();
 if(FONDO_TORTA)document.body.style.background="linear-gradient(rgba(0,0,0,.3),rgba(0,0,0,.3)),url("+FONDO_TORTA+") center/cover fixed";
 if(MUSICA_CRISTIANA){cristiana=cristiana||new Audio(MUSICA_CRISTIANA);cristiana.loop=true;cristiana.play().catch(function(){})}
};
$("mus").onclick=function(){if(!cristiana)return;if(cristiana.paused)cristiana.play().catch(function(){});else cristiana.pause()};
$("back").onclick=function(){show("s2");document.body.style.background="";if(cristiana)cristiana.pause()};
//$("test").onclick=function(){prueba=!prueba;$("test").textContent=prueba?"salir de prueba":"modo prueba";if(prueba){clearInterval(timer);show("s2")}else location.reload()};
// Torta
function ld(){try{return JSON.parse(localStorage.getItem("op")||"[]")}catch(e){return[]}}
function sv(a){try{localStorage.setItem("op",JSON.stringify(a))}catch(e){}}
function draw(){
 var ck=$("cake");ck.innerHTML="";var op=ld(),now=new Date(),all=true;
 CAPAS.forEach(function(c,i){
  var day=new Date(FECHA.getTime()+i*864e5),unlocked=prueba||now>=day;
  var b=document.createElement("button");b.className="layer"+(unlocked?"":" locked")+(op.indexOf(i)>-1?" open":(unlocked?" ready":""));
  b.style.background=c.c;b.style.width=c.w+"px";
  b.innerHTML=unlocked?"":"🔒 "+day.getDate()+" de dic";
  if(op.indexOf(i)<0)all=false;
  b.onclick=function(){
   if(!unlocked){alert("Aún no 😉 Se abre el "+day.getDate()+" de diciembre");return}
   var o=ld();if(o.indexOf(i)<0){o.push(i);sv(o)}
   $("vale").style.setProperty("--c",c.c);
   $("vale").innerHTML="<div style='font-size:2rem'>🎁</div><h2> "+c.g+"</h2><p style='font-size:1.1rem'>"+c.m+"</p><hr style='border:0;border-top:2px dashed "+c.c+"'><p><b>🎟️ Tu vale</b></p><p style='font-size:1.15rem'>"+c.v+"</p><p style='font-size:.8rem'>Válido solo hasta el "+FIN_VALES+"</p><button class='btn' id='x'>¡Gracias!</button>";
   $("modal").classList.remove("hide");$("x").onclick=function(){$("modal").classList.add("hide");draw()}};
  ck.appendChild(b)});
 var cd=$("candles");
 if(all){cd.classList.remove("hide");cd.innerHTML="<span class='flame'>🕯️</span><span class='flame'>🕯️</span><span class='flame'>🕯️</span><span class='flame'>🕯️</span><span class='flame'>🕯️</span><span class='flame'>🕯️</span>";
  $("end").classList.remove("hide");$("end").textContent="¡Pide un deseo y sopla las velitas (toca la torta)! Que Dios cumpla los anhelos de tu corazón 🙏✨";
  cd.onclick=function(){cd.innerHTML="💨 ✨ 🎉";}}
}
if(!$("s2").classList.contains("hide")){try{melody()}catch(e){}}
