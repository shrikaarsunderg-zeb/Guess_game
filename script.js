const renadomNumberGenerator = () => {
    return Math.floor(Math.random() * 100);
};

// Generate the target once, not on every guess
const randomNumber = renadomNumberGenerator();
let attempts = 0;

document.querySelector('form').onsubmit = (e) => {
    e.preventDefault();

    const guessValue = document.getElementById('guess').value;
    if (!guessValue) {
        return;
    }

    const guess = Number(guessValue);
    const result = document.getElementById('result');
    attempts++;

    if (guess > randomNumber) {
        result.innerHTML = `Too high! Try again! (Attempts: ${attempts})`;
    } else if (guess < randomNumber) {
        result.innerHTML = `Too low! Try again! (Attempts: ${attempts})`;
    } else {
        result.innerHTML = `Congratulations! You guessed ${randomNumber} in ${attempts} attempt(s)!`;
    }
};