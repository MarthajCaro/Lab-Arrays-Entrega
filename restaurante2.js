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
function mostrarMenu(menu){
    menu.forEach(plato => {
        console.log(`${plato.nombre} - $${plato.precio}`);
    });
}

function mostrarDisponible(menu){
    return menu.filter(plato=> plato.disponible);
}
const disponibles = mostrarDisponible(menu);    
console.log("PLATOS DISPONIBLES");

mostrarMenu(disponibles);
