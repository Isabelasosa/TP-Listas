
let comidas = [];



fetch('./data/comidas-extended.json')
  .then(response => response.json())
  .then(data => {
    console.log('Comidas cargadas desde JSON:');
    console.log(data);

    comidas = data;

    mostrarComida();
    actualizarFiltros();
  })
  .catch(error => {
    console.error('Error al leer el archivo JSON:', error);
  });



function mostrarComida(lista = comidas) {
  const comidaContainer = document.getElementById('comidaContainer');

  comidaContainer.innerHTML = "";

  lista.forEach(comida => {
    comidaContainer.innerHTML += `
      <article class="card">
        <h2>${comida.nombre}</h2>
        <p>${comida.provincia}</p>
        <span>${comida.categoria}</span>
        <ul>
          ${comida.ingredientes ? comida.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join("") : ""}
        </ul>
      </article>
    `;
  });
}



const agregarComida = document.getElementById("agregarComidaForm");

const filtroCategoria = document.getElementById("filtroCategoria");

const filtroProvincia = document.getElementById("filtroProvincia");

const busqueda = document.getElementById("buscador");



agregarComida.addEventListener("submit", (event) => {

  event.preventDefault();

  alert("Comida agregada: " + event.target.nombre.value);

  let ingredientesInputs = document.querySelectorAll(".contenedor-ingredientes input");

  let ingredientes = [];

  ingredientesInputs.forEach(input => {
    if (input.value.trim() !== "") {
      ingredientes.push(input.value);
    }
  });

  let nuevaComida = {
    nombre: event.target.nombre.value,
    provincia: event.target.provincia.value,
    categoria: event.target.categoria.value,
    ingredientes: ingredientes
  };

  console.log(nuevaComida);

  comidas.push(nuevaComida);

  mostrarComida();

  actualizarFiltros();

  event.target.reset();

});



function filtrar() {

  let comidasFiltradas = comidas.filter(comida => {

    return comida.categoria.toLowerCase().includes(filtroCategoria.value.toLowerCase())
      && comida.provincia.toLowerCase().includes(filtroProvincia.value.toLowerCase());

  });

  mostrarComida(comidasFiltradas);

}



function buscar() {

  let comidasFiltradas = comidas.filter(comida => {

    return comida.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
      || comida.categoria.toLowerCase().includes(busqueda.value.toLowerCase())
      || comida.provincia.toLowerCase().includes(busqueda.value.toLowerCase());

  });

  mostrarComida(comidasFiltradas);

}



filtroCategoria.addEventListener("change", filtrar);

filtroProvincia.addEventListener("change", filtrar);

busqueda.addEventListener("input", buscar);



const agregarIngredienteBtn = document.querySelector(".agregarIngrediente");

const ingredientesContainer = document.querySelector(".contenedor-ingredientes");

agregarIngredienteBtn.addEventListener("click", () => {

  ingredientesContainer.innerHTML += `
    <input type="text" placeholder="Ingredientes" required>
  `;

});



function actualizarFiltros() {

  let categorias = [];

  let provincias = [];

  comidas.forEach(comida => {

    if (categorias.includes(comida.categoria) == false) {
      categorias.push(comida.categoria);
    }

    if (provincias.includes(comida.provincia) == false) {
      provincias.push(comida.provincia);
    }

  });

  filtroCategoria.innerHTML = '<option value="">Todas las categorias</option>';

  filtroProvincia.innerHTML = '<option value="">Todas las provincias</option>';

  categorias.forEach(categoria => {

    filtroCategoria.innerHTML += `<option value="${categoria}">${categoria}</option>`;

  });

  provincias.forEach(provincia => {

    filtroProvincia.innerHTML += `<option value="${provincia}">${provincia}</option>`;

  });

}
