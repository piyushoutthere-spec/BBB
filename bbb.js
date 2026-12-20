// board
let board;
let boardWidth = 500;
let boardHeight = 600;
let context;

//player
let plyerwidth=80;
let plyerheight =10;
let plyerVelocity= 10;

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
let balVelocityy= 2;

let ball = {
    x: boardWidth/2,
    y:boardHeight/2,
    width:balWidth,
    height:balHeight,
    velocityx:balVelocityx,
    velocityy:balVelocityx,
};

window.onload = function() {
    board = document.getElementById("board");
    board.width = boardWidth
    board.height=boardHeight

    context = board.getContext("2d");

    document.addEventListener("keydown",moveplyer);
    document.addEventListener("keyup", stoplyer);

    requestAnimationFrame(update);
}

function update() {
    requestAnimationFrame(update);

    context.clearRect(0,0,boardWidth,boardHeight);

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

    ball.x += ball.velocityx;
    ball.y += ball.velocityy;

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
}

function stoplyer(e){
    if(e.code=="ArrowLeft"){
        keys.left = false;
    }
    else if(e.code == "ArrowRight"){
        keys.right = false;
    }
}