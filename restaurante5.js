const prompt = require("prompt-sync")();

const menu = [
{
    nombre: "Hamburguesa",
    precio: 40000,
    categoria: "Fuerte",
    disponible: true,
},
{
    nombre: "Pizza",
    precio: 30000,
    categoria: "Fuerte",
    disponible: true,
},
{
    nombre: "Jugo",
    precio: 8000,
    categoria: "Jugoe",
    disponible: true,
},
{
    nombre: "Helado",
    precio: 10000,
    categoria: "Postre",
    disponible: false,
}
]
const pedido = [];

console.log("MENÚ:");
menu.forEach((plato, index) => {
    console.log(`${index} - ${plato.nombre} - $${plato.precio}`);
});

const opcion = prompt("Elige un número de plato: ");
const indice = Number(opcion);

if (menu[indice]) {
    pedido.push(menu[indice]);
} else {
    console.log("Opción inválida");
}

const subtotal = pedido.reduce((acum, plato) => acum + plato.precio, 0);
const iva = subtotal * 0.19;
const total = subtotal + iva;

console.log("----- FACTURA -----");

pedido.forEach(plato => {
    console.log(`${plato.nombre} - $${plato.precio}`);
});

console.log("-------------------");
console.log(`Subtotal: $${subtotal}`);
console.log(`IVA (19%): $${iva}`);
console.log(`Total: $${total}`);
    
