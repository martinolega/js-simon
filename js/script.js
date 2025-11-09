//Create an array that contains 5 different numbers between max and min
const max = 10;
const min = 1;

function generateRandomNumber() {
    let multiplier = max + 1 - min;
    let result;

    result = Math.floor(Math.random() * multiplier) + min;

    return result;
}

function createArrayFiveNumbers() {
    const result = [];

    for (; result.length < 5;) {
        let temp = generateRandomNumber();
        let newNumber = true;

        for (i = 0; i < result.length; i++) {
            if (temp === result[i]) {
                newNumber = false;
            }
        }

        if (newNumber === true) {
            result.push(temp);
        }
    }

    return result;
}

const arrayNumbers = createArrayFiveNumbers();

const number_1 = document.getElementById("number-1");
const number_2 = document.getElementById("number-2");
const number_3 = document.getElementById("number-3");
const number_4 = document.getElementById("number-4");
const number_5 = document.getElementById("number-5");
const number1to5 = document.querySelectorAll('#answer input[type="number"]');
const timer = document.getElementById("timer");
const instructions = document.getElementById("instructions");
const form = document.getElementById("form");
const numbers = document.getElementById("numbers");
const answer = document.getElementById("answer");
const button = document.getElementById("button");
const result = document.getElementById("result");

//console.log(number_1, number_2, number_3, number_4, number_5);
//console.log(timer, instructions, numbers);
//console.log(answer, button, result);
//console.log(number1to5);
//console.log(form);

//Write numbers in their spots
let numberMessage = "";
for (i = 0; i < arrayNumbers.length; i++) {
    numberMessage = numberMessage +
        `
    <p>${arrayNumbers[i]}</p>`;
}

numbers.innerHTML = numberMessage;


//Countdown
let count = 29;

const intervalId = setInterval(function () {
    timer.innerHTML = `${count}`;
    if (count === 0) {
        clearInterval(intervalId);

        numbers.innerHTML = "";
        instructions.innerHTML = "Inserisci tutti i numeri che ricordi (l'ordine non &egrave; imporante)";
        form.innerHTML =
            `<div id="answer" class="d-flex justify-content-center gap-2 mb-3">
                <input id="number-1" type="number">
                <input id="number-2" type="number">
                <input id="number-3" type="number">
                <input id="number-4" type="number">
                <input id="number-5" type="number">
            </div>
            <button id="button" class="btn btn-primary">
                Conferma
            </button>`
    }
    count--;
}, 300);

