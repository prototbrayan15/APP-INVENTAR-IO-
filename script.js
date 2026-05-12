const nombre = document.getElementById("nombre");
const cantidad = document.getElementById("cantidad");
const precio = document.getElementById("precio");
const buscar = document.getElementById("buscar");
const btnAgregar = document.getElementById("btnAgregar");
const listaProductos = document.getElementById("listaProductos");

let productos = JSON.parse(localStorage.getItem("productos")) || [];

mostrarProductos(productos);
actualizarEstadisticas();

btnAgregar.addEventListener("click", agregarProducto);

buscar.addEventListener("keyup", buscarProducto);

function agregarProducto(){

    if(
        nombre.value === "" ||
        cantidad.value === "" ||
        precio.value === ""
    ){
        alert("Complete todos los campos");
        return;
    }

    const producto = {
        id: Date.now(),
        nombre: nombre.value,
        cantidad: cantidad.value,
        precio: precio.value
    };

    productos.push(producto);

    guardarDatos();

    mostrarProductos(productos);

    actualizarEstadisticas();

    limpiarCampos();
}

function mostrarProductos(lista){

    listaProductos.innerHTML = "";

    lista.forEach(producto => {

        listaProductos.innerHTML += `
        
        <div class="tarjeta">

            <h3>${producto.nombre}</h3>

            <p><strong>Cantidad:</strong> ${producto.cantidad}</p>

            <p><strong>Precio:</strong> $${producto.precio}</p>

            <div class="botones">

                <button onclick="editarProducto(${producto.id})">
                    Editar
                </button>

                <button class="eliminar"
                onclick="eliminarProducto(${producto.id})">
                    Eliminar
                </button>

            </div>

        </div>
        `;
    });
}

function eliminarProducto(id){

    productos = productos.filter(
        producto => producto.id !== id
    );

    guardarDatos();

    mostrarProductos(productos);

    actualizarEstadisticas();
}

function editarProducto(id){

    const producto = productos.find(
        producto => producto.id === id
    );

    const nuevoNombre = prompt(
        "Nuevo nombre",
        producto.nombre
    );

    const nuevaCantidad = prompt(
        "Nueva cantidad",
        producto.cantidad
    );

    const nuevoPrecio = prompt(
        "Nuevo precio",
        producto.precio
    );

    if(
        nuevoNombre &&
        nuevaCantidad &&
        nuevoPrecio
    ){

        producto.nombre = nuevoNombre;
        producto.cantidad = nuevaCantidad;
        producto.precio = nuevoPrecio;

        guardarDatos();

        mostrarProductos(productos);

        actualizarEstadisticas();
    }
}

function buscarProducto(){

    const texto = buscar.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
}

function guardarDatos(){

    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );
}

function limpiarCampos(){

    nombre.value = "";
    cantidad.value = "";
    precio.value = "";
}

function actualizarEstadisticas(){

    document.getElementById("totalProductos")
    .textContent = productos.length;

    let total = 0;

    productos.forEach(producto => {

        total +=
        Number(producto.precio) *
        Number(producto.cantidad);
    });

    document.getElementById("valorTotal")
    .textContent = "$" + total;
}