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

const pedido = [
    { nombre: "Hamburguesa", precio: 40000 },
    { nombre: "Pizza", precio: 30000 }
];

const subtotal = pedido.reduce((acum, plato) => acum + plato.precio, 0);
const iva = subtotal * 0.19;
const total = subtotal + iva;

console.log("Subtotal:", subtotal);
console.log("IVA:", iva);
console.log("Total a pagar:", total);