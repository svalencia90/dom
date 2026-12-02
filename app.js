const titulo = document.getElementById("titulo");
const aviso = document.querySelector(".aviso");

if (titulo) {
    console.log(titulo.textContent);
}

const tareas = document.querySelectorAll(".tarea");

tareas.forEach((tarea, indice) => {
    console.log(indice, tarea.textContent);
});

const textos = Array.from(tareas, t => t.textContent);

console.log(textos);

const tareasHtml = document.getElementsByClassName("tarea");

console.log(tareasHtml);

const elemento = document.querySelector(".tarea");
const padre = elemento.closest(".tarea");
console.log("El padre de la tarea es: ", padre);

const hijos = document.querySelector("main").children;
console.log("Hijos: ",hijos);

const hijo = document.querySelector("#lista").firstElementChild;
console.log(hijo.textContent);

const estatico = document.querySelectorAll(".item");
const dinamico = document.getElementsByClassName("item");

console.log("Antes estatico: ", estatico.length);
console.log("Antes dinamico: ", dinamico.length);

// Agregamos un elemento nuevo
const nuevo = document.createElement("p");
nuevo.className = "item";
nuevo.textContent = "Elemento 3";
document.getElementById("contenedor").appendChild(nuevo);

console.log("Después estatico: ", estatico.length);
console.log("Después dinamico: ", dinamico.length);

const entrada = "<strong>Aprender DOM</strong>";

const texto = document.querySelector("#textoU");
texto.innerHTML = entrada;
const campo = document.querySelector("#username");
if(campo) campo.value = "Aprendiz";

const tarea = document.querySelector(".tarea");
tarea.classList.add("destacada");
tarea.classList.remove("destacada");
tarea.classList.toggle("hecha", true);
console.log(tarea.classList.contains("destacada"));

const tarea2 = document.querySelector(".tarea");
tarea.dataset.id = "42";
tarea.setAttribute("title", "Tarea de práctica");
console.log(tarea.dataset.id);
console.log(tarea.getAttribute("title"));

const lista = document.querySelector("#lista");
const item = document.createElement("li");
item.classList.add("tarea");
item.textContent = "Construir DOM";
lista.append(item);

item.remove();

// Práctica 2
// Cambiar título sin usar innerHTML
const titulo2 = document.querySelector("#titulo");
if (titulo2) {
    titulo2.textContent = "Mis tareas actualizadas";
} 

// Crear tres tareas nuevas con un arreglo y forEach
const lista2 = document.querySelector("#lista");
const nuevasTareas = [
    "Crear elementos con createElement",
    "Usar classList",
    "Revisar el árbol en DevTools"
]; 

if (lista2) {
    nuevasTareas.forEach((textoTarea) => {
        const nuevaLi = document.createElement("li");
        nuevaLi.classList.add("tarea");
        nuevaLi.textContent = textoTarea;
        lista2.append(nuevaLi);
    });
}

// Clase hecha en la primera tarea y eliminar la última con lastElementChild
const primeraTarea = lista2.querySelector(".tarea");
if(primeraTarea) {
    primeraTarea.classList.add("hecha");
}

const ultimaTarea = lista2.lastElementChild;
if (ultimaTarea) {
    ultimaTarea.remove();
}