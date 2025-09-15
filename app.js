let boxes=document.querySelectorAll(".box");
let resetgamebtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true;
let count = 0; // Initialize a counter for moves

const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        count++; // Increment the move counter
        checkWinner();
    });
});

const resetGame=() =>{
    turnO=true;
    count = 0; // Reset the counter
    enableBoxes();
    msgcontainer.classList.add("hide");
}

const enableBoxes=() => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}   

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const showWinner=(winner) =>{
    msg.innerText="Congratulations, winner is " + winner;
    msgcontainer.classList.remove("hide");
    disableBoxes();
}

const showDraw=() => {
    msg.innerText="Game was a draw!";
    msgcontainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner= () =>{
    let isWinner = false;
    for(let pattern of winPattern){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
       
       if(pos1val !== "" && pos2val !== "" && pos3val !== ""){
        if(pos1val === pos2val && pos2val === pos3val){
            isWinner = true;
            showWinner(pos1val);
            return; // Exit the function once a winner is found
        }
       }
    }
    
    if (count === 9 && !isWinner) {
        showDraw();
    }
};

newgamebtn.addEventListener("click", resetGame);
resetgamebtn.addEventListener("click", resetGame);