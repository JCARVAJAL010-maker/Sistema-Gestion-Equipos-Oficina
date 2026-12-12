
let equipos = [];
let empleados = [];

const form = document.getElementById("formEquipo");
const tabla = document.getElementById("tablaEquipos");
const buscador = document.getElementById("buscador");

document.addEventListener("DOMContentLoaded", async function () {
    await cargarEmpleados();
    await cargarEquipos();
});

async function cargarEmpleados() {

    try {

        empleados = await apiRequest("Empleados");

        const select = document.getElementById("empleadoId");

        select.replaceChildren(
            new Option("Seleccione un empleado", "")
        );

        empleados.forEach(empleado => {

            const opcion = new Option(
                `${empleado.nombre} ${empleado.apellido}`,
                empleado.id
            );

            select.appendChild(opcion);
        });

    } catch (error) {
        mostrarMensaje("Error al cargar los empleados.", true);
        console.error(error);
    }
}

async function cargarEquipos() {

    try {
        equipos = await apiRequest("Equipos");
        mostrarEquipos(equipos);

    } catch (error) {
        mostrarMensaje("Error al cargar los equipos.", true);
        console.error(error);
    }
}

function obtenerEmpleado(id) {

    const empleado = empleados.find(e =>
        Number(e.id) === Number(id)
    );

    return empleado
        ? `${empleado.nombre} ${empleado.apellido}`
        : "Sin asignar";
}

function mostrarEquipos(lista) {

    tabla.replaceChildren();

    if (lista.length === 0) {

        const fila = tabla.insertRow();
        const celda = fila.insertCell();

        celda.colSpan = 7;
        celda.textContent = "No hay equipos registrados.";

        return;
    }

    lista.forEach(equipo => {

        const fila = tabla.insertRow();

        [
            equipo.id,
            equipo.nombre,
            equipo.marca,
            equipo.modelo
        ].forEach(valor => {
            fila.insertCell().textContent = valor ?? "";
        });

        const estado = document.createElement("span");

        estado.textContent = equipo.estado;
        estado.className = "estado";

        const clases = {
            "Disponible": "disponible",
            "Asignado": "asignado",
            "Mantenimiento": "mantenimiento",
            "Dañado": "danado"
        };

        estado.classList.add(
            clases[equipo.estado] || "desconocido"
        );

        fila.insertCell().appendChild(estado);

        fila.insertCell().textContent =
            obtenerEmpleado(equipo.empleadoId);

        const acciones = fila.insertCell();

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn btn-edit";
        editar.onclick = () => editarEquipo(equipo.id);

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.className = "btn btn-danger";
        eliminar.onclick = () => eliminarEquipo(equipo.id);

        acciones.append(editar, eliminar);
    });
}

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const id = document.getElementById("equipoId").value;
    const empleadoId = document.getElementById("empleadoId").value;

    if (!empleadoId) {
        mostrarMensaje("Selecciona un empleado responsable.", true);
        return;
    }

    const equipo = {
        id: id ? Number(id) : 0,
        nombre: document.getElementById("nombre").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        modelo: document.getElementById("modelo").value.trim(),
        estado: document.getElementById("estado").value,
        empleadoId: Number(empleadoId)
    };

    try {

        if (id) {
            await apiRequest(`Equipos/${id}`, "PUT", equipo);
            mostrarMensaje("Equipo actualizado correctamente.");
        } else {
            await apiRequest("Equipos", "POST", equipo);
            mostrarMensaje("Equipo registrado correctamente.");
        }

        limpiarFormulario();
        await cargarEquipos();

    } catch (error) {
        mostrarMensaje("No se pudo guardar el equipo.", true);
        console.error(error);
    }
});

function editarEquipo(id) {

    const equipo = equipos.find(e => e.id === id);

    if (!equipo) return;

    document.getElementById("equipoId").value = equipo.id;
    document.getElementById("nombre").value = equipo.nombre;
    document.getElementById("marca").value = equipo.marca;
    document.getElementById("modelo").value = equipo.modelo;

    const selectEstado = document.getElementById("estado");

    if (!Array.from(selectEstado.options)
        .some(o => o.value === equipo.estado)) {

        selectEstado.add(new Option(equipo.estado, equipo.estado));
    }

    selectEstado.value = equipo.estado;

    document.getElementById("empleadoId").value =
        equipo.empleadoId ?? "";

    document.getElementById("tituloFormulario").textContent =
        "Editar equipo";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function eliminarEquipo(id) {

    if (!confirm("¿Deseas eliminar este equipo?")) return;

    try {

        await apiRequest(`Equipos/${id}`, "DELETE");

        limpiarFormulario();
        mostrarMensaje("Equipo eliminado correctamente.");
        await cargarEquipos();

    } catch (error) {
        mostrarMensaje("No se pudo eliminar el equipo.", true);
        console.error(error);
    }
}

function limpiarFormulario() {

    form.reset();

    document.getElementById("equipoId").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Registrar equipo";
}

document.getElementById("cancelar")
    .addEventListener("click", limpiarFormulario);

buscador.addEventListener("input", function () {

    const texto = buscador.value.toLowerCase();

    const resultado = equipos.filter(e =>
        [
            e.id,
            e.nombre,
            e.marca,
            e.modelo,
            e.estado,
            obtenerEmpleado(e.empleadoId)
        ].some(valor =>
            String(valor ?? "").toLowerCase().includes(texto)
        )
    );

    mostrarEquipos(resultado);
});
function mostrarMensaje(texto, error = false) {

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = texto;
    mensaje.className = error ? "mensaje error" : "mensaje exito";
}
