let gameContain = [];
let wecontain = [];
let wehave = ["red", "yellow", "blue", "purple"];

let started = false;
let level = 0;
let higestscore=0;  
document.addEventListener("keypress", function() {
    if (!started) {
        started = true;
        levelUp();
    }
});

function flashUp(btn) {  
    if (!btn) {
        console.error("Button not found:", color);
        return;
    }
    btn.classList.add("flash"); 
    setTimeout(function() {
        btn.classList.remove("flash"); 
    }, 250);
}
function levelUp() { 
    level++;
    let h2 = document.querySelector("h2");
    h2.innerText = `Level ${level}`;
    wecontain=[]; 
    let indx = Math.floor(Math.random() * wehave.length);
    let getcolor = wehave[indx];
    gameContain.push(getcolor); 
    let btn = document.querySelector(`#${getcolor}`); 
    flashUp(btn); 
}
function checkans(indx){
    
    if(wecontain[indx]===gameContain[indx])
    {
        if(wecontain.length==gameContain.length)
            levelUp();
    }
    else{
        if(higestscore<level) higestscore=level; 
        let h2 = document.querySelector("h2");
        h2.innerHTML = `game over press any button
        to restart it <br>
        <b>your score is ${level}</b> <br>
        <b>your higest score is ${higestscore}</b>`;  
        let body = document.querySelector("body"); 
        body.style.backgroundColor="red"; 
    setTimeout(function() {
        body.style.backgroundColor="white";  
    }, 100); 
     restart();
    }
};
function btnPress(){
    let btn=this;
    flashUp(btn); 
    let color=btn.getAttribute("id"); 
    wecontain.push(color); 
    checkans(wecontain.length-1);
}
let btns=document.querySelectorAll(".box");
for(btn of btns){
    let button=btn;  
    console.log(button); 
    btn.addEventListener("click",btnPress);      
};    
function restart(){
    started=false;
    wecontain=[];
    gameContain=[];
    level=0; 
}