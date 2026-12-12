 # OfficeManager | Sistema de Gestión de Equipos de Oficina

Proyecto final de Programación II — ITLA.

## Descripción

OfficeManager es una aplicación web desarrollada para facilitar
la administración de equipos de oficina y empleados dentro de
una organización.

El sistema permite centralizar el inventario tecnológico,
consultar el estado de los equipos e identificar a los empleados
responsables de cada recurso.

## Funcionalidades

- Registro, consulta, edición y eliminación de equipos.
- Registro, consulta, edición y eliminación de empleados.
- Asignación de equipos a empleados.
- Gestión de estados de los equipos.
- Búsqueda y filtrado de registros.
- Confirmación antes de eliminar registros.
- Panel administrativo con indicadores.
- Visualización del estado de conexión con la API.

## Tecnologías utilizadas

### Backend

- C#
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- Swagger

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript (JS puro)
- Fetch API

### Herramientas de desarrollo

- Visual Studio 2022
- Git
- GitHub
- GitHub Projects

## Arquitectura del proyecto

El sistema utiliza una arquitectura por capas y distribuida.

- SistemaGestionEquipos.API:
  Controladores, DTOs, endpoints y configuración.

- SistemaGestionEquipos.Domain:
  Entidades y clases base del dominio.

- SistemaGestionEquipos.Infrastructure:
  Contexto de base de datos, repositorio genérico
  y repositorios específicos.

- SistemaGestionEquipos.Web:
  Interfaz gráfica y comunicación con la API REST.

El frontend y el backend se ejecutan como aplicaciones
independientes y se comunican mediante solicitudes HTTP/HTTPS
utilizando JSON.

## Entidades principales

- Equipo
- Empleado

Un empleado puede tener varios equipos asociados.

## Programación orientada a objetos

El proyecto implementa los siguientes conceptos:

- Clases y objetos.
- Encapsulamiento.
- Constructores vacíos y parametrizados.
- Clases abstractas.
- Métodos abstractos.
- Herencia.
- Polimorfismo.
- Sobrecarga de métodos.
- Clases genéricas.

## API REST

| Método | Endpoint | Descripción |
| --- | --- | --- |
| GET | /api/Equipos | Consultar equipos |
| GET | /api/Equipos/{id} | Consultar equipo por ID |
| POST | /api/Equipos | Registrar equipo |
| PUT | /api/Equipos/{id} | Actualizar equipo |
| DELETE | /api/Equipos/{id} | Eliminar equipo |
| GET | /api/Empleados | Consultar empleados |
| GET | /api/Empleados/{id} | Consultar empleado por ID |
| POST | /api/Empleados | Registrar empleado |
| PUT | /api/Empleados/{id} | Actualizar empleado |
| DELETE | /api/Empleados/{id} | Eliminar empleado |

## Instalación y ejecución

1. Clonar el repositorio.
2. Abrir la solución en Visual Studio 2022.
3. Restaurar los paquetes NuGet.
4. Configurar la conexión local a SQL Server.
5. Preparar la base de datos correspondiente.
6. Configurar API y Web como proyectos de inicio.
7. Ejecutar la solución.

## Control de versiones

El proyecto fue desarrollado mediante Git y GitHub,
utilizando ramas de desarrollo, commits, issues
y Pull Requests.

- main: versión principal.
- develop: rama de desarrollo.

## Estado del proyecto

Versión 1.0 — Proyecto académico funcional.

Se realizaron pruebas manuales de registro, consulta,
actualización, eliminación, búsqueda y asignación de equipos,
así como pruebas de comunicación entre el frontend y la API.

## Autor

**José Agustín Carvajal Contreras**

- Matrícula: 2025-0913
- Carrera: Tecnología en Desarrollo de Software
- Institución: Instituto Tecnológico de Las Américas (ITLA)
- Asignatura: Programación II
- Año: 2026

---

**OfficeManager — Organiza, administra y optimiza.**
