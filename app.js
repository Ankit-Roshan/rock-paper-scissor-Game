// alert("connected")
let myScore = 0;
let compScore = 0;
let options = ["rock", "paper", "scissor"]
let choices = document.querySelectorAll(".choice");

let scr1 = document.querySelector("#you")
let scr2 = document.querySelector("#comp")

let msg = document.querySelector(".info")
let rst = document.querySelector(".reset")
let drw = document.querySelector(".draw");

drw.style.display = "none"; // Hide otherwise

choices.forEach((c) => {
    c.addEventListener("click", (e) => {
        let userChoice = e.currentTarget.querySelector("img").id
        console.log("You Choose:", userChoice);

        let num = Math.floor(Math.random() * 3)
        let compChoice = options[num]
        console.log("Computer Choose:", compChoice);

        msg.innerText = `Computer choose ${compChoice.toUpperCase()}`
        msg.style.backgroundColor= "rgb(121, 218, 209)"
        setTimeout(()=>{
            msg.style.backgroundColor = "white"
        },500)


        if (userChoice === compChoice) {
            console.log("Draw")
            // drw.innerText = "Both Choosed the same"
            drw.innerText = "Both chose the same";
            drw.style.display = "block"; 
        } else if (
            (userChoice === "rock" && compChoice === "scissor") ||
            (userChoice === "paper" && compChoice === "rock") ||
            (userChoice === "scissor" && compChoice === "paper")
        ) {
            // console.log("userWin");
            drw.innerText = ""
            myScore++
            scr1.innerText = myScore
            drw.style.display = "none"; 

        } else {
            // console.log("computer Win");
            drw.innerText = ""
            compScore++
            scr2.innerText = compScore
            drw.style.display = "none"; 

        }
    })
})

rst.addEventListener("click", () => {

    myScore = 0;
    compScore = 0;
    scr1.innerText = ""
    scr2.innerText = ""
    drw.style.display = "none"; // Hide otherwise
    drw.innerText = ""
})
let darkBtn = document.querySelector(".kala")

darkBtn.addEventListener("click", ()=>{
    document.documentElement.classList.toggle("dark")
    if(document.documentElement.classList.contains("dark")){
        darkBtn.innerText = "Light"
    }else{
        darkBtn.innerText = "Dark"
    }
})