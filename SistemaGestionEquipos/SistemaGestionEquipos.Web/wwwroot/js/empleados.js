
let empleados = [];

const form = document.getElementById("formEmpleado");
const tabla = document.getElementById("tablaEmpleados");
const buscador = document.getElementById("buscador");

document.addEventListener("DOMContentLoaded", cargarEmpleados);

async function cargarEmpleados() {
    try {
        empleados = await apiRequest("Empleados");
        mostrarEmpleados(empleados);
    } catch (error) {
        mostrarMensaje("Error al cargar los empleados.", true);
        console.error(error);
    }
}

function mostrarEmpleados(lista) {

    tabla.replaceChildren();

    if (lista.length === 0) {
        const fila = tabla.insertRow();
        const celda = fila.insertCell();
        celda.colSpan = 6;
        celda.textContent = "No hay empleados registrados.";
        return;
    }

    lista.forEach(empleado => {

        const fila = tabla.insertRow();

        [
            empleado.id,
            empleado.nombre,
            empleado.apellido,
            empleado.departamento,
            empleado.correo
        ].forEach(valor => {
            fila.insertCell().textContent = valor ?? "";
        });

        const acciones = fila.insertCell();

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn btn-edit";
        editar.onclick = () => editarEmpleado(empleado.id);

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.className = "btn btn-danger";
        eliminar.onclick = () => eliminarEmpleado(empleado.id);

        acciones.append(editar, eliminar);
    });
}

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const id = document.getElementById("empleadoId").value;

    const empleado = {
        id: id ? Number(id) : 0,
        nombre: document.getElementById("nombre").value.trim(),
        apellido: document.getElementById("apellido").value.trim(),
        departamento: document.getElementById("departamento").value.trim(),
        correo: document.getElementById("correo").value.trim()
    };

    try {

        if (id) {
            await apiRequest(`Empleados/${id}`, "PUT", empleado);
            mostrarMensaje("Empleado actualizado correctamente.");
        } else {
            await apiRequest("Empleados", "POST", empleado);
            mostrarMensaje("Empleado registrado correctamente.");
        }

        limpiarFormulario();
        await cargarEmpleados();

    } catch (error) {
        mostrarMensaje("No se pudo guardar el empleado.", true);
        console.error(error);
    }
});

function editarEmpleado(id) {

    const empleado = empleados.find(e => e.id === id);

    if (!empleado) return;

    document.getElementById("empleadoId").value = empleado.id;
    document.getElementById("nombre").value = empleado.nombre;
    document.getElementById("apellido").value = empleado.apellido;
    document.getElementById("departamento").value = empleado.departamento;
    document.getElementById("correo").value = empleado.correo;

    document.getElementById("tituloFormulario").textContent =
        "Editar empleado";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function eliminarEmpleado(id) {

    if (!confirm("¿Estás seguro de que deseas eliminar este empleado?")) {
        return;
    }

    try {
        await apiRequest(`Empleados/${id}`, "DELETE");

        limpiarFormulario();
        mostrarMensaje("Empleado eliminado correctamente.");

        await cargarEmpleados();

    } catch (error) {
        mostrarMensaje(
            "No se pudo eliminar el empleado. Verifica si tiene equipos asignados.",
            true
        );

        console.error(error);
    }
}
function limpiarFormulario() {

    form.reset();

    document.getElementById("empleadoId").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Registrar empleado";
}

document.getElementById("cancelar")
    .addEventListener("click", limpiarFormulario);

buscador.addEventListener("input", function () {

    const texto = buscador.value.toLowerCase();

    const resultado = empleados.filter(e =>
        [e.id, e.nombre, e.apellido, e.departamento, e.correo]
            .some(valor =>
                String(valor ?? "").toLowerCase().includes(texto)
            )
    );

    mostrarEmpleados(resultado);
});
function mostrarMensaje(texto, error = false) {

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = texto;
    mensaje.className = error ? "mensaje error" : "mensaje exito";
}
