//Ejercicio
const precioUnitario = 150;
let cantidad = 3;
const iva = 10;
let subtotal = (precioUnitario * cantidad);
let montoIva = (precioUnitario * cantidad * iva) / 100;
let total = (subtotal + montoIva);

//show
let ticketCompra = 
`----Ticket de compra----
Precio unitario: $${(precioUnitario).toFixed(2)}
Cantidad: ${cantidad}
Subtotal: $${(subtotal).toFixed(2)}
IVA(10%): $${(montoIva).toFixed(2)}
Total: $${(total).toFixed(2)}
-------------------------`
console.log(ticketCompra);

