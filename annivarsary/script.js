/* ==========================================
   OPEN WEBSITE
========================================== */

const loader = document.getElementById("loader");
const website = document.getElementById("website");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

startBtn.addEventListener("click", () => {

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";
        website.style.display = "block";

    }, 700);

    music.play().catch(() => {});

});

/* ==========================================
   SCROLL HERO
========================================== */

const nextPage = document.getElementById("nextPage");

nextPage.addEventListener("click", () => {

    document.querySelector(".love-letter")
        .scrollIntoView({
            behavior: "smooth"
        });

});

/* ==========================================
   TYPING EFFECT
========================================== */

const message =
`Hai Sayang ❤️

Happy Anniversary.

Terima kasih sudah menjadi orang yang selalu ada dalam setiap cerita hidupku.

Terima kasih sudah bertahan, menemani, mendengarkan, dan membuat hari-hariku jauh lebih indah.

Semoga kita selalu diberi kebahagiaan, kesehatan, dan umur panjang agar bisa menciptakan lebih banyak kenangan bersama.

Aku akan selalu memilihmu, hari ini, besok, dan seterusnya.

I Love You Forever ❤️`;

const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {

    if (i < message.length) {

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter, 35);

    }

}

setTimeout(typeWriter, 1200);

/* ==========================================
   COUNTDOWN
========================================== */

/*
GANTI TANGGAL JADIAN DI SINI
*/

const anniversaryDate = new Date("2021-08-09");

function updateDays() {

    const now = new Date();

    const diff = now - anniversaryDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerHTML =
        days + " Hari ❤️";

}

updateDays();

/* ==========================================
   PHOTO POPUP
========================================== */

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const close = document.getElementById("close");

document.querySelectorAll(".grid img").forEach(img => {

    img.addEventListener("click", () => {

        popup.style.display = "flex";

        popupImg.src = img.src;

    });

});

close.onclick = () => {

    popup.style.display = "none";

};

popup.onclick = e => {

    if (e.target === popup) {

        popup.style.display = "none";

    }

};







/* ==========================================
   LOVE PARTICLE
========================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.className = "heart";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize = (15 + Math.random() * 30) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 350);

/* ==========================================
   ROSE PETALS
========================================== */

const petals = document.getElementById("petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.innerHTML = "🌸";

    petal.className = "petal";

    petal.style.left = Math.random()*100+"vw";

    petal.style.fontSize = (18+Math.random()*18)+"px";

    petal.style.animationDuration =
    (6+Math.random()*5)+"s";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,500);

/* ==========================================
   PARALLAX GLOW
========================================== */

const glow=document.querySelector(".glow");

document.addEventListener("mousemove",(e)=>{

    const x=e.clientX/25;

    const y=e.clientY/25;

    glow.style.transform=
    `translate(${x}px,${y}px)`;

});

/* ==========================================
   SCROLL EFFECT
========================================== */

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

sections.forEach(sec=>{

sec.classList.add("hiddenSection");

observer.observe(sec);

});

/* ==========================================
   FIREWORK
========================================== */

function firework(){

    for(let i=0;i<40;i++){

        const spark=document.createElement("div");

        spark.className="spark";

        spark.style.left=
        (45+Math.random()*10)+"vw";

        spark.style.top=
        (20+Math.random()*20)+"vh";

        spark.style.background=
        `hsl(${Math.random()*360},100%,70%)`;

        spark.style.setProperty(
        "--x",
        (Math.random()-0.5)*350+"px"
        );

        spark.style.setProperty(
        "--y",
        (Math.random()-0.5)*350+"px"
        );

        document.body.appendChild(spark);

        setTimeout(()=>{

            spark.remove();

        },1200);

    }

}

/* ==========================================
   FIREWORK DI HALAMAN TERAKHIR
========================================== */

const ending=document.querySelector(".ending");

const endingObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

firework();

setInterval(firework,2500);

}

});

});

endingObserver.observe(ending);

/* ==========================================
   MUSIC CONTROL
========================================== */

const musicBtn=document.createElement("button");

musicBtn.innerHTML="🎵";

musicBtn.className="musicBtn";

document.body.appendChild(musicBtn);

let play=true;

musicBtn.onclick=()=>{

if(play){

music.pause();

musicBtn.innerHTML="🔇";

}else{

music.play();

musicBtn.innerHTML="🎵";

}

play=!play;

};




/*==============================
  FLOATING LOVE
==============================*/

function floatingLove(){

const love=document.createElement("div");

love.className="floating-love";

const emoji=["❤️","💖","💕","💗","🌹","✨"];

love.innerHTML=
emoji[Math.floor(Math.random()*emoji.length)];

love.style.left=
Math.random()*100+"vw";

love.style.fontSize=
(20+Math.random()*25)+"px";

document.body.appendChild(love);

setTimeout(()=>{

love.remove();

},8000);

}

setInterval(floatingLove,500);

/*==============================
  QUOTES
==============================*/

const quotes=[

"Every day with you is my favorite day ❤️",

"You are my today and all of my tomorrows 💕",

"Forever starts with you 🌹",

"Our story is my favorite story ❤️",

"I'll always choose you 💖"

];

let quoteIndex=0;

const heroText=document.querySelector(".hero p");

setInterval(()=>{

quoteIndex++;

if(quoteIndex>=quotes.length){

quoteIndex=0;

}

heroText.innerHTML=quotes[quoteIndex];

},6000);

/*==============================
  END MESSAGE
==============================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

alert("❤️ Happy Anniversary ❤️\n\nSemoga kita selalu bersama selamanya.");

},2500);

});