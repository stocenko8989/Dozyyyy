/* ------------------------- */
/* Переход между страницами */
/* ------------------------- */

function nextPage(page){

document.querySelectorAll(".page").forEach(p=>{

p.classList.remove("active");

});

document.getElementById("page"+page).classList.add("active");

if(page===2){
startMemoryGame();
}

if(page===3){
startCatchGame();
}

window.scrollTo(0,0);

}

/* ------------------------- */
/* Игра "Найди пары" */
/* ------------------------- */

function startMemoryGame(){

const game=document.getElementById("memory-game");

game.innerHTML="";

const emojis=[
"❤️","❤️",
"🌸","🌸",
"😊","😊",
"⭐","⭐"
];

emojis.sort(()=>Math.random()-0.5);

let first=null;
let second=null;
let lock=false;
let matched=0;

emojis.forEach(emoji=>{

const card=document.createElement("div");

card.className="memory-card";

card.dataset.emoji=emoji;

card.innerHTML=emoji;

card.onclick=()=>{

if(lock) return;

if(card.classList.contains("open")) return;

card.classList.add("open");

if(!first){

first=card;

}else{

second=card;

lock=true;

if(first.dataset.emoji===second.dataset.emoji){

matched++;

first=null;

second=null;

lock=false;

if(matched===4){

setTimeout(()=>{

alert("Ты прошла игру ❤️");

nextPage(3);

},600);

}

}else{

setTimeout(()=>{

first.classList.remove("open");

second.classList.remove("open");

first=null;

second=null;

lock=false;

},800);

}

}

};

game.appendChild(card);

});

}

/* ------------------------- */
/* Поймай сердечки */
/* ------------------------- */

function startCatchGame(){

const area=document.getElementById("catch-area");

const scoreText=document.getElementById("score");

area.innerHTML="";

let score=0;

const interval=setInterval(()=>{

const heart=document.createElement("div");

heart.className="catch-heart";

const arr=["❤️","💖","💕"];

heart.innerHTML=arr[Math.floor(Math.random()*arr.length)];

heart.style.left=Math.random()*90+"%";

heart.onclick=()=>{

score++;

scoreText.innerHTML="Поймано: "+score;

heart.remove();

if(score>=10){

clearInterval(interval);

setTimeout(()=>{

alert("Молодец ❤️");

nextPage(4);

},500);

}

};

area.appendChild(heart);

setTimeout(()=>{

heart.remove();

},4000);

},600);

}