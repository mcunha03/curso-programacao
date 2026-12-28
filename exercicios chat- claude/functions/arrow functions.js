/*
Exercise

Create arrow-functions.js in the folder exercicios chat- claude.

Write calculateStock(stock, sold) as a short arrow function.
Write getStatus(stock) as an arrow function with { } and no else: LOW below 20, otherwise OK.
Print calculateStock(30, 12).
Use for...of with [30, 12, 20, 5] to print each stock and its status.
*/


const calculateStock = (stock, sold) => stock - sold;

const getStatus = stock => {
    
    if (stock < 20){
        return 'LOW'
    } return 'OK'
}

console.log(calculateStock(30, 12));

for (const stock of [30, 12, 20, 5]) {
    console.log(stock, getStatus(stock));
}

const double = (n) => {
   return n * 2;
};

const triple = (n) => n * 3;

console.log(double(5));
console.log(triple(5));


const applyDiscount = price =>  price - 5;

for (const price of [20, 50]) {
    console.log(applyDiscount(price));
}