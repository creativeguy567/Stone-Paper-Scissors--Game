let userScore=0;
let compScore=0;

const choices= document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genCompChoice = () => {
    const option = ["rock","paper","scissors"];
   const random= Math.floor(Math.random() *3);
   return option[random];

};

const showWinner =(userWin , userChoice, Compchoice) => {
    if(userWin){
    userScore++;
    userScorePara.innerText=userScore;
        msg.innerText = `You Win. Your ${userChoice} beats Computer ${Compchoice}` ; 
        msg.style.background ="green";
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText = `You Lose. Computer ${Compchoice} beats your ${userChoice} `; 
        msg.style.background ="red";
    }
    
}

const draw = () => {
    msg.innerText = "The Match was Draw" ; 
    msg.style.background ="rgb(12, 195, 236)";
    
};

const playGame =(userChoice) =>{
console.log("user choice =" , userChoice)
const Compchoice =genCompChoice();
console.log("Comptuer choice =" , Compchoice)

if(userChoice===Compchoice){
    draw();
}else{
    let userWin=true;
    if(userChoice==="rock"){
        userWin= Compchoice==="paper" ? false : true; }
        else if (userChoice==="paper"){
            userWin= Compchoice==="scissors"? false : true;
        }else if(userChoice==="scissors"){
           userWin =  Compchoice==="rock"? false:true ;
        }

        showWinner(userWin , userChoice, Compchoice);
}
};

choices.forEach((choice) =>{
    const userChoice=choice.getAttribute("id");
    choice.addEventListener("click",() =>{
        playGame(userChoice)
    });
    
});
