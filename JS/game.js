// List of possible numbers
const numbers = [3, 7, 12, 18, 25];
// Randomly pick one lucky number
const luckyNumber = numbers[Math.floor(Math.random() * numbers.length)];

let attempts = 3;

document.getElementById("guessBtn").addEventListener("click", checkGuess);

function checkGuess() {
  let userGuess = parseInt(document.getElementById("guessInput").value);
  let result = document.getElementById("result");

  if (attempts > 0) {
    if (userGuess === luckyNumber) {
      result.innerHTML = "Successful! You guessed it right!";
      disableGame();
    } else {
      attempts--;
      document.getElementById("tries").textContent = attempts;

      if (userGuess < luckyNumber) {
        result.innerHTML = "Too low! Try again.";
      } else {
        result.innerHTML = "Too high! Try again.";
      }

      if (attempts === 0) {
        result.innerHTML = "Game Over! The lucky number was " + luckyNumber + ".";
        disableGame();
      }
    }
  }
}

function disableGame() {
  document.getElementById("guessInput").disabled = true;
  document.getElementById("guessBtn").disabled = true;
}
