const title: string = "PRODUCTO";
const productName: string = "Laptop Lenovo";
let price = 11000;  //ts infiere que tipo es
let quantity = 13;
let available = true;

price = 12000;
quantity = 10;

const product = `Product: ${productName}`;   
const price1 = `Price: ${price}`;
const quantity1 = `In stock: ${quantity}`;
const available1 = `Available: ${available}`;

console.log(title);
console.log(product);
console.log(price1);
console.log(quantity1);
console.log(available1);


