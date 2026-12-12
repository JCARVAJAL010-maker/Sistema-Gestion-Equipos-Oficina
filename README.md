
# OfficeManager | Office Equipment Management System

Programming II Final Project — ITLA.

## Description

OfficeManager is a web application designed to simplify the
management of office equipment and employees within an
organization.

The system centralizes equipment inventory, allows users to
monitor equipment status, and identifies the employees
responsible for each resource.

## Features

- Equipment registration, retrieval, updating, and deletion.
- Employee registration, retrieval, updating, and deletion.
- Equipment assignment to employees.
- Equipment status management.
- Record search and filtering.
- Confirmation before deleting records.
- Administrative dashboard with key indicators.
- API connection status monitoring.

## Technologies Used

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
- Vanilla JavaScript
- Fetch API

### Development Tools

- Visual Studio 2022
- Git
- GitHub
- GitHub Projects

## Project Architecture

The system follows a layered and distributed architecture.

- **SistemaGestionEquipos.API:**  
  Controllers, DTOs, endpoints, and application configuration.

- **SistemaGestionEquipos.Domain:**  
  Domain entities and base classes.

- **SistemaGestionEquipos.Infrastructure:**  
  Database context, generic repository, and specific repositories.

- **SistemaGestionEquipos.Web:**  
  User interface and communication with the REST API.

The frontend and backend run as independent applications
and communicate through HTTP/HTTPS requests using JSON.

## Main Entities

- `Equipo` (Equipment)
- `Empleado` (Employee)

An employee can have multiple pieces of equipment assigned
to them through a one-to-many relationship.

## Object-Oriented Programming

The project implements the following object-oriented
programming concepts:

- Classes and objects.
- Encapsulation.
- Parameterless and parameterized constructors.
- Abstract classes.
- Abstract methods.
- Inheritance.
- Polymorphism.
- Method overloading.
- Generic classes.

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/Equipos | Retrieve all equipment |
| GET | /api/Equipos/{id} | Retrieve equipment by ID |
| POST | /api/Equipos | Register new equipment |
| PUT | /api/Equipos/{id} | Update equipment |
| DELETE | /api/Equipos/{id} | Delete equipment |
| GET | /api/Empleados | Retrieve all employees |
| GET | /api/Empleados/{id} | Retrieve an employee by ID |
| POST | /api/Empleados | Register a new employee |
| PUT | /api/Empleados/{id} | Update an employee |
| DELETE | /api/Empleados/{id} | Delete an employee |

## Installation and Execution

1. Clone the repository.
2. Open the solution in Visual Studio 2022.
3. Restore the NuGet packages.
4. Configure the local SQL Server connection.
5. Set up the corresponding database.
6. Configure the API and Web projects as startup projects.
7. Build and run the solution.

## Version Control

The project was developed using Git and GitHub, following
a branch-based development workflow with commits, issues,
and pull requests.

- `main`: Main project branch.
- `develop`: Development branch.

## Project Status

**Version 1.0 — Functional Academic Project.**

Manual functional testing was performed to verify record
creation, retrieval, updating, deletion, search functionality,
equipment assignment, and communication between the
frontend and the REST API.

## Author

**José Agustín Carvajal Contreras**

- **Student ID:** 2025-0913
- **Degree Program:** Software Development Technology
- **Institution:** Instituto Tecnológico de Las Américas (ITLA)
- **Course:** Programming II
- **Year:** 2026

---

**OfficeManager — Organize, Manage, and Optimize.**
