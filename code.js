let boxes = document.querySelectorAll(".box");
let restartBtn = document.querySelector(".restart");
let newGameBtn = document.querySelector(".new");

let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msgcontainer");

let scoreX = document.querySelector("#scoreX");
let scoreO = document.querySelector("#scoreO");

let turnO = true;
let gameOver = false;

let xScore = 0;
let oScore = 0;

// All winning patterns
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Box click event
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.innerText !== "" || gameOver) {
            return;
        }

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }

        checkWinner();

    });

});

// Check winner
function checkWinner() {

    for (let pattern of winPatterns) {

        let p1 = boxes[pattern[0]].innerText;
        let p2 = boxes[pattern[1]].innerText;
        let p3 = boxes[pattern[2]].innerText;

        if (p1 !== "" && p2 !== "" && p3 !== "") {

            if (p1 === p2 && p2 === p3) {

                showWinner(p1);
                return;
            }
        }
    }

    // Check draw
    let allFilled = [...boxes].every((box) => {
        return box.innerText !== "";
    });

    if (allFilled) {
        msg.innerText = "Game Draw!";
        msgContainer.classList.remove("hide");
        gameOver = true;
    }
}

// Show winner
function showWinner(winner) {

    msg.innerText = "Winner: " + winner;

    msgContainer.classList.remove("hide");

    gameOver = true;

    if (winner === "X") {
        xScore++;
        scoreX.innerText = xScore;
    }
    else {
        oScore++;
        scoreO.innerText = oScore;
    }
}

// Enable boxes
function enableBoxes() {

    boxes.forEach((box) => {
        box.innerText = "";
    });

    turnO = true;
    gameOver = false;

}

// Restart button
restartBtn.addEventListener("click", () => {

    enableBoxes();

    msgContainer.classList.add("hide");

});

// New Game button
newGameBtn.addEventListener("click", () => {

    enableBoxes();

    msgContainer.classList.add("hide");

    xScore = 0;
    oScore = 0;

    scoreX.innerText = 0;
    scoreO.innerText = 0;

});