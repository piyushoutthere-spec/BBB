// board
let board;
let boardWidth = 500;
let boardHeight = 600;
let context;

//player
let plyerwidth=80;
let plyerheight =10;
let plyerVelocity= 5;

let player = {
    x: boardWidth/2 - plyerwidth/2,
    y: boardHeight - plyerheight - 5,
    width: plyerwidth,
    height: plyerheight,
    velocityX:plyerVelocity
};

let keys={
    left:false,
    right:false
};

//ball
let balWidth=10;
let balHeight=10;
let balVelocityx= 3;
let balVelocityy= -2;

let ball = {
    x: boardWidth/2,
    y:boardHeight/2,
    width:balWidth,
    height:balHeight,
    velocityx:balVelocityx,
    velocityy:balVelocityy,
};

//blocks
let blcArray=[];
let blcWidth=50;
let blcHeight=10;
let blccolums= 8;
let blcrows=3;
let level = 1;
let blcX = 15;
let blcY=45;
let blcCount=0;
let score =0;
let gameover = false;
let gamewon = false;

window.onload = function() {
    board = document.getElementById("board");
    board.width = boardWidth
    board.height=boardHeight

    context = board.getContext("2d");

    document.addEventListener("keydown",moveplyer);
    document.addEventListener("keyup", stoplyer);

    createblocks();
    requestAnimationFrame(update);
}

function update() {
    requestAnimationFrame(update);

    context.clearRect(0,0,boardWidth,boardHeight);
    if(gameover|| gamewon){
        context.fillStyle = "white";
        context.textAlign = "center";
        context.font = "35px Arial";

        if(gameover){
            context.fillText("GAME OVER",boardWidth/2 , boardHeight/2);
        }else{
        context.fillText("You Win!",boardWidth/2,boardHeight/2);
        }

        context.font = "18px Arial";
        context.fillText("Press SPACE to restart", boardWidth/2,boardHeight/2+40);
        return;
    }

    context.textAlign = "left";
    context.fillStyle = "white";
    context.font = "20px Arial";
    context.fillText("Score: " + score, 10,25);

    if(keys.left){
        player.x -= player.velocityX;
    }

    if(keys.right){
        player.x += player.velocityX;
    }

    //keep paddle inside board
    player.x = Math.max(0,Math.min(player.x, boardWidth-player.width));

    context.fillStyle = "lightgreen";
    context.fillRect(player.x,player.y,player.width,player.height);

    let prevY=ball.y;
    ball.x += ball.velocityx;
    ball.y += ball.velocityy;

    if(ball.x <=0 || ball.x+ball.width >= boardWidth){
        ball.velocityx *= -1;
    }

    if(ball.y <= 0) {
        ball.velocityy *= -1;
    }

    if(ball.y + ball.height >= boardHeight){
        gameover = true;
    }
    if (blcCount == 0){
        if (level < 3){
            level++;
            blcrows++;
            ball.x = boardWidth/2;
            ball.y = boardHeight/2;
            ball.velocityx = balVelocityx;
            ball.velocityy = balVelocityy;
            createblocks();
        }else{
            gamewon = true;
        }
    }

    ball.x = Math.max(0,Math.min(ball.x, boardWidth - ball.width));
    ball.y = Math.max(0,ball.y)

    for (let i=0; i < blcArray.length; i++) {
        let blc = blcArray[i];

        if (!blc.break && detectcollision(ball,blc)){
            blc.break  = true;
            blcCount--;
            score += 100;
            ball.velocityy *= -1;

            if(ball.velocityy<0){
                ball.y = blc.y - ball.height;
            } else{
                ball.y = blc.y + blc.height;
            }
            break;
        }

        if(!blc.break) {
            context.fillStyle= "skyblue";
            context.fillRect(blc.x,blc.y,blc.width,blc.height);
        }
    }

    if (
        detectcollision(ball,player) &&
        ball.velocityy > 0 &&
        prevY +ball.height <= player.y
    ) {
        ball.y = player.y - ball.height;
        ball.velocityy *= -1;

        let hitpos = (ball.x + ball.width/2) - (player.x + player.width/2);

        ball.velocityx = hitpos * 0.12;

        if(Math.abs(ball.velocityx)<1){
            ball.velocityx = ball.velocityx < 0 ? -1 : 1;
        }
    }
    context.fillStyle="white";
    context.fillRect(ball.x,ball.y,ball.width,ball.height);
}

function moveplyer(e) {
    if(e.code== "ArrowLeft"||e.code == "ArrowRight"){
        e.preventDefault();
    }

    if(e.code== "ArrowLeft"){
        keys.left = true;
    }

    else if(e.code== "ArrowRight"){
        keys.right=true;
    }
    if(e.code == "Space" && (gameover||gamewon)){
        restartgame();
        return;
    }
}

function stoplyer(e){
    if(e.code=="ArrowLeft"){
        keys.left = false;
    }
    else if(e.code == "ArrowRight"){
        keys.right = false;
    }
}

function detectcollision(a,b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y+b.height &&
           a.y + a.height>b.y;
}

function createblocks() {
    blcArray=[];
    blcCount=0;

    for (let c=0; c<blccolums; c++){
        for (let r=0;r<blcrows;r++){
            let blc = {
                x:blcX + c*60,
                y:blcY + r*20,
                width: blcWidth,
                height: blcHeight,
                break:false
            };

            blcArray.push(blc);
            blcCount++;
        }
    }
}

function restartgame(){
    gameover=false;
    gamewon=false;
    score=0;
    level = 1;
    blcrows = 3;

    player.x = boardWidth/2 - player.width/2;

    ball.x = boardWidth/2;
    ball.y = boardHeight/2;
    ball.velocityx = balVelocityx;
    ball.velocityy = balVelocityy;

    keys.left = false;
    keys.right = false;

    createblocks();
}