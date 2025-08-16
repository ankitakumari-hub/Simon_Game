let gameseq=[];
let userseq=[];
let start=false;
let level=0;
let btns=["r","b","y","g"];

let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start==false){
        console.log("game is started");
        start=true;
        levelup();
    }
})
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },500);

}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },500);

}
function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let anyindex=Math.floor(Math.random() *4);
    let anycolor=btns[anyindex];
    let anybtn=document.querySelector(`.${anycolor}`);
    gameseq.push(anycolor);
    console.log(gameseq);
    gameflash(anybtn);
} 
function checkseq(idx){
    // console.log("curr lvel: ",level);
    // let idx=level-1;
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }

    }else{
         h2.innerHTML=`Game Over!! Your score was <b> ${level} <br> Press any key to start`;
         reset();
    }

}
function btnpress(){
    let btn=(this);
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    checkseq(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
function reset(){
     gameseq=[];
     userseq=[];
     start=false;
     level=0;

}