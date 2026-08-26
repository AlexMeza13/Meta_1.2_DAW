const titulo = document.getElementById("titulo");
titulo.textContent = "¡Manipulacion del DOM!";
titulo.style.fontSize = "48px";

document.querySelectorAll(".parrafo").forEach((parrafo) => {
    parrafo.style.color = "blue";
});

document.querySelector(".parrafo").style.border = "2px solid red";

document.querySelector("li").textContent = "Elemento Modificado";

const lista = document.getElementById("lista");
lista.style.display = "inline-block";
const nuevoElemento = document.createElement("li");
nuevoElemento.textContent = "Elemento 3";
lista.appendChild(nuevoElemento);

const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un parrafo nuevo";
document.querySelectorAll("p")[1].after(nuevoParrafo);

lista.querySelectorAll("li")[1].remove();

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

const boton = document.getElementById("boton");
boton.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomColor();
});

