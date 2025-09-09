// Setting Game Name
let gameName = "Guess The Word Game";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer")
    .innerHTML = `${gameName} © ${new Date().getFullYear()} A Game Created By Abdalla`;

// Setting Game Options
let numOfTries = 5;
let numOfLetters = 6;
let currentTry = 1;
let numOfHints = 2;

// Manage Words 6 letters
let wordToGuess = ""
const words = ["create", "update", "Delete", "master", "branch", "mainly", "elzero", "school"]
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
console.log(wordToGuess)

let messageArea=document.querySelector(".message")



function genrateInput() {
    const inputContainer = document.querySelector(".inputs");
    // Create Tries
    for (let i = 1; i <= numOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i} :</span>`;
        if (i !== 1) {
            tryDiv.classList.add("disabled-inputs");
        }
        // Create Inputs
        for (let j = 1; j <= numOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter${j}`;
            input.setAttribute("maxlength", "1")
            tryDiv.appendChild(input)
        }
        inputContainer.appendChild(tryDiv);
    }
    // Set Focus
    inputContainer.children[0].children[1].focus()
    // disable inputs
    const disabledInputs = document.querySelectorAll(".disabled-inputs input");
    disabledInputs.forEach((input) => (input.disabled = true))
    // navigation
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input,index) => {
        // Convert Input to upperCase
        input.addEventListener("input", function() {
            this.value = this.value.toUpperCase();
            // console.log(index)
            const nextInput=inputs[index+1]
            if (nextInput) {
                nextInput.focus();
            }
        });
        input.addEventListener("keydown", function (event) {
            // console.log(event.key)      
            const currentIndex = Array.from(inputs).indexOf(this) //Or event.target
            console.log(currentIndex)
            if (event.key === "ArrowRight") {
                const nextInput = currentIndex + 1
                if (nextInput < inputs.length) {
                    inputs[nextInput].focus()
                }
            }
            if (event.key === "ArrowLeft") {
                const prevInput = currentIndex - 1;
                if (prevInput >= 0) {
                inputs[prevInput].focus();
                }
            }
        })
    })
}

const checkBtn = document.querySelector(".check");
checkBtn.addEventListener("click", handleGuess)

function handleGuess() {
    let successGuess = true
    for (let i = 1; i <= numOfLetters; i++) {
        const inputField = document.querySelector(`#guess-${currentTry}-letter${i}`);
        const letter = inputField.value.toLowerCase();
        const actualLetter = wordToGuess[i - 1];
        // Game Logic
        if (letter === actualLetter) {
            inputField.classList.add("yes-in-place");
        } else if (wordToGuess.includes(letter) && letter !== "") {
            inputField.classList.add("not-in-place");
            successGuess = false;
        } else {
            inputField.classList.add("wrong");
            successGuess = false;
        }
    }
    // Check if User Win or lose
    if (successGuess) {
        messageArea.innerHTML = `You have won, the word is <span>${wordToGuess}</span>`
        
        if (numOfHints ===2) {
            messageArea.innerHTML = `Congrats You Didn't You any Hints, the word is <span>${wordToGuess}</span>`
        }

        let allTries = document.querySelectorAll(".inputs > div");
        // add disabled on all divs
        allTries.forEach((tryDiv) => {
            tryDiv.classList.add("disabled-inputs");
        })
        // disable check btn
        resetBtn.disabled = false;
        checkBtn.disabled = true;
        hintBtn.disabled = true;
    } else {
        console.log(currentTry)
        try {
            document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
            const currentTryInputs = document.querySelectorAll(`.try-${ currentTry } input`)
            currentTryInputs.forEach((input) => {input.disabled=true})
            currentTry++;
            // Set Focus
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled-inputs")
            const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`)
            nextTryInputs.forEach((input) => { input.disabled = false }) 
            nextTryInputs[0].focus();
        } catch (err) {
            messageArea.innerHTML = `You have lost, the word is <span>${wordToGuess}</span>`
            resetBtn.disabled = false;
            checkBtn.disabled = true;  
            hintBtn.disabled = true;
        }
    }

}
// manage Hints
document.querySelector(".hint span").innerHTML = numOfHints;
const hintBtn = document.querySelector(".hint");
hintBtn.addEventListener("click", manageHints);

function manageHints() {
    if (numOfHints > 0) {
        numOfHints--;
        document.querySelector(".hint span").innerHTML = numOfHints;
    }
    if (numOfHints === 0) {
        hintBtn.disabled = true;
    }
    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");
    if (emptyEnabledInputs.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        const randomInput = emptyEnabledInputs[randomIndex];
        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
        if (indexToFill !== -1) {
        randomInput.value = wordToGuess[indexToFill].toUpperCase();
        }
    }
}

function handleBks(event) {
    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        if (currentIndex > 0) {
            const currInput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];
            currInput.value = "";
            prevInput.value = "";
            prevInput.focus();
        }
    }
}
document.addEventListener("keydown", handleBks)

let resetBtn = document.querySelector(".reset");
resetBtn.addEventListener("click", resetGame);
resetBtn.disabled = true;

function resetGame() {
    location.reload();
}


window.onload = () => {
    genrateInput();
};
