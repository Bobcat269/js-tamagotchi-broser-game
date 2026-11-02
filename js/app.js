/*-------------------------------- Constants --------------------------------*/
const game = {
    pet: {name: "", boredom: 5, hunger: 5, sleepiness: 5}

}


/*---------------------------- Variables (state) ----------------------------*/



/*------------------------ Cached Element References ------------------------*/
let playElement = document.getElementById("play");
let feedElement = document.getElementById("feed");
let sleepElement = document.getElementById("sleep");

let boredomElement = document.getElementById("boredom-stat");
let hungerElement = document.getElementById("hunger-stat");
let sleepinessElement = document.getElementById("sleepiness-stat");

/*-------------------------------- Functions --------------------------------*/

//Updates Display
function pushDisplay() {
boredomElement.textContent = game.pet.boredom
hungerElement.textContent = game.pet.hunger
sleepinessElement.textContent = game.pet.sleepiness
}

function feed() {
game.pet.hunger++
pushDisplay();
}

function play() {
game.pet.boredom++
pushDisplay();
}

function lullaby() {
game.pet.sleepiness++
pushDisplay();
}

function begin() {
    pushDisplay();
}

/*----------------------------- Event Listeners -----------------------------*/

begin();

playElement.addEventListener(`click`, () => {
    console.log("ping boredom event");
    play();
    pushDisplay();
    
});

feedElement.addEventListener(`click`, () => {
    console.log("ping hunger event");
    feed();
    pushDisplay();
    
});

sleepElement.addEventListener(`click`, () => {
    console.log("ping sleep event");
    lullaby();
    pushDisplay();
    
});