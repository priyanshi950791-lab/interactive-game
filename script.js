let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess === secretNumber) {
        document.getElementById("message").textContent =
            "🎉 Correct! You guessed the number.";
    } else if (guess > secretNumber) {
        document.getElementById("message").textContent =
            "Too High! Try Again.";
    } else {
        document.getElementById("message").textContent =
            "Too Low! Try Again.";
    }
}

document.getElementById("checkBtn").addEventListener("click", checkGuess);
