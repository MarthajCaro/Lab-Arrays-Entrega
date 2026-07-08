
const prompt = require('prompt-sync')();

const menu = [
{
    nombre: "Hamburguesa",
    precio: 15000,
    categoria: "fuerte",
    disponible: true
},
{
    nombre: "Pizza",
    precio: 20000,
    categoria: "fuerte",
    disponible: true
},
{
    nombre: "Jugo natural",
    precio: 8000,
    categoria: "bebida",
    disponible: false
},
{
    nombre: "Helado",
    precio: 6000,
    categoria: "postre",
    disponible: true
}
];

function mostrarMenu(menu){
    menu.forEach(plato => {
        console.log(`${plato.nombre} - $${plato.precio}`);
    });
}

function mostrarDisponible(menu){
    return menu.filter(plato => plato.disponible);
}
//mostrarDisponible(menu).forEach(plato => {
   // console.log(`${plato.nombre} - $${plato.precio}`);
//});

console.log("MENÚ COMPLETO:");
mostrarMenu(menu);

console.log("\nDISPONIBLES:");
mostrarDisponible(menu).forEach(plato => {
    console.log(`${plato.nombre} - $${plato.precio}`);
});

function filtrarPorCategoria(menu, categoria){
    return menu.filter(plato => plato.categoria === categoria);
}

const categoriaUsuario = prompt("Ingresa una categoría (fuerte, bebida, postre): ");

console.log("\nRESULTADO:");
filtrarPorCategoria(menu, categoriaUsuario).forEach(plato => {
    console.log(`${plato.nombre} - $${plato.precio}`);
});

const pedido = [];

pedido.push(menu[0]);
pedido.push(menu[1]);
pedido.push(menu[3]);

const eliminado = pedido.pop();

console.log("\nPLATO ELIMINADO:");
console.log(`${eliminado.nombre} - $${eliminado.precio}`);

console.log("\nPEDIDO ACTUALIZADO:");
pedido.forEach(plato => {
    console.log(`${plato.nombre} - $${plato.precio}`);
});

const resultado = filtrarPorCategoria(menu, categoriaUsuario);

if (resultado.length === 0) {
    console.log("No hay platos en esa categoría");
} else {
    resultado.forEach(plato => {
        console.log(`${plato.nombre} - $${plato.precio}`);
    });
}