/*
Create callbacks.js:

Write two short arrow functions: applyDiscount(price), which takes off 5, and double(price).
Write showPrices(prices, action). It uses for...of to print the result of action for each price.
Call showPrices with [20, 50] three times: with applyDiscount, with double, and with an arrow function written directly in the call that adds 1.

It should print: 15, 45, 40, 100, 21, 51 (one per line)
*/

const applyDiscount = price => { 
    return price - 5

};
const double = price => price * 2;

const showPrices = (prices, action) => {
    for (const price of prices) {
        console.log(action(price));
    }
}

showPrices([20, 50], applyDiscount);
showPrices([20, 50], double);
showPrices([20, 50], (price) => price + 1);


const findFirstLow = (stocks) => {
    for (const stock of stocks) {
        console.log('checking', stock);
        if (stock < 20) {
            return stock;
        }
    }
};

console.log(findFirstLow([30, 12, 5]));

const sayHello = () => 'Hello';

const run = (action) => {
    console.log(action());
};

run(sayHello);



const addBonus = (score) => score + 10;

const showScores = (scores, action) => {
    for (const score of scores) {
        console.log(action(score));
    }
};

showScores([5, 20], addBonus);