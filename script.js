const again = document.querySelector('#again');
const check = document.querySelector('#check');
const guess = document.querySelector('#guess');
const secret = document.querySelector('#secret');
const body = document.querySelector('body');
const mas = document.querySelector('#mas');
const score = document.querySelector('#score');
const Hscore = document.querySelector('#Hscore');
let secretnumber = Math.trunc(Math.random() * 20 ) +1
let scores = 20
let Hscores = 0
let checks = true
function displayMessage(){

    guesss = Number(guess.value);
console.log(guesss);
if(checks){
if(guesss === secretnumber){
    body.classList.add('bg-green-900');
mas.textContent = '🎉🎉🎉 Correct Number...';
secret.textContent = secretnumber;
Hscore.textContent= scores;
checks = false;
if(scores > Hscores){
    Hscores = scores;
    Hscore.textContent = Hscores;}
} else if(!guesss){
    mas.textContent = '⛔ No Number...';
}
else if(scores === 0){
    mas.textContent = '💥 You lost the game...';
    // body.classList.remove('bg-black');
    body.classList.add('bg-red-900');
}
else if(guesss !== secretnumber){
    mas.textContent = guesss > secretnumber ? '📈 Too High...' : '📉 Too Low...';
    scores--
    score.textContent = scores;
}
}


}
check.addEventListener('click', function () {
displayMessage();

})
again.addEventListener('click', function () {     
   secretnumber = Math.trunc(Math.random() * 20 ) +1
   secret.textContent = secretnumber;
   scores = 20
   score.textContent = scores;
   mas.textContent = 'Start guessing...';
    secret.textContent = '?';
   guess.value = '';
   body.classList.remove('bg-green-900');
   checks = true;
})

document.addEventListener('keydown', function (e) {
    if(e.key === 'Enter'){
        displayMessage()
    }
})