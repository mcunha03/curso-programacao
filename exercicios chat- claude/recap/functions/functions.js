/*
Create two functions:

getStatus(stock): returns LOW if the stock is below 20, otherwise OK.
calculateStock(stock, sold): returns the stock left after a sale.

Then start with 30 units, sell 12, and use both functions to print the stock left and its status. Use console.log only outside the functions.

Check: it prints 18 and LOW. Also test getStatus(20): what should it return?
*/


const stock = 30;
const sell = 12;

function calculateStock (stock, sold) {
    return stock - sold;
}

const stockLeft = calculateStock(stock, sell);

function getStatus (status) {
    if (status < 20){
        return 'LOW'
    } else {
        return 'OK'
    }    
}


console.log(stockLeft);
console.log(getStatus(stockLeft));
console.log(getStatus(20));


function double(n) {
    return n * 2;
}

const result = double(5);
console.log(result);