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
pedido.push(menu[0]);
pedido.push(menu[1]);
pedido.push(menu[2]);

console.log("PEDIDO INICIAL");
pedido.forEach(plato => {
    console.log(plato.nombre);
});

const eliminado = pedido.pop();

console.log("\PLATO ELIMINADO: ");
console.log(eliminado.nombre);

console.log("\PEDIDO FINAL: ");
pedido.forEach(plato => {
    console.log(plato.nombre);
})
