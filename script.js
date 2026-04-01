const question = document.getElementById("question");
const userInput = document.getElementById("userInput");
const displayGusTimes = document.getElementById("displayGusTimes");
const guessBtn = document.getElementById("guessBtn");

let randomNum = 0;
let gusTimes = 0;

function randomGenNum() {
  randomNum = Math.floor(Math.random() * 11);
  console.log(randomNum);
  return randomNum;
}

randomGenNum();

function checkNum(num) {
  
  if (num > 10) {
    alert("Please only enter the number within 1 to 10 only.");
    userInput.value = "";
    return;
  }

  if (num > randomNum) {
    gusTimes++;
    displayGusTimes.textContent = `Too big! `;
    userInput.value = "";
  } else if (num < randomNum) {
    gusTimes++;
    displayGusTimes.textContent = `Too small!`;
    userInput.value = "";
  } else {
    gusTimes++;
    displayGusTimes.textContent = `Congrate! You guess the right Number it is ${randomNum}. You guessed x${gusTimes} `;
    userInput.value = "";
  }

  userInput.value = "";
}

guessBtn.addEventListener("click", () => {
  let userNum = +userInput.value;

  if (isNaN(userNum)) return;

  checkNum(userNum);

})


