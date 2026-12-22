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
    height: plyerHeight
}

let plyer2 = {
    x:boardWidth - plyerWidth-10,
    y: boardHeight/2-plyerHeight/2,
    width: plyerWidth,
    height: plyerHeight
}

window.onload = function(){
    board=document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context=board.getContext("2d");

    requestAnimationFrame(update);
}

function update(){
    context.clearRect(0,0,board.width,board.height);

    //player1
    context.fillStyle="skyblue";
    context.fillRect(plyer1.x,plyer1.y,plyer1.width,plyer1.height);

    //player2
    context.fillRect(plyer2.x,plyer2.y,plyer1.width,plyer1.height);

    requestAnimationFrame(update)
}