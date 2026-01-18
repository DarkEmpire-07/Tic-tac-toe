let boxes = document.querySelectorAll(".box")
let winm = document.querySelector(".winnerarea")
let newbtn = document.querySelector(".newgame")
let resetbtn = document.querySelector(".Reset")
let game = document.querySelector(".game")
console.log(boxes)

let TurnX = true;


const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [3, 4, 5],
    [6, 7, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6]
]


//  start new game

let newGame = () => {
    TurnX = true
    enablebox()
    winm.classList.add("hide")
    game.classList.remove("hide")
    resetbtn.classList.remove("hide")
}

// hide game
let hidegame = () => {
    game.classList.add("hide")
    resetbtn.classList.add("hide")
}

// display click pattern

boxes.forEach((a) => {
    a.addEventListener("click", () => {
        console.log("button click")
        // a.innerHTML = "X"

        if (TurnX) {
            a.style.color = "black"
            a.innerHTML = "X"
            TurnX = false
        }
        else {
            a.innerHTML = "O"
            a.style.color = "red"
            TurnX = true
        }

        a.disabled = true
        checkWin()
        state = true

    })

})

// disablebox
let disablebox = () => {
    for (const box of boxes) {
        box.disabled = true
    }
}
// enablebox
let enablebox = () => {
    for (const box of boxes) {
        box.disabled = false
        box.innerHTML = ""
    }
}

// show message
let Show = (message) => {
    let m = `Congratulation🎉, winner  ${message}`
    winm.innerHTML = m
    winm.classList.remove("hide")
    disablebox()

    setTimeout(hidegame, 2000)

}


// check winner
let checkWin = () => {

    for (const pattern of winpatterns) {

        // console.log(boxes[pattern[0]], boxes[pattern[1]], boxes[pattern[2]])
        let a = boxes[pattern[0]]
        let b = boxes[pattern[1]]
        let c = boxes[pattern[2]]

        // p1 = boxes[pattern[0]].innerHTML
        // p2 = boxes[pattern[1]].innerHTML
        // p3 = boxes[pattern[2]].innerHTML
        let p1 = a.innerHTML
        let p2 = b.innerHTML
        let p3 = c.innerHTML
        console.log(p1, p2, p3)

        if (p1 != 0 && p2 != 0 && p3 != 0) {

            if (p1 === p2 && p2 === p3) {
                // change color win pattern
                a.style.color = "green"
                b.style.color = "green"
                c.style.color = "green"
                console.log("win")
                Show(p1)
            }

        }

    }
}

newbtn.addEventListener("click", newGame);
resetbtn.addEventListener("click", newGame);



