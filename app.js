const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const turnIndicator = document.querySelector("#turn");
const scoreDisplay = document.querySelector("#score");
const gameContainer = document.querySelector(".game");
const clickOSound = document.getElementById("clickOSound");
const clickXSound = document.getElementById("clickXSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let turnO = true;
let moveCount = 0;
let scoreO = 0;
let scoreX = 0;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
];

const resetGame = () => {
    turnO = true;
    moveCount = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
    msg.innerText = "";
    turnIndicator.innerText = "Turn: Player O";
    scoreDisplay.innerText = `Player O: ${scoreO} | Player X: ${scoreX}`;
    removeWinningLine();
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText === "") {
            if (turnO) {
                clickOSound.play().catch(() => {
                    console.log("O click sound failed, using fallback.");
                    new Audio("https://www.soundjay.com/buttons/beep-01a.mp3").play();
                }); // Play O click sound
            } else {
                clickXSound.play().catch(() => {
                    console.log("X click sound failed, using fallback.");
                    new Audio("https://www.soundjay.com/buttons/beep-01a.mp3").play();
                }); // Play X click sound
            }
            box.innerText = turnO ? "O" : "X";
            box.setAttribute("aria-label", `Tic-Tac-Toe cell marked ${box.innerText}`);
            turnO = !turnO;
            turnIndicator.innerText = `Turn: Player ${turnO ? "O" : "X"}`;
            box.disabled = true;
            moveCount++;
            checkWinner();
        }
    });
});

const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
        box.setAttribute("aria-label", "Tic-Tac-Toe cell");
    });
};

const showWinner = (winner, pattern) => {
    msg.innerText = `Congratulations, ${winner} wins!`;
    msgContainer.classList.remove("hide");
    if (winner === "O") scoreO++;
    else scoreX++;
    scoreDisplay.innerText = `Player O: ${scoreO} | Player X: ${scoreX}`;
    disableBoxes();
    winSound.play().catch(() => {
        console.log("Win sound failed, using fallback.");
        new Audio("https://www.soundjay.com/human/success-01.mp3").play();
    }); // Play playful win sound
    drawWinningLine(pattern);
};

const showDraw = () => {
    msg.innerText = "It's a draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
    drawSound.play().catch(() => {
        console.log("Draw sound failed, using fallback.");
        new Audio("https://www.soundjay.com/buttons/beep-02.mp3").play();
    }); // Play draw sound
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val, pattern);
                return;
            }
        }
    }
    if (moveCount === 9) {
        showDraw();
    }
};

const drawWinningLine = (pattern) => {
    removeWinningLine();
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("winning-line");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

    const boxSize = 19.5; // vmin, adjusted for gap
    const gap = 0.5; // vmin
    const startIdx = pattern[0];
    const endIdx = pattern[2];

    const getPosition = (idx) => {
        const row = Math.floor(idx / 3);
        const col = idx % 3;
        return { x: col * (boxSize + gap) + boxSize / 2, y: row * (boxSize + gap) + boxSize / 2 };
    };

    const start = getPosition(startIdx);
    const end = getPosition(endIdx);

    line.setAttribute("x1", `${start.x}vmin`);
    line.setAttribute("y1", `${start.y}vmin`);
    line.setAttribute("x2", `${end.x}vmin`);
    line.setAttribute("y2", `${end.y}vmin`);

    svg.appendChild(line);
    gameContainer.appendChild(svg);
};

const removeWinningLine = () => {
    const existingLine = gameContainer.querySelector(".winning-line");
    if (existingLine) existingLine.remove();
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);