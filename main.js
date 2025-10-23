const botonBuscar = document.getElementById("botonBuscar");
const inputNombre = document.getElementById("nombre");
const id = document.getElementById("id");
const imagen = document.getElementById("imagen");
const sonido = document.getElementById("sonido");
const listaHabilidades = document.getElementById("listaHabilidades");


async function buscarPokemon(){
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + inputNombre.value);
    const infoPokemon = await respuesta.json();

    id.innerText = infoPokemon.id;

    imagen.src = infoPokemon.sprites.other.home.front_default;

    sonido.src = infoPokemon.cries.latest;

    listaHabilidades.innerHTML = "";

    infoPokemon.abilities.forEach(a => {
        const item = document.createElement("li");
        item.innerText = a.ability.name;
        listaHabilidades.appendChild(item);
    });
};

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarPokemon();

});

