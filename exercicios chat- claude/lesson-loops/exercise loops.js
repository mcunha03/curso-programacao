/*
Final test: Kaizen stock, without help or hints
Start with 50 units on day 1. Use a while loop that runs as long as stock is 10 or more. Each day:

Use switch on day % 3 to choose the sales: 1 sells 8, 2 sells 5, 0 sells 12.
Update the stock.
Use a ternary to show LOW if stock is now below 20, otherwise OK.
Print the day, units sold, stock left and status.

At the end, print how many days passed and the total sold.
Check: day 4 is the first LOW. It ends after 6 days with 50 sold.
*/

let stock = 50;
let day = 0;
let sold = 0;
let todaySales = 0;

while (stock >= 10) {

    day = day + 1;

    switch (day % 3) {
        case 0:
            todaySales = 12;
            break;

        case 1:
            todaySales = 8;
            break;

        case 2:
            todaySales = 5;
            break;
    }

    sold = sold + todaySales;
    stock = stock - todaySales;

    const lowStock = stock < 20 ? 'LOW' : 'OK';


    console.log(day, stock, sold, lowStock, todaySales);
}

console.log(`Passed ${day} days, and the total sold is ${sold}`);



console.log('-----------');

/*
Create exercise.js with this list of Kaizen sales:

const sales = [8, 5, 12, 8, 5, 12];

Use for...of to:

Print each sale with BIG if it is 8 or more, otherwise NORMAL.
Calculate the total sold.
Count how many sales were BIG.

At the end, print the total and the number of BIG sales.

Check: total 50, and 4 BIG sales.
*/


const sales = [8, 5, 12, 8, 5, 12];
let bigSales = 0;
let total = 0;

for (let sale of sales) {
    
    if (sale >= 8) {
        console.log(sale, 'BIG');
        bigSales++
    } else {
        console.log(sale, 'NORMAL');
    }

    total = total + sale;
    
}
console.log(`the total of sales are ${total}, and the number of big sales is ${bigSales}`);