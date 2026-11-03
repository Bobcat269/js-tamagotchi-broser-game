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
game.pet.hunger-=1
game.pet.sleepiness-=1
game.pet.boredom-=1
boredomElement.textContent = game.pet.boredom
hungerElement.textContent = game.pet.hunger
sleepinessElement.textContent = game.pet.sleepiness
if (game.pet.sleepiness==0) {
        alert("Your pet has died of exhaustion!")
    } else if (game.pet.boredom==0) {
        alert("Your pet has died of boredom!")
    } else if (game.pet.hunger==0) {
        alert("Your pet has starved to death!")
    } else {
        console.log("Do nothing");
        
    }
}

function feed() {
game.pet.hunger+=4
pushDisplay();
}

function play() {
game.pet.boredom+=4
pushDisplay();
}

function lullaby() {
game.pet.sleepiness+=4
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
    // pushDisplay();
    
    
});

feedElement.addEventListener(`click`, () => {
    console.log("ping hunger event");
    feed();
    // pushDisplay();
    
});

sleepElement.addEventListener(`click`, () => {
    console.log("ping sleep event");
    lullaby();
    // pushDisplay();
    
});