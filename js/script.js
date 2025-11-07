//Create an array that contains 5 different numbers between max and min
const max = 1000;
const min = 1;

function generateRandomNumber()
{
    let multiplier = max + 1 - min;
    let result;

    result = Math.floor(Math.random() * multiplier) + min;

    return result;
}

function createArrayFiveNumbers()
{
    const result = [];
    
    for(; result.length < 5;)
    {
        let temp = generateRandomNumber();
        let newNumber = true;

        for(i = 0; i < result.length; i++)
        {
            if(temp === result[i])
            {
                newNumber = false;
            }
        }

        if(newNumber === true)
        {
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
const timer = document.getElementById("timer");
const instructions = document.getElementById("instructions");
//Inserisci tutti i numeri che ricordi (l'ordine non &egrave; imporante)
const numbers = document.getElementById("numbers");
const answer = document.getElementById("answer");
const button = document.getElementById("button");
const result = document.getElementById("result");

//console.log(number_1, number_2, number_3, number_4, number_5);
//console.log(timer, instructions, numbers);
//console.log(answer, button, result);

//Write numbers in their spots
let numberMessage = "";
for(i = 0; i < arrayNumbers.length; i++)
{
    numberMessage = numberMessage + 
    `
    <p>${arrayNumbers[i]}</p>`;
}

numbers.innerHTML = numberMessage;

