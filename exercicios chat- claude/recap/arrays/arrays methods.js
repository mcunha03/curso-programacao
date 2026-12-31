/*
Create methods.js:
Create the array products: shirt (price 50), cap (price 25) and mug (price 20).
Use forEach to print each product's name.
Use map to create newPrices, with each price plus 10.
Print newPrices. It should be [ 60, 35, 30 ].
Then tell me: why do we save the result of map, but not the result of forEach?
*/

const products = [
    { name: 'shirt', price: 50 },
    { name: 'cap', price: 25 },
    { name: 'mug', price: 20 }
];

products.forEach((product) => console.log(product.name));

const newPrices = products.map((product) => product.price + 10)
console.log(newPrices);

const numbers = [5, 8];

const a = numbers.map(n => n * 2);
const b = numbers.map(n => { return n * 2; });


console.log(a);
console.log(b);
numbers.forEach(n => console.log(n * 2));
console.log(numbers);



/*
Create search.js:

Create the array products: shirt (price 50, stock 30), cap (price 25, stock 12) and mug (price 20, stock 5).
Use filter to create lowStock, with the products that have stock below 20. Print it.
Use find to get the product named 'cap', and print only its price.
Use map on lowStock to create an array with only the names. It should print [ 'cap', 'mug' ].
*/

const itens = [
    { name: 'shirt', price: 50, stock: 30 },
    { name: 'cap', price: 25, stock: 12 },
    { name: 'mug', price: 20, stock: 5 }
];

const lowStock = itens.filter(item => item.stock < 20);
const cap = itens.find(item => item.name === 'cap');

console.log(lowStock);
console.log(cap.price);

const lowStockName = lowStock.map(item => item.name);
console.log(lowStockName);


/*
Create total.js with the same products:

Use reduce to get the total units in stock. It should be 47.
Use reduce to get the total value of the stock (price × stock of each product, added together). It should be 1900.
Use filter and then reduce to get the total units of only the products with stock below 20. It should be 17.
*/

const totalStock = itens.reduce((total, item) => total + item.stock, 0);
const stockValue = itens.reduce((total, item) => total + (item.price * item.stock), 0);
const lowStockItens = itens
    .filter(item => item.stock < 20)
    .reduce((total, item) => total + item.stock, 0);

console.log(totalStock);
console.log(stockValue);
console.log(lowStockItens);


const totalUnits = itens.reduce((total, item) => total + item.stock, 0);
console.log(totalUnits);

const mug = itens.find(item => item.name === 'mug');
console.log(mug.price);


