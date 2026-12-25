// EXERCISE: loops (for and while)
// Goal: use loops to solve three small problems at Kaizen Imports.
//
// How to run:  node exercise.js
// If the program never stops, press Ctrl + C and check your while loop.
// Change only the TODO parts.

// ---------------------------------------------------------------
// 1) EASY: use a for loop to add the numbers 1, 2, 3, 4 and 5
//    to the boxes list. Tip: boxes.push(7) adds 7 to the list.
const boxes = [];

// TODO 1: write your for loop here

for (let i = 0; i < 5; i++) {

  boxes.push(i + 1)

}


// ---------------------------------------------------------------
// 2) MEDIUM: use a for loop to add up all the perfume prices.
//    Your code must still work if the list gets a new price.
const prices = [180, 250, 95, 320];
let totalPrice = 0;

// TODO 2: write your for loop here

for (let i = 0; i < prices.length; i++) {
  totalPrice = totalPrice + prices[i];
}
// ---------------------------------------------------------------
// 3) HARDER: the shop has 20 perfumes and sells 6 per day.
//    Use a while loop to count the days until the stock is below 5.
let stock = 20;
let days = 0;

// TODO 3: write your while loop here

while (stock >= 5) {
  days = days + 1;
  stock = stock - 6;
}

// ---------------------------------------------------------------
// Checks: don't change anything below this line.
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? "OK      " : "NOT YET ") + name);
  console.log("  expected:", expected);
  console.log("  actual:  ", actual);
}

check("1) boxes", boxes, [1, 2, 3, 4, 5]);
check("2) totalPrice", totalPrice, 845);
check("3) days", days, 3);
check("3) stock", stock, 2);


console.log('------------');

const ages = [8, 15, 22, 11, 34, 17, 19];
let under18 = 0;
let older = 0;

for (let i = 0; i < ages.length; i++) {
  if (ages[i] >= 18) {
    older = older + 1
  } else {
    under18 = under18 + 1
  }
}
console.log(`${older} students are older than 18`);
console.log(`${under18} students are under 18`);