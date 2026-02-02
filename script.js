let gameContainer = document.getElementById("game");
const startButton = document.querySelector("button");
const container = document.getElementById("container");
const guessField = document.getElementById("guesses");
const missedMatchField = document.getElementById("missed-match");
const bestScoreField = document.getElementById("best-score");
const bestMMSField = document.getElementById("best-missed-match-score");
const cardsHeader = document.getElementById("cards-header");

let availableColors = ["white", "black", "red", "blue",
  "green", "yellow", "orange", "purple", "cyan", "brown",
  "greenyellow", "lime", "aquamarine", "darkblue",
  "lightblue", "pink", "royalblue", "indigo", "gray",
  "beige"];

let colorCount = 5;

let COLORS = [];

let guessCount = 0;

let bestScoreCount = localStorage.getItem(`bestScore_${colorCount}`) || "";

let MMSCount = 0;

let bestMMSCount = localStorage.getItem(`bestMMS_${colorCount}`) || "";

let clickedCardColors = [];

const clickedCardLimit = 2;

let clickOrder = 0;

let cardsRevealed = []

let shouldMatchNow = false;

let shouldMatchNext = false;

let divsWithColors = {};

let hideMMSField = localStorage.getItem("hideMMS") || true;

// here is a helper function to shuffle an array
// it returns the same array with values shuffled
// it is based on an algorithm called Fisher Yates if you want ot research more
function shuffle(array) {
  let counter = array.length;

  // While there are elements in the array
  while (counter > 0) {
    // Pick a random index
    let index = Math.floor(Math.random() * counter);

    // Decrease counter by 1
    counter--;

    // And swap the last element with it
    let temp = array[counter];
    array[counter] = array[index];
    array[index] = temp;
  }

  return array;
}

// this function loops over the array of colors
// it creates a new div and gives it a class with the value of the color
// it also adds an event listener for a click for each card
function createDivsForColors() {
  // update colorCount with the value set on the input
  let input = document.querySelector("input");
  if (input.value == 0) input.value = 4;
  if (input.value > 40) input.value = 40;
  colorCount = input.value / 2;

  // randomly populate COLORS array according to the 
  // value of colorCount
  let temp = shuffle(availableColors);
  
  for (let i = 1; i <= colorCount; i++) {
    COLORS.push(temp[i - 1]);
    COLORS.push(temp[i - 1]);
  }

  let shuffledColors = shuffle(COLORS);

  for (let color of shuffledColors) {

    // create a new div
    const newDiv = document.createElement("div");

    // give it a class attribute for the value we are looping over
    newDiv.classList.add(color);

    // if color doesn't exist in the obj, add a
    // '1' id to the div, otherwise, '2'
    if (divsWithColors[color] === undefined) {
      newDiv.id = "1";
      divsWithColors[color] = true;
    } else {
      newDiv.id = "2";
    }

    // call a function handleCardClick when a div is clicked on
    newDiv.addEventListener("click", handleCardClick);

    // append the div to the element with an id of game
    gameContainer.append(newDiv);
  }
  removeStartButton();
  showGuessCount();
  showBestScore();
  showMMSCount();
  showBestMMS();
}

function showBestMMS() {
  bestMMSCount = localStorage.getItem(`bestMMS_${colorCount}`) || "";
  bestMMSField.innerText = "Best missed match score with this number of cards: " + bestMMSCount;
}

function showBestScore() {
  bestScoreCount = localStorage.getItem(`bestScore_${colorCount}`) || "";
  bestScoreField.innerText = "Lowest score with this number of cards: " + bestScoreCount;
}

function showGuessCount() {
  guessField.innerText = "Guesses: " + guessCount;
}

function showMMSCount() {
  // Implement a visivility button for this field,
  // to avoid hinting to the player when a card already
  // reavealed was not matched

  // Add a visibility icon
  const icon = document.createElement("i");
  icon.classList.add("fa-solid");

  if (hideMMSField) {
    missedMatchField.innerHTML = 
    `Missed matches: <span id="MMSNumber" class="hide">${MMSCount}</span>`;
    icon.classList.add("fa-eye");
    icon.setAttribute("title", "Turn on visibility");
  } else {
    missedMatchField.innerHTML = 
    `Missed matches: <span id="MMSNumber" class="">${MMSCount}</span>`;
    icon.classList.add("fa-eye-slash");
    icon.setAttribute("title", "Turn on visibility");
  }

    icon.addEventListener("click", handleIconClick);
    missedMatchField.append(icon);
}

function handleIconClick(event) {
  const icon = event.target;
  let MMSNumber = document.getElementById("MMSNumber");

  if (MMSNumber.classList[0] === "hide") {
    hideMMSField = false;
    localStorage.setItem("hideMMS", hideMMSField);
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
    MMSNumber.classList.remove("hide");
    icon.setAttribute("title", "Turn off visibility");
  } else {
    hideMMSField = true;
    localStorage.setItem("hideMMS", hideMMSField);
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
    MMSNumber.classList.add("hide");
    icon.setAttribute("title", "Turn on visibility");
  }
}

function removeStartButton() {
  startButton.remove();
  addRestartButton();
}

function addRestartButton() {
  let restartButton = document.createElement("button");

  restartButton.innerText = "Restart";

  restartButton.addEventListener("click", restartGame);

  cardsHeader.append(restartButton);
}

function restartGame() {
  cardsRevealed = [];

  shouldMatchNext = false;

  shouldMatchNow = false;

  divsWithColors = {};

  gameContainer.remove();

  let restartButton = document.querySelector("button");

  restartButton.remove();

  clickedCardColors = [];

  COLORS = [];

  guessCount = 0;

  MMSCount = 0;

  shuffledColors = shuffle(COLORS);

  gameContainer = document.createElement("div");

  gameContainer.id = "game";

  container.append(gameContainer);

  createDivsForColors();
}

function handleCardClick(event) {
  let card = event.target;

  // change the color of the card based on the class name of the div
  // only if clickedCardColors length is under the clickedCardLimit
  if (clickedCardColors.length < clickedCardLimit) {

    // only if it's a different card
    if (card.classList[1] === undefined) {

      clickOrder++;

      // add the color name to the array
      let color = card.className;
      clickedCardColors.push(color);
      
      // reveal the card color
      card.style.backgroundColor = color;

      // give it a class attribute to mark it's flipped
      card.classList.add('flipped');

      //increment guess count
      guessCount++;
      showGuessCount();

      let cardRevealed = card.id + color;
      let cardPair;
      if (cardRevealed[0] == 1) cardPair = 2 + color;
      if (cardRevealed[0] == 2) cardPair = 1 + color;;

      // Logic to check for missed matches

      // First click
      if (clickOrder === 1) {
        
        // The possibilities are: 
        // c this card was never revealed but its pair was, which means that the player should make a match on the next move;
        // d this card and its pair were revealed before, which means that the player should make a match on the next move;
        if (cardsRevealed.includes(cardPair)) {
          shouldMatchNow = true;
        }
        // a this card and its pair were never revealed, which means that we should only keep track of it;
        // b this card was revealed before but not its pair, which means that we should only keep track of it;
        // This will be implemented at the end of the
        // logic for missed matches

      // Second click
      } else {

        // The possibilities are: 
        // d this card and its pair were revealed before, which means that the MMSCount should increase and be updated
        // only if there's not a match now;
        if (cardsRevealed.includes(cardRevealed) && cardsRevealed.includes(cardPair)) {
          shouldMatchNow = true;
        
        // b this card was never revealed but its pair was, which means that the player should make a match on the next move
        // only if there is no match now;
        } else if (cardsRevealed.includes(cardPair)) {
          shouldMatchNext = true;

        // a this card and its pair were never revealed, which means that we should only keep track of it;
        // c this card was revealed before but not its pair, which means that we should only keep track of it;
        // This will be implemented at the end of the
        // logic for missed matches
        }
      }

      // Add the cardRevealed to the cardsRevelaed
      // array if it wasn't added before
      if (!cardsRevealed.includes(cardRevealed)) {
            cardsRevealed.push(cardRevealed);
      }

      // check for matching
      if (clickedCardColors.length === 2) {
        let flippedCards = document.getElementsByClassName('flipped');
        checkForMatch(flippedCards);

        let matches = document.getElementsByClassName("matched");
        
        // check if the game was finished
        if (matches.length === COLORS.length) {
          throwConfetti();

          // if bestScoreCount is "None", make bestScore
          //  to be current guessCount
          if (bestScoreCount === "") {
            localStorage.setItem(`bestScore_${colorCount}`, guessCount);
          } else {

            // check if the current guessCount is lower
            // than the bestScore and, if it is, updates the
            // bestScore
            if (guessCount < bestScoreCount) {
              localStorage.setItem(`bestScore_${colorCount}`, guessCount);
            }
          }

          // if bestMMSCount is "None", make bestMMSCount
          //  to be current MMSCount
          if (bestMMSCount === "") {
            localStorage.setItem(`bestMMS_${colorCount}`, MMSCount);
          } else {

            // check if the current MMSCount is lower
            // than the bestMMSCount and, if it is, updates the
            // bestMMSCount
            if (MMSCount < bestMMSCount) {
              localStorage.setItem(`bestMMS_${colorCount}`, MMSCount);
            }
          }

          // update guessCount, bestScore and COLORS
          // array
          guessCount = 0;
          showBestScore();
          showBestMMS();
          COLORS = [];
        }
      }
    };
  }
}

function throwConfetti() {
  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.85 }
  });
}

function checkForMatch(flippedCards) {
  clickedCardColors[0] === clickedCardColors[1] ?
   matchFound(flippedCards) : matchNotFound(flippedCards);
  clickOrder = 0;
  if (shouldMatchNext) shouldMatchNow = true;
}

function matchFound(flippedCards) {
  [...flippedCards].forEach(card => {
    card.classList.replace('flipped', 'matched');
  });
  shouldMatchNow = false;
  if (shouldMatchNext) shouldMatchNext = false;
  clickedCardColors = [];
}

function matchNotFound(flippedCards) {
  setTimeout(() => {
    [...flippedCards].forEach(card => {
      card.classList.remove('flipped');
      card.style.backgroundColor = "";
      clickedCardColors = [];
    });
  }, 1000);
  if (shouldMatchNow) {
    MMSCount++;
    showMMSCount();
  }
}

// when the DOM loads
startButton.addEventListener("click", 
  createDivsForColors);