let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector(".reset")
let msgbox = document.querySelector(".msg-box")
let msg = document.querySelector(".msg")
let nebtn = document.querySelector(".newbtn")
let draw = document.querySelector(".draw")

let turnO = true;

let arr = [[1, 2], [3, 4], [5, 6]];

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
]

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerHTML = "X"
            turnO = false;
        }
        else {
            box.innerHTML = "O"
            turnO = true;
        }
        box.disabled = true;
        chechwin();
    })
});

const Reset = () =>{
    turnO = true;
    EnableBoxes();
    msgbox.classList.add("hide");
}

const DisabledBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const EnableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false
        box.innerHTML = "";
    }
}

const showWinner = (Winner)  => {
    msg.innerHTML = `Winner: ${Winner}`;
    msgbox.classList.remove("hide");
    DisabledBoxes();
    
}

const chechwin = () => {
    for (pattern of winPattern) {
       
        let pos1 = boxes[pattern[0]].innerHTML
        let pos2 = boxes[pattern[1]].innerHTML 
        let pos3 = boxes[pattern[2]].innerHTML

        if(pos1 != ""&& pos2 != "" &&pos3 != "" ){
            if(pos1 === pos2 && pos2 == pos3){
                console.log("Winner " + pos1)
                showWinner (pos1);
            }
        }
        

    }
}

nebtn.addEventListener("click" , Reset)
resetBtn.addEventListener("click" , Reset)