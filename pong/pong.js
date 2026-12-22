//board
let board;
let boardWidth = 500;
let boardHeight = 500;
let context;

//plyer
let plyerWidth=10;
let plyerHeight=50;

let plyer1 = {
    x:10,
    y:boardHeight/2 - plyerHeight/2,
    width: plyerWidth,
    height: plyerHeight,
    velocityY:0
}

let plyer2 = {
    x:boardWidth - plyerWidth-10,
    y: boardHeight/2-plyerHeight/2,
    width: plyerWidth,
    height: plyerHeight,
    velocityY:0
}

let blwid = 10;
let blht = 10;

let ball = {
    x:boardWidth/2,
    y:boardHeight/2,
    width:blwid,
    height:blht,
    velocityx:1,
    velocityy:2
}

let p1s = 0;
let p2s = 0;

let wins=10;
let gmo = false;
let winner = "";

window.onload = function(){
    board=document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context=board.getContext("2d");

    document.addEventListener("keydown",moveplr);
    document.addEventListener("keyup",stoplr);

    document.getElementById("rst").style.display = "none";
    document.getElementById("rst").addEventListener("click",rstgame);

    requestAnimationFrame(update);
}

function update(){
    
    requestAnimationFrame(update)

    context.clearRect(0,0,board.width,board.height);

    if(gmo){
        context.fillStyle="white";
        context.font="30px sans-serif";
        context.textAlign = "center";

        context.fillText(winner,boardWidth/2,boardHeight/2);

        return;
    }

    //player1
    context.fillStyle="skyblue";
    context.fillRect(plyer1.x,plyer1.y,plyer1.width,plyer1.height);

    //player2
    context.fillRect(plyer2.x,plyer2.y,plyer2.width,plyer2.height);

    let nxtplyer1y = plyer1.y + plyer1.velocityY;

    if(!out(nxtplyer1y)){
        plyer1.y =nxtplyer1y;
    }

    let nxtplyer2y = plyer2.y + plyer2.velocityY;

    if(!out(nxtplyer2y)){
        plyer2.y = nxtplyer2y;
    }

    ball.x += ball.velocityx;
    ball.y +=ball.velocityy;

    context.fillStyle = "white";
    context.fillRect(ball.x,ball.y,blwid,blht);

    if(ball.y <= 0 || ball.y + blht>= boardHeight){
        ball.velocityy *= -1;
    }

    if(collision(ball,plyer1)){
        if(ball.x <= plyer1.x + plyer1.width){
            ball.velocityx *= -1;
        }
    }

    else if(collision(ball,plyer2)){
        if(ball.x + blwid >= plyer2.x){
            ball.velocityx *=-1;
        }
    }

    if (!gmo){
        if (ball.x<0){
            p2s++;
            resetg(1);
        }
        else if(ball.x + blwid>boardWidth){
            p1s++;
            resetg(-1);
        }
    }

    if(p1s >= wins){
        winner ="Player 1 Wins!";
        gmo = true;
    }
    else if(p2s >= wins){
        winner = "Player 2 Wins!";
        gmo = true;
    }

    if(gmo){
        document.getElementById("rst").style.display="block";
    }

    if(gmo){
        context.fillStyle ="white";
        context.font = "30px sans-serif";
        context.textAlign ="center";

        context.fillText(winner,boardWidth/2,boardHeight/2);

        return;
    }

    context.fillStyle ="white";
    context.font = "45px sans-serif";
    context.textAlign ="left";

    context.fillText(p1s,boardWidth/5,45);
    context.fillText(p2s,boardWidth*4/5-45,45);
}

function stoplr(e){
    if (e.code == "KeyW" || e.code == "KeyS"){
        plyer1.velocityY = 0;
    }
    if(e.code == "ArrowUp"||e.code == "ArrowDown"){
        plyer2.velocityY = 0;
    }
}

function moveplr(e){
    if (e.code=="KeyW"){
        plyer1.velocityY = -3;
    }
    else if(e.code=="KeyS"){
        plyer1.velocityY =3
    }

    if(e.code == "ArrowUp"){
        plyer2.velocityY = -3;
    }
    else if(e.code == "ArrowDown"){
        plyer2.velocityY =3;
    }
}

function out(ypos){
    return(ypos <0 || ypos + plyerHeight> boardHeight);
}

function collision(a,b){
    return a.x < b.x+b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function resetg(dir){
    ball = {
        x: boardWidth/2,
        y:boardHeight/2,
        width:blwid,
        height: blht,
        velocityx:dir,
        velocityy:2
    }
}

function rstgame(){
    p1s = 0;
    p2s = 0;

    gmo = false;
    winner = "";

    plyer1.y = boardHeight/2 - plyerHeight/2;
    plyer2.y = boardHeight/2 - plyerHeight/2;

    plyer1.velocityY = 0;
    plyer2.velocityY = 0;

    resetg(1);

    document.getElementById("rst").style.display = "none";
}