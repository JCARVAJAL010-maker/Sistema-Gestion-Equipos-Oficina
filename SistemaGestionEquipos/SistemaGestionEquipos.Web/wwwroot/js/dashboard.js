document.addEventListener("DOMContentLoaded", cargarDashboard);

async function cargarDashboard() {
    const estadoApi = document.getElementById("estadoApi");

    estadoApi.textContent = "Conectando...";

    try {
        const [equipos, empleados] = await Promise.all([
            apiRequest("Equipos"),
            apiRequest("Empleados")
        ]);

        document.getElementById("totalEquipos").textContent =
            equipos.length;

        document.getElementById("totalEmpleados").textContent =
            empleados.length;

        estadoApi.textContent = "Conectada";
        estadoApi.style.color = "#16a34a";

    } catch (error) {
        estadoApi.textContent = "Sin conexión";
        estadoApi.style.color = "#dc2626";
        console.error(error);
    }
}