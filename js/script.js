//Create an array that contains 5 different numbers between max and min
const max = 1000;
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
const arrayAnswers = [];
let arrayCorrect = [];

const timer = document.getElementById("timer");
const instructions = document.getElementById("instructions");
const form = document.getElementById("form");
const numbers = document.getElementById("numbers");
const result = document.getElementById("result");

//console.log(result);

//Write numbers in their spots
let numberMessage = "";
for (i = 0; i < arrayNumbers.length; i++) {
    numberMessage = numberMessage +
        `
    <p>${arrayNumbers[i]}</p>`;
}

numbers.innerHTML = numberMessage;


//Countdown
let number_1, number_2, number_3, number_4, number_5, number1to5, button, answer;

let count = 29;

const intervalId = setInterval(function () {
    timer.innerHTML = `${count}`;
    if (count === 0)
    {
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
        number_1 = document.getElementById("number-1");
        number_2 = document.getElementById("number-2");
        number_3 = document.getElementById("number-3");
        number_4 = document.getElementById("number-4");
        number_5 = document.getElementById("number-5");
        number1to5 = document.querySelectorAll('#answer input[type="number"]');
        button = document.getElementById("button");
        answer = document.getElementById("answer");
        button.addEventListener("click", showResults);

        console.log()
    }
    count--;
}, 1000);

let alreadySent = false;

function showResults ()
{
    event.preventDefault();
    if(alreadySent === false)
    {
        for(let i = 0; i < 5; i++)
        {
            let tempNum = parseInt(number1to5[i].value);
            let repeated = false;

            for(let j = 0; j < arrayAnswers.length; j++)
            {
                if(tempNum === arrayAnswers[j])
                {
                    repeated = true;
                    j = arrayAnswers.length;
                }
            }

            if(repeated === false)
            {
                arrayAnswers.push(tempNum);
            }
        }
        alreadySent = true;
    }

    button.disabled = true;
    for(let i = 0; i < number1to5.length; i++)
    {
        number1to5[i].disabled = true;
    }

    arrayCorrect = howManyRepetitions(arrayNumbers, arrayAnswers);

    //console.log(arrayNumbers);
    //console.log(arrayAnswers);
    //console.log(arrayCorrect);

    let resultString = "";

    if(arrayCorrect.length === 0)
    {
        resultString = "Non hai ricordato correttamente nessun numero! :(";
    }
    else
    {
        resultString = resultString + `Hai ricordato correttamente ${arrayCorrect.length} numeri! (`;
        for(let i = 0; i < arrayCorrect.length - 1; i++)
        {
            resultString = resultString + arrayCorrect[i] + ",";
        }
        resultString = resultString + arrayCorrect[arrayCorrect.length - 1] + ")";
    }

    result.innerHTML = resultString;
}

function howManyRepetitions(array1, array2)
{
    const arrayResult = [];

    for(i = 0; i < array1.length; i++)
    {
        if(isPresent(array2, array1[i]) === true)
        {
            arrayResult.push(array1[i]);
        }
    }

    return arrayResult;
}

function isPresent(array, element)
{
    let result = false;

    for(let i = 0; i < array.length; i++)
    {
        if(element === array[i])
        {
            result = true;
            i = array.length;
        }
    }

    return result;
}