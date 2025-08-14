let userScore = 0 ;
let compScore = 0 ;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorepara = document.querySelector("#user-score")
const compScorepara = document.querySelector("#comp-score")





const genCompChoice = ()=> {
    const options = ["rock", "paper", "scissors"]
    const randIdx =  Math.floor (Math.random() *3 )
    return options[randIdx]

}

const drawGame = ()=> {
    msg.innerText = "Game is Draw. Try Again"
    msg.style.backgroundColor = "#081b31"

}

const showWinner =  (userWin, userChoice, CompChoice ) => {
    if(userWin){
        userScore++;
        userScorepara.innerText = (userScore)

        msg.innerText = `you win! ${userChoice}  beats ${CompChoice} )`
        msg.style.backgroundColor = "green"
    }else{
        compScore++;
        compScorepara.innerText = (compScore)
        msg.innerText = `you lose. ${CompChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red"

    }


}

const playGame = (userChoice, )=> {
    //Genrate computer choice -> modular
    const CompChoice = genCompChoice();
    console.log ("comp choice = ", CompChoice )

    if(userChoice === CompChoice){
        drawGame();  
    } else{
        let userWin = true ;
        if(userChoice === "rock"){
            //paper scissors
           userWin = CompChoice === "paper" ? false : true ;
        } else if (userChoice === "paper") {
            //rock scissors
            userWin = CompChoice === "scissors" ? false : true;
        } else{
            //rock paper
          userWin =  CompChoice === "rock" ? false : true ;
          

        }
        showWinner (userWin, userChoice, CompChoice);
    }



}

choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
})

