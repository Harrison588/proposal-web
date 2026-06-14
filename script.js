// MUSIC START
const music = document.getElementById("bgMusic");

document.body.addEventListener("click", () => {
    music.play().catch(()=>{});
}, { once:true });


// STARS (simple)
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({length:100}, () => ({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2
}));

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.fillStyle="white";

stars.forEach(s=>{
ctx.beginPath();
ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
ctx.fill();
});

requestAnimationFrame(draw);
}
draw();


// REVEAL
window.addEventListener("scroll",()=>{
document.querySelectorAll(".card").forEach(c=>{
const top = c.getBoundingClientRect().top;
if(top < window.innerHeight-100){
c.classList.add("active");
}
});
});


// CONTINUE BUTTON
document.getElementById("continueBtn")?.addEventListener("click",()=>{
document.getElementById("question").classList.remove("hidden");
});


// NO BUTTON
let noCount = 0;
const noBtn = document.getElementById("noBtn");

const messages = [
"NO 🙈",
"Are you sure? 🥺",
"Think again 😭",
"Pretty please ❤️",
"Last chance 😅",
"Just say YES 😌"
];

noBtn?.addEventListener("click",()=>{
if(noCount < messages.length-1){
noCount++;
noBtn.innerText = messages[noCount];
}else{
noBtn.style.position="absolute";
noBtn.style.left=Math.random()*200+"px";
noBtn.style.top=Math.random()*200+"px";
}
});


// YES FORM
document.getElementById("yesForm")?.addEventListener("submit",async(e)=>{
e.preventDefault();

localStorage.setItem("yesTime", new Date());

await fetch("https://formspree.io/f/mgolawpa",{
method:"POST",
headers:{ "Accept":"application/json" },
body: new FormData()
});

window.location.href="yes.html";
});