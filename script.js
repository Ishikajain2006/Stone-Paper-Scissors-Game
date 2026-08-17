let userScore = 0 ;
let compScore = 0 ;
const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const uScore = document.getElementById("user-score");
const cScore = document.getElementById("comp-score");
const playGame = (userChoice)=>{
   console.log("userChoice = " , userChoice) ;
   // generate compChoice -> modular
   let compChoice = compgenerator() ;
   console.log("compChoice = " , compChoice) ;

   if(compChoice === userChoice)  {
      msg.innerText = "Game draw";
   }
   else{
     if(userChoice === 'rock'){
        if(compChoice === 'paper'){
           msg.innerText = "you lost!!";
           compScore++ ;
           cScore.innerText = compScore ;
        } 
        else{
         msg.innerText = "You won!!";
         userScore++ ;
         uScore.innerText = userScore ;
        }
     }
     else if(userChoice === 'paper'){
        if(compChoice === 'scissors'){
           msg.innerText = "you lost!!";
           compScore++ ;
           cScore.innerText = compScore ;
        } 
        else{
         msg.innerText = "You won!!";
         userScore++ ;
         uScore.innerText = userScore ;
        }
     }
     else{
        if(compChoice === 'rock'){
           msg.innerText = "you lost!!";
           compScore++ ;
           cScore.innerText = compScore ;
        } 
        else{
         msg.innerText = "You won!!";
         userScore++ ;
         uScore.innerText = userScore ;
        }
     }
   }
}   

function compgenerator(){
  let arr = ["rock","paper","scissors"];
  let Index = Math.floor(Math.random()*3) ;
//   console.log(Index);
   return arr[Index];
};


choices.forEach((choice)=>{
    console.log(choice);
   choice.addEventListener("click" , ()=>{
   const userChoice = choice.getAttribute("id");
//    console.log(`${userChoice} was clicked`);
   playGame(userChoice);
   });
});

