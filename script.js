let audio=document.getElementById("audio");
let canvas=document.getElementById("viz");
let ctx=canvas.getContext("2d");
let playing=false;

function togglePlay(){
 if(playing){audio.pause()}else{audio.play()}
 playing=!playing;
 document.getElementById("playBtn").innerText=playing?"Parar":"Tocar";
}

function setMode(m){
 audio.src=m==="fluir"?"sounds/dnb.mp3":"sounds/techno.mp3";
 audio.play();playing=true;
 document.getElementById("playBtn").innerText="Parar";
}

function render(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 let t=Date.now()*0.002;
 for(let i=0;i<140;i++){
  ctx.fillStyle=`hsl(${(t*60+i*5)%360},80%,60%)`;
  ctx.beginPath();
  ctx.arc(Math.sin(t+i)*300+canvas.width/2,Math.cos(t*.7+i)*200+canvas.height/2,Math.random()*4,0,Math.PI*2);
  ctx.fill();
 }
 requestAnimationFrame(render);
}
render();