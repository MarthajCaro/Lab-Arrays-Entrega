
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


const total = pedido.reduce((acum, plato) => acum + plato.precio, 0);

const iva = total * 0.19;
const totalConIva = total + iva;

console.log("\nCUENTA:");
console.log(`Subtotal: $${total}`);
console.log(`IVA (19%): $${iva}`);
console.log(`TOTAL A PAGAR: $${totalConIva}`);

const pedidoUsuario = [];
let opcion;

do {
    console.log("\nMENÚ:");
    menu.forEach((plato, index) => {
        console.log(`${index} - ${plato.nombre} - $${plato.precio}`);
    });

    opcion = prompt("Elige un número de plato (o 'salir'): ");

    if (opcion !== "salir") {
        const index = parseInt(opcion);

        if (!isNaN(index) && menu[index]) {
            pedidoUsuario.push(menu[index]);
            console.log("Plato agregado:", menu[index].nombre);

            console.log("Pedido actual:");
            pedidoUsuario.forEach(p => {
                console.log(p.nombre);
    })
        } else {
            console.log(" Opción inválida");
        }
    }

} while (opcion !== "salir");

console.log("\nPEDIDO FINAL:");
pedidoUsuario.forEach(plato => {
    console.log(`${plato.nombre} - $${plato.precio}`);
});