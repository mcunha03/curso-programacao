/*
Create methods.js:
Create the array products: shirt (price 50), cap (price 25) and mug (price 20).
Use forEach to print each product's name.
Use map to create newPrices, with each price plus 10.
Print newPrices. It should be [ 60, 35, 30 ].
Then tell me: why do we save the result of map, but not the result of forEach?
*/ 

const products = [
    {name: 'shirt', price: 50},
    {name: 'cap', price: 25},
    {name: 'mug', price: 20}
];

products.forEach( (product) => console.log(product.name));

const newPrices = products.map((product) => product.price + 10)
console.log(newPrices);

const numbers = [5, 8];

const a = numbers.map(n => n * 2);
const b = numbers.map(n => { return n * 2; });


console.log(a);
console.log(b);
numbers.forEach(n => console.log (n * 2));
console.log(numbers);