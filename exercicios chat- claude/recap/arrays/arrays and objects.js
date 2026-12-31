/*
Create products.js:

Create an array products with two objects: Shirt (price 50, stock 30) and Cap (price 25, stock 12). Use the properties name, price and stock.
Use push to add Mug (price 20, stock 5).
Change the Cap's stock to 40.
Use for...of to add a property total (price × stock) to each product, then print its name and total.

*/

const products = [
    { name: 'shirt', price: 50, stock: 30 },
    { name: 'cap', price: 25, stock: 12 }
];

products.push({ name: 'mug', price: 20, stock: 5 });
products[1].stock = 40;

for (const product of products) {
    product.total = product.price * product.stock;
    console.log(product.name, product.total);
}

console.log(products);

const team = [
    { name: 'Ana', trainings: 8 },
    { name: 'Leo', trainings: 3 }
];

for (const athlete of team) {
    athlete.trainings = athlete.trainings + 1;
    console.log(athlete.name, athlete.trainings);
}